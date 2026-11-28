import { savedSeraphDoorAction } from './story/SeraphDoorSystem.js';
import { savedChateauAction, savedMountainAction } from './story/ChateauMountainPose.js';
import { savedBookDoorAction } from './story/BookDoorSystem.js';
import { savedPersephoneAction } from './story/PersephonePose.js';
import { SERAPH_DOOR_ROLES, openingHotelDoorHit, openingHotelGlassBroken, openingHotelLanded, openingHotelPhoneHeld, openingHotelTraceTime, savedApartmentIdle, seraphDoorActive } from '@auto_matrix/shared';
import express from 'express';
import { createServer } from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { ServerMessage, SimulationState, WorldStateFull, SandboxCommand, FarewellGesture } from '@auto_matrix/shared';
import { NEO_CAST, FILM_CAST, TEMPLE_DEFENSE, FAREWELL, cityVehicleBlocked, primaryActive, templeDefenseActive, pillLocked, lafayetteKnocking, lafayetteWelcomeLocked, heldPhone, windowOpening, windowCrossing, interrogationLocked, meetingLocked, truthLocked, savedBurlyFailedIdle, savedBurlyReadyIdle, workdayLocked } from '@auto_matrix/shared';
import { config } from './config.js';
import { EventBus } from './simulation/EventBus.js';
import { SimulationLoop } from './simulation/SimulationLoop.js';
import { WorldState } from './world/WorldState.js';
import { AgentManager } from './agents/AgentManager.js';
import { DecisionEngine } from './agents/DecisionEngine.js';
import { ActionExecutor } from './agents/ActionExecutor.js';
import { ConversationEngine } from './agents/ConversationEngine.js';
import { RelationshipGraph } from './agents/RelationshipGraph.js';
import { PersistentMemoryManager } from './memory/PersistentMemoryManager.js';
import { StoryEngine } from './story/StoryEngine.js';
import { EvolutionEngine } from './story/EvolutionEngine.js';
import { WorldDynamics } from './story/WorldDynamics.js';
import { LLMClient } from './llm/LLMClient.js';
import { SocketServer } from './network/SocketServer.js';
import { StateSync } from './network/StateSync.js';
import { PlayerController, airbornePlayer, savedFilmCombatAction, savedAwakeningIdle, savedOfficeCustodyAction, savedOfficeCrouchAction, savedOraclePropAction } from './player/PlayerController.js';
import { CheckpointStore } from './world/CheckpointStore.js';
import { SupabaseCheckpointStore, CloudCheckpointConflictError } from './world/SupabaseCheckpointStore.js';
import { SandboxSystem } from './player/SandboxSystem.js';
import { savedClubIdle, savedGarageDriveTick, savedMorningIdle, savedWakeCallIdle, savedWorkdayIdle } from './story/FilmStorySystem.js';
import { savedMetacortexLiftIdle } from './story/NeoLifeSystem.js';
import { savedEngineeringAction } from './story/ZionEngineeringSystem.js';
import { savedZionMessageAction } from './story/ZionMessageSystem.js';
import { freewayPickupActive, ZION_MESSAGE_ROLES, zionMessageActive } from '@auto_matrix/shared';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const eventBus = new EventBus();
const world = new WorldState();
const dataDirectory = process.env.MATRIX_DATA_DIR ?? path.resolve(__dirname, '../../../data');
const memory = new PersistentMemoryManager(path.join(dataDirectory, 'memories'));
const cloudSave = SupabaseCheckpointStore.fromEnvironment();
const checkpoints = new CheckpointStore(path.join(dataDirectory, 'world.json'), cloudSave);
const relationships = new RelationshipGraph();
const llm = new LLMClient(config.llm);
const story = new StoryEngine(eventBus);
const evolution = new EvolutionEngine(eventBus);
const app = express();
const httpServer = createServer(app);
const sockets = new SocketServer(httpServer);
const sync = new StateSync();
const manager = new AgentManager(world);
const conversations = new ConversationEngine(llm, memory, relationships, sockets, story);
const dynamics = new WorldDynamics(world, memory, relationships, event => sync.addEvent(event));
conversations.onComplete = (a, b, summary, tick) => dynamics.resolveConversation(a, b, summary, tick);
const decisions = new DecisionEngine(llm, memory, relationships, story, conversations);
const actions = new ActionExecutor(relationships, conversations, event => dynamics.record(event));
const sandbox = new SandboxSystem(world, dynamics);
const players = new PlayerController(world, conversations, actions, dynamics, sandbox);
sandbox.onImpact = actions.onImpact = (impact, tick) => {
  if (impact.damage > 0) players.takeHit(impact.target);
  const roomShot = impact.shot && (impact.source.startsWith('film:ambush:room:') || impact.target.startsWith('film:ambush:room:'));
  if (roomShot) sockets.broadcastDelta({ ...sync.calculateDelta(world.agents), sandbox: sandbox.state }, tick);
  sockets.broadcastMessage({ type: 'effect', data: { effectType: 'melee_hit', agents: [impact.source, impact.target], duration: .35, impact }, tick, timestamp: Date.now() });
  if (!roomShot) sockets.broadcastDelta({ ...sync.calculateDelta(world.agents), sandbox: sandbox.state }, tick);
};
players.onSkill = (skill, tick) => {
  sockets.broadcastMessage({ type: 'effect', data: { effectType: 'combat_skill', agents: [skill.source], duration: 1, skill }, tick, timestamp: Date.now() });
  sockets.broadcastDelta({ ...sync.calculateDelta(world.agents), sandbox: sandbox.state }, tick);
};
players.onReplaced = (socketId, tick) => {
  sockets.broadcastDelta({ agents: {}, dirtyChunks: {}, events: [] }, tick,
    { socketId, state: { agentId: null, message: '已在另一页面继续游玩，进度已保留。当前页面已退出角色控制。' } });
};
let speed = 1;
let worldReady = false;
let acceptingPlayers = false;
let cloudSaveTimer: ReturnType<typeof setInterval> | undefined;
let signalReady: () => void;
const ready = new Promise<void>(resolve => { signalReady = resolve; });

