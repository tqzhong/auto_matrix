import { OPENING_ESCAPE, WELLS_AFTERMATH, bookDoorLocked, savedApartmentIdle } from '@auto_matrix/shared';
import { AMBUSH_DOFF, metacortexLiftLocked, lafayetteKnocking, lafayetteWelcomeLocked } from '@auto_matrix/shared';
import { OFFICE_CUSTODY, PLAYER_WALK_SPEED, officeCustodyActive, windowOpening, windowCrossing } from '@auto_matrix/shared';
import { redDressCrowdStep } from '@auto_matrix/shared';
import { RELOADED, HEL_COATCHECK, type CatchGesture } from '@auto_matrix/shared';
import { LOCATIONS, heldPhone, pillLocked, lobbyLocked, governmentLocked, airRescueLocked, filmSetAt, FILM_SETS, FILM_CAST, NEO_CAST, neoSkillUnlocked, insideLifeRoom, MELEE_COMBO, COMBO_WINDOW, DOJO_BODY_CLEARANCE, rescueLoadout, rescueLocked, COMBAT_SKILLS, playerSkills, dodgeDirection, combatDisplace, groundHeight, meleeReach, distance, locationEntrance, playerBlocked, stepPlayer, type AgentState, type PlayerInput, type SandboxCommand, type SkillCast, type Vector3, type CombatSkillId, type WorldStructure } from '@auto_matrix/shared';
import type { SandboxSystem } from './SandboxSystem.js';
import type { WorldState } from '../world/WorldState.js';
import type { ConversationEngine } from '../agents/ConversationEngine.js';
import type { ActionExecutor } from '../agents/ActionExecutor.js';
import type { WorldDynamics } from '../story/WorldDynamics.js';
import { savedMetacortexLiftIdle } from '../story/NeoLifeSystem.js';
import { savedClubIdle, savedMorningIdle, savedWakeCallIdle } from '../story/FilmStorySystem.js';
import { INTERROGATION_CAST, interrogationLocked } from '@auto_matrix/shared';
import { MEETING_CAST, meetingLocked } from '@auto_matrix/shared';
import { SENTINEL_CAST, sentinelActive } from '@auto_matrix/shared';
import { INTERLUDE_CAST, interludeKind, interludeLocked } from '@auto_matrix/shared';
import { deusPactLocked, smithFinaleLocked } from '@auto_matrix/shared';
import { wellsClearPosition } from '@auto_matrix/shared';
import { CONSTRUCT, DESERT_REVEAL, filmPosition, mirrorTime, awakeningLocked, awakeningPose, type ConstructGesture, type FilmJourney, type OracleDepartureGesture } from '@auto_matrix/shared';
import { zionTempleSpeechActive } from '@auto_matrix/shared';
import type { TruckRoad } from '@auto_matrix/shared';

interface PlayerSession {
  agentId: string;
  input: PlayerInput;
  lastInput: number;
  logosFocusHeld?: boolean;
  vy: number;
  planar: { x: number; z: number };
  lastAttack: number;
  lastShot?: number;
  combo: number;
  strike?: { age: number; resolved: boolean };
  impulse?: { direction: Vector3; remaining: number; speed: number; strike: boolean };
  palm?: { remaining: number; yaw: number };
  stagger: number;
  dockEvacuationRetryYaw?: number;
}
const idleInput = (): PlayerInput => ({ x: 0, z: 0, yaw: 0, pitch: 0, sprint: false, jump: false, sequence: 0 });

export function airbornePlayer(agent: AgentState, structures: WorldStructure[] = []): boolean {
  return agent.status === 'alive' && (agent.velocity.y > 0 || agent.position.y > groundHeight(agent.position, agent.isInMatrix, structures) + .1);
}

export function savedFilmCombatAction(journey: FilmJourney, action: AgentState['currentAction'], paused: boolean): boolean {
  if (journey.visiting || !action) return false;
  if (paused && journey.scene === 'm2_trucks' && journey.trucks?.phase === 'duel' && journey.trucks.road) {
    const road = journey.trucks.road;
    const pose = action.parameters.truckRoad as (TruckRoad & { role: string }) | undefined;
    return action.parameters.resolved === true && pose?.role === journey.actor
      && pose.phase === road.phase && pose.elapsed === road.elapsed;
  }
  return Boolean((action.type === 'idle' || paused && action.type === 'move_to')
    && (journey.matrixEscape && action.parameters.matrixEscape || journey.theOne && action.parameters.theOne));
}

function savedCatchPose(journey: FilmJourney | undefined, agent: AgentState): boolean {
  const encounter = journey?.catch, action = agent.currentAction;
  const pose = action?.parameters.catch as CatchGesture | undefined;
  return Boolean(journey?.scene === 'm2_catch' && !journey.visiting && journey.actor === agent.id && agent.status === 'alive'
    && encounter && encounter.phase !== 'done' && action?.type === 'idle' && action.duration === 1e9 && action.parameters.resolved === true
    && pose?.role === agent.id && pose.phase === encounter.phase && pose.attempt === encounter.attempt && pose.elapsed === encounter.elapsed);
}

export function savedAwakeningIdle(journey: FilmJourney, action: AgentState['currentAction']): boolean {
  const construct = action?.parameters.construct as ConstructGesture | undefined;
  return Boolean(awakeningLocked(journey)
    && action?.type === 'idle' && action.parameters.player === true && action.parameters.resolved === true
    && (journey.scene === 'm1_construct' && journey.constructArrival
      ? construct?.role === 'neo' && construct.phase === journey.constructArrival.phase && construct.elapsed === journey.constructArrival.elapsed
      : action.parameters.filmPose === awakeningPose(journey.awakening).pose
        && (journey.awakening?.kind !== 'mirror' || action.parameters.mirrorBeat === mirrorTime(journey.awakening))));
}

export function savedOfficeCustodyAction(journey: FilmJourney | undefined, agent: AgentState): boolean {
  const action = agent.currentAction;
  return Boolean(officeCustodyActive(journey) && journey?.actor === agent.id
    && (action?.type === 'idle' || action?.type === 'move_to') && action.parameters.officeCustody);
}

export function savedOfficeCrouchAction(journey: FilmJourney | undefined, agent: AgentState): boolean {
  const action = agent.currentAction;
  return Boolean(journey?.scene === 'm1_office_escape' && journey.actor === agent.id && !journey.visiting && !journey.office?.outcome
    && !windowOpening(journey) && !windowCrossing(journey) && agent.status === 'alive' && (action?.type === 'idle' || action?.type === 'move_to')
    && action.parameters.player === true && action.parameters.resolved === true && action.parameters.crouching === true);
}

export function savedOraclePropAction(journey: FilmJourney | undefined, agent: AgentState): boolean {
  const action = agent.currentAction, departure = journey?.oracle?.departure;
  const gesture = action?.parameters.oracleDeparture as OracleDepartureGesture | undefined;
  return Boolean(journey && journey.actor === agent.id && !journey.visiting
    && (action?.type === 'idle' || action?.type === 'move_to') && action.parameters.player === true && action.parameters.resolved === true
    && (journey.scene === 'm1_spoon' && journey.oracle?.spoonLesson?.phase === 'done' && journey.oracle.spoon !== undefined
      && action.parameters.spoon === journey.oracle.spoon
      || journey.scene === 'm1_oracle' && journey.oracle?.consultation?.phase === 'done' && departure && gesture?.role === 'neo'
        && gesture.phase === departure.phase && gesture.elapsed === departure.elapsed && gesture.rise === departure.rise));
}

export class PlayerController {
  private running = true;
  private sessions = new Map<string, PlayerSession>();
  private owners = new Map<string, string>();
  onStoryRole?: (socketId: string, agentId: string, tick: number) => void;
  onSkill?: (cast: SkillCast, tick: number) => void;
  onReplaced?: (socketId: string, tick: number) => void;

  constructor(private world: WorldState, private conversations: ConversationEngine, private actions: ActionExecutor, private dynamics: WorldDynamics, private sandbox?: SandboxSystem) {
    if (sandbox) sandbox.life.film.handoff = (from, id, tick, newCycle) => {
      const owner = this.owners.get(from.id);
      return Boolean(owner && this.possess(owner, id, tick, false, newCycle).agentId === id);
    };
  }

  getAgent(socketId: string): AgentState | undefined {
    const session = this.sessions.get(socketId);
    return session ? this.world.agents.get(session.agentId) : undefined;
  }

  setRunning(running: boolean): void { this.running = running; }

