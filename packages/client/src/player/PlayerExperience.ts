import { templeDefenseActive, templeDefenseLocked, templeDefenseText, oracleAbsorptionActive, logosIgnitionText } from '@auto_matrix/shared';
import { helElevatorText, helGarageActive, helGarageText } from '@auto_matrix/shared';
import { upperDiggerText, empOperatorText, type EmpOperator } from '@auto_matrix/shared';
import { dockReunionLocked, dockReunionText, type DockReunion } from '@auto_matrix/shared';
import { dockBriefingActive, dockBriefingLocked, dockBriefingText } from '@auto_matrix/shared';
import { dockEvacuationActive, dockEvacuationLocked, dockEvacuationText, shaftSealActive, shaftSealLocked, shaftSealText } from '@auto_matrix/shared';
import { diggersActive, diggersLocked, diggersText } from '@auto_matrix/shared';
import { dockGateActive, dockLastStandActive, dockLastStandLocked, dockReloadActive, dockReloadLocked, dockReloadText, catchLocked, deusPactLocked, farewellLocked, helElevatorLocked, helDanceDoorLocked, reloadedLocked, smithFinaleLocked, smithOracleRestored, trilogyEpilogueLocked } from '@auto_matrix/shared';
import { COMBAT_SKILLS, playerSkills, neoSkillUnlocked, CHARACTERS, LOCATIONS, FILM_SCENE_BY_ID, filmSetAt, filmObstacles, distance, matrixEscapeLocked, theOneLocked, type AgentState, type SimulationState, type WorldEvent, type NeoLifeState } from '@auto_matrix/shared';
import { FACTION_COLORS } from '../agents/AgentRenderer.js';
import type { ConnectionHealth } from '../network/SocketClient.js';

const escape = (value: unknown): string => String(value ?? '').replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]!));
const FACTIONS: Record<string, string> = { zion: '锡安反抗军', civilians: '城市居民', machines: '矩阵程序', oracle: '先知', merovingian: '梅罗文加', exiles: '流亡程序' };

export function savedEntryCharacter(chosen: string | null, journeyActor: string | undefined, explicitChoice: boolean): string {
  return !explicitChoice && journeyActor ? journeyActor : chosen ?? 'neo';
}

export function cinematicTalkSuppressed(scene: string | undefined, visiting: string | undefined, step?: number): boolean {
  if (!visiting && scene === 'm1_red_dress') return true;
  if (!visiting && ['m3_mobil', 'm3_family', 'm3_trainman', 'm3_bane_questions', 'm3_hammer_tunnels'].includes(scene ?? '')) return true;
  if (!visiting && scene === 'm3_hel_entry' && (step ?? 0) < FILM_SCENE_BY_ID.m3_hel_entry.steps.length) return true;
  return !visiting && (scene === 'm2_key_door' && (step ?? 0) >= 3 || scene === 'm2_stop_sentinels' || scene === 'm2_blackout' || scene === 'm2_relay' || scene === 'm2_vigilant' || scene === 'm3_temple_defense' || scene === 'm3_temple_breach' || scene === 'm3_dock_evacuation' || scene === 'm3_shaft_seal' || scene === 'm3_dock_briefing' || scene === 'm3_dock_reunion' || scene === 'm3_emp' || scene === 'm3_upper_digger' || scene === 'm3_diggers' || scene === 'm1_wall_exposed' || scene === 'm1_wetwall' || scene === 'm1_download' || scene === 'm1_truth_exit' || scene === 'm1_truth_return' || scene === 'm1_pod' || scene === 'm1_construct' || scene === 'm1_desert' || scene === 'm1_cabin' || (scene === 'm1_recovery' || scene === 'm1_spoon') && step === 0 || scene === 'm3_dock_battle' && (step ?? 0) >= 1);
}

export interface PlayerExperienceActions {
  play: (id: string) => void;
  observe: () => void;
  menu: (open: boolean) => void;
  resume: () => void;
  pause: (resumeOnly?: boolean) => void;
  reconnect: () => void;
  inspect: (id: string) => void;
  skill: (kind: string) => void;
  sound: () => void;
  graphics: () => void;
}

export class PlayerExperience {
  readonly root: HTMLElement;
  private agents: Record<string, AgentState> = {};
  private chosen = 'neo';
  private lastPlayed: string | null = null;
  private storyActor: string | null = null;
  private storyContinuation = false;
  private entryExplicit = false;
  private controlled: string | null = null;
  private search = '';
  private menuOpen = false;
  private lastRender = 0;
  private lastEvent = '';
  private filmPlaying = false;
  private tipUntil = 0;
  private connection: ConnectionHealth = 'connecting';
  private worldRunning = true;