function simulationState(): SimulationState {
  const agents = [...world.agents.values()];
  const alive = agents.filter(a => a.status === 'alive');
  const recent = world.globalEvents.filter(e => simLoop.getTick() - e.tick < 100);
  const humans = alive.filter(a => a.faction !== 'machines' && a.isInMatrix);
  return {
    running: simLoop.isRunning(), speed, timeScale: players.timeScale(), tick: simLoop.getTick(),
    mode: llm.enabled ? 'llm' : 'rules', llmStatus: llm.status,
    population: alive.length, awakened: alive.filter(a => a.isAwakened).length,
    tension: Math.min(100, Math.round(recent.filter(e => e.type === 'gunfight').length * 7 + alive.reduce((sum, a) => sum + (a.mind?.stress ?? 0), 0) / Math.max(1, alive.length))),
    anomaly: Math.round(humans.reduce((sum, a) => sum + (a.mind?.suspicion ?? 0), 0) / Math.max(1, humans.length)),
    conversations: conversations.getActiveConversations().length,
    day: world.day,
    chapter: sandbox.life.film.scene?.title ?? sandbox.life.chapter?.title ?? story.getCurrentPhase().name,
    chapterDescription: sandbox.life.film.scene?.context ?? sandbox.life.chapter?.objective ?? story.getCurrentPhase().description,
  };
}

function snapshot(): WorldStateFull {
  return { agents: Object.fromEntries(world.agents), chunks: {}, locations: Object.fromEntries(world.locations),
    phase: story.getCurrentPhaseId(), timeOfDay: world.timeOfDay, events: world.getRecentEvents(100), simulation: simulationState(), sandbox: sandbox.state };
}

async function saveWorld(running = simLoop.isRunning()): Promise<void> {
  if (!worldReady) return;
  // Serialize at the control boundary, before disk I/O can let another tick run.
  await Promise.all([cloudSave ? Promise.resolve() : memory.saveAll(), checkpoints.save({ version: 1, tick: simLoop.getTick(), timeOfDay: world.timeOfDay, day: world.day,
    simulation: { running, speed }, phase: story.getCurrentPhaseId(),
    ...(cloudSave ? { memories: memory.getCheckpoint(world.agents.keys()) } : {}),
    agents: Object.fromEntries(world.agents), events: world.globalEvents,
    relationships: [...world.agents.keys()].flatMap(id => relationships.getRelationshipsForAgent(id)), sandbox: sandbox.state, conversations: conversations.getCheckpoint() })]).catch(error => {
    if (error instanceof CloudCheckpointConflictError) {
      // Serving an unsavable fork silently loses the player's next actions.
      worldReady = acceptingPlayers = false; simLoop.stop(); clearInterval(playerTimer); clearInterval(cloudSaveTimer);
      console.error('[Save] Conflicting writer; closing this instance for checkpoint recovery');
      sockets.getIO().close(() => process.exit(1));
    }
    throw error;
  });
}

const simLoop = new SimulationLoop(config.simulation.tickRateMs, config.simulation.agentDecisionIntervalTicks,
  config.simulation.reflectionIntervalTicks, config.simulation.stateSyncIntervalTicks, eventBus, async tick => {
    dynamics.neoStory = decisions.narrativeMode = Boolean(sandbox.state.neoLife);
    conversations.ordinaryLife = Boolean(sandbox.state.neoLife && !world.agents.get('neo')?.isAwakened);
    decisions.reservedAgents = new Set(sandbox.state.neoLife?.journey ? FILM_CAST : sandbox.state.neoLife ? NEO_CAST : []);
    decisions.timeOfDay = world.timeOfDay;
    await conversations.tickConversations(world.agents, tick);
    if (simLoop.shouldDecide()) await decisions.batchDecide(manager.getAllAgents(), world.agents, tick);
    for (const agent of manager.getAliveAgents()) {
      if (agent.state.controller || decisions.reservedAgents.has(agent.id)) continue;
      if (decisions.narrativeMode && agent.state.currentAction?.type === 'attack') { agent.state.currentAction = null; continue; }
      const action = agent.state.currentAction;
      if (action && action.progress < 1) actions.execute(agent.state, action, world.agents, tick);
    }
    manager.updateAllAgents(tick, (from, to, matrix) => cityVehicleBlocked(from, to, matrix, sandbox.state.structures));
    dynamics.tick(tick, sandbox.life.film.state);
    sandbox.tick(tick);
    if (sandbox.state.ending === 'peace') story.setCeasefire(tick);
    world.advanceTick(sandbox.state.neoLife ? .25 : .72);
    if (!sandbox.state.neoLife) {
      story.evaluate(tick, [...world.agents.values()], world.globalEvents);
      evolution.evaluate(tick, [...world.agents.values()], world.globalEvents);
    }
    world.setPhase(story.getCurrentPhaseId());
    if (simLoop.shouldSave()) await saveWorld();
    if (simLoop.shouldSync()) sockets.broadcastDelta({ ...sync.calculateDelta(world.agents), timeOfDay: world.timeOfDay, simulation: simulationState(), sandbox: sandbox.state }, tick);
  });