  possess(socketId: string, id: string, tick: number, takeover = false, newCycle = false): { agentId?: string; error?: string } {
    const agent = this.world.agents.get(id);
    if (!agent) return { error: '没有找到这个角色。' };
    const message = this.sandbox?.life.film.state;
    if (id === 'persephone' && message?.scene === 'm2_library' && !message.visiting && bookDoorLocked(message.bookDoor)) return { error: 'Persephone 正在操作书墙；门道让开后可以接入。' };
    if (id === 'seraph' && message && !message.visiting && ['m2_seraph','m2_backdoors'].includes(message.scene) && message.seraphDoor && !['following','ready','done'].includes(message.seraphDoor.phase)) return { error: 'Seraph 正在开锁与推门；当前动作结束后可以接入。' };
    if (message?.scene === 'm2_oracle_message' && !message.visiting && message.actor !== id && message.zionMessage && !['waiting', 'offer', 'done'].includes(message.zionMessage.phase) && ['trinity', 'ballard', 'malachi'].includes(id)) return { error: '这个角色正在参与开门与磁盘交接；当前动作结束后可以接入。' };
    const hotel = this.sandbox?.life.film.state?.hotel;
    if ((id === 'trinity' || id === 'morpheus') && hotel && hotel.welcome?.phase !== 'done') return { error: id === 'trinity' ? 'Trinity 正在带路并参与迎接，离开相邻房间后可以接入。' : 'Morpheus 正在窗前等待并迎接 Neo，交谈结束后可以接入。' };
    if (MEETING_CAST.includes(id as typeof MEETING_CAST[number]) && this.sandbox?.life.film.state && meetingLocked(this.sandbox.life.film.state)) return { error: '这个角色正在参与接头检查，结束后可以接入。' };
    if (SENTINEL_CAST.includes(id as typeof SENTINEL_CAST[number]) && this.sandbox?.life.film.state && sentinelActive(this.sandbox.life.film.state) && this.sandbox.life.film.state.sentinel?.phase !== 'ready') return { error: '这个角色正在参与静默潜航，哨兵离开后可以接入。' };
    const interlude = this.sandbox?.life.film.state;
    if (interlude?.scene === 'm1_phone_escape' && !interlude.visiting && interlude.openingPhone?.phase === 'done'
      && agent.status === 'alive' && (WELLS_AFTERMATH.roles as readonly string[]).includes(id))
      return { error: '特工正在检查 Wells 街的电话亭，切到 Neo 后可以接入。' };
    if (id === 'morpheus' && interlude?.scene === 'm1_dejavu' && !interlude.visiting && interlude.ambushEscape?.doff
      && interlude.ambushEscape.doff.elapsed < AMBUSH_DOFF.duration) return { error: 'Morpheus 正在脱下外套，双袖退出后可以接入。' };
    if (interlude?.tvExit?.crosscut && !interlude.visiting && ['m1_tv_exit', 'm1_unplugged'].includes(interlude.scene) && id !== interlude.actor && ['neo', 'trinity', 'apoc', 'switch', 'cypher', 'tank', 'dozer'].includes(id)) return { error: '这个角色正在参与两世界的背叛与撤离，当前片段结束后可以接入。' };
    const interludeScene = interlude && interludeKind(interlude.scene);
    if (interlude && !interlude.visiting && ['m1_basement', 'm1_tv_exit'].includes(interlude.scene) && id !== interlude.actor && ['trinity', 'apoc', 'switch', 'cypher'].includes(id)) return { error: '这个角色正在参与旧楼撤离，抵达出口后可以接入。' };
    if (interlude && interludeScene && id !== interlude.actor && (INTERLUDE_CAST[interludeScene] as readonly string[]).includes(id) && interludeLocked(interlude)) return { error: '这个角色正在参与当前电影片段，表演结束后可以接入。' };
    const betrayalRoles = interlude?.betrayal?.kind === 'bathroom' ? ['neo', 'trinity', 'morpheus', 'smith', 'switch', 'apoc', ...(interlude.betrayal.sixth ? ['cypher'] : [])] : ['neo', 'trinity', 'tank', 'cypher', 'dozer', 'switch', 'apoc'];
    const betrayalActive = interlude?.betrayal && !['ready', 'failed', 'done'].includes(interlude.betrayal.phase);
    if (betrayalActive && id !== interlude.actor && betrayalRoles.includes(id)) return { error: '这个角色正在参与背叛片段，动作结束后可以接入。' };
    const rescueRoles = interlude?.scene === 'm1_rescue_decision' ? ['neo', 'trinity', 'tank'] : ['neo', 'trinity'];
    if (interlude && rescueLocked(interlude) && id !== interlude.actor && rescueRoles.includes(id)) return { error: '这个角色正在参与营救准备，动作结束后可以接入。' };
    const governmentRoles = interlude?.government?.kind === 'questioning' ? ['morpheus', 'smith', 'agent_brown', 'agent_jones'] : ['neo', 'trinity', 'agent_jones', 'citizen_11'];
    if (interlude && governmentLocked(interlude) && id !== interlude.actor && governmentRoles.includes(id)) return { error: '这个角色正在参与政府大楼营救片段，当前动作结束后可以接入。' };
    const airRoles = interlude?.airRescue?.kind === 'office' ? ['neo', 'trinity', 'morpheus', 'smith', 'agent_brown', 'agent_jones'] : ['neo', 'trinity', 'morpheus'];
    if (interlude && airRescueLocked(interlude) && id !== interlude.actor && airRoles.includes(id)) return { error: '这个角色正在参与直升机营救片段，当前动作结束后可以接入。' };
    const escapeRoles = interlude?.matrixEscape?.kind === 'subway' ? ['neo', 'smith', 'citizen_13'] : ['neo', 'smith', 'citizen_13', 'citizen_14'];
    if (interlude?.matrixEscape?.phase === 'crew_exit') escapeRoles.push(...interlude.matrixEscape.crewExit!.roles.slice(interlude.matrixEscape.crewExit!.index));
    if (interlude?.matrixEscape && !['failed', 'done'].includes(interlude.matrixEscape.phase) && id !== interlude.actor && escapeRoles.includes(id)) return { error: '这个角色正在参与地铁与街巷追逐片段，当前撤离结束后可以接入。' };
    if (interlude?.reloaded && !interlude.visiting && interlude.reloaded.phase !== 'done' && id !== interlude.actor && (RELOADED.cast as readonly string[]).includes(id)) return { error: '这个角色正在参与第二部的预感与升级特工片段，结束后可以接入。' };
    if (interlude?.scene === 'm2_catch' && !interlude.visiting && interlude.catch && interlude.catch.phase !== 'done' && id !== interlude.actor && ['trinity', 'agent_johnson'].includes(id)) return { error: '这个角色正在参与 Neo 的高空营救，片段结束后可以接入。' };
    if (interlude?.scene === 'm2_medical' && !interlude.visiting && this.sandbox?.life.film.step && ['neo', 'bane'].includes(id) && id !== interlude.actor) return { error: '这个角色正在 Hammer 医疗舱昏迷；等待剧情恢复后再接入。' };
    const theOneRoles = interlude?.theOne?.kind === 'death' ? ['neo', 'smith', 'agent_brown', 'trinity', 'morpheus', 'tank']
      : interlude?.theOne?.kind === 'return' ? ['neo', 'smith', 'agent_brown', 'agent_jones', 'trinity', 'morpheus', 'tank'] : ['neo'];
    if (interlude?.theOne && !['ready', 'failed', 'done'].includes(interlude.theOne.phase) && id !== interlude.actor && theOneRoles.includes(id)) return { error: '这个角色正在参与 Neo 的复苏与觉醒片段，当前演出结束后可以接入。' };
    if (interlude && lobbyLocked(interlude) && id !== interlude.actor && ['trinity', 'citizen_12'].includes(id)) return { error: '这个角色正在参与大厅安检片段，警戒启动后可以接入。' };
    if (INTERROGATION_CAST.includes(id as typeof INTERROGATION_CAST[number]) && this.sandbox?.life.film.state && interrogationLocked(this.sandbox.life.film.state)) return { error: '这个特工正在参与审讯，结束后可以接入。' };
    if (id === 'morpheus' && this.sandbox?.life.film.state && pillLocked(this.sandbox.life.film.state)) return { error: 'Morpheus 正在与 Neo 交谈递药，结束后可以接入。' };
    if (id === 'morpheus' && this.sandbox?.life.film.state?.mirrorGuide && !this.sandbox.life.film.state.mirrorGuide.done) return { error: 'Morpheus 正在带 Neo 前往追踪室。抵达后可以接入。' };
    const handoff = this.sandbox?.life.film.state;
    if (['morpheus', 'keymaker'].includes(id) && handoff?.scene === 'm2_freeway' && handoff.freewayHandoff && handoff.freewayHandoff.phase !== 'done') return { error: '这个角色正在行驶中的换乘，接应结束后可以接入。' };
    const pickup = this.sandbox?.life.film.state?.freewayPickup;
    if (id === 'keymaker' && this.sandbox?.life.film.state?.scene === 'm2_freeway' && pickup && !['ready', 'done'].includes(pickup.phase)) return { error: '钥匙匠正在运车卡车上与 Trinity 换乘，请等她完成护送。' };
    if (id === 'keymaker' && this.sandbox?.life.film.state?.ride?.phase === 'riding') return { error: '钥匙匠正在后座接受护送，抵达接应区后可以接入。' };
    if (['keymaker', 'morpheus', 'twin1', 'twin2'].includes(id) && this.sandbox?.life.film.state?.garage?.phase === 'riding') return { error: '这个角色正在车库追逐中，轿车冲出车库后可以接入。' };
    if (['morpheus', 'roland'].includes(id) && this.sandbox?.life.film.state?.hammer?.phase === 'riding') return { error: '这个角色正在 Hammer 舰桥协助 Niobe 驾驶，驶出管线后可以接入。' };
    if (['niobe', 'ghost'].includes(id) && interlude?.scene === 'm3_hammer_tunnels' && interlude.hammer?.gunnery
      && interlude.hammer.phase === 'riding' && id !== interlude.actor) return { error: '这个角色正在 Hammer 驾驶与炮位协作中，请从 J 手记交接。' };
    if (id === 'neo' && this.sandbox?.life.film.state?.logos?.phase === 'riding') return { error: 'Neo 正在 Logos 驾驶舱为 Trinity 指引航线，航行结束后可以接入。' };
    if (id === 'trinity' && this.sandbox?.life.film.state?.scene === 'm3_farewell') return { error: 'Trinity 正在 Logos 残骸中完成最后的告别，当前不能接管。' };
    if (id === 'deus_ex_machina' && this.sandbox?.life.film.state?.scene === 'm3_deus'
      && deusPactLocked(this.sandbox.life.film.state.deus)) return { error: '机器集体正在与 Neo 谈判并建立连接，当前动作结束后可以接入。' };
    if (id === 'smith' && ['m3_rain', 'm3_surrender'].includes(this.sandbox?.life.film.state?.scene ?? '')
      && smithFinaleLocked(this.sandbox?.life.film.state?.smithFinale)) return { error: 'Smith 正在与 Neo 进行最后交锋，当前节拍结束后可以接入。' };
    if (id === 'charra' && interlude?.scene === 'm3_upper_digger' && !interlude.visiting && !interlude.completed.includes(interlude.scene))
      return { error: 'Charra 正在梯子或狭窄管线上与 Zee 协作，当前不能接管。' };
    if (id === 'kid' && this.sandbox?.life.film.state?.dockGunnery?.phase === 'firing') return { error: 'Kid 正在船坞推送弹药车。掩护完成后可以接入。' };
    if (id === 'mifune' && interlude?.scene === 'm3_dock_battle' && !interlude.visiting && interlude.actor === 'kid' && interlude.step >= 1 && !interlude.completed.includes(interlude.scene))
      return { error: 'Mifune 正在参与船坞战与最后交接，当前不能接管。' };
    if (['keymaker', 'neo', 'agent_johnson'].includes(id) && ['collision', 'rescue'].includes(this.sandbox?.life.film.state?.trucks?.phase ?? '')) return { error: '这个角色正在卡车对撞接应中，抵达安全地点后可以接入。' };
    if (['trainman', 'rama_kandra', 'kamala', 'sati'].includes(id) && this.sandbox?.life.film.state?.scene === 'm3_trainman'
      && this.sandbox.life.film.state.mobil?.phase !== 'gone') return { error: '这个角色正在 Mobil Ave 的列车片段中，驶离后可以接入。' };
    if (id === 'trainman' && this.sandbox?.life.film.state?.scene === 'm3_trainman_chase'
      && this.sandbox.life.film.state.helChase?.phase !== 'escaped') return { error: 'Trainman 正在地铁追逐中，列车驶过后可以接入。' };
    if (['trinity', 'trainman'].includes(id) && this.sandbox?.life.film.state?.scene === 'm3_mobil_release'
      && this.sandbox.life.film.state.mobil?.phase !== 'stopped') return { error: '这个角色正在返程列车中，到站后可以接入。' };
    if (id === 'trinity' && interlude?.scene === 'm3_mobil_release' && ['exiting', 'approaching', 'embracing'].includes(interlude.mobil?.reunion?.phase ?? ''))
      return { error: 'Trinity 正在下车与 Neo 重逢，当前动作结束后可以接入。' };
    if (interlude?.scene === 'm3_bane' && !interlude.visiting && interlude.bane
      && (interlude.bane.phase !== 'ready' || interlude.bane.physical && interlude.bane.physical.intro !== 'waiting') && !interlude.completed.includes('m3_bane')
      && id !== interlude.actor && ['bane', 'trinity'].includes(id)) return { error: '这个角色正在参与 Logos 船上的剧情交手，片段结束后可以接入。' };
    if (this.sandbox?.state.threats.some(t => t.character === id)) return { error: '这个角色正在剧情交手，结束后可以接入。' };
    if (id === 'agent_johnson' && interlude?.scene === 'm2_trucks' && interlude.trucks?.weapons && interlude.trucks.phase === 'duel') return { error: 'Johnson 正在参与车顶枪刀交锋，结束后可以接入。' };
    if (this.sandbox?.life.film.custody.reserved(id)) return { error: '这个角色正在办公室拘捕与押送中，片段结束后可以接入。' };
    const restarting = newCycle && id === 'neo' && this.sandbox?.life.film.state?.finished;
    if (id === 'oracle' && agent.currentAction?.parameters.oracleRestored && !this.sandbox?.life.film.controls(agent))
      return { error: '先知刚从同化中恢复，仍躺在坑底；故事进入公园尾声后可以接入。' };
    if (!restarting && this.sandbox?.life.film.unavailable(id) && !this.sandbox.life.film.controls(agent)) return { error: '这个角色在本轮故事中已无法接入；新循环会恢复。' };
    const owner = this.owners.get(id);
    if (owner && owner !== socketId) {
      if (!takeover) return { error: '这个角色已在其他页面游玩。点击角色，在当前页面继续原有进度。' };
      this.release(socketId, tick);
      const session = this.sessions.get(owner)!;
      const airborne = airbornePlayer(agent, this.sandbox?.state.structures);
      session.input = { ...idleInput(), yaw: agent.rotation }; session.lastInput = Date.now();
      session.logosFocusHeld = false;
      if (!airborne) session.planar = { x: 0, z: 0 }; session.strike = undefined; session.impulse = undefined; session.palm = undefined;
      if (!this.sandbox?.life.film.truthFrame(agent, 0, tick) && !airborne) agent.velocity = { x: 0, y: session.vy, z: 0 };
      this.sessions.delete(owner); this.sessions.set(socketId, session); this.owners.set(id, socketId);
      this.onReplaced?.(owner, tick);
      if (agent.status === 'alive') return { agentId: id };
    } else if (owner === socketId && agent.status === 'alive') return { agentId: id };
    this.release(socketId, tick);
    this.conversations.interrupt(id, this.world.agents, tick);
    if (agent.status !== 'alive' && this.sandbox?.life.film.controls(agent)) {
      this.sandbox.life.film.command(agent, 'retry', tick);
    } else if (agent.status !== 'alive') {
      agent.status = 'alive'; agent.health = agent.maxHealth; agent.activeEffects = [];
      agent.currentLocation = agent.mind?.home ?? (agent.isInMatrix ? 'times_square' : 'nebuchadnezzar');
      agent.isInMatrix = LOCATIONS[agent.currentLocation]?.world !== 'real';
      agent.position = locationEntrance(agent.currentLocation);
      if (agent.mind) { agent.mind.energy = 85; agent.mind.stress = 10; }
      this.dynamics.record({ type: 'agent_spawn', title: `${agent.name} 的信号被重建`, description: '玩家选择重新接入这个角色，角色在归属地点恢复行动。',
        cause: '玩家重建角色', consequence: '生命恢复，既有记忆、关系与觉醒状态被保留。', involvedAgents: [id], location: agent.currentLocation,
        position: { ...agent.position }, tick, importance: 7 });
    }
    agent.controller = 'player';
    this.sandbox?.enter(agent);
    if (id === 'morpheus' && agent.currentLocation === 'film_real_desert' && agent.currentAction?.parameters.seated) {
      const chair = DESERT_REVEAL.morpheus, clearance = CONSTRUCT.chair.depth / 2 + 2.35;
      agent.position = filmPosition('film_real_desert', chair.x + Math.sin(chair.yaw) * clearance, chair.z + Math.cos(chair.yaw) * clearance);
    }
    const wells = agent.currentLocation === 'film_wells_phone';
    const restoredWells = wells && this.sandbox?.life.film.restorePhoneFrame(agent, tick);
    if (!restoredWells && !(agent.id === 'neo' && metacortexLiftLocked(this.sandbox?.state.neoLife?.lift)) && !this.sandbox?.life.film.performing(agent)
      && playerBlocked(agent.position, agent.isInMatrix, 1.1, this.sandbox?.state.structures)) {
      const clear = wells ? wellsClearPosition(agent.position, this.sandbox?.state.structures) : undefined;
      agent.position = clear ?? locationEntrance(agent.currentLocation);
    }
    const restoredPose = restoredWells || savedCatchPose(interlude, agent) || this.sandbox?.life.film.freewayPickup.frame(agent, {}, 0, tick)
      || interlude?.actor === id && savedApartmentIdle(interlude, agent.currentAction, id)
      || interlude?.actor === id && savedClubIdle(interlude, agent)
      || savedMorningIdle(interlude, agent) || savedWakeCallIdle(interlude, agent)
      || !this.running && (savedOfficeCustodyAction(this.sandbox?.life.film.state, agent) || savedOfficeCrouchAction(this.sandbox?.life.film.state, agent))
      || this.sandbox?.life.film.workdayFrame(agent, 0, tick)
      || this.sandbox?.life.film.openingHotel.restoreFrame(agent) || this.sandbox?.life.film.openingRoofFrame(agent, 0, tick)
      || !wells && this.sandbox?.life.film.restorePhoneFrame(agent, tick) || this.sandbox?.life.film.windowFrame(agent, 0, tick)
      || this.sandbox?.life.film.crossingFrame(agent, 0, tick) || this.sandbox?.life.film.climbFrame(agent, 0, 0, tick)
      || this.sandbox?.life.film.interrogationFrame(agent, 0, tick) || this.sandbox?.life.film.restoreBridgeCapture(agent, tick)
      || this.sandbox?.life.film.restoreMeetingFrame(agent, tick) || this.sandbox?.life.film.truthFrame(agent, 0, tick)
      || this.sandbox?.life.film.restoreBurlyPose(agent, tick) || this.sandbox?.life.film.mountainFrame(agent, idleInput(), 0, tick) || this.sandbox?.life.film.restoreChateauPose(agent, tick, !this.running) || this.sandbox?.life.film.engineering.frame(agent, 0, tick) || this.sandbox?.life.film.zionMessage.frame(agent, 0, tick) || this.sandbox?.life.film.bookDoor.frame(agent, 0, tick) || this.sandbox?.life.film.seraphDoor.frame(agent, 0, tick) || this.sandbox?.life.film.persephoneFrame(agent, 0, tick);
    const restoredGaragePose = this.sandbox?.life.film.restoreGaragePose(agent, tick);
    if (!restoredPose && !restoredGaragePose && !savedMetacortexLiftIdle(this.sandbox?.life.state, agent)
      && !(interlude && interlude.actor === agent.id && (pillLocked(interlude) && agent.currentAction?.parameters.pills
      || lafayetteKnocking(interlude) && agent.currentAction?.parameters.knock !== undefined
      || lafayetteWelcomeLocked(interlude) && agent.currentAction?.parameters.welcome
      || savedAwakeningIdle(interlude, agent.currentAction)
      || !this.running && savedOraclePropAction(interlude, agent)
      || interlude.scene === 'm3_neo_carried' && !interlude.visiting && agent.currentAction?.parameters.finaleComa
      || savedFilmCombatAction(interlude, agent.currentAction, !this.running)))) agent.currentAction = null;
    agent.targetPosition = null; agent.currentPath = [];
    const airborne = !restoredPose && airbornePlayer(agent, this.sandbox?.state.structures);
    if (!restoredPose && !airborne) agent.velocity = { x: 0, y: 0, z: 0 };
    this.sessions.set(socketId, { agentId: id, input: { ...idleInput(), yaw: agent.rotation }, lastInput: Date.now(), vy: airborne ? agent.velocity.y : 0,
      planar: airborne ? { x: agent.velocity.x, z: agent.velocity.z } : { x: 0, z: 0 }, lastAttack: 0, combo: 0, stagger: 0 });
    this.owners.set(id, socketId);
    this.sandbox?.life.film.architectFrame(agent, 0, tick);
    this.sandbox?.life.film.mobilFrame(agent, 0, tick);
    this.sandbox?.life.film.freewayHandoff.frame(agent, {}, 0, tick);
    this.sandbox?.life.film.truckRoad.frame(agent, 0, tick);
    this.sandbox?.life.film.windowFrame(agent, 0, tick);
    this.sandbox?.life.film.crossingFrame(agent, 0, tick);
    this.sandbox?.life.film.pillFrame(agent, 0, tick);
    this.sandbox?.life.film.awakeningFrame(agent, 0, tick);
    this.sandbox?.life.film.trainingFrame(agent, 0, tick);
    this.sandbox?.life.film.interrogationFrame(agent, 0, tick);
    this.sandbox?.life.film.hotelFrame(agent, 0, tick);
    this.sandbox?.life.film.office.phoneFrame(tick, this.world.agents);
    this.sandbox?.life.film.custody.frame(agent, 0, tick);
    this.sandbox?.life.film.apartmentFrame(agent, 0, tick);
    this.sandbox?.life.computerFrame(agent, 0, tick);
    this.sandbox?.life.film.clubFrame(agent, 0, tick);
    this.sandbox?.life.film.morningFrame(agent, 0, tick);
    this.sandbox?.life.liftFrame(agent, 0, tick);
    this.sandbox?.life.film.persephoneFrame(agent, 0, tick);
    this.sandbox?.life.film.keymakerFrame(agent, 0, tick);
    this.sandbox?.life.film.sentinelFrame(agent, { movement: 0, sprint: false, jump: false }, 0, tick);
    this.sandbox?.life.film.interludeFrame(agent, 0, tick);
    this.sandbox?.life.film.oracleFrame(agent, false, 0, tick);
    this.sandbox?.life.film.ambushEscapeFrame(agent, 0, tick);
    this.sandbox?.life.film.wetwall.frame(agent, { climb: 0, jump: false }, 0, tick);
    this.sandbox?.life.film.sixth.frame(agent, { crouch: false, yaw: agent.rotation }, 0, tick); this.sandbox?.life.film.basement.frame(agent, {}, 0, tick);
    this.sandbox?.life.film.betrayalFrame(agent, 0, tick);
    this.sandbox?.life.film.rescueFrame(agent, 0, tick);
    this.sandbox?.life.film.truckFrame(agent, 0, tick);
    this.sandbox?.life.film.governmentFrame(agent, false, 0, tick);
    this.sandbox?.life.film.airRescueFrame(agent, false, 0, tick);
    this.sandbox?.life.film.matrixEscapeFrame(agent, { movement: 0, sprint: false }, 0, tick);
    this.sandbox?.life.film.farewellFrame(agent, 0, tick);
    this.sandbox?.life.film.hammerFrame(agent, tick);
    this.sandbox?.life.film.logosFrame(agent);
    this.sandbox?.life.film.deusFrame(agent, false, 0, tick);
    this.sandbox?.life.film.smithFinaleFrame(agent, { focus: false, x: 0, z: 0, yaw: agent.rotation }, 0, tick);
    this.sandbox?.life.film.epilogueFrame(agent, 0, tick);
    this.sandbox?.life.film.theOneFrame(agent, { x: 0, z: 0, sprint: false, jump: false, focus: false }, 0, tick); this.sandbox?.life.film.reloaded.frame(agent, { x: 0, focus: false }, 0, tick);
    this.sandbox?.life.film.catch.frame(agent, { x: 0, z: 0, focus: false }, 0, tick);
    if (this.sandbox?.life.film.state?.scene === 'm2_stop_sentinels') this.sandbox.life.film.finaleFrame(agent, false, agent.rotation, 0, tick);
    this.sandbox?.life.film.dockGunneryFrame(agent, tick);
    this.sandbox?.life.film.dockReload.frame(agent, { focus: false, climb: 0 }, 0, tick);
    this.sandbox?.life.film.dockLastStand.frame(agent, 0, tick);
    this.sandbox?.life.film.dockGate.frame(agent, 0, tick);
    this.sandbox?.life.film.empFrame(agent, 0, tick);
    this.sandbox?.life.film.dockReunionFrame(agent, 0, tick);
    this.sandbox?.life.film.dockEvacuation.frame(agent, 0, tick);
    this.sandbox?.life.film.dockBriefing.frame(agent, 0, tick);
    this.sandbox?.life.film.oracleRequest.frame(agent, 0, tick);
    this.sandbox?.life.film.oracleLast.frame(agent, 0, tick);
    this.sandbox?.life.film.baneInquiry.frame(agent, 0, tick);
    this.sandbox?.life.film.hammerBriefing.frame(agent, 0, tick);
    this.sandbox?.life.film.zionDeployment.frame(agent, 0, tick);
    this.sandbox?.life.film.maggieDiscovery.frame(agent, 0, tick);
    this.sandbox?.life.film.baneFrame(agent, { focus: false, yaw: agent.rotation }, 0, tick);
    this.sandbox?.life.film.oracleAbsorption.frame(agent, 0, tick);
    this.sandbox?.life.film.trainmanChase.frame(agent, 0, tick);
    this.sandbox?.life.film.helGarage.frame(agent, 0, tick);
    this.sandbox?.life.film.helElevatorFrame(agent, 0, tick);
    this.sandbox?.life.film.helDanceDoorFrame(agent, 0, tick);
    this.sandbox?.life.film.helDisarmFrame(agent, 0, tick);
    this.sandbox?.life.film.helBargainFrame(agent, tick);
    this.sandbox?.life.film.sourceBriefing.frame(agent, 0, tick);
    this.sandbox?.life.film.engineering.frame(agent, 0, tick);
    this.sandbox?.life.film.zionMessage.frame(agent, 0, tick);
    this.sandbox?.life.film.seraphDoor.frame(agent, 0, tick);
    this.sandbox?.life.film.primaryDemolition.frame(agent, 0, tick);
    this.sandbox?.life.film.templeDefense.frame(agent, 0, tick);
    if (['m3_gate', 'm2_freeway'].includes(this.sandbox?.life.film.state?.scene ?? '')) this.sandbox?.life.film.driveFrame(agent, { throttle: 0, steer: 0, brake: false }, 0, tick);
    this.sandbox?.life.film.diggers.frame(agent, 0, tick);
    this.sandbox?.life.film.upperDigger.frame(agent, 0, tick);
    this.sandbox?.life.film.lobby.frame(agent, 0, tick);
    if (agent.mind) agent.mind.thought = '由玩家决定下一步行动。';
    return { agentId: id };
  }