  constructor(private actions: PlayerExperienceActions) {
    try { this.lastPlayed = localStorage.getItem('matrix:last-character'); } catch { /* Continue without browser storage when it is unavailable. */ }
    this.chosen = this.lastPlayed ?? 'neo';
    this.root = document.createElement('div');
    this.root.id = 'play-overlay';
    document.body.appendChild(this.root);
    document.body.classList.add('landing');
    this.root.innerHTML = `
      <section class="landing-screen" id="landing-screen">
        <header class="landing-top"><a class="play-brand" href="#">Ⅲ <span>MATRIX<small>AN AUTONOMOUS OPEN WORLD</small></span></a><span class="landing-live"><i></i><span id="landing-live">正在连接世界</span></span></header>
        <div class="landing-copy"><div id="landing-status" class="eyebrow">THE SIMULATION IS ALREADY RUNNING</div><h1 id="landing-title">世界正在运行。<br><em>现在，进入其中。</em></h1><p>从 Neo 一个普通的早晨开始。<br>上班、回家、见朋友，也留意现实的裂缝。<br>你做的每一个选择，都会成为这个世界的记忆。</p>
          <div class="landing-roles" aria-label="选择角色">${[['neo', 'NEO', '尼奥', '寻找真相'], ['trinity', 'TRINITY', '崔妮蒂', '黑客入侵'], ['smith', 'SMITH', '史密斯', '特工协议']].map(([id, name, cn, ability]) => `<button data-choose="${id}" class="hero-role ${id === this.chosen ? 'active' : ''}"><span class="role-number">${id === 'neo' ? '01' : id === 'trinity' ? '02' : '03'}</span><strong>${name}</strong><span>${cn}</span><small>${ability}</small></button>`).join('')}</div>
          <div class="landing-actions"><button id="enter-world" class="enter-world" disabled>进入角色 <span>↗</span></button><button id="choose-any" class="choose-any">选择任意角色 <span id="roster-count">74</span> →</button></div>
          <div class="landing-secondary"><button id="inspect-character" class="observe-link">检视三维人物 ↗</button><button id="observe-from-landing" class="observe-link">先观察这个世界 ↗</button><button id="landing-sound" class="observe-link" aria-label="音乐与音效设置">♫ 声音</button><button id="landing-graphics" class="observe-link" aria-label="画质与性能设置">画质</button></div>
        </div>
        <div class="landing-world-label"><span class="live-square"></span><span>MEGACITY / MATRIX 01</span><p id="landing-world-state">一座从不为你停下的城市</p></div>
        <footer class="landing-footer"><span>WASD 移动 <b>·</b> 鼠标视角 <b>·</b> 任意角色接入</span><span>OPEN WORLD / LIVE SIMULATION</span></footer>
      </section>
      <section id="game-hud" class="game-hud hidden">
        <header class="game-top"><div class="game-logo">Ⅲ <span>MATRIX<span class="game-session">LIVE SESSION</span></span></div><div class="game-location"><span id="game-world">MATRIX / 01</span><h2 id="game-location">中城</h2></div><div class="game-top-actions"><button id="game-pause" aria-label="暂停或继续世界">Ⅱ</button><button id="game-sound" aria-label="音乐与音效设置">♫ 声音</button><button id="game-graphics" aria-label="画质与性能设置">画质</button><button id="game-inspect">人物检视</button><button id="game-characters">切换角色 <kbd>Tab</kbd></button><button id="game-observe">观察世界 ↗</button></div></header>
        <div class="game-crosshair"><i></i><i></i><i></i><i></i></div>
        <div class="game-objective"><span class="eyebrow">YOUR NEXT CHOICE</span><h3 id="game-objective">自由探索这个世界</h3><p id="game-objective-copy">走近人物按 E 交谈，了解他们的经历。</p></div>
        <div id="game-event" class="game-event"><span class="eyebrow">SOMEWHERE IN THE CITY</span><p>你行动的时候，其他故事也在继续。</p></div>
        <div id="game-interaction" class="game-interaction hidden"><kbd>E</kbd><span></span></div>
        <div id="game-dialogue" class="game-dialogue hidden"><span></span><p></p></div>
        <div class="game-vitals"><div class="player-name"><span id="player-initial">N</span><div><h2 id="player-name">NEO</h2><small id="player-identity">尼奥 / 尚未觉醒</small></div><span class="vital-world">CONNECTED</span></div><div class="player-health"><span>生命</span><div><i id="player-health"></i></div><b id="player-health-value">100</b></div><div class="player-energy"><span>精力</span><div><i id="player-energy"></i></div></div>${[0, 1].map(slot => `<button class="player-ability" data-skill="${slot}"><kbd>${slot ? 'C' : 'Q'}</kbd><span><b id="player-skill-${slot}">角色技能</b><em id="skill-detail-${slot}"></em></span><small id="skill-status-${slot}">就绪</small></button>`).join('')}</div>
        <div class="game-map"><div><span>LOCAL SCAN</span><span id="game-population">74 SIGNALS</span></div><canvas id="game-minimap" width="360" height="230" aria-label="角色附近地图"></canvas><p id="game-map-caption">↑ 当前朝向 <span>• 锡安　• 居民　• 特工</span></p></div>
        <div class="game-controls"><span><kbd>W A S D</kbd> 移动</span><span><kbd>Shift</kbd> 奔跑</span><span><kbd>Space</kbd> 跳跃</span><span><kbd>E</kbd> 交谈</span><span><kbd id="attack-keys">F / 左键</kbd> <span id="attack-label">连击</span></span><span><kbd>X</kbd> 闪避</span><span><kbd>Q / C</kbd> 技能</span><span><kbd>V</kbd> <span id="view-label">第一人称</span></span><span><kbd>R</kbd> <span id="r-label">出口接入</span></span></div>
        <div id="mouse-hint" class="mouse-hint">点击画面锁定鼠标 · F 连击，锁定后也可用左键 · 右键观察 · Esc 释放</div>
        <div id="player-death" class="player-death hidden"><span>SIGNAL LOST</span><h2>连接已中断。</h2><p>重建角色会恢复生命，并保留已有的记忆与关系。</p><button id="death-rebuild" class="enter-world">重建这个角色 ↗</button><button id="death-choose" class="observe-link">选择另一条故事线 ↗</button></div>
      </section>
      <section id="character-select" class="character-select hidden"><div class="character-dialog"><header><div><span class="eyebrow">CHOOSE YOUR RESIDUAL SELF-IMAGE</span><h2>你想成为谁？</h2><p>每个角色的进度都会保留。点击继续游玩，其他页面的控制权会转到这里。</p></div><button id="close-characters" aria-label="关闭角色选择">×</button></header><div class="character-search"><input id="character-search" type="search" aria-label="搜索可游玩角色" placeholder="搜索名字、阵营…"><span id="available-count">74 个角色</span></div><div id="character-grid" class="character-grid"></div><footer>WASD 移动 · Shift 奔跑 · 空格跳跃 · E 交谈 · F 连击 · X 闪避 · Q / C 角色技能 · V 切换视角</footer></div></section>
      <div id="play-tip" class="play-tip hidden" role="status"></div>
      <div id="session-notice" class="session-notice hidden"><p id="session-notice-copy" role="status"></p><button id="session-reconnect">重新连接</button><button id="session-continue">继续游玩 ▶</button></div>`;
    this.root.addEventListener('click', event => {
      const button = (event.target as HTMLElement).closest<HTMLElement>('button');
      if (!button) return;
      if (button.dataset.choose) {
        this.entryExplicit = true;
        this.chosen = button.dataset.choose;
        this.root.querySelectorAll<HTMLElement>('[data-choose]').forEach(role => role.classList.toggle('active', role.dataset.choose === this.chosen));
        this.updateEntry();
      }
      if (button.id === 'enter-world') this.actions.play(this.chosen);
      if (button.id === 'death-rebuild' && this.controlled) this.actions.play(this.controlled);
      if (button.dataset.play) this.actions.play(button.dataset.play);
      if (['choose-any', 'game-characters', 'death-choose'].includes(button.id)) this.openRoster();
      if (button.id === 'close-characters') this.closeRoster();
      if (button.id === 'observe-from-landing' || button.id === 'game-observe') this.observe();
      if (button.dataset.skill !== undefined) this.actions.skill(button.dataset.skill === '0' ? 'ability' : 'ability2');
      if (button.id === 'game-sound' || button.id === 'landing-sound') this.actions.sound();
      if (button.id === 'game-graphics' || button.id === 'landing-graphics') this.actions.graphics();
      if (button.id === 'game-pause') this.actions.pause();
      if (button.id === 'session-reconnect') this.actions.reconnect();
      if (button.id === 'session-continue' && !this.worldRunning) this.actions.pause(true);
      if (button.id === 'inspect-character' || button.id === 'game-inspect') this.actions.inspect(this.controlled ?? this.chosen);
    });
    this.el<HTMLInputElement>('character-search').addEventListener('input', event => { this.search = (event.target as HTMLInputElement).value.toLowerCase(); this.renderRoster(); });
    document.addEventListener('pointerlockchange', () => {
      this.el('mouse-hint').classList.toggle('hidden', Boolean(document.pointerLockElement));
    });
  }
  private el<T extends HTMLElement = HTMLElement>(id: string): T { return this.root.querySelector(`#${id}`)!; }
  setConnection(status: ConnectionHealth, latency?: number): void {
    this.connection = status;
    this.root.querySelector('.vital-world')!.textContent = status === 'ready' ? `${latency ?? 0} ms` : status === 'slow' ? '同步延迟' : '正在连接';
    this.updateEntry(); this.updateSessionNotice();
  }
  private updateSessionNotice(): void {
    const unavailable = this.connection === 'offline' || this.connection === 'connecting';
    const paused = Boolean(this.controlled && !this.worldRunning);
    this.el('session-notice').classList.toggle('hidden', !unavailable && !paused && this.connection !== 'slow');
    this.el('session-notice-copy').textContent = this.connection === 'offline' ? '连接中断，正在自动重连。恢复后接续角色进度。'
      : this.connection === 'connecting' ? '正在连接游戏并确认操作通道…首次唤醒服务器可能需要约一分钟。'
      : paused ? '世界已暂停，角色暂时不能移动。点击继续游玩。'
      : this.connection === 'slow' ? '操作同步延迟较高，正在检测连接。可以重连以重新同步当前进度。' : '';
    this.el('session-reconnect').classList.toggle('hidden', !['offline', 'slow'].includes(this.connection));
    this.el('session-continue').classList.toggle('hidden', unavailable || !paused);
  }
  get isChoosingCharacter(): boolean { return this.menuOpen; }
  toggleHUD(): void { document.body.classList.toggle('hud-hidden'); }
  openRoster(): void {
    this.menuOpen = true; this.actions.menu(true);
    if (document.pointerLockElement) document.exitPointerLock();
    this.el('character-select').classList.remove('hidden'); this.renderRoster();
  }
  private closeRoster(): void {
    this.menuOpen = false; this.el('character-select').classList.add('hidden');
    this.actions.menu(false); if (this.controlled) this.actions.resume();
  }
  observe(release = true): void {
    this.controlled = null; this.menuOpen = false;
    document.body.classList.remove('landing', 'playing', 'code-vision', 'bullet-time', 'neo-daily', 'film-story', 'film-mobil-scene');
    this.el('landing-screen').classList.add('hidden'); this.el('game-hud').classList.add('hidden'); this.el('character-select').classList.add('hidden');
    this.updateSessionNotice();
    if (release) this.actions.observe();
  }
  enter(id: string): void {
    this.lastPlayed = id; this.chosen = id;
    try { localStorage.setItem('matrix:last-character', id); } catch { /* World progress is saved on the server. */ }
    this.controlled = id; this.menuOpen = false;
    document.body.classList.remove('landing'); document.body.classList.add('playing');
    this.el('landing-screen').classList.add('hidden'); this.el('game-hud').classList.remove('hidden'); this.el('character-select').classList.add('hidden');
    this.actions.menu(false);
    this.el('game-dialogue').classList.add('hidden');
    this.message(id === this.storyActor ? '剧情检查点已恢复 · 按当前目标操作 · V 切换视角 · J 查看手记'
      : id === 'neo' ? 'J 生活与故事手记 · WASD 走动 · G 查看附近活动 · 先过好普通的一天' : 'F 连按：刺拳 → 直拳 → 正蹬 · X 闪避 · Q / C 角色技能 · H 隐藏界面');
  }
  viewChanged(firstPerson: boolean): void { this.el('view-label').textContent = firstPerson ? '第三人称' : '第一人称'; }
  message(text: string): void {
    this.el('play-tip').textContent = text; this.el('play-tip').classList.remove('hidden'); this.tipUntil = performance.now() + 4500;
  }
  private updateEntry(): void {
    const agent = this.agents[this.chosen];
    const button = this.el<HTMLButtonElement>('enter-world');
    button.disabled = !agent || this.connection === 'offline' || this.connection === 'connecting';
    const label = `${agent && agent.status !== 'alive' && !(agent.id === this.storyActor && this.storyContinuation) ? '重建并进入角色' : agent && this.storyActor === agent.id && !this.entryExplicit ? `继续 ${escape(agent.name)} 的剧情存档` : agent && this.lastPlayed === agent.id ? `继续 ${escape(agent.name)} 的进度` : agent?.controller ? '在此页面继续' : '进入角色'} <span>↗</span>`;
    if (button.innerHTML !== label) button.innerHTML = label;
  }
  update(agents: Record<string, AgentState>, simulation: SimulationState, neoLife?: NeoLifeState): void {
    this.agents = agents;
    this.worldRunning = simulation.running;
    this.storyActor = neoLife?.journey?.actor ?? null;
    this.storyContinuation = oracleAbsorptionActive(neoLife?.journey) && this.storyActor === 'oracle' && neoLife?.journey?.oracleAbsorption?.phase === 'done'
      || Boolean(neoLife?.journey && !neoLife.journey.visiting && neoLife.journey.scene === 'm3_neo_carried'
        && this.storyActor === 'neo' && neoLife.journey.epilogue?.phase === 'done');
    this.chosen = savedEntryCharacter(this.chosen, this.storyActor ?? undefined, this.entryExplicit || Boolean(this.controlled));
    this.root.querySelectorAll<HTMLElement>('[data-choose]').forEach(role => role.classList.toggle('active', role.dataset.choose === this.chosen));
    this.updateEntry();
    this.el('landing-live').textContent = `${simulation.population} 个角色${simulation.running ? '正在生活' : ' · 世界已暂停'}`;
    this.el('landing-status').textContent = simulation.running ? 'THE SIMULATION IS ALREADY RUNNING' : 'THE SIMULATION IS PAUSED';
    const title = this.el('landing-title'), copy = simulation.running ? '世界正在运行。<br><em>现在，进入其中。</em>' : '世界已暂停。<br><em>继续你的进度。</em>';
    if (title.innerHTML !== copy) title.innerHTML = copy;
    this.el('landing-world-state').textContent = simulation.running ? '一座从不为你停下的城市' : '接入角色后，点击 ▶ 继续时间。';
    this.el('roster-count').textContent = String(Object.keys(agents).length);
    if (performance.now() > this.tipUntil) this.el('play-tip').classList.add('hidden');
    if (this.menuOpen && performance.now() - this.lastRender > 1000) this.renderRoster();
    const player = this.controlled ? agents[this.controlled] : undefined;
    const diggerScene = Boolean(player && neoLife?.journey?.actor === player.id && diggersActive(neoLife.journey));
    const hammerGunner = Boolean(player?.id === 'ghost' && neoLife?.journey?.actor === player.id && !neoLife.journey.visiting
      && neoLife.journey.scene === 'm3_hammer_tunnels' && neoLife.journey.hammer?.gunnery && neoLife.journey.hammer.phase === 'riding');
    document.body.classList.toggle('film-hammer-gunner', hammerGunner);
    const gunner = Boolean(player && neoLife?.journey?.actor === player.id && !neoLife.journey.visiting
      && (hammerGunner || diggerScene && diggersLocked(neoLife.journey.diggers) || dockGateActive(neoLife.journey) || neoLife.journey.scene === 'm3_dock_battle' && neoLife.journey.dockGunnery?.phase === 'firing'));
    const driving = Boolean(player?.currentAction?.parameters.riding || gunner);
    const matrixPerforming = Boolean(neoLife?.journey && neoLife.journey.actor === player?.id && matrixEscapeLocked(neoLife.journey));
    const onePerforming = Boolean(neoLife?.journey && neoLife.journey.actor === player?.id && theOneLocked(neoLife.journey));
    const reloadedPerforming = Boolean(neoLife?.journey && neoLife.journey.actor === player?.id && reloadedLocked(neoLife.journey));
    const catchPerforming = Boolean(neoLife?.journey && neoLife.journey.actor === player?.id && catchLocked(neoLife.journey.catch));
    const farewellPerforming = Boolean(neoLife?.journey && neoLife.journey.actor === player?.id
      && neoLife.journey.scene === 'm3_farewell' && !neoLife.journey.visiting && farewellLocked(neoLife.journey.farewell));
    const deusPerforming = Boolean(neoLife?.journey && neoLife.journey.actor === player?.id
      && neoLife.journey.scene === 'm3_deus' && !neoLife.journey.visiting && deusPactLocked(neoLife.journey.deus));
    const smithFinaleScene = Boolean(neoLife?.journey && neoLife.journey.actor === player?.id
      && ['m3_rain', 'm3_surrender'].includes(neoLife.journey.scene) && !neoLife.journey.visiting);
    const smithFinalePerforming = Boolean(smithFinaleScene && smithFinaleLocked(neoLife?.journey?.smithFinale));
    const epilogueScene = Boolean(neoLife?.journey && neoLife.journey.actor === player?.id
      && ['m3_ceasefire', 'm3_neo_carried', 'm3_reset', 'm3_dawn'].includes(neoLife.journey.scene) && !neoLife.journey.visiting);
    const epiloguePerforming = Boolean(epilogueScene && trilogyEpilogueLocked(neoLife?.journey?.epilogue));
    const lastStandScene = player?.id === neoLife?.journey?.actor && dockLastStandActive(neoLife?.journey);
    document.body.classList.toggle('film-last-stand', lastStandScene);
    const dockReloadScene = player?.id === neoLife?.journey?.actor && dockReloadActive(neoLife?.journey);
    const dockReloadPerforming = dockReloadScene && (player?.id === 'mifune' || dockReloadLocked(neoLife?.journey?.dockReload));
    const performing = Boolean(player?.currentAction?.parameters.helElevator || player?.currentAction?.parameters.signal || player?.currentAction?.parameters.architect || player?.currentAction?.parameters.sourcePortal || player?.currentAction?.parameters.trinityTerminal || player?.currentAction?.parameters.trinityRelay || player?.currentAction?.parameters.freewayPickup || templeDefenseActive(neoLife?.journey) && templeDefenseLocked(neoLife?.journey?.templeSeal, neoLife?.journey?.templeBreach) || dockEvacuationActive(neoLife?.journey) && dockEvacuationLocked(neoLife?.journey?.dockEvacuation) || shaftSealActive(neoLife?.journey) && shaftSealLocked(neoLife?.journey?.shaftSeal) || dockBriefingActive(neoLife?.journey) && dockBriefingLocked(neoLife?.journey?.dockBriefing) || neoLife?.journey?.scene === 'm3_dock_reunion' && !neoLife.journey.visiting && dockReunionLocked(neoLife.journey.dockReunion) || player?.currentAction?.parameters.empOperator || player?.currentAction?.parameters.dockEmp !== undefined || lastStandScene && dockLastStandLocked(neoLife?.journey?.dockLastStand) || dockReloadPerforming || player?.currentAction?.parameters.truth || farewellPerforming || deusPerforming || smithFinalePerforming || epiloguePerforming || player?.currentAction?.parameters.farewell || player?.currentAction?.parameters.deusPact || player?.currentAction?.parameters.smithFinale || player?.currentAction?.parameters.epilogue || player?.currentAction?.parameters.persephone || player?.currentAction?.parameters.club || player?.currentAction?.parameters.workday || player?.currentAction?.parameters.meeting || player?.currentAction?.parameters.interrogation || player?.currentAction?.parameters.pills || player?.currentAction?.parameters.welcome || player?.currentAction?.parameters.sentinel || player?.currentAction?.parameters.interlude || player?.currentAction?.parameters.oracleVisit || player?.currentAction?.parameters.betrayal || player?.currentAction?.parameters.rescue || player?.currentAction?.parameters.government || player?.currentAction?.parameters.airRescue || player?.currentAction?.parameters.truckPassenger || matrixPerforming || onePerforming || reloadedPerforming || catchPerforming || player?.currentAction?.parameters.lobbyEntry || player?.currentAction?.parameters.filmPose || player?.currentAction?.parameters.spoon !== undefined || player?.currentAction?.parameters.vase !== undefined);
    document.body.classList.toggle('film-architect-scene', this.filmPlaying && neoLife?.journey?.scene === 'm2_architect' && !neoLife.journey.visiting);
    document.body.classList.toggle('film-driving', driving);
    document.body.classList.toggle('film-performing', performing || Boolean(player?.currentAction?.parameters.spoonLesson) || Boolean(player?.currentAction?.parameters.upperDigger));
    document.body.classList.toggle('film-upper-digger', Boolean(player?.currentAction?.parameters.upperDigger));
    document.body.classList.toggle('film-workday-scene', Boolean(player?.currentAction?.parameters.workday));
    document.body.classList.toggle('film-club-scene', Boolean(player?.currentAction?.parameters.club));
    document.body.classList.toggle('film-pill-scene', Boolean(player?.currentAction?.parameters.pills));
    document.body.classList.toggle('film-interrogation-scene', Boolean(player?.currentAction?.parameters.interrogation));
    document.body.classList.toggle('film-meeting-scene', Boolean(player?.currentAction?.parameters.meeting));
    this.filmPlaying = Boolean(player && neoLife?.journey?.actor === player.id);
    document.body.classList.toggle('film-story', this.filmPlaying);
    document.body.classList.toggle('film-hel-elevator', this.filmPlaying && neoLife?.journey?.scene === 'm3_hel_entry' && !neoLife.journey.visiting && neoLife.journey.step === 0);
    document.body.classList.toggle('film-mobil-scene', player?.currentLocation === 'film_mobil_station');
    document.body.classList.toggle('film-mirror-scene', this.filmPlaying && neoLife?.journey?.scene === 'm1_mirror' && !neoLife.journey.visiting);
    document.body.classList.toggle('film-pod-scene', this.filmPlaying && neoLife?.journey?.scene === 'm1_pod' && !neoLife.journey.visiting);
    document.body.classList.toggle('film-sixth-scene', this.filmPlaying && neoLife?.journey?.scene === 'm1_wall_exposed' && !neoLife.journey.visiting);
    document.body.classList.toggle('film-sixth-hold', this.filmPlaying && neoLife?.journey?.scene === 'm1_bathroom' && Boolean(neoLife.journey.betrayal?.sixth) && !neoLife.journey.visiting);
    document.body.classList.toggle('film-cabin-scene', this.filmPlaying && ['m1_cabin', 'm1_truth_return', 'm1_download'].includes(neoLife?.journey?.scene ?? '') && !neoLife?.journey?.visiting);
    document.body.classList.toggle('film-download-scene', this.filmPlaying && neoLife?.journey?.scene === 'm1_download' && !neoLife.journey.visiting);
    document.body.classList.toggle('film-construct-scene', this.filmPlaying && ['m1_construct', 'm1_truth_exit'].includes(neoLife?.journey?.scene ?? '') && !neoLife?.journey?.visiting);
    document.body.classList.toggle('film-truth-scene', this.filmPlaying && Boolean(player?.currentAction?.parameters.truth));
    document.body.classList.toggle('film-reloaded-scene', this.filmPlaying && Boolean(neoLife?.journey?.reloaded) && !neoLife?.journey?.visiting);
    document.body.classList.toggle('film-catch-scene', this.filmPlaying && neoLife?.journey?.scene === 'm2_catch' && !neoLife?.journey?.visiting);
    document.body.classList.toggle('film-burly-scene', this.filmPlaying && neoLife?.journey?.scene === 'm2_burly' && !neoLife.journey.visiting);
    document.body.classList.toggle('film-bane-scene', this.filmPlaying && neoLife?.journey?.scene === 'm3_bane' && !neoLife.journey.visiting);
    document.body.classList.toggle('film-farewell-scene', this.filmPlaying && neoLife?.journey?.scene === 'm3_farewell' && !neoLife.journey.visiting);
    document.body.classList.toggle('film-deus-scene', this.filmPlaying && neoLife?.journey?.scene === 'm3_deus' && !neoLife.journey.visiting);
    document.body.classList.toggle('film-smith-finale', smithFinaleScene);
    document.body.classList.toggle('film-epilogue-scene', epilogueScene);
    document.body.classList.toggle('film-park-conversation', epiloguePerforming && neoLife?.journey?.scene === 'm3_dawn');
    document.body.classList.toggle('film-grid-scene', this.filmPlaying && ['m2_plan', 'm2_power', 'm2_vigilant', 'm2_blackout', 'm2_relay', 'm2_backup', 'm2_key_door'].includes(neoLife?.journey?.scene ?? '') && !neoLife?.journey?.visiting);
    document.body.classList.toggle('film-finale-scene', this.filmPlaying && ['m2_ship_lost', 'm2_stop_sentinels'].includes(neoLife?.journey?.scene ?? '') && !neoLife?.journey?.visiting);
    document.body.classList.toggle('film-mountain-flight', this.filmPlaying && neoLife?.journey?.scene === 'm2_mountain' && ['takeoff', 'flying', 'arrived'].includes(neoLife.journey.mountain?.phase ?? ''));
    const rescueScene = this.filmPlaying && ['m1_rescue_decision', 'm1_guns'].includes(neoLife?.journey?.scene ?? '') && !neoLife?.journey?.visiting;
    document.body.classList.toggle('film-rescue-scene', rescueScene);
    const armed = Boolean(this.filmPlaying && !neoLife?.journey?.visiting && (gunner || neoLife?.journey?.scene === 'm1_lobby' || neoLife?.journey?.scene === 'm3_hel_entry' && neoLife.journey.fighting));
    const pointerLock = Boolean(document.pointerLockElement);
    this.el('attack-keys').textContent = armed || diggerScene ? pointerLock ? '左键 / T' : 'T' : pointerLock ? 'F / 左键' : 'F';
    this.el('attack-label').textContent = diggerScene ? '双管火箭' : hammerGunner ? '船尾机炮' : gunner ? 'APU 机炮' : armed ? '射击 · F 近战' : '连击';
    this.el('r-label').textContent = gunner ? '炮位' : armed ? '换弹' : '出口接入';
    this.el('mouse-hint').textContent = armed ? '点击锁定鼠标 · 朝向辅助瞄准 · 左键 / T 射击 · R 换弹 · 右键观察' : '点击画面锁定鼠标 · F 连击，锁定后也可用左键 · 右键观察 · Esc 释放';
    if (!pointerLock) this.el('mouse-hint').textContent = armed || diggerScene ? '左键拖动瞄准 · T 射击 · F 近战 · 右键观察' : '左键拖动视角 · F 连击 · 右键观察 · Esc 菜单';
    if (driving) this.el('mouse-hint').textContent = neoLife?.journey?.hammer?.maneuver
      ? 'W / S 推进制动 · A / D 横移 · 空格 / C 升降 · Q 左滚 / E 右滚 · V 视角 · J 手记'
      : 'W 加速 · S 刹车 · A / D 转向 · V 切换视角 · J 手记';
    if (driving && neoLife?.journey?.apu?.clearingCaptain) this.el('mouse-hint').textContent = 'W 直行跨过队长 · S 刹车 · V 切换视角 · J 手记';
    if (driving && !pointerLock) this.el('mouse-hint').textContent += ' · 左键拖动观察';
    if (this.filmPlaying && !neoLife?.journey?.visiting && ['m3_defense', 'm3_sun'].includes(neoLife?.journey?.scene ?? '') && !neoLife?.journey?.logos)
      this.el('mouse-hint').textContent = `${neoLife?.journey?.logosEntry ? 'G 继续穿云' : 'G 启航'} · V 切换驾驶舱视角 · 左键拖动观察 · J 手记`;
    if (neoLife?.journey?.logos?.phase === 'riding') this.el('mouse-hint').textContent = neoLife.journey.logos.mode === 'defense'
      ? 'W 爬升 · S 俯冲 · A / D 横移 · G Neo 感知 · V 切换视角'
      : neoLife.journey.logos.ignition ? `${logosIgnitionText(neoLife.journey.logos)} · V 切换视角`
      : neoLife.journey.logos.stage === 'stall' ? '动力失效 · V 切换视角 · 左键拖动观察 · J 手记'
        : neoLife.journey.logos.stage === 'sun' ? '观察真实的阳光 · V 切换视角 · J 手记' : 'W 爬升穿云 · A / D 修正姿态 · V 切换视角 · J 手记';
    if (neoLife?.journey?.logos?.phase === 'arrived' && !neoLife.journey.visiting)
      this.el('mouse-hint').textContent = '本段航程已保存 · G 继续下一段 · V 切换视角 · J 手记';
    if (neoLife?.journey?.scene === 'm3_farewell' && !neoLife.journey.visiting) this.el('mouse-hint').textContent = neoLife.journey.step >= FILM_SCENE_BY_ID.m3_farewell.steps.length
      ? 'J 打开手记，继续下一段 · 前往机器城 · V 切换视角'
      : neoLife.journey.farewell?.phase === 'still' ? 'J 打开手记，记录 Neo 对告别的理解 · V 切换视角'
      : farewellPerforming ? '鼠标观察 · V 切换视角 · 当前告别动作自动保存' : 'WASD 穿过残骸 · 靠近 Trinity 后按 G';
    if (neoLife?.journey?.scene === 'm3_deus' && !neoLife.journey.visiting) this.el('mouse-hint').textContent = neoLife.journey.deus?.phase === 'swarm'
      ? '继续按住 G 站稳 · 松开会失去谈判机会 · V 切换视角'
      : neoLife.journey.deus?.phase === 'terms' ? 'J 打开手记提出和平条件 · V 切换视角'
        : neoLife.journey.deus?.phase === 'consent' ? '按住 G 同意颈后接入 · V 切换视角'
          : deusPerforming ? '鼠标观察 · V 切换视角 · 当前谈判动作自动保存' : 'WASD 穿过光廊 · 靠近平台后按 G';
    if (smithFinaleScene) {
      const phase = neoLife?.journey?.smithFinale?.phase;
      this.el('mouse-hint').textContent = smithOracleRestored(neoLife?.journey?.smithFinale) ? '剧情观察 · 先知从感染中恢复 · 当前进度自动保存'
        : ['ground_dodge', 'air_dodge', 'interior_dodge', 'sky_dodge', 'pit_dodge'].includes(phase ?? '') ? '现在按 X 闪避 · V 切换视角'
        : ['ground_counter', 'air_counter', 'interior_counter', 'sky_counter', 'pit_counter'].includes(phase ?? '') ? '现在按 F 反击 · V 切换视角'
          : phase === 'descent' ? '按住 G 调整坠落姿态 · V 切换视角'
            : phase === 'crater' || phase === 'pit_recovery' ? '按住 G 从陨石坑站起 · V 切换视角'
              : phase === 'surrender' ? '按住 G 明确停止抵抗 · V 切换视角'
                : ['choice', 'vision', 'understanding', 'failed'].includes(phase ?? '') ? 'J 打开手记作出选择 · V 切换视角'
                  : phase === 'reply' ? '按 G 亲自回答 Smith · V 切换视角'
                    : phase === 'charge_ready' ? '按 G 主动迎战 · V 切换视角'
                  : phase === 'ready' || phase === 'assault_ready' ? '靠近目标后按 G · V 切换视角'
                    : smithFinalePerforming ? '鼠标观察 · V 切换视角 · 当前动作自动保存' : 'WASD 前往大道中央 · J 查看手记';
    }
    if (epilogueScene) this.el('mouse-hint').textContent = epiloguePerforming
      ? '鼠标观察 · V 切换视角 · 尾声当前节拍自动保存'
      : neoLife?.journey?.epilogue?.phase === 'choice' ? 'J 打开手记，要求建筑师说明和平条件'
        : 'WASD 前往当前目标 · 靠近后按 G · J 查看手记';
    if (dockReloadScene) this.el('mouse-hint').textContent = dockReloadText(neoLife?.journey?.dockReload) + ' · V 切换视角';
    if (player?.currentAction?.parameters.empOperator) this.el('mouse-hint').textContent = empOperatorText(player.currentAction.parameters.empOperator as EmpOperator) + ' · V 切换视角';
    if (player?.currentAction?.parameters.dockEmp !== undefined) this.el('mouse-hint').textContent = '鼠标观察 · V 切换船坞 / Link 视角 · 暂停会保留当前进度';
    if (neoLife?.journey?.scene === 'm3_dock_reunion' && neoLife.journey.dockReunion) this.el('mouse-hint').textContent = dockReunionText(neoLife.journey.dockReunion as DockReunion) + ' · V 切换视角';
    if (dockEvacuationActive(neoLife?.journey)) this.el('mouse-hint').textContent = dockEvacuationText(neoLife?.journey?.dockEvacuation) + ' · V 切换视角';
    if (shaftSealActive(neoLife?.journey)) this.el('mouse-hint').textContent = shaftSealText(neoLife?.journey?.shaftSeal) + ' · V 切换视角';
    if (dockBriefingActive(neoLife?.journey)) this.el('mouse-hint').textContent = dockBriefingText(neoLife?.journey?.dockBriefing) + ' · V 切换视角';
    if (templeDefenseActive(neoLife?.journey)) this.el('mouse-hint').textContent = templeDefenseText(neoLife?.journey?.templeSeal, neoLife?.journey?.scene === 'm3_temple_breach' ? neoLife.journey.templeBreach : undefined) + ' · V 切换视角';
    if (helGarageActive(neoLife?.journey)) this.el('mouse-hint').textContent = helGarageText(neoLife?.journey?.helGarage) + ' · V 切换视角';
    if (neoLife?.journey?.scene === 'm3_hel_entry' && !neoLife.journey.visiting && neoLife.journey.step === 0) this.el('mouse-hint').textContent = helElevatorText(neoLife.journey.helElevator) + ' · V 切换视角';
    if (neoLife?.journey?.scene === 'm3_upper_digger' && neoLife.journey.actor === player?.id && !neoLife.journey.visiting) this.el('mouse-hint').textContent = upperDiggerText(neoLife.journey.upperDigger);
    if (diggerScene) this.el('mouse-hint').textContent = diggersText(neoLife?.journey?.diggers) + ' · V 切换视角';
    if (gunner && !diggerScene) this.el('mouse-hint').textContent = '鼠标瞄准 · 左键 / T 开炮 · V 切换视角 · J 手记';
    if (hammerGunner) this.el('mouse-hint').textContent = `${pointerLock ? '鼠标瞄准 · 左键 / T 开炮' : '左键拖动瞄准 · T 开炮'} · 对准战术屏准星 · V 视角 · J 交接驾驶`;
    document.body.classList.toggle('neo-daily', Boolean(player?.id === 'neo' && neoLife && !player.isAwakened));
    if (!player) return;
    this.updateSessionNotice();
    this.el('player-name').textContent = player.name.toUpperCase();
    this.el('player-initial').textContent = player.name[0];
    const unresponsive = player.currentAction?.parameters.finaleComa === true;
    this.el('player-identity').textContent = `${CHARACTERS[player.id]?.nameCn ?? player.name} / ${unresponsive ? '身体没有回应' : player.faction === 'machines' ? '安全程序' : player.isAwakened ? '已觉醒' : '尚未觉醒'}`;
    this.el('player-health').style.width = unresponsive ? '0%' : `${player.health / player.maxHealth * 100}%`;
    this.el('player-health-value').textContent = unresponsive ? '未明' : String(Math.ceil(player.health));
    this.el('player-energy').style.width = `${player.mind?.energy ?? 100}%`;
    this.el('game-world').textContent = player.isInMatrix ? 'MATRIX / 01' : 'REAL WORLD / ZION';
    this.el('game-location').textContent = LOCATIONS[player.currentLocation]?.nameCn ?? '城市街道';
    this.el('game-population').textContent = `${simulation.population} SIGNALS`;
    this.el('game-pause').textContent = simulation.running ? 'Ⅱ' : '▶ 继续时间';
    this.el('game-pause').title = simulation.running ? '暂停世界' : '继续世界时间';
    this.el('game-pause').setAttribute('aria-label', this.el('game-pause').title);
    this.el('player-death').classList.toggle('hidden', player.status !== 'dead');
    this.el('death-rebuild').textContent = this.filmPlaying ? '从剧情检查点重试 ↗' : '重建这个角色 ↗';
    this.el('player-death').querySelector('p')!.textContent = this.filmPlaying ? '恢复生命并返回当前目标，已完成的剧情会保留。' : '重建角色会恢复生命，并保留已有的记忆与关系。';
    this.el('game-event').querySelector('.eyebrow')!.textContent = this.filmPlaying ? 'SCENE MEMORY' : 'SOMEWHERE IN THE CITY';
    if (this.filmPlaying) this.el('game-event').querySelector('p')!.textContent = neoLife!.journey!.finished
      ? '停战与本轮反思已经保存。下一轮生活由你在手记中主动开始。' : neoLife!.journey!.lastText;
    playerSkills(player).forEach((id, slot) => {
      const skill = COMBAT_SKILLS[id]; const cooldown = player.combatCooldowns?.[id] ?? 0;
      const locked = player.id === 'neo' && !neoSkillUnlocked(neoLife, slot);
      const seraphDuel = this.filmPlaying && neoLife?.journey?.scene === 'm2_seraph' && Boolean(neoLife.journey.fighting) && !neoLife.journey.visiting;
      const mobilBound = this.filmPlaying && neoLife?.journey?.actor === player.id && !neoLife.journey.visiting
        && ['m3_mobil', 'm3_family', 'm3_trainman'].includes(neoLife.journey.scene);
      this.el(`player-skill-${slot}`).textContent = skill.name;
      this.el(`skill-detail-${slot}`).textContent = skill.description;
      this.el(`skill-status-${slot}`).textContent = mobilBound ? '线路封锁' : seraphDuel ? '近身考验' : locked ? '剧情解锁' : skill.matrixOnly && !player.isInMatrix ? '矩阵内' : cooldown > 0 ? `${Math.ceil(cooldown)}s` : '就绪';
      const button = this.root.querySelector<HTMLButtonElement>(`[data-skill="${slot}"]`)!;
      button.disabled = diggerScene || driving || lastStandScene || dockReloadScene || farewellPerforming || smithFinalePerforming || mobilBound || seraphDuel || locked || cooldown > 0 || !simulation.running || player.status !== 'alive' || skill.matrixOnly && !player.isInMatrix;
      button.title = skill.description;
      button.style.setProperty('--cooldown', `${cooldown / skill.cooldown * 100}%`);
    });
    document.body.classList.toggle('code-vision', player.activeEffects.some(e => e.visualEffect === 'code_overlay'));
    document.body.classList.toggle('bullet-time', player.activeEffects.some(e => e.visualEffect === 'slow_motion'));
    const nearby = Object.values(agents).filter(a => a.id !== player.id && a.status === 'alive' && !a.currentAction?.parameters.finaleComa && a.isInMatrix === player.isInMatrix && distance(a.position, player.position) < 14)
      .sort((a, b) => distance(a.position, player.position) - distance(b.position, player.position));
    const helElevatorScene = this.filmPlaying && (helElevatorLocked(neoLife?.journey) || helDanceDoorLocked(neoLife?.journey));
    const sentinelScene = this.filmPlaying && neoLife?.journey?.scene === 'm1_sentinels' && !neoLife.journey.visiting;
    const interludeScene = this.filmPlaying && ['m1_cypher_console', 'm1_steak', 'm1_meal'].includes(neoLife?.journey?.scene ?? '') && !neoLife?.journey?.visiting;
    const oracleScene = this.filmPlaying && neoLife?.journey?.scene === 'm1_oracle' && Boolean(neoLife.journey.oracle?.consultation) && !neoLife.journey.visiting;
    const betrayalScene = this.filmPlaying && Boolean(neoLife?.journey?.betrayal) && !neoLife?.journey?.visiting;
    const lobbyScene = this.filmPlaying && ['m1_lobby', 'm3_hel_entry'].includes(neoLife?.journey?.scene ?? '') && Boolean(neoLife?.journey?.fighting) && !neoLife?.journey?.visiting;
    const governmentScene = this.filmPlaying && Boolean(neoLife?.journey?.government) && !neoLife?.journey?.visiting;
    const airRescueScene = this.filmPlaying && Boolean(neoLife?.journey?.airRescue) && !neoLife?.journey?.visiting;
    const matrixEscapeScene = this.filmPlaying && Boolean(neoLife?.journey?.matrixEscape) && !neoLife?.journey?.visiting;
    const theOneScene = this.filmPlaying && Boolean(neoLife?.journey?.theOne) && !neoLife?.journey?.visiting;
    const truckScene = this.filmPlaying && neoLife?.journey?.scene === 'm2_trucks' && !neoLife.journey.visiting && neoLife.journey.step < 3;
    const baneScene = this.filmPlaying && neoLife?.journey?.scene === 'm3_bane' && !neoLife.journey.visiting;
    const farewellScene = this.filmPlaying && neoLife?.journey?.scene === 'm3_farewell' && !neoLife.journey.visiting;
    const seraphOracleScene = this.filmPlaying && !neoLife?.journey?.visiting && (neoLife?.journey?.scene === 'm2_bench' || neoLife?.journey?.scene === 'm2_seraph');
    const awakeningScene = this.filmPlaying && cinematicTalkSuppressed(neoLife?.journey?.scene, neoLife?.journey?.visiting, neoLife?.journey?.step);
    this.el('game-interaction').classList.toggle('hidden', nearby.length === 0 || player.status === 'dead' || helGarageActive(neoLife?.journey) || Boolean(player.currentAction?.parameters.architect || player.currentAction?.parameters.sourcePortal || player.currentAction?.parameters.freewayPickup || player.currentAction?.parameters.riding || player.currentAction?.parameters.lobbyEntry) || this.filmPlaying && neoLife?.journey?.scene === 'm2_architect' && !neoLife.journey.visiting || awakeningScene || helElevatorScene || sentinelScene || interludeScene || oracleScene || seraphOracleScene || betrayalScene || rescueScene || lobbyScene || governmentScene || airRescueScene || matrixEscapeScene || theOneScene || truckScene || baneScene || farewellScene || smithFinaleScene || epilogueScene || this.filmPlaying && Boolean(neoLife?.journey?.reloaded || neoLife?.journey?.scene === 'm2_catch') && !neoLife?.journey?.visiting);
    this.el('game-interaction').querySelector('span')!.textContent = nearby[0] ? `与 ${nearby[0].name} 交谈` : '';
    this.el('game-objective').textContent = player.isAwakened ? '你会怎样改变这个世界？' : '寻找现实背后的真相';
    this.el('game-objective-copy').textContent = player.isAwakened ? '结识同伴、探索城市，或前往地铁站寻找出口。' : `怀疑 ${Math.round(player.mind?.suspicion ?? 0)}% · 目击异常，与可信的觉醒者交谈。`;
    this.drawMap(player);
  }
  private renderRoster(): void {
    this.lastRender = performance.now();
    const agents = Object.values(this.agents).filter(a => `${a.name} ${CHARACTERS[a.id]?.nameCn} ${FACTIONS[a.faction]}`.toLowerCase().includes(this.search));
    this.el('available-count').textContent = `${agents.length} 个角色`;
    this.el('character-grid').innerHTML = agents.map(agent => `<button class="character-card" data-play="${escape(agent.id)}" style="--role-color:${FACTION_COLORS[agent.faction] ?? '#b1ccab'}"><div class="character-card-top"><span>${escape(agent.name[0])}</span><small>${agent.isInMatrix ? 'MATRIX' : 'REAL WORLD'}</small><b>↗</b></div><h3>${escape(agent.name)}</h3><p class="roster-skills">${playerSkills(agent).map(id => COMBAT_SKILLS[id].name).join(' / ')}</p><p>${escape(CHARACTERS[agent.id]?.nameCn ?? '')} · ${escape(FACTIONS[agent.faction] ?? agent.faction)}</p><div class="character-card-bottom"><span>${agent.id === this.storyActor && this.storyContinuation ? '继续剧情' : agent.status !== 'alive' ? '重建并接入' : agent.id === this.controlled ? '返回当前角色' : agent.controller ? '在此页面继续' : agent.id === this.lastPlayed ? '继续上次进度' : agent.isAwakened ? '已觉醒' : '未觉醒'}</span><span>${escape(LOCATIONS[agent.currentLocation]?.nameCn ?? '')}</span></div></button>`).join('') || '<p>没有匹配的角色。</p>';
  }
  event(event: WorldEvent): void {
    if (this.filmPlaying) return;
    if (event.id === this.lastEvent || event.importance < 7) return;
    this.lastEvent = event.id;
    this.el('game-event').querySelector('p')!.textContent = `${event.title ?? event.description} · ${LOCATIONS[event.location]?.nameCn ?? event.location}`;
  }
  private dialogueTimer = 0;
  dialogue(speaker: string, content: string): boolean {
    if (!this.controlled) return false;
    const player = this.agents[this.controlled]; const other = this.agents[speaker];
    if (!player || !other || distance(player.position, other.position) > 30 || player.isInMatrix !== other.isInMatrix) return false;
    this.el('game-dialogue').classList.remove('hidden');
    this.el('game-dialogue').querySelector('span')!.textContent = other.name;
    this.el('game-dialogue').querySelector('p')!.textContent = content;
    window.clearTimeout(this.dialogueTimer);
    this.dialogueTimer = window.setTimeout(() => this.el('game-dialogue').classList.add('hidden'), 6500);
    return true;
  }
  private drawMap(player: AgentState): void {
    const canvas = this.el<HTMLCanvasElement>('game-minimap'); const ctx = canvas.getContext('2d')!;
    ctx.clearRect(0, 0, 360, 230); ctx.strokeStyle = '#3b5c453b'; ctx.lineWidth = 1;
    const scale = 0.75;
    const set = filmSetAt(player.position, player.isInMatrix);
    if (set) {
      const x = 180 + (set.center.x - player.position.x) * scale; const z = 115 + (set.center.z - player.position.z) * scale;
      ctx.fillStyle = '#526c483b'; ctx.strokeStyle = '#a4b79a';
      ctx.fillRect(x - set.width * scale / 2, z - set.depth * scale / 2, set.width * scale, set.depth * scale);
      ctx.strokeRect(x - set.width * scale / 2, z - set.depth * scale / 2, set.width * scale, set.depth * scale);
      ctx.fillStyle = '#bbcaad';
      for (const o of filmObstacles(set)) {
        if (o.circleRadius === undefined) ctx.fillRect(x + (o.x - o.width / 2) * scale, z + (o.z - o.depth / 2) * scale, o.width * scale, o.depth * scale);
        else {
          ctx.beginPath(); ctx.arc(x + o.x * scale, z + o.z * scale, o.circleRadius * scale, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.strokeStyle = '#3b5c453b';
    }
    for (let n = -8; n < 8; n++) {
      const x = 180 + (Math.round(player.position.x / 80) * 80 + n * 80 - player.position.x) * scale;
      const z = 115 + (Math.round(player.position.z / 80) * 80 + n * 80 - player.position.z) * scale;
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 230); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, z); ctx.lineTo(360, z); ctx.stroke();
    }
    for (const agent of Object.values(this.agents)) {
      if (agent.id === player.id || agent.isInMatrix !== player.isInMatrix || agent.status !== 'alive') continue;
      ctx.fillStyle = FACTION_COLORS[agent.faction] ?? '#b2caa7';
      ctx.beginPath(); ctx.arc(180 + (agent.position.x - player.position.x) * scale, 115 + (agent.position.z - player.position.z) * scale, 3, 0, Math.PI * 2); ctx.fill();
    }
    ctx.save(); ctx.translate(180, 115); ctx.rotate(-player.rotation + Math.PI);
    ctx.fillStyle = '#d6ffc5'; ctx.beginPath(); ctx.moveTo(0, -7); ctx.lineTo(5, 6); ctx.lineTo(0, 3); ctx.lineTo(-5, 6); ctx.closePath(); ctx.fill(); ctx.restore();
    ctx.strokeStyle = '#a4d79355'; ctx.beginPath(); ctx.arc(180, 115, 30, 0, Math.PI * 2); ctx.stroke();
  }
}