eventBus.on('phase_change', data => {
  const change = data as { from: WorldStateFull['phase']; to: string; name: string; description: string; tick: number };
  sockets.broadcastPhaseChange(change.from, change.to, change.name, change.description, change.tick);
});

app.use(express.static(path.join(__dirname, '../../client/dist')));
app.use(express.json());
app.get('/api/status', (_req, res) => res.json({ ...simulationState(), ready: acceptingPlayers, phase: story.getCurrentPhaseId(), agentCount: world.agents.size, uptime: process.uptime() }));
app.use('/api', (_req, res, next) => acceptingPlayers ? next() : res.status(503).json({ error: 'World checkpoint handover in progress' }));
app.get('/api/world', (_req, res) => res.json(snapshot()));
app.get('/api/sandbox', (_req, res) => res.json(sandbox.state));
app.get('/api/agents', (_req, res) => res.json([...world.agents.values()]));
app.get('/api/agents/:id', (req, res) => {
  const agent = world.agents.get(req.params.id);
  return agent ? res.json(agent) : res.status(404).json({ error: 'Agent not found' });
});
app.get('/api/agents/:id/context', (req, res) => {
  if (!world.agents.has(req.params.id)) return res.status(404).json({ error: 'Agent not found' });
  res.json({ memories: memory.getRecentContext(req.params.id, 12), relationships: relationships.getRelationshipsForAgent(req.params.id).filter(r => r.lastInteraction > 0 || r.trust > 30).slice(0, 8) });
});
app.get('/api/events', (_req, res) => res.json(world.getRecentEvents(100)));
app.get('/api/story', (_req, res) => res.json({ phase: story.getCurrentPhaseId(), phaseInfo: story.getCurrentPhase() }));
app.get('/api/evolution', (_req, res) => res.json(evolution.getUpdate()));
app.get('/api/conversations', (_req, res) => res.json({ active: conversations.getActiveConversations() }));
app.get('/api/memories/:agentId', (req, res) => res.json({ recent: memory.getRecentContext(req.params.agentId, 20), total: memory.getMemoryCount(req.params.agentId) }));

players.onStoryRole = (socketId, agentId, tick) => {
  sockets.broadcastDelta({ ...sync.calculateDelta(world.agents), sandbox: sandbox.state, timeOfDay: world.timeOfDay, simulation: simulationState() }, tick,
    { socketId, state: { agentId } });
};