  release(socketId: string, tick: number): void {
    const session = this.sessions.get(socketId);
    if (!session) return;
    const agent = this.world.agents.get(session.agentId);
    if (agent) {
      this.conversations.interrupt(agent.id, this.world.agents, tick);
      delete agent.controller;
      const journey = this.sandbox?.life.film.state;
      const restoredPose = savedCatchPose(journey, agent) || this.sandbox?.life.film.freewayPickup.frame(agent, {}, 0, tick)
        || journey?.actor === agent.id && savedApartmentIdle(journey, agent.currentAction, agent.id)
        || journey?.actor === agent.id && savedClubIdle(journey, agent)
        || savedMorningIdle(journey, agent) || savedWakeCallIdle(journey, agent)
        || !this.running && (savedOfficeCustodyAction(journey, agent) || savedOfficeCrouchAction(journey, agent))
        || this.sandbox?.life.film.workdayFrame(agent, 0, tick)
        || this.sandbox?.life.film.openingHotel.restoreFrame(agent) || this.sandbox?.life.film.openingRoofFrame(agent, 0, tick)
        || this.sandbox?.life.film.restorePhoneFrame(agent, tick) || this.sandbox?.life.film.windowFrame(agent, 0, tick)
        || this.sandbox?.life.film.crossingFrame(agent, 0, tick) || this.sandbox?.life.film.climbFrame(agent, 0, 0, tick)
        || this.sandbox?.life.film.interrogationFrame(agent, 0, tick) || this.sandbox?.life.film.restoreBridgeCapture(agent, tick)
        || this.sandbox?.life.film.restoreMeetingFrame(agent, tick) || this.sandbox?.life.film.truthFrame(agent, 0, tick)
        || this.sandbox?.life.film.restoreBurlyPose(agent, tick) || this.sandbox?.life.film.mountainFrame(agent, idleInput(), 0, tick) || this.sandbox?.life.film.restoreChateauPose(agent, tick, !this.running) || this.sandbox?.life.film.engineering.frame(agent, 0, tick) || this.sandbox?.life.film.zionMessage.frame(agent, 0, tick) || this.sandbox?.life.film.bookDoor.frame(agent, 0, tick) || this.sandbox?.life.film.seraphDoor.frame(agent, 0, tick) || this.sandbox?.life.film.persephoneFrame(agent, 0, tick);
      const restoredGaragePose = this.sandbox?.life.film.restoreGaragePose(agent, tick);
      if (!restoredPose && !restoredGaragePose && !savedMetacortexLiftIdle(this.sandbox?.life.state, agent)
        && !(journey && journey.actor === agent.id && (pillLocked(journey) && agent.currentAction?.parameters.pills
        || lafayetteKnocking(journey) && agent.currentAction?.parameters.knock !== undefined
        || lafayetteWelcomeLocked(journey) && agent.currentAction?.parameters.welcome
        || savedAwakeningIdle(journey, agent.currentAction)
        || !this.running && savedOraclePropAction(journey, agent)
        || journey.scene === 'm3_neo_carried' && !journey.visiting && agent.currentAction?.parameters.finaleComa
        || savedFilmCombatAction(journey, agent.currentAction, !this.running)))) agent.currentAction = null;
      if (!restoredPose && !airbornePlayer(agent, this.sandbox?.state.structures)) agent.velocity = { x: 0, y: 0, z: 0 };
      this.sandbox?.life.film.architectFrame(agent, 0, tick);
      this.sandbox?.life.film.primaryDemolition.frame(agent, 0, tick);
    this.sandbox?.life.film.freewayHandoff.frame(agent, {}, 0, tick);
    this.sandbox?.life.film.truckRoad.frame(agent, 0, tick);
    this.sandbox?.life.film.windowFrame(agent, 0, tick);
      this.sandbox?.life.film.crossingFrame(agent, 0, tick);
      this.sandbox?.life.film.pillFrame(agent, 0, tick);
      this.sandbox?.life.film.awakeningFrame(agent, 0, tick);
      if (agent.status === 'alive') this.sandbox?.life.film.trainingFrame(agent, 0, tick);
      this.sandbox?.life.film.interrogationFrame(agent, 0, tick);
      this.sandbox?.life.film.hotelFrame(agent, 0, tick);
      this.sandbox?.life.film.custody.frame(agent, 0, tick);
      this.sandbox?.life.film.apartmentFrame(agent, 0, tick);
      this.sandbox?.life.computerFrame(agent, 0, tick);
      this.sandbox?.life.film.clubFrame(agent, 0, tick);
      this.sandbox?.life.film.morningFrame(agent, 0, tick);
      this.sandbox?.life.liftFrame(agent, 0, tick);
      this.sandbox?.life.film.persephoneFrame(agent, 0, tick);
      this.sandbox?.life.film.keymakerFrame(agent, 0, tick);
      this.sandbox?.life.film.interludeFrame(agent, 0, tick);
      this.sandbox?.life.film.wetwall.frame(agent, { climb: 0, jump: false }, 0, tick);
      this.sandbox?.life.film.sixth.frame(agent, { crouch: false, yaw: agent.rotation }, 0, tick); this.sandbox?.life.film.basement.frame(agent, {}, 0, tick);
      this.sandbox?.life.film.betrayalFrame(agent, 0, tick);
      this.sandbox?.life.film.helDisarmFrame(agent, 0, tick);
      this.sandbox?.life.film.helBargainFrame(agent, tick);
      this.sandbox?.life.film.rescueFrame(agent, 0, tick);
      this.sandbox?.life.film.governmentFrame(agent, false, 0, tick);
      this.sandbox?.life.film.airRescueFrame(agent, false, 0, tick);
      this.sandbox?.life.film.matrixEscapeFrame(agent, { movement: 0, sprint: false }, 0, tick);
      this.sandbox?.life.film.farewellFrame(agent, 0, tick);
      this.sandbox?.life.film.deusFrame(agent, false, 0, tick);
      this.sandbox?.life.film.smithFinaleFrame(agent, { focus: false, x: 0, z: 0, yaw: agent.rotation }, 0, tick);
      this.sandbox?.life.film.epilogueFrame(agent, 0, tick);
      this.sandbox?.life.film.theOneFrame(agent, { x: 0, z: 0, sprint: false, jump: false, focus: false }, 0, tick); this.sandbox?.life.film.reloaded.frame(agent, { x: 0, focus: false }, 0, tick);
      this.sandbox?.life.film.catch.frame(agent, { x: 0, z: 0, focus: false }, 0, tick);
      this.sandbox?.life.film.lobby.frame(agent, 0, tick);
      if (['m3_gate', 'm2_freeway'].includes(this.sandbox?.life.film.state?.scene ?? '')) this.sandbox?.life.film.driveFrame(agent, { throttle: 0, steer: 0, brake: false }, 0, tick);
      this.sandbox?.life.film.hammerFrame(agent, tick);
      this.sandbox?.life.film.logosFrame(agent);
      agent.activeEffects = agent.activeEffects.filter(effect => effect.remainingSeconds === undefined);
      if (agent.mind) agent.mind.thought = '重新回到自己的生活，继续追寻尚未完成的目标。';
    }
    this.owners.delete(session.agentId); this.sessions.delete(socketId);
    this.sandbox?.life.film.reconcileCast();
    if (agent) this.sandbox?.life.film.baneFrame(agent, { focus: false, yaw: agent.rotation }, 0, tick);
    if (agent) this.sandbox?.life.film.sentinelFrame(agent, { movement: 0, sprint: false, jump: false }, 0, tick);
    if (agent) this.sandbox?.life.film.interludeFrame(agent, 0, tick);
    if (agent && this.sandbox?.life.film.state?.scene === 'm2_stop_sentinels') this.sandbox.life.film.finaleFrame(agent, false, agent.rotation, 0, tick);
  }