sockets.getIO().on('connection', async socket => {
  if (!acceptingPlayers) {
    socket.emit('message', { type: 'notification', data: { message: '服务器正在交接存档，请稍候，完成后会自动接入。', level: 'info' }, tick: 0, timestamp: Date.now() });
    await ready;
    if (!socket.connected) return;
  }
  sockets.sendFullState(socket.id, snapshot(), simLoop.getTick());
  for (const record of conversations.getActiveConversations()) {
    socket.emit('message', { type: 'conversation_start', data: { id: record.id, participants: record.participants, location: record.location }, tick: record.startTick, timestamp: Date.now() } satisfies ServerMessage);
    for (const line of record.messages) socket.emit('message', { type: 'conversation_message', data: { conversationId: record.id, speaker: line.speaker, content: line.content, tone: line.tone }, tick: line.tick, timestamp: Date.now() } satisfies ServerMessage);
  }
  socket.on('message', (message: unknown) => {
    if (!acceptingPlayers) return;
    if (!message || typeof message !== 'object') return;
    const { type: requestedType, data } = message as { type?: string; data?: { speed?: number; kind?: string; agentId?: string; target?: string; takeover?: boolean } };
    const type = requestedType === 'toggle_pause' ? (simLoop.isRunning() ? 'pause' : 'resume') : requestedType;
    if (type === 'play_as' && typeof data?.agentId === 'string') {
      const requested = data.agentId === 'neo' && sandbox.state.neoLife?.journey ? sandbox.state.neoLife.journey.actor : data.agentId;
      const result = players.possess(socket.id, requested, simLoop.getTick(), data.takeover === true);
      if (result.agentId === 'neo') sandbox.life.begin(world.agents.get('neo')!, simLoop.getTick());
      // A paused native retry has no simulation tick to save its revived actor and story checkpoint.
      if (result.agentId && !simLoop.isRunning()) void saveWorld().catch(error => console.error('[Save] Failed:', error));
      const delta = sync.calculateDelta(world.agents);
      // A new page cannot inherit the global delta baseline from the previous owner.
      if (result.agentId) delta.agents[result.agentId] = structuredClone(world.agents.get(result.agentId)!);
      sockets.broadcastDelta({ ...delta, timeOfDay: world.timeOfDay, simulation: simulationState(), sandbox: sandbox.state }, simLoop.getTick(),
        result.agentId ? { socketId: socket.id, state: { agentId: result.agentId } } : undefined);
      if (!result.agentId) socket.emit('message', { type: 'player_state', data: result, tick: simLoop.getTick(), timestamp: Date.now() });
      return;
    }
    if (type === 'leave_character') {
      players.release(socket.id, simLoop.getTick());
      sockets.broadcastDelta(sync.calculateDelta(world.agents), simLoop.getTick(), { socketId: socket.id, state: { agentId: null } });
      return;
    }
    if (type === 'player_input') { players.receiveInput(socket.id, data); return; }
    const pausedRetry = !simLoop.isRunning() && type === 'sandbox_action' && data?.kind === 'life' && data.target === 'film:retry';
    if ((type === 'sandbox_action' || type === 'player_action') && !simLoop.isRunning() && !pausedRetry) {
      socket.emit('message', { type: 'notification', data: { message: '世界已暂停，请先继续时间。', level: 'info' }, tick: simLoop.getTick(), timestamp: Date.now() });
      return;
    }
    if (type === 'sandbox_action' && typeof data?.kind === 'string' && (simLoop.isRunning() || pausedRetry)) {
      const text = players.sandboxAction(socket.id, { kind: data.kind as SandboxCommand['kind'], target: typeof data.target === 'string' ? data.target : undefined }, simLoop.getTick());
      if (text) socket.emit('message', { type: 'notification', data: { message: pausedRetry ? `${text} 世界仍暂停，点击 ▶ 继续时间。` : text, level: 'info' }, tick: simLoop.getTick(), timestamp: Date.now() });
      // No simulation tick will autosave this recovery until the player resumes.
      if (pausedRetry) void saveWorld().catch(error => console.error('[Save] Failed:', error));
      sockets.broadcastDelta({ ...sync.calculateDelta(world.agents), sandbox: sandbox.state, timeOfDay: world.timeOfDay, simulation: simulationState() }, simLoop.getTick());
      return;
    }
    if (type === 'player_action' && typeof data?.kind === 'string' && simLoop.isRunning()) {
      const hotel = sandbox.life.film.openingHotel.state, reloadAt = hotel?.reloadAt;
      const text = players.act(socket.id, data.kind, simLoop.getTick());
      if (text) socket.emit('message', { type: 'notification', data: { message: text, level: 'info' }, tick: simLoop.getTick(), timestamp: Date.now() });
      if (reloadAt === undefined && hotel?.reloadAt !== undefined) {
        sockets.broadcastDelta({ ...sync.calculateDelta(world.agents), sandbox: sandbox.state }, simLoop.getTick());
      }
      return;
    }
    if (type === 'request_full_state') {
      sockets.sendFullState(socket.id, snapshot(), simLoop.getTick());
      return;
    }
    // Freeze input before saving or releasing the player in this same event turn.
    if (type === 'pause') { simLoop.stop(); players.step(0, false, simLoop.getTick()); }
    else if (type === 'resume') { simLoop.start(); players.setRunning(true); }
    else if (type === 'set_speed') {
      if (![0.5, 1, 2, 4, 8].includes(data?.speed ?? 0)) return;
      speed = data!.speed!;
      simLoop.setTickRate(config.simulation.tickRateMs / speed / players.timeScale());
    } else if (type === 'intervene') {
      if (!simLoop.isRunning()) return;
      // A bounded, explicit observer action; the resulting event is recorded with its origin.
      if (data?.kind === 'anomaly') dynamics.anomaly(simLoop.getTick());
      else if (data?.kind === 'ceasefire') {
        story.setCeasefire(simLoop.getTick());
        for (const agent of world.agents.values()) {
          if (agent.mind) agent.mind.stress = Math.max(0, agent.mind.stress - 35);
          if (agent.currentAction?.type === 'attack') {
            agent.currentAction = null;
            agent.targetPosition = null;
            agent.currentPath = [];
            agent.velocity = { x: 0, y: 0, z: 0 };
          }
        }
        dynamics.record({ type: 'ceasefire', title: '短暂的停火窗口', description: '观察者向双方广播了停火信号。', cause: '观察者干预',
          consequence: '接下来 180 个模拟刻暂停主动攻击，人物仍可移动、交谈与恢复。', involvedAgents: [], location: 'times_square', tick: simLoop.getTick(), importance: 8 });
      } else return;
    } else return;
    if (type === 'pause' || type === 'resume' || type === 'set_speed') void saveWorld().catch(error => console.error('[Save] Failed:', error));
    sockets.broadcastDelta({ ...sync.calculateDelta(world.agents), sandbox: sandbox.state, timeOfDay: world.timeOfDay, simulation: simulationState() }, simLoop.getTick());
  });
  socket.on('disconnect', () => players.release(socket.id, simLoop.getTick()));
});

let previousTimeScale = 1;
let lastPlayerStep = Date.now();
const playerTimer = setInterval(() => {
  const now = Date.now();
  if (!acceptingPlayers) { lastPlayerStep = now; return; }
  const journey = sandbox.life.film.state;
  const scene = journey?.scene, step = journey?.step, actor = journey?.actor;
  const contactPhase = journey?.contact?.phase;
  const hotelGlass = openingHotelGlassBroken(journey?.openingHotel), hotelLanded = openingHotelLanded(journey?.openingHotel);
  const hotelDoor = openingHotelDoorHit(journey?.openingHotel), hotelBreach = journey?.openingHotel?.breachYaw !== undefined;
  const hotelPickup = journey?.openingHotel?.pickup;
  const hotelCall = journey?.openingHotel?.phase === 'answering' ? journey.openingHotel.elapsed : undefined, hotelText = journey?.lastText;
  const hotelTrace = openingHotelTraceTime(journey?.openingHotel);
  const roofPhase = journey?.openingRoof?.phase;
  const phoneImpact = journey?.openingPhone?.impactElapsed;
  const phoneRemaining = journey?.openingPhone?.remaining, phoneAnswer = journey?.openingPhone?.answer?.elapsed;
  const phoneHit = journey?.openingPhone?.hit?.elapsed;
  const phoneAftermath = journey?.openingPhone?.aftermath?.elapsed, phoneText = journey?.lastText;
  players.step(Math.min(0.1, (now - lastPlayerStep) / 1000), simLoop.isRunning(), simLoop.getTick(), now);
  lastPlayerStep = now;
  const scale = players.timeScale();
  if (scale !== previousTimeScale) {
    previousTimeScale = scale;
    simLoop.setTickRate(config.simulation.tickRateMs / speed / scale);
    sockets.broadcastDelta({ agents: {}, dirtyChunks: {}, events: [], simulation: simulationState() }, simLoop.getTick());
  }
  const current = sandbox.life.film.state;
  const hotelAnswer = current?.openingHotel?.phase === 'answering' ? current.openingHotel.elapsed : undefined;
  if (current?.scene === 'm1_phone_escape' && !current.visiting && (current.openingPhone?.impactElapsed !== phoneImpact
    || current.openingPhone?.remaining !== phoneRemaining || current.openingPhone?.answer?.elapsed !== phoneAnswer || current.openingPhone?.hit?.elapsed !== phoneHit
    || current.openingPhone?.aftermath?.elapsed !== phoneAftermath || current.openingPhone?.phase === 'done' && current.lastText !== phoneText)) {
    sockets.broadcastDelta({ ...sync.calculateDelta(world.agents), sandbox: sandbox.state }, simLoop.getTick());
    return;
  }
  if (current?.scene !== scene || current?.step !== step || current?.actor !== actor
    || current?.scene === 'm1_wake_up' && !current.visiting && current.contact?.chairMotion === 'seated' && current.contact.phase !== contactPhase
    || current?.scene === 'm1_roofs' && !current.visiting && current.openingRoof?.phase !== roofPhase
    || current?.scene === 'm1_room303' && !current.visiting && (openingHotelGlassBroken(current.openingHotel) !== hotelGlass || openingHotelLanded(current.openingHotel) !== hotelLanded
      || hotelTrace !== undefined && (openingHotelTraceTime(current.openingHotel) === undefined || current.lastText !== hotelText)
      || openingHotelDoorHit(current.openingHotel) !== hotelDoor || (current.openingHotel?.breachYaw !== undefined) !== hotelBreach
      || openingHotelPhoneHeld(hotelAnswer) !== openingHotelPhoneHeld(hotelCall) || hotelAnswer !== undefined && current.lastText !== hotelText
      || Boolean(current.openingHotel?.pickup) !== Boolean(hotelPickup))) {
    // Publish a story boundary with its poses; the next slow simulation tick may never run after a pause.
    sockets.broadcastDelta({ ...sync.calculateDelta(world.agents), sandbox: sandbox.state, timeOfDay: world.timeOfDay, simulation: simulationState() }, simLoop.getTick());
    return;
  }
  if (primaryActive(current) && (world.agents.get(current!.actor)?.controller || simLoop.isRunning())) {
    const crew = [...world.agents.entries()].filter(([id]) => id === current!.actor || id === 'ghost');
    sockets.broadcastDelta({ agents: Object.fromEntries(crew), dirtyChunks: {}, events: [], sandbox: sandbox.state }, simLoop.getTick());
    return;
  }
  if (current?.scene === 'm1_dejavu' && !current.visiting && (world.agents.get(current.actor)?.controller || simLoop.isRunning())) {
    const crew = [...world.agents.entries()].filter(([id]) => id === current.actor || ['neo', 'morpheus', 'switch', 'apoc', 'trinity', 'cypher', 'mouse'].includes(id));
    sockets.broadcastDelta({ agents: Object.fromEntries(crew), dirtyChunks: {}, events: [], sandbox: sandbox.state }, simLoop.getTick()); return;
  }
  if (current?.scene === 'm1_bathroom' && !current.visiting && current.betrayal?.fight && (world.agents.get(current.actor)?.controller || simLoop.isRunning())) {
    const crew = [...world.agents.entries()].filter(([id]) => ['morpheus', 'smith', 'neo', 'trinity', 'apoc', 'switch', 'cypher'].includes(id));
    sockets.broadcastDelta({ agents: Object.fromEntries(crew), dirtyChunks: {}, events: [], sandbox: sandbox.state }, simLoop.getTick()); return;
  }
  if (current && ['m3_family', 'm3_trainman'].includes(current.scene) && !current.visiting && (world.agents.get(current.actor)?.controller || simLoop.isRunning())) {
    const crew = [...world.agents.entries()].filter(([id]) => ['neo', 'rama_kandra', 'kamala', 'sati', 'trainman'].includes(id));
    sockets.broadcastDelta({ agents: Object.fromEntries(crew), dirtyChunks: {}, events: [], sandbox: sandbox.state }, simLoop.getTick());
    return;
  }
  if (current?.scene === 'm3_oracle_request' && !current.visiting && (world.agents.get(current.actor)?.controller || simLoop.isRunning())) {
    const crew = [...world.agents.entries()].filter(([id]) => ['trinity', 'oracle', 'morpheus', 'seraph'].includes(id));
    sockets.broadcastDelta({ agents: Object.fromEntries(crew), dirtyChunks: {}, events: [], sandbox: sandbox.state }, simLoop.getTick()); return;
  }
  if (current?.scene === 'm3_trainman_chase' && !current.visiting && (world.agents.get(current.actor)?.controller || simLoop.isRunning())) {
    const crew = [...world.agents.entries()].filter(([id]) => ['seraph', 'trinity', 'morpheus', 'trainman'].includes(id));
    sockets.broadcastDelta({ agents: Object.fromEntries(crew), dirtyChunks: {}, events: [], sandbox: sandbox.state }, simLoop.getTick()); return;
  }
  if (current?.scene === 'm3_hammer_tunnels' && !current.visiting && !current.hammer && (world.agents.get(current.actor)?.controller || simLoop.isRunning())) {
    const crew = [...world.agents.entries()].filter(([id]) => ['niobe', 'ghost', 'morpheus', 'roland'].includes(id));
    sockets.broadcastDelta({ agents: Object.fromEntries(crew), dirtyChunks: {}, events: [], sandbox: sandbox.state }, simLoop.getTick()); return;
  }
  if (current && ['m3_diggers', 'm3_upper_digger'].includes(current.scene) && !current.visiting && (world.agents.get(current.actor)?.controller || simLoop.isRunning())) {
    const crew = [...world.agents.entries()].filter(([id]) => ['charra', 'zee'].includes(id));
    sockets.broadcastDelta({ agents: Object.fromEntries(crew), dirtyChunks: {}, events: [], sandbox: sandbox.state }, simLoop.getTick()); return;
  }
  if (current?.scene === 'm3_gate' && !current.visiting && (world.agents.get(current.actor)?.controller || simLoop.isRunning())) {
    const crew = [...world.agents.entries()].filter(([id]) => ['kid', 'zee'].includes(id));
    sockets.broadcastDelta({ agents: Object.fromEntries(crew), dirtyChunks: {}, events: [], sandbox: sandbox.state }, simLoop.getTick()); return;
  }
  if (current && ['m3_dock_evacuation', 'm3_shaft_seal'].includes(current.scene) && !current.visiting && (world.agents.get(current.actor)?.controller || simLoop.isRunning())) {
    const cast = current.scene === 'm3_shaft_seal' ? ['citizen_15', 'citizen_16', 'lock'] : ['kid', 'colt'];
    const crew = [...world.agents.entries()].filter(([id]) => cast.includes(id));
    sockets.broadcastDelta({ agents: Object.fromEntries(crew), dirtyChunks: {}, events: [], sandbox: sandbox.state }, simLoop.getTick()); return;
  }
  if (templeDefenseActive(current) && (world.agents.get(current!.actor)?.controller || simLoop.isRunning())) {
    const crew = [...world.agents.entries()].filter(([id]) => TEMPLE_DEFENSE.cast.some(role => role === id));
    sockets.broadcastDelta({ agents: Object.fromEntries(crew), dirtyChunks: {}, events: [], sandbox: sandbox.state }, simLoop.getTick()); return;
  }
  if (seraphDoorActive(current) && (world.agents.get(current!.actor)?.controller || simLoop.isRunning())) {
    const crew = [...world.agents.entries()].filter(([id]) => SERAPH_DOOR_ROLES.some(role => role === id));
    sockets.broadcastDelta({ agents: Object.fromEntries(crew), dirtyChunks: {}, events: [], sandbox: sandbox.state }, simLoop.getTick()); return;
  }
  if (zionMessageActive(current) && (world.agents.get(current!.actor)?.controller || simLoop.isRunning())) {
    const crew = [...world.agents.entries()].filter(([id]) => ZION_MESSAGE_ROLES.some(role => role === id));
    sockets.broadcastDelta({ agents: Object.fromEntries(crew), dirtyChunks: {}, events: [], sandbox: sandbox.state }, simLoop.getTick()); return;
  }
  if (current?.scene === 'm2_library' && !current.visiting && current.keymaker && (world.agents.get(current.actor)?.controller || simLoop.isRunning())) {
    const crew = [...world.agents.entries()].filter(([id]) => id === current.actor || id === 'keymaker' || id === 'persephone' && Boolean(current.bookDoor));
    sockets.broadcastDelta({ agents: Object.fromEntries(crew), dirtyChunks: {}, events: [], sandbox: sandbox.state }, simLoop.getTick()); return;
  }
  const roofPursuit = current?.scene === 'm1_roofs' && !current.visiting;
  const hotelPursuit = roofPursuit || current?.scene === 'm1_room303' && !current.visiting;
  const controlled = [...world.agents.entries()].filter(([, agent]) => agent.controller
    || hotelPursuit && agent.currentAction?.parameters.hotelPursuit || roofPursuit && agent.currentAction?.parameters.filmPursuit
    || agent.currentAction?.parameters.workday && sandbox.life.film.state?.scene === 'm1_boss' || agent.currentAction?.parameters.hotelGuide && sandbox.life.film.state?.hotel || agent.currentAction?.parameters.welcome && sandbox.life.film.state?.scene === 'm1_pills' || agent.currentAction?.parameters.meeting && ['m1_bridge', 'm1_bug'].includes(sandbox.life.film.state?.scene ?? '') || agent.currentAction?.parameters.pills && sandbox.life.film.state?.scene === 'm1_pills' || agent.currentAction?.parameters.interrogation && sandbox.life.film.state?.scene === 'm1_interrogation' || (sandbox.life.film.state?.ride?.phase === 'riding' || sandbox.life.film.state?.hammer?.phase === 'riding' || sandbox.life.film.state?.logos?.phase === 'riding') && agent.currentAction?.parameters.passenger || current?.scene === 'm2_trucks' && !current.visiting && current.trucks?.phase === 'rescue' && agent.currentAction?.parameters.truckRescue || (current?.scene === 'm3_rain' || current?.scene === 'm3_surrender') && !current.visiting && ['neo', 'smith'].includes(agent.id) && agent.currentAction?.parameters.smithFinale);
  if (controlled.length || simLoop.isRunning()) sockets.broadcastDelta({ agents: Object.fromEntries(controlled), dirtyChunks: {}, events: [], traffic: sandbox.state.traffic }, simLoop.getTick());
}, 50);