  receiveInput(socketId: string, value: unknown): void {
    const session = this.sessions.get(socketId);
    if (!session || !value || typeof value !== 'object') return;
    let input = value as PlayerInput;
    if (![input.x, input.z, input.yaw, input.sequence].every(Number.isFinite) || input.pitch !== undefined && !Number.isFinite(input.pitch) || Math.abs(input.x) > 1 || Math.abs(input.z) > 1 || input.sequence < session.input.sequence) return;
    if (input.location !== undefined && (typeof input.location !== 'string' || input.location !== this.world.agents.get(session.agentId)!.currentLocation)) return;
    if (session.dockEvacuationRetryYaw !== undefined) {
      const turn = Math.atan2(Math.sin(input.yaw - session.dockEvacuationRetryYaw), Math.cos(input.yaw - session.dockEvacuationRetryYaw));
      if (Math.abs(turn) < .05) session.dockEvacuationRetryYaw = undefined;
      else {
        const cosine = Math.cos(-turn), sine = Math.sin(-turn);
        input = { ...input, x: input.x * cosine + input.z * sine, z: input.z * cosine - input.x * sine, yaw: session.dockEvacuationRetryYaw };
      }
    }
    const drive = input.drive && Number.isFinite(input.drive.throttle) && Number.isFinite(input.drive.steer) ? { throttle: Math.max(0, Math.min(1, input.drive.throttle)), steer: Math.max(-1, Math.min(1, input.drive.steer)), brake: input.drive.brake === true,
      lift: Number.isFinite(input.drive.lift) ? Math.max(-1, Math.min(1, input.drive.lift!)) : 0,
      roll: Number.isFinite(input.drive.roll) ? Math.max(-1, Math.min(1, input.drive.roll!)) : 0 } : undefined;
    session.input = { x: input.x, z: input.z, yaw: input.yaw, location: input.location, pitch: Math.max(-1.35, Math.min(1.35, input.pitch ?? 0)), sprint: input.sprint === true, crouch: input.crouch === true, jump: input.jump === true || session.input.jump, drive, climb: Number.isFinite(input.climb) ? Math.max(-1, Math.min(1, input.climb!)) : 0, focus: input.focus === true, sequence: input.sequence };
    session.input.firstPerson = input.firstPerson === true;
    session.lastInput = Date.now();
  }