async function main(): Promise<void> {
  relationships.initialize();
  manager.initializeAllAgents();
  if (!cloudSave) await memory.loadAll();
  let checkpoint = await checkpoints.load();
  const listen = () => httpServer.listen(config.server.port, config.server.host, () => console.log(`[Auto Matrix] ${world.agents.size} residents · ${llm.enabled ? 'model-enhanced' : 'local simulation'} · http://localhost:${config.server.port}`));
  if (cloudSave) {
    // Validate storage first, then let Render retire the old instance. No game
    // snapshot or inputs are served until its final save has been acquired.
    listen();
    console.log('[Save] Waiting for cloud checkpoint handover');
    while (!await cloudSave.acquire()) await new Promise(resolve => setTimeout(resolve, 1000));
    checkpoint = await checkpoints.load();
    console.log('[Save] Cloud checkpoint acquired');
  }
  if (cloudSave) memory.restoreCheckpoint(checkpoint?.memories ?? {});
  if (checkpoint) {
    conversations.restore(checkpoint.conversations);
    for (const [id, saved] of Object.entries(checkpoint.agents)) {
      const agent = manager.getAgent(id);
      if (!agent) continue;
      Object.assign(agent.state, saved);
      delete agent.state.controller;
      const journey = checkpoint.sandbox?.neoLife?.journey;
      const savedCrouch = checkpoint.simulation?.running === false && savedOfficeCrouchAction(journey, agent.state);
      if (savedCrouch) agent.state.velocity = { x: 0, y: 0, z: 0 };
      const farewell = agent.state.currentAction?.parameters.farewell as FarewellGesture | undefined;
      const savedFarewell = checkpoint.simulation?.running === false && id === 'neo'
        && journey?.completed.includes('m3_farewell') && agent.state.currentLocation === 'film_logos_wreck'
        && agent.state.currentAction?.type === 'idle' && agent.state.currentAction.duration === 1
        && agent.state.currentAction.parameters.resolved === true && agent.state.currentAction.parameters.crouching === true
        && farewell?.role === 'neo' && farewell.phase === 'still'
        && farewell.elapsed === 0 && farewell.total >= FAREWELL.minimumSeconds;
      const savedPerformanceAction = savedCrouch || savedFarewell || savedClubIdle(journey, agent.state)
        || savedMorningIdle(journey, agent.state) || savedWakeCallIdle(journey, agent.state) || savedMetacortexLiftIdle(checkpoint.sandbox?.neoLife, agent.state)
        || checkpoint.simulation?.running === false && (savedChateauAction(journey, agent.state) || savedMountainAction(journey, agent.state))
        || checkpoint.simulation?.running === false && savedBookDoorAction(journey, agent.state)
        || checkpoint.simulation?.running === false && savedSeraphDoorAction(journey, agent.state)
        || checkpoint.simulation?.running === false && savedPersephoneAction(journey, agent.state)
        || checkpoint.simulation?.running === false && savedZionMessageAction(journey, agent.state)
        || journey && journey.actor === id && (pillLocked(journey) && agent.state.currentAction?.parameters.pills
        || interrogationLocked(journey) && agent.state.currentAction?.parameters.interrogation
        || meetingLocked(journey) && agent.state.currentAction?.parameters.meeting
        || truthLocked(journey) && agent.state.currentAction?.parameters.truth
        || lafayetteKnocking(journey) && agent.state.currentAction?.parameters.knock !== undefined
        || lafayetteWelcomeLocked(journey) && agent.state.currentAction?.parameters.welcome
        || savedAwakeningIdle(journey, agent.state.currentAction)
        || checkpoint.simulation?.running === false && savedOraclePropAction(journey, agent.state)
        || checkpoint.simulation?.running === false && savedEngineeringAction(journey, agent.state)
        || workdayLocked(journey) && savedWorkdayIdle(journey.workday, agent.state.currentAction)
        || savedApartmentIdle(journey, agent.state.currentAction, id)
        || heldPhone(journey) && agent.state.currentAction?.type === 'idle' && agent.state.currentAction.parameters.phone
        || windowOpening(journey) && agent.state.currentAction?.parameters.window !== undefined
        || windowCrossing(journey) && agent.state.currentAction?.parameters.crossing !== undefined
        || checkpoint.simulation?.running === false && savedOfficeCustodyAction(journey, agent.state)
        || savedFilmCombatAction(journey, agent.state.currentAction, checkpoint.simulation?.running === false)
        || journey.scene === 'm2_garage' && !journey.visiting && journey.garage?.phase === 'riding'
          && savedGarageDriveTick(agent.state.currentAction) !== undefined
        || freewayPickupActive(journey) && agent.state.currentAction?.type === 'idle' && agent.state.currentAction.parameters.freewayPickup
        || savedBurlyFailedIdle(journey, agent.state.currentAction)
        || checkpoint.simulation?.running === false && savedBurlyReadyIdle(journey, agent.state.currentAction)
        || journey.scene === 'm1_ledge' && !journey.visiting && journey.step === 1 && journey.office?.climbed !== undefined && agent.state.currentAction?.parameters.climbing
        || journey.scene === 'm1_room303' && !journey.visiting && ['breach', 'dive', 'ladder_ready', 'climbing'].includes(journey.openingHotel?.phase ?? '')
          && (agent.state.currentAction?.parameters.hotel303 || agent.state.currentAction?.parameters.climbing));
      if (agent.state.currentAction?.type === 'talk_to' && !checkpoint.conversations || agent.state.currentAction?.parameters.player && !savedPerformanceAction) {
        const airborne = agent.state.currentAction?.parameters.player === true && airbornePlayer(agent.state, checkpoint.sandbox?.structures);
        agent.state.currentAction = null; agent.state.targetPosition = null; agent.state.currentPath = [];
        if (!airborne) agent.state.velocity = { x: 0, y: 0, z: 0 };
      }
    }
    simLoop.restoreTick(checkpoint.tick);
    world.simulationTick = checkpoint.tick;
    world.timeOfDay = checkpoint.timeOfDay ?? (21000 + checkpoint.tick * 12) % 24000;
    world.day = checkpoint.day ?? Math.floor((21000 + checkpoint.tick * 12) / 24000) + 1;
    world.globalEvents = checkpoint.events.slice(-100);
    if (checkpoint.sandbox) sandbox.restore(checkpoint.sandbox);
    relationships.restore(checkpoint.relationships);
    speed = checkpoint.simulation?.speed ?? 1;
    story.restorePhase(checkpoint.phase);
    world.setPhase(checkpoint.phase);
    console.log(`[Auto Matrix] Restored world at tick ${checkpoint.tick}`);
  }
  // Publish the initial street geometry before a paused snapshot or save can race the player timer.
  if (!sandbox.state.traffic) sandbox.traffic.restore();
  evolution.evaluate(simLoop.getTick(), [...world.agents.values()], world.globalEvents);
  players.setRunning(checkpoint?.simulation?.running !== false);
  worldReady = true;
  if (cloudSave) {
    // Publish the initial POST before accepting players if this is a new world.
    await saveWorld(checkpoint?.simulation?.running !== false);
    cloudSaveTimer = setInterval(() => { void saveWorld().catch(error => console.error('[Save] Failed:', error)); }, 15000);
  }
  simLoop.setTickRate(config.simulation.tickRateMs / speed);
  if (checkpoint?.simulation?.running !== false) simLoop.start();
  acceptingPlayers = true;
  signalReady!();
  if (!cloudSave) listen();
}

for (const signal of ['SIGINT', 'SIGTERM'] as const) process.once(signal, () => {
  const running = simLoop.isRunning();
  simLoop.stop();
  clearInterval(playerTimer);
  clearInterval(cloudSaveTimer);
  const saving = saveWorld(running);
  worldReady = acceptingPlayers = false;
  void saving.then(() => cloudSave?.release()).catch(error => console.error('[Save] Failed:', error)).finally(() => { sockets.getIO().close(); httpServer.close(); process.exit(0); });
});
main().catch(error => { clearInterval(playerTimer); clearInterval(cloudSaveTimer); console.error(error); sockets.getIO().close(); httpServer.close(); process.exitCode = 1; });