  timeScale(): number {
    return [...this.sessions.values()].some(session => {
      const agent = this.world.agents.get(session.agentId)!;
      return agent.status === 'alive' && agent.activeEffects.some(effect => effect.visualEffect === 'slow_motion' && (effect.remainingSeconds ?? 0) > 0);
    }) ? .25 : 1;
  }

  takeHit(id: string): void {
    const owner = this.owners.get(id); const session = owner ? this.sessions.get(owner) : undefined;
    if (session) { session.strike = undefined; session.impulse = undefined; session.palm = undefined; session.stagger = .22; }
  }

  step(dt: number, running: boolean, tick: number, now = Date.now()): void {
    this.running = running;
    dt = Math.min(dt, .1);
    const worldDt = running ? dt * this.timeScale() : 0;
    this.sandbox?.traffic.frame(worldDt);
    if (running) for (const agent of this.world.agents.values()) {
      for (const id of Object.keys(agent.combatCooldowns ?? {})) agent.combatCooldowns![id] = Math.max(0, agent.combatCooldowns![id] - dt);
      agent.activeEffects = agent.activeEffects.filter(effect => {
        if (effect.remainingSeconds === undefined) return true;
        effect.remainingSeconds -= dt; return effect.remainingSeconds > 0 && agent.status === 'alive';
      });
    }
    for (const [socketId, session] of this.sessions) {
      const agent = this.world.agents.get(session.agentId)!;
      if (running && agent.status === 'alive') {
        this.sandbox?.life.film.openingHotel.pursuitFrame(agent, dt, tick);
        this.sandbox?.life.film.openingRoofPursuitFrame(agent, dt, tick);
      }
      const computer = this.sandbox?.life.computerFrame(agent, running && agent.status === 'alive' ? dt : 0, tick);
      if (this.sandbox?.life.film.openingRoofFrame(agent, running && agent.status === 'alive' ? dt : 0, tick)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.openingPhoneFrame(agent, running && agent.status === 'alive' ? dt : 0, tick)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.dockEvacuation.frame(agent, running && agent.status === 'alive' ? dt : 0, tick,
        now - session.lastInput <= 300 && (session.input.location === undefined || session.input.location === agent.currentLocation) && session.input.focus === true)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.templeDefense.frame(agent, running && agent.status === 'alive' ? dt : 0, tick,
        now - session.lastInput <= 300 && (session.input.location === undefined || session.input.location === agent.currentLocation) && session.input.focus === true)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.dockBriefing.frame(agent, running && agent.status === 'alive' ? dt : 0, tick)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.sourcePortal.frame(agent, running && agent.status === 'alive' ? dt : 0, tick)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.architectFrame(agent, running && agent.status === 'alive' ? dt : 0, tick)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.trinityTerminal.frame(agent, running && agent.status === 'alive' ? dt : 0, tick,
        now - session.lastInput <= 300 && (session.input.location === undefined || session.input.location === agent.currentLocation) && session.input.focus === true)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.trinityRelay.frame(agent, running && agent.status === 'alive' ? dt : 0, tick)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.helGarage.frame(agent, running && agent.status === 'alive' ? dt : 0, tick)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.helElevatorFrame(agent, running && agent.status === 'alive' ? dt : 0, tick)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.helDanceDoorFrame(agent, running && agent.status === 'alive' ? dt : 0, tick)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.helDisarmFrame(agent, running && agent.status === 'alive' ? dt : 0, tick)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.helBreakoutFrame(agent, running && agent.status === 'alive' ? dt : 0, tick)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      this.sandbox?.life.film.coatcheck.frame(agent, running && agent.status === 'alive' ? dt : 0, tick);
      if (this.sandbox?.life.film.trainmanChase.frame(agent, running && agent.status === 'alive' ? dt : 0, tick)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.oracleAbsorption.frame(agent, running && agent.status === 'alive' ? dt : 0, tick,
        now - session.lastInput <= 300 && (session.input.location === undefined || session.input.location === agent.currentLocation) && session.input.focus === true)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.baneInquiry.frame(agent, running && agent.status === 'alive' ? dt : 0, tick)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.hammerBriefing.frame(agent, running && agent.status === 'alive' ? dt : 0, tick)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      this.sandbox?.life.film.hammerHandoverFrame(agent, running && agent.status === 'alive' ? dt : 0, tick);
      if (this.sandbox?.life.film.maggieDiscovery.frame(agent, running && agent.status === 'alive' ? dt : 0, tick)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.zionDeployment.frame(agent, running && agent.status === 'alive' ? dt : 0, tick)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.oracleLast.frame(agent, running && agent.status === 'alive' ? dt : 0, tick)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.oracleRequest.frame(agent, running && agent.status === 'alive' ? dt : 0, tick)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.sourceBriefing.frame(agent, running && agent.status === 'alive' ? dt : 0, tick)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.bookDoor.frame(agent,running && agent.status === 'alive' ? dt : 0,tick)) {
        session.vy = 0; session.planar = { x:0,z:0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.seraphDoor.frame(agent, running && agent.status === 'alive' ? dt : 0, tick)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.zionMessage.frame(agent, running && agent.status === 'alive' ? dt : 0, tick)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.engineering.frame(agent, running && agent.status === 'alive' ? dt : 0, tick,
        now - session.lastInput <= 300 && (session.input.location === undefined || session.input.location === agent.currentLocation) && session.input.focus === true,
        now - session.lastInput <= 300 && (Math.hypot(session.input.x, session.input.z) > .1 || session.input.jump))) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.primaryDemolition.frame(agent, running && agent.status === 'alive' ? dt : 0, tick,
        now - session.lastInput <= 300 && (session.input.location === undefined || session.input.location === agent.currentLocation) && session.input.focus === true, !running)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.dockReunionFrame(agent, running && agent.status === 'alive' ? dt : 0, tick,
        now - session.lastInput <= 300 && (session.input.location === undefined || session.input.location === agent.currentLocation) && session.input.focus === true)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.empFrame(agent, running && agent.status === 'alive' ? dt : 0, tick,
        now - session.lastInput <= 300 && (session.input.location === undefined || session.input.location === agent.currentLocation) && session.input.focus === true)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (!running || agent.status !== 'alive') this.sandbox?.life.film.freewayHandoff.frame(agent, {}, 0, tick);
    this.sandbox?.life.film.truckRoad.frame(agent, 0, tick);
      if (!running || agent.status !== 'alive') this.sandbox?.life.film.nebEscape.frame(agent, 0, tick);
      if (!running && agent.status === 'alive') {
        this.sandbox?.life.film.trainingFrame(agent, 0, tick);
        this.sandbox?.life.film.oracleFrame(agent, false, 0, tick);
        this.sandbox?.life.film.ambushFrame(agent, 0, tick);
        this.sandbox?.life.film.truckFrame(agent, 0, tick);
        this.sandbox?.life.film.pauseMobilPassengers(agent);
        if (this.sandbox?.life.film.state?.scene === 'm2_stop_sentinels') this.sandbox.life.film.finaleFrame(agent, false, agent.rotation, 0, tick);
      }
      if (!running && agent.status === 'alive' && (this.sandbox?.life.film.openingHotel.restoreFrame(agent)
        || this.sandbox?.life.film.crossingFrame(agent, 0, tick) || this.sandbox?.life.film.climbFrame(agent, 0, 0, tick)
        || this.sandbox?.life.film.truthFrame(agent, 0, tick) || this.sandbox?.life.film.mountainFrame(agent, idleInput(), 0, tick))) {
        session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      const pausedAirborne = !running && airbornePlayer(agent, this.sandbox?.state.structures);
      if (!running || agent.status !== 'alive') { this.sandbox?.life.film.sixth.frame(agent, { crouch: false, yaw: agent.rotation }, 0, tick); this.sandbox?.life.film.basement.frame(agent, {}, 0, tick); this.sandbox?.life.film.wetwall.frame(agent, { climb: 0, jump: false }, 0, tick); if (!pausedAirborne) agent.velocity = { x: 0, y: 0, z: 0 }; this.sandbox?.life.film.hotelFrame(agent, 0, tick); this.sandbox?.life.film.sentinelFrame(agent, { movement: 0, sprint: false, jump: false }, 0, tick); this.sandbox?.life.film.interludeFrame(agent, 0, tick); this.sandbox?.life.film.betrayalFrame(agent, 0, tick); this.sandbox?.life.film.rescueFrame(agent, 0, tick); this.sandbox?.life.film.governmentFrame(agent, false, 0, tick); this.sandbox?.life.film.airRescueFrame(agent, false, 0, tick); this.sandbox?.life.film.matrixEscapeFrame(agent, { movement: 0, sprint: false }, 0, tick); this.sandbox?.life.film.farewellFrame(agent, 0, tick); this.sandbox?.life.film.deusFrame(agent, false, 0, tick); this.sandbox?.life.film.smithFinaleFrame(agent, { focus: false, x: 0, z: 0, yaw: agent.rotation }, 0, tick); this.sandbox?.life.film.epilogueFrame(agent, 0, tick); this.sandbox?.life.film.theOneFrame(agent, { x: 0, z: 0, sprint: false, jump: false, focus: false }, 0, tick); this.sandbox?.life.film.reloaded.frame(agent, { x: 0, focus: false }, 0, tick); this.sandbox?.life.film.catch.frame(agent, { x: 0, z: 0, focus: false }, 0, tick); this.sandbox?.life.film.mountainFrame(agent, { x: 0, z: 0, yaw: agent.rotation, jump: false, sprint: false }, 0, tick); this.sandbox?.life.film.lobby.frame(agent, 0, tick); if (!pausedAirborne) session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue; }
      session.stagger = Math.max(0, session.stagger - dt);
      const stale = now - session.lastInput > 300;
      const changedLocation = session.input.location !== undefined && session.input.location !== agent.currentLocation;
      const lesson = this.sandbox?.life.film.state;
      let input = stale || changedLocation ? { ...idleInput(), yaw: changedLocation ? agent.rotation : session.input.yaw,
        crouch: !changedLocation && session.input.crouch === true && savedOfficeCrouchAction(lesson, agent) } : session.input;
      if (computer) { session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.yaw = agent.rotation; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue; }
      const sparring = session.strike && lesson?.scene === 'm1_dojo' && lesson.dojo?.dodged
        ? this.sandbox!.state.threats.find(threat => threat.scene === lesson.scene && threat.character === 'morpheus') : undefined;
      if (sparring) {
        const yaw = Math.atan2(sparring.position.x - agent.position.x, sparring.position.z - agent.position.z);
        input = { ...input, yaw }; session.input.yaw = yaw;
      }
      if (this.sandbox?.life.film.truckRoad.frame(agent, dt, tick, input)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.freewayHandoff.frame(agent, input, dt, tick)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.freewayPickup.frame(agent, input, dt, tick)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.basement.frame(agent, input, dt, tick)) {
        const current = this.sessions.get(socketId);
        if (current && current.agentId !== agent.id) this.onStoryRole?.(socketId, current.agentId, tick);
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.sixth.frame(agent, input, dt, tick)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.wetwall.frame(agent, input, dt, tick)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      this.sandbox?.life.film.hotelFrame(agent, dt, tick);
      this.sandbox?.life.film.bridgeArrivalFrame(agent, dt, tick);
      this.sandbox?.life.film.workdayFrame(agent, dt, tick);
      this.sandbox?.life.film.apartmentFrame(agent, dt, tick);
      this.sandbox?.life.film.clubFrame(agent, dt, tick);
      this.sandbox?.life.film.morningFrame(agent, dt, tick);
      if (this.sandbox?.life.liftFrame(agent, dt, tick)) {
        agent.rotation = input.yaw; session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.persephoneFrame(agent, dt, tick)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      this.sandbox?.life.film.keymakerFrame(agent, dt, tick);
      if (this.sandbox?.life.film.mountainFrame(agent, input, dt, tick)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.burlyFrame(agent, dt, tick)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.interludeFrame(agent, dt, tick)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.betrayalFrame(agent, dt, tick, Boolean(input.crouch))) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.rescueFrame(agent, dt, tick)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.governmentFrame(agent, Boolean(input.focus), dt, tick)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.airRescueFrame(agent, Boolean(input.focus), dt, tick)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.matrixEscapeFrame(agent, { movement: Math.hypot(input.x, input.z), sprint: input.sprint }, dt, tick)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.baneFrame(agent, { focus: Boolean(input.focus), yaw: input.yaw }, dt, tick)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.farewellFrame(agent, dt, tick)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.deusFrame(agent, Boolean(input.focus), dt, tick)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.smithFinaleFrame(agent, { focus: Boolean(input.focus), x: input.x, z: input.z, yaw: input.yaw }, dt, tick)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.epilogueFrame(agent, dt, tick)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.reloaded.frame(agent, { x: input.x, focus: Boolean(input.focus) }, dt, tick)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.catch.frame(agent, { x: input.x, z: input.z, focus: Boolean(input.focus) }, dt, tick)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.finaleFrame(agent, Boolean(input.focus), input.yaw, dt, tick)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.mobilFrame(agent, dt, tick)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.theOneFrame(agent, { x: input.x, z: input.z, sprint: input.sprint, jump: input.jump, focus: Boolean(input.focus) }, dt, tick)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.lobby.frame(agent, dt, tick)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.dockGunneryFrame(agent, tick, input)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false;
        session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.upperDigger.frame(agent, dt, tick, input)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false;
        session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.diggers.frame(agent, dt, tick, input)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false;
        session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.dockReload.frame(agent, { focus: Boolean(input.focus), climb: input.climb ?? 0 }, dt, tick)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false;
        session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.dockGate.frame(agent, dt, tick, input.yaw, input.pitch ?? 0, input.focus)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false;
        session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.dockLastStand.frame(agent, dt, tick)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false;
        session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.sentinelFrame(agent, { movement: Math.hypot(input.x, input.z), sprint: input.sprint, jump: input.jump }, dt, tick)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.awakeningFrame(agent, dt, tick, Boolean(input.focus))) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      const wakingForTraining = this.sandbox?.life.film.state?.downloadSetup?.phase === 'waking';
      if (this.sandbox?.life.film.trainingFrame(agent, dt, tick, stale || changedLocation ? undefined : input) || wakingForTraining && this.sandbox?.life.film.state?.downloadSetup?.phase === 'walk') {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.yaw = agent.rotation; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      this.sandbox?.life.film.oracleReceptionFrame(agent, dt, tick);
      if (this.sandbox?.life.film.spoonFrame(agent, Boolean(input.focus) && Math.hypot(input.x, input.z) < .05 && !input.jump, dt, tick)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.custody.frame(agent, dt, tick)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.performing(agent)) {
        this.sandbox.life.film.openingHotel.frame(agent, dt, tick);
        this.sandbox.life.film.truckFrame(agent, dt, tick);
        this.sandbox.life.film.windowFrame(agent, dt, tick);
        this.sandbox.life.film.crossingFrame(agent, dt, tick);
        if (this.sandbox.life.film.office.phoneFrame(tick, this.world.agents)) {
          this.sandbox.life.film.phoneFrame(agent, dt, tick);
          this.sandbox.life.film.office.phoneFrame(tick, this.world.agents);
        }
        this.sandbox.life.film.pillFrame(agent, dt, tick);
        this.sandbox.life.film.interrogationFrame(agent, dt, tick);
        this.sandbox.life.film.meetingFrame(agent, Boolean(input.focus), dt, tick);
        session.input.yaw = agent.rotation;
        this.sandbox.life.film.oracleFrame(agent, false, dt, tick);
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; session.palm = undefined; continue;
      }
      if (this.sandbox?.life.film.climbFrame(agent, input.climb ?? 0, dt, tick)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.input.jump = false; session.strike = undefined; session.impulse = undefined; continue;
      }
      // A packet sent before the office ladder finished still describes a climb.
      if (agent.currentLocation === 'film_office_ledge' && input.climb) input = { ...input, x: 0, z: 0, jump: false };
      if (this.sandbox?.life.film.hammerGunnerFrame(agent, input, dt, tick)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.strike = undefined; session.impulse = undefined; session.palm = undefined; session.input.jump = false; continue;
      }
      const logos = lesson?.scene === 'm3_sun' && !lesson.visiting && lesson.actor === agent.id && lesson.logos?.phase === 'riding' ? lesson.logos : undefined;
      const focus = Boolean(input.focus);
      // A held key in the save needs a live press before a missing or neutral packet can release it.
      const ignitionFocus = logos?.ignition?.held && !session.logosFocusHeld && !focus ? null : focus;
      session.logosFocusHeld = Boolean(logos && focus);
      if (this.sandbox?.life.film.driveFrame(agent, input.drive ?? { throttle: 0, steer: 0,
        brake: this.sandbox.life.film.state?.logos?.phase !== 'riding' }, dt, tick, ignitionFocus)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.strike = undefined; session.impulse = undefined; session.palm = undefined; session.input.jump = false;
        continue;
      }
      const previous = agent.position;
      if (this.sandbox?.life.film.logosFrame(agent)) {
        session.vy = 0; session.planar = { x: 0, z: 0 }; session.strike = undefined; session.impulse = undefined; session.palm = undefined; session.input.jump = false; continue;
      }
      const custody = this.sandbox?.life.film.custody.active(agent);
      const carrying = this.sandbox?.life.film.dockEvacuation.active(agent) && this.sandbox.life.film.state?.dockEvacuation?.phase === 'carrying';
      const boost = carrying ? .5 : custody ? OFFICE_CUSTODY.speed / PLAYER_WALK_SPEED : agent.activeEffects.some(effect => ['speed_blur', 'agent_dodge', 'phase_shift'].includes(effect.visualEffect)) ? 1.8 : 1;
      const attackScale = session.impulse || session.stagger > 0 ? 0 : session.strike ? .4 : 1;
      const roofMomentum = agent.currentLocation === 'film_hotel_roofs' && session.planar.z <= -OPENING_ESCAPE.roofJumpForward + .1;
      const movement = stepPlayer(previous, session.vy, { ...input, x: input.x * attackScale, z: input.z * attackScale,
        ...(custody || carrying ? { sprint: false, jump: false, crouch: false } : {}) }, Math.min(dt, 0.1), agent.isInMatrix, this.sandbox?.state.structures, stale && !roofMomentum ? undefined : session.planar, boost);
      agent.position = movement.position; session.vy = movement.verticalVelocity; session.planar = movement.horizontalVelocity; session.input.jump = false;
      const speech = this.sandbox?.life.film.state;
      if (speech?.actor === agent.id && agent.currentLocation === 'film_zion_temple' && zionTempleSpeechActive(speech) && Math.hypot(input.x, input.z) <= .05) {
        const center = FILM_SETS.film_zion_temple.center;
        const audienceYaw = Math.atan2(center.x - agent.position.x, center.z + 20 - agent.position.z);
        const turn = Math.atan2(Math.sin(audienceYaw - agent.rotation), Math.cos(audienceYaw - agent.rotation));
        agent.rotation += turn * (1 - Math.exp(-9 * dt));
      } else agent.rotation = input.yaw;
      if (session.impulse) {
        const impulse = session.impulse;
        agent.position = combatDisplace(agent.position, impulse.direction, impulse.speed * Math.min(dt, impulse.remaining), agent.isInMatrix, this.sandbox?.state.structures);
        impulse.remaining -= dt;
        if (impulse.remaining <= .0001) {
          if (impulse.strike) { agent.rotation = Math.atan2(impulse.direction.x, impulse.direction.z); this.sandbox?.skill(agent, 'scorpion_dash', tick); }
          session.impulse = undefined;
        }
      }
      const separated = this.sandbox?.life.film.ambushMovementPosition(agent, previous, agent.position);
      if (separated && separated !== agent.position) { agent.position = separated; session.planar = { x: 0, z: 0 }; session.vy = 0; }
      const officeStep = this.sandbox?.life.film.office.constrain(agent, previous, agent.position);
      if (officeStep && officeStep !== agent.position) { agent.position = officeStep; session.planar = { x: 0, z: 0 }; session.vy = 0; }
      const escorted = this.sandbox?.life.film.custody.constrain(agent, previous, agent.position);
      if (escorted && escorted !== agent.position) { agent.position = escorted; session.planar = { x: 0, z: 0 }; session.vy = 0; }
      if (agent.currentLocation === 'film_red_dress_plaza') {
        const restrained = redDressCrowdStep(previous, agent.position, FILM_SETS.film_red_dress_plaza.center,
          lesson?.scene === 'm1_red_dress' && !lesson.visiting ? lesson.training : undefined);
        if (restrained !== agent.position) { agent.position = restrained; session.planar = { x: 0, z: 0 }; }
      }
      const dojoOpponent = lesson?.scene === 'm1_dojo' && lesson.step === 0 && lesson.fighting && lesson.actor === agent.id
        ? this.sandbox?.state.threats.find(threat => threat.scene === 'm1_dojo' && threat.character === 'morpheus') : undefined;
      if (dojoOpponent) {
        const dx = agent.position.x - dojoOpponent.position.x, dz = agent.position.z - dojoOpponent.position.z;
        const separation = Math.hypot(dx, dz);
        if (separation < DOJO_BODY_CLEARANCE) {
          const nx = separation > .001 ? dx / separation : 0, nz = separation > .001 ? dz / separation : 1;
          agent.position = { ...agent.position, x: dojoOpponent.position.x + nx * DOJO_BODY_CLEARANCE,
            z: dojoOpponent.position.z + nz * DOJO_BODY_CLEARANCE };
          const inward = session.planar.x * nx + session.planar.z * nz;
          if (inward < 0) { session.planar.x -= inward * nx; session.planar.z -= inward * nz; }
        }
      }
      agent.velocity = { x: (agent.position.x - previous.x) / dt, y: session.vy, z: (agent.position.z - previous.z) / dt };
      if (session.palm) {
        session.palm.remaining -= dt;
        if (session.palm.remaining <= 0) { agent.rotation = session.palm.yaw; this.sandbox?.skill(agent, 'crushing_palm', tick); session.palm = undefined; }
      }
      if (session.strike) {
        session.strike.age += dt;
        const strike = MELEE_COMBO[session.combo];
        if (!session.strike.resolved && session.strike.age >= strike.contact) {
          session.strike.resolved = true;
          if (this.sandbox?.attack(agent, tick, session.combo) == null) {
            const cast = this.sandbox?.state.neoLife?.journey ? FILM_CAST : this.sandbox?.state.neoLife ? NEO_CAST : [];
            const target = [...this.world.agents.values()].filter(other => !cast.includes(other.id) && other.id !== agent.id && other.status === 'alive' && other.isInMatrix === agent.isInMatrix
              && meleeReach(agent.position, agent.rotation, other.position, strike.reach, agent.isInMatrix, this.sandbox?.state.structures))
              .sort((a, b) => distance(a.position, agent.position) - distance(b.position, agent.position))[0];
            if (target) {
              const action = { type: 'attack' as const, target: target.id, parameters: { player: true, damage: strike.damage, combo: session.combo }, startedAt: tick, duration: 1, progress: 0 };
              this.actions.execute(agent, action, this.world.agents, tick); agent.currentAction = action;
            }
          }
        }
        if (session.strike.age >= strike.duration) session.strike = undefined;
      }
      if (!this.conversations.isAgentInConversation(agent.id)) {
        const moving = Math.hypot(input.x, input.z) > 0.05;
        if (!session.strike) {
          agent.currentAction = { type: moving ? 'move_to' : 'idle', parameters: { player: true, resolved: true, crouching: !custody && input.crouch === true }, startedAt: tick, duration: 1, progress: 0 };
        }
      }
      if (this.sandbox?.life.film.truckRoad.active(agent)) this.sandbox.life.film.truckRoad.action(agent, tick);
      this.sandbox?.life.film.trainmanChase.frame(agent, 0, tick);
    this.sandbox?.life.film.helGarage.frame(agent, 0, tick);
      this.sandbox?.life.film.basement.frame(agent, input, 0, tick);
      this.sandbox?.life.film.dockReunionFrame(agent, 0, tick);
      this.sandbox?.life.film.dockEvacuation.frame(agent, 0, tick);
      this.sandbox?.life.film.dockBriefing.frame(agent, 0, tick);
      this.sandbox?.life.film.templeDefense.frame(agent, 0, tick);
      this.sandbox?.life.film.oracleFrame(agent, input.focus === true, dt, tick);
      this.sandbox?.life.film.ambushFrame(agent, worldDt, tick);
      this.sandbox?.life.film.ambushEscapeFrame(agent, worldDt, tick);
      this.sandbox?.life.film.matrixEscapeAction(agent, tick);
      this.sandbox?.life.film.theOneAction(agent, tick);
      this.sandbox?.life.film.reloaded.action(agent, tick);
      this.sandbox?.life.film.burlyAction(agent);
      this.sandbox?.life.film.chateauAction(agent);
      this.sandbox?.life.film.helBargainFrame(agent, tick);
      const journey = this.sandbox?.life.film.state;
      if (journey?.actor === agent.id && journey.scene === 'm3_diggers' && !journey.visiting) this.sandbox!.life.film.diggers.stage(tick, dt);
      if (journey?.actor === agent.id && agent.currentAction && heldPhone(journey)) agent.currentAction.parameters.phone = { ...heldPhone(journey)! };
      if (journey?.actor === agent.id && journey.scene === 'm1_wake_up' && journey.contact?.phase === 'disk' && agent.currentAction)
        agent.currentAction.parameters.contact = { ...journey.contact, role: 'neo' };
      this.sandbox?.life.film.custody.frame(agent, 0, tick);
      const nearbyLocation = Object.values(LOCATIONS).filter(location => location.id !== 'downtown' && location.id !== 'film_anderson_flat' && (location.world === 'matrix') === agent.isInMatrix)
        .find(location => distance(locationEntrance(location.id), agent.position) < 42);
      const room = agent.isInMatrix ? insideLifeRoom(agent.position) : undefined;
      let set = filmSetAt(agent.position, agent.isInMatrix);
      if (journey?.actor === agent.id && journey.scene === 'm1_bridge' && set?.id === 'film_extraction_car') set = FILM_SETS.film_adams_bridge;
      else if (journey?.actor === agent.id && journey.scene === 'm1_bug' && set?.id === 'film_adams_bridge') set = FILM_SETS.film_extraction_car;
      if (set?.id === 'film_anderson_flat' && !(journey?.actor === agent.id && (journey.scene === 'm1_wake_up' || journey.scene === 'm1_wake_again' || journey.scene === 'm1_morning' || journey.visiting))) agent.currentLocation = 'neo_apartment';
      else if (set?.id === 'film_metacortex_floor' && !journey) agent.currentLocation = 'metacortex_office';
      else if (set) agent.currentLocation = set.id;
      else if (room) agent.currentLocation = room;
      else if (nearbyLocation) agent.currentLocation = nearbyLocation.id;
      else if (agent.isInMatrix) agent.currentLocation = 'downtown';
    }
  }

  act(socketId: string, kind: string, tick: number): string {
    const session = this.sessions.get(socketId);
    const agent = this.getAgent(socketId);
    if (!session || !agent || agent.status !== 'alive') return '请先接入一个存活角色。';
    const hammerAction = this.sandbox?.life.film.hammerGunnerAction(agent, kind, session.input.yaw, session.input.pitch ?? 0, tick, this.running);
    if (hammerAction !== undefined) return hammerAction;
    if (this.sandbox?.life.film.freewayPickup.active(agent) && ['attack', 'shoot', 'ability', 'ability2', 'dodge', 'travel'].includes(kind)) return ['attack', 'shoot'].includes(kind) ? this.sandbox.life.film.freewayPickup.shoot(agent, tick) : this.sandbox.life.film.state!.lastText;
    if (this.sandbox?.life.film.dockEvacuation.active(agent) && this.sandbox.life.film.state?.dockEvacuation?.phase === 'carrying' && kind !== 'interact') return '双手正在搬运补给。WASD 走到卸货车前，再按 G 放下。';
    if (this.sandbox?.life.film.custody.active(agent) && ['attack', 'shoot', 'ability', 'ability2', 'dodge', 'travel'].includes(kind)) return '双手已被扣住。跟随特工走到电梯，按 G 继续故事。';
    if (this.sandbox?.life.film.basement.active(agent) && ['attack', 'dodge', 'shoot', 'ability', 'ability2'].includes(kind)) return '先沿撤离路线脱离烟气，保持同伴之间的通道。';
    const truckHoodAction = this.sandbox?.life.film.truckRoad.hood.handle(agent, kind, tick);
    if (truckHoodAction !== undefined) return truckHoodAction;
    const truckWeaponAction = this.sandbox?.life.film.truckRoad.weapons.handle(agent, kind, session.input.yaw, session.input.pitch ?? 0, tick);
    if (truckWeaponAction !== undefined) return truckWeaponAction;
    const sixth = this.sandbox?.life.film.sixth.handle(agent, kind, session.input.yaw, session.input.pitch ?? 0, tick);
    if (sixth !== undefined) return sixth;
    const bathroom = this.sandbox?.life.film.bathroomAction(agent, kind, tick);
    if (bathroom !== undefined) return bathroom;
    const portalAction = this.sandbox?.life.film.sourcePortal.handle(agent, kind, tick);
    if (portalAction !== undefined) return portalAction;
    const reloaded = this.sandbox?.life.film.reloaded.handle(agent, kind, tick);
    if (reloaded !== undefined) return reloaded;
    const catchAction = this.sandbox?.life.film.catch.handle(agent, kind, tick);
    if (catchAction !== undefined) return catchAction;
    const lastStandAction = this.sandbox?.life.film.dockLastStand.handle(agent, kind);
    if (lastStandAction !== undefined) return lastStandAction;
    const upperDiggerAction = this.sandbox?.life.film.upperDigger.handle(agent, kind);
    if (upperDiggerAction !== undefined) return upperDiggerAction;
    const diggerAction = this.sandbox?.life.film.diggers.handle(agent, kind, tick, session.input.yaw, session.input.pitch ?? 0);
    if (diggerAction !== undefined) return diggerAction;
    const reloadAction = this.sandbox?.life.film.dockReload.handle(agent, kind, tick);
    if (reloadAction !== undefined) return reloadAction;
    const baneAction = this.sandbox?.life.film.baneAction(agent, kind, tick);
    if (baneAction !== undefined) return baneAction;
    const smithFinaleAction = this.sandbox?.life.film.smithFinaleAction(agent, kind, tick);
    if (smithFinaleAction !== undefined) return smithFinaleAction;
    if (kind === 'attack') {
      const helStrike = this.sandbox?.life.film.helBargainStrike(agent, tick);
      if (helStrike !== undefined) return helStrike;
    }
    if (kind === 'dodge') {
      const helDodge = this.sandbox?.life.film.helBargainDodge(agent, tick);
      if (helDodge !== undefined) return helDodge;
      const burly = this.sandbox?.life.film.burlyDodge(agent, tick);
      if (burly !== undefined) return burly;
      const chateau = this.sandbox?.life.film.chateauParry(agent, tick);
      if (chateau !== undefined) return chateau;
      const result = this.sandbox?.life.film.governmentDodge(agent, tick);
      if (result !== undefined) return result;
      const rescue = this.sandbox?.life.film.airRescueBrace(agent, tick);
      if (rescue !== undefined) return rescue;
      const escape = this.sandbox?.life.film.matrixEscapeEvade(agent, tick);
      if (escape !== undefined) return escape;
      const theOne = this.sandbox?.life.film.theOneEvade(agent, tick);
      if (theOne !== undefined) return theOne;
    }
    if (this.sandbox?.life.film.controls(agent) && this.sandbox.life.film.state?.scene === 'm3_hel_bargain'
      && ['attack', 'shoot', 'ability', 'ability2', 'dodge'].includes(kind)) return '人群封住了射线。按当前剧情提示行动，不能用普通攻击跳过谈判。';
    if (this.sandbox?.life.film.controls(agent) && this.sandbox.life.film.state?.mobil?.reunion?.phase === 'embracing') return 'Trinity 正拥抱着你。等两人松开手，再继续行动。';
    if (agent.id === 'neo' && metacortexLiftLocked(this.sandbox?.state.neoLife?.lift)) return '电梯运行中，请等候到站。';
    if (this.sandbox?.life.film.dockGate.active(agent) && kind !== 'interact') {
      if (kind === 'shoot') return this.sandbox.life.film.dockGate.shoot(agent, session.input.yaw, session.input.pitch ?? 0, tick);
      return '留在受损 APU 内，用鼠标瞄准承重缆索，左键或 T 开炮。';
    }
    const garageAction = this.sandbox?.life.film.helGarage.action(agent, kind, tick);
    if (garageAction !== undefined) return garageAction;
    const chaseAction = this.sandbox?.life.film.trainmanChase.action(agent, kind);
    if (chaseAction !== undefined) return chaseAction;
    if (this.sandbox?.life.film.performing(agent) && kind !== 'interact') return '演出进行中，可以转动视角观察；进度会自动保存。';
    if (this.sandbox?.life.film.state && sentinelActive(this.sandbox.life.film.state) && ['attack', 'shoot', 'ability', 'ability2', 'dodge', 'travel'].includes(kind)) return '哨兵正在附近扫描。保持安静，武器和能力会暴露整艘船。';
    if (this.sandbox?.life.film.driving(agent) && ['attack', 'shoot', 'ability', 'ability2', 'dodge', 'travel'].includes(kind)) return this.sandbox.life.film.state?.scene === 'm3_hammer_tunnels'
      ? '正在驾驶 Hammer。W 加速，S 刹车，A / D 控制侧向推进器。' : this.sandbox.life.film.state?.scene === 'm3_gate'
        ? '正在驾驶受损 APU。W 前进，S 制动，A / D 横向避开哨兵。' : ['m3_defense', 'm3_sun'].includes(this.sandbox.life.film.state?.scene ?? '')
          ? '正在驾驶 Logos。W 爬升，S 俯冲，A / D 横移；G 让 Neo 感知迫近目标。' : '正在护送钥匙匠。W 加速，S 刹车，A / D 转向。';
    if (this.sandbox?.life.film.state?.scene === 'm2_seraph' && this.sandbox.life.film.state.fighting && ['shoot', 'ability', 'ability2'].includes(kind)) return 'Seraph 要看近身攻防。观察起手，X 闪避后用 F 反击。';
    if (this.sandbox?.life.film.controls(agent) && ['m3_mobil', 'm3_family', 'm3_trainman'].includes(this.sandbox.life.film.state!.scene)
      && ['ability', 'ability2', 'travel'].includes(kind)) return 'Mobil Ave 的边界由 Trainman 控制，Neo 的能力不能直接打开这条线路。';
    if (this.sandbox?.life.film.controls(agent) && ['m1_office_escape', 'm1_ledge'].includes(this.sandbox.life.film.state!.scene)
      && ['attack', 'shoot', 'ability', 'ability2', 'dodge'].includes(kind)) return '你仍是普通的 Anderson。按住 Z 潜行，利用遮挡避开特工。';
    if (agent.id === 'neo' && this.sandbox?.state.neoLife) {
      if (this.sandbox.state.neoLife.activity) return '先完成当前日常活动，或移动离开来中断它。';
      if ((kind === 'ability' || kind === 'ability2') && !neoSkillUnlocked(this.sandbox.state.neoLife, kind === 'ability' ? 0 : 1)) return '这项能力会在 Neo 的训练与觉醒剧情中解锁。';
      if (kind === 'talk' && !agent.isAwakened) return 'J 打开生活手记：可以和同事聊天，或预约与朋友见面。';
    }
    const nearby = [...this.world.agents.values()].filter(other => other.id !== agent.id && other.status === 'alive' && !other.currentAction?.parameters.finaleComa && other.isInMatrix === agent.isInMatrix && distance(agent.position, other.position) < 14)
      .sort((a, b) => distance(agent.position, a.position) - distance(agent.position, b.position));
    if (kind === 'talk') {
      const target = nearby[0];
      if (!target) return '走近一个人物，然后按 E 交谈。';
      return this.conversations.startConversation(agent.id, target.id, agent, target, undefined, tick) ? `正在与 ${target.name} 交谈。` : `${target.name} 暂时无法交谈，稍后再试。`;
    }
    if (kind === 'attack') {
      const lesson = this.sandbox?.life.film.state;
      const sparring = lesson?.scene === 'm1_dojo' && lesson.dojo?.dodged
        ? this.sandbox!.state.threats.find(threat => threat.scene === lesson.scene && threat.character === 'morpheus') : undefined;
      if (sparring) session.input.yaw = agent.rotation = Math.atan2(sparring.position.x - agent.position.x, sparring.position.z - agent.position.z);
      const elapsed = (Date.now() - session.lastAttack) / 1000;
      if (session.stagger > 0 || session.impulse || session.palm || session.strike && !session.strike.resolved || elapsed < MELEE_COMBO[session.combo].duration) return '';
      session.combo = sparring ? lesson!.dojo!.combo
        : elapsed < COMBO_WINDOW ? (session.combo + 1) % MELEE_COMBO.length : 0;
      session.lastAttack = Date.now(); session.strike = { age: 0, resolved: false };
      agent.currentAction = { type: 'attack', parameters: { player: true, resolved: true, combo: session.combo }, startedAt: tick, duration: 1, progress: 0 };
      return '';
    }
    if (kind === 'shoot') {
      const lobby = this.sandbox?.life.film.lobby.active(agent);
      const coatcheck = this.sandbox?.life.film.coatcheck.active(agent);
      const hotel = this.sandbox?.life.film.openingHotel.active(agent);
      const dock = this.sandbox?.life.film.state?.scene === 'm3_dock_battle' && this.sandbox.life.film.state.dockGunnery?.phase === 'firing';
      if (!lobby && !coatcheck && !hotel && !dock || session.strike || session.impulse || session.stagger > 0 || Date.now() - (session.lastShot ?? 0) < (dock ? 110 : coatcheck || hotel ? HEL_COATCHECK.fireInterval * 1000 : rescueLoadout(this.sandbox!.life.film.state).fireInterval * 1000)) return '';
      session.lastShot = Date.now();
      return dock ? this.sandbox!.life.film.dockShoot(agent, session.input.yaw, session.input.pitch ?? 0, tick, session.input.firstPerson)
        : hotel ? this.sandbox!.life.film.openingHotel.shoot(agent, session.input.yaw, session.input.pitch ?? 0, tick)
        : coatcheck ? this.sandbox!.life.film.coatcheck.shoot(agent, session.input.yaw, session.input.pitch ?? 0, tick)
        : this.sandbox!.life.film.lobby.shoot(agent, session.input.yaw, session.input.pitch ?? 0, tick);
    }
    if (kind === 'reload') return this.sandbox?.life.film.openingHotel.active(agent)
      ? this.sandbox.life.film.openingHotel.reload(agent, tick) : this.sandbox?.life.film.coatcheck.active(agent)
      ? this.sandbox.life.film.coatcheck.reload(agent, tick) : this.sandbox?.life.film.lobby.reload(agent, tick) ?? '';
    if (kind === 'ability' || kind === 'ability2' || kind === 'dodge') {
      return this.cast(agent, session, kind === 'dodge' ? 'dodge' : playerSkills(agent)[kind === 'ability' ? 0 : 1], tick);
    }
    if (kind === 'travel' && this.sandbox?.life.film.controls(agent)) return '电影路线通过 J 手记继续，完成的场景可随时回访。';
    if (kind === 'travel') {
      const phone = locationEntrance(agent.isInMatrix ? 'subway_station' : 'nebuchadnezzar');
      if (distance(agent.position, phone) > 24) return agent.isInMatrix ? '前往地铁站出口电话，靠近后按 R 拔出。' : '前往尼布甲尼撒号接入终端，靠近后按 R 进入 Matrix。';
      if (agent.isInMatrix && !agent.isAwakened && agent.faction !== 'machines') return '尚未觉醒的角色无法使用出口。';
      agent.isInMatrix = !agent.isInMatrix;
      agent.currentLocation = agent.isInMatrix ? 'subway_station' : 'nebuchadnezzar';
      agent.position = locationEntrance(agent.currentLocation);
      session.vy = 0; session.planar = { x: 0, z: 0 }; session.input = idleInput();
      session.strike = undefined;
      session.impulse = undefined;
      session.palm = undefined;
      agent.activeEffects = agent.activeEffects.filter(effect => effect.remainingSeconds === undefined);
      this.dynamics.record({ type: 'portal_open', title: `${agent.name} ${agent.isInMatrix ? '接入 Matrix' : '返回真实世界'}`, description: '玩家通过出口电话与接入终端切换世界。', cause: '玩家交互', consequence: '人物继续保留记忆与关系。', involvedAgents: [agent.id], location: agent.currentLocation, position: { ...agent.position }, tick, importance: 7 });
      return agent.isInMatrix ? '接入成功。欢迎回到 Matrix。' : '已拔出，返回尼布甲尼撒号。';
    }
    return '';
  }

  private cast(agent: AgentState, session: PlayerSession, id: CombatSkillId, tick: number): string {
    const skill = COMBAT_SKILLS[id];
    if (skill.matrixOnly && !agent.isInMatrix) return '这项程序能力需要接入 Matrix。';
    if ((agent.combatCooldowns?.[id] ?? 0) > 0) return `${skill.name}冷却中：${Math.ceil(agent.combatCooldowns![id])} 秒。`;
    if (session.stagger > 0 || session.impulse || session.palm) return '';
    if (['dodge', 'scorpion_dash'].includes(id) && agent.position.y > groundHeight(agent.position, agent.isInMatrix, this.sandbox?.state.structures) + .15) return '落地后才能突进或闪避。';
    agent.combatCooldowns ??= {}; agent.combatCooldowns[id] = skill.cooldown;
    agent.rotation = session.input.yaw;
    session.strike = undefined;
    const direction = id === 'dodge' ? dodgeDirection(session.input.x, session.input.z, session.input.yaw)
      : { x: Math.sin(agent.rotation), y: 0, z: Math.cos(agent.rotation) };
    agent.activeEffects.push({ abilityId: `combat:${id}`, visualEffect: skill.effect, remainingTicks: 1, remainingSeconds: skill.duration });
    if (id === 'dodge' || id === 'scorpion_dash') {
      session.planar = { x: 0, z: 0 };
      session.impulse = { direction, remaining: skill.duration, speed: id === 'dodge' ? 16 : 20, strike: id === 'scorpion_dash' };
      if (id === 'dodge') {
        const warning = this.sandbox?.state.threats.find(threat => threat.target === agent.id && threat.attackAt !== undefined);
        if (warning && (this.sandbox!.life.film.matrixEscapeCombatDodge(agent, warning, tick) || this.sandbox!.life.film.trainingDodge(agent, warning, tick))) {
          warning.attackAt = undefined; warning.stunUntil = Math.max(warning.stunUntil, tick + 3);
        }
      }
    } else if (id === 'crushing_palm') session.palm = { remaining: .18, yaw: agent.rotation };
    else if (id === 'field_patch') {
      for (const other of this.world.agents.values()) if (other.status === 'alive' && other.faction === agent.faction && other.isInMatrix === agent.isInMatrix && distance(other.position, agent.position) <= 10) other.health = Math.min(other.maxHealth, other.health + 25);
    } else if (['force_push', 'system_hack', 'viral_overwrite', 'code_snare', 'escape'].includes(id)) this.sandbox?.skill(agent, id, tick);
    this.onSkill?.({ source: agent.id, skill: id, position: { ...agent.position }, direction, matrix: agent.isInMatrix }, tick);
    return id === 'dodge' ? '' : `${skill.name} · ${skill.description}`;
  }

  sandboxAction(socketId: string, command: SandboxCommand, tick: number): string {
    const agent = this.getAgent(socketId);
    if (!agent || !this.sandbox) return '请先接入角色。';
    const result = this.sandbox.command(agent, command, tick);
    if (command.kind === 'life') this.sandbox.life.film.office.phoneFrame(tick, this.world.agents);
    if (command.kind === 'transit' || command.kind === 'life') {
      const session = this.sessions.get(socketId)!;
      if (command.kind === 'life' && command.target === 'film:retry' && this.sandbox.life.film.state?.scene === 'm3_dock_evacuation'
        && this.sandbox.life.film.state.dockEvacuation?.phase === 'running') session.dockEvacuationRetryYaw = Math.PI;
      session.vy = 0; session.planar = { x: 0, z: 0 }; session.input = { ...idleInput(), yaw: this.getAgent(socketId)!.rotation };
      session.strike = undefined;
      session.impulse = undefined;
      session.palm = undefined;
    }
    const current = this.getAgent(socketId);
    if (current && current.id !== agent.id) this.onStoryRole?.(socketId, current.id, tick);
    return result;
  }
}
