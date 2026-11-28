import assert from 'node:assert/strict';
import test from 'node:test';
import { cinematicTalkSuppressed, PlayerExperience, savedEntryCharacter } from '../packages/client/src/player/PlayerExperience.js';
import type { AgentState, SimulationState, NeoLifeState } from '@auto_matrix/shared';

test('paused and offline play show distinct actionable notices, including during a slow connection', () => {
  const elements = new Map<string, any>();
  const element = (id: string) => {
    if (!elements.has(id)) elements.set(id, { textContent: '', innerHTML: '', hidden: false,
      classList: { toggle(_name: string, hidden: boolean) { elements.get(id).hidden = hidden; } } });
    return elements.get(id);
  };
  const ui = Object.assign(Object.create(PlayerExperience.prototype), {
    root: { querySelector: element }, controlled: 'neo', chosen: 'neo', worldRunning: false,
    agents: { neo: { id: 'neo', name: 'Neo', status: 'alive' } },
  }) as PlayerExperience;
  ui.setConnection('ready', 240);
  assert.equal(element('#session-notice').hidden, false);
  assert.match(element('#session-notice-copy').textContent, /已暂停.*不能移动/);
  assert.equal(element('#session-continue').hidden, false);
  ui.setConnection('slow');
  assert.equal(element('#session-continue').hidden, false, 'slow but connected players can still resume time');
  ui.setConnection('offline');
  assert.match(element('#session-notice-copy').textContent, /连接中断/);
  assert.equal(element('#session-continue').hidden, true);
  assert.equal(element('#session-reconnect').hidden, false);
  assert.equal(element('#enter-world').disabled, true);
  Object.assign(ui, { worldRunning: true }); ui.setConnection('ready', 180);
  assert.equal(element('#session-notice').hidden, true);
  assert.equal(element('#enter-world').disabled, false);
});

test('the continue notice requests resume while repeated toolbar clicks request toggles', t => {
  const previous = Object.getOwnPropertyDescriptor(globalThis, 'document');
  let clicked!: (event: any) => void;
  const root = { id: '', innerHTML: '', addEventListener(type: string, listener: typeof clicked) { if (type === 'click') clicked = listener; },
    querySelector() { return { addEventListener() {} }; } };
  Object.assign(globalThis, { document: { createElement: () => root, body: { appendChild() {}, classList: { add() {} } }, addEventListener() {} } });
  t.after(() => { if (previous) Object.defineProperty(globalThis, 'document', previous); else Reflect.deleteProperty(globalThis, 'document'); });
  const requests: (boolean | undefined)[] = [];
  const ui = new PlayerExperience({ play() {}, observe() {}, menu() {}, resume() {}, pause: (resumeOnly?: boolean) => { requests.push(resumeOnly); },
    reconnect() {}, inspect() {}, skill() {}, sound() {}, graphics() {} });
  Object.assign(ui, { worldRunning: false });
  const click = (id: string) => clicked({ target: { closest: () => ({ id, dataset: {} }) } });
  click('session-continue'); click('game-pause'); click('game-pause');
  assert.deepEqual(requests, [true, undefined, undefined], 'stale displayed state cannot turn an explicit continue into a toggle');
});

test('landing resumes the saved story actor instead of an unrelated browser-local character', () => {
  assert.equal(savedEntryCharacter('morpheus', 'tank', false), 'tank');
  assert.equal(savedEntryCharacter('neo', 'morpheus', false), 'morpheus');
  assert.equal(savedEntryCharacter(null, undefined, false), 'neo');
});

test('an explicit landing choice still overrides the saved story actor', () => {
  assert.equal(savedEntryCharacter('smith', 'tank', true), 'smith');
});

test('red-dress observation keeps ambient E prompts off the gunman and restores them on a later visit', () => {
  assert.equal(cinematicTalkSuppressed('m1_red_dress', undefined, 1), true);
  assert.equal(cinematicTalkSuppressed('m1_red_dress', 'film_red_dress_plaza', 1), false);
});

test('Construct and desert story beats keep ambient conversation prompts out of the reveal', () => {
  for (const scene of ['m1_construct', 'm1_desert']) {
    assert.equal(cinematicTalkSuppressed(scene, undefined), true, `${scene} uses its own G action during the reveal`);
    assert.equal(cinematicTalkSuppressed(scene, 'film_real_desert'), false, 'visiting the set outside the active story keeps normal talk');
  }
  assert.equal(cinematicTalkSuppressed('m1_recovery', undefined, 0), true, 'bedside conversation must not cover the needle performance');
  assert.equal(cinematicTalkSuppressed('m1_recovery', undefined, 1), false, 'conversation returns after Neo stands and regains control');
  assert.equal(cinematicTalkSuppressed('m1_pod', undefined, 1), true, 'rescue crew use the saved boarding performance, not ambient talk');
  assert.equal(cinematicTalkSuppressed('m1_pod', 'film_pods', 1), false, 'visiting keeps normal talk');
  assert.equal(cinematicTalkSuppressed('m1_spoon', undefined, 0), true, 'ambient E prompts must not cover the held-G spoon interaction');
  assert.equal(cinematicTalkSuppressed('m1_spoon', undefined, 1), false, 'ordinary conversation returns when the focus exercise is finished');
  assert.equal(cinematicTalkSuppressed(undefined, undefined), false);
});

test('wall escape keeps ambient conversation out of breaking, climbing and rescue controls', () => {
  for (const step of [0, 1, 2, 3, 4]) assert.equal(cinematicTalkSuppressed('m1_wetwall', undefined, step), true);
  assert.equal(cinematicTalkSuppressed('m1_wetwall', 'film_ambush_house', 1), false, 'visiting outside the escape keeps ordinary conversation');
});

test('APU loading keeps ambient talk out of the handhold and kick controls', () => {
  assert.equal(cinematicTalkSuppressed('m3_dock_battle', undefined, 1), true);
  assert.equal(cinematicTalkSuppressed('m3_dock_battle', undefined, 2), true, 'Mifune’s last orders use the specific G action');
  assert.equal(cinematicTalkSuppressed('m3_dock_battle', 'film_zion_hangar', 1), false);
});

test('Link’s EMP controls and exterior shot suppress nearby ambient conversation', () => {
  for (const step of [0, 1]) assert.equal(cinematicTalkSuppressed('m3_emp', undefined, step), true);
  assert.equal(cinematicTalkSuppressed('m3_emp', 'film_hammer_deck', 1), false);
});

test('the midnight watch and explosion keep ambient conversation out of the observation view', () => {
  assert.equal(cinematicTalkSuppressed('m2_blackout', undefined, 0), true);
  assert.equal(cinematicTalkSuppressed('m2_blackout', 'film_power_station', 0), false);
});

test('the real-world signal and collapse suppress ambient E talk while a later visit keeps it', () => {
  for (const step of [0, 1, 2]) assert.equal(cinematicTalkSuppressed('m2_stop_sentinels', undefined, step), true);
  assert.equal(cinematicTalkSuppressed('m2_stop_sentinels', 'film_service_tunnels', 1), false);
});

test('Mobil conversations and the refusal use their story controls without overlapping ambient E talk', () => {
  for (const scene of ['m3_mobil', 'm3_family', 'm3_trainman']) {
    for (const step of [0, 1, 2, 3, 4]) assert.equal(cinematicTalkSuppressed(scene, undefined, step), true);
    assert.equal(cinematicTalkSuppressed(scene, 'film_mobil_station', 0), false, 'a later visit keeps ordinary conversation');
  }
});

test('Link’s descent and reunion use their own controls instead of ambient E conversation', () => {
  for (const step of [0, 1, 2, 3]) assert.equal(cinematicTalkSuppressed('m3_dock_reunion', undefined, step), true);
  assert.equal(cinematicTalkSuppressed('m3_dock_reunion', 'film_zion_hangar', 1), false);
});

test('the captains’ lift and Lock briefing keep ambient E prompts out of the manual G responses', () => {
  for (const step of [0, 1, 2, 3, 4, 5]) assert.equal(cinematicTalkSuppressed('m3_dock_briefing', undefined, step), true);
  assert.equal(cinematicTalkSuppressed('m3_dock_briefing', 'film_zion_personnel', 2), false, 'ordinary conversation remains available on a later visit');
});

test('temple artillery and the final city breach keep ambient talk out of their saved actions', () => {
  for (const scene of ['m3_temple_defense', 'm3_temple_breach']) {
    for (const step of [0, 1, 2, 3, 4]) assert.equal(cinematicTalkSuppressed(scene, undefined, step), true);
    assert.equal(cinematicTalkSuppressed(scene, 'film_zion_temple', 1), false);
  }
});

test('the last doors keep ambient E prompts out of the key handoff and source continuation', () => {
  for (const step of [3, 4, 5, 6]) assert.equal(cinematicTalkSuppressed('m2_key_door', undefined, step), true);
  assert.equal(cinematicTalkSuppressed('m2_key_door', 'film_source_corridor', 5), false, 'a later visit keeps ordinary conversation');
  assert.equal(cinematicTalkSuppressed('m2_key_door', undefined, 0), false, 'the entry remains outside the scripted handoff');
});

test('Hel keeps ambient talk out of the elevator and coat-check actions, but restores it outside the active scene', () => {
  for (const step of [0, 1, 2, 3, 4]) assert.equal(cinematicTalkSuppressed('m3_hel_entry', undefined, step), true);
  assert.equal(cinematicTalkSuppressed('m3_hel_entry', undefined, 5), false);
  assert.equal(cinematicTalkSuppressed('m3_hel_entry', 'film_club_hel', 0), false);
});

test('a paused save is presented as paused before entry and its landing status follows resume', t => {
  const elements = new Map<string, { textContent: string; innerHTML: string; classList: { add(): void } }>();
  const element = (id: string) => {
    if (!elements.has(id)) elements.set(id, { textContent: '', innerHTML: '', classList: { add() {} } });
    return elements.get(id)!;
  };
  const document = globalThis.document; t.after(() => { globalThis.document = document; });
  globalThis.document = { body: { classList: { toggle() {} } } } as unknown as Document;
  const ui = Object.assign(Object.create(PlayerExperience.prototype), { root: { querySelector: element, querySelectorAll: () => [] },
    chosen: 'neo', lastPlayed: 'neo', controlled: null, menuOpen: false, entryExplicit: false, tipUntil: Infinity });
  const agents = { neo: { id: 'neo', name: 'Neo', status: 'alive' } as AgentState };
  ui.update(agents, { running: false, population: 85 } as SimulationState);
  assert.match(element('#landing-live').textContent, /85.*暂停/);
  assert.match(element('#landing-title').innerHTML, /世界已暂停/);
  assert.match(element('#landing-status').textContent, /PAUSED/);
  assert.match(element('#landing-world-state').textContent, /继续时间/);
  assert.match(element('#enter-world').innerHTML, /继续 Neo 的进度/);
  ui.update(agents, { running: true, population: 85 } as SimulationState);
  assert.match(element('#landing-live').textContent, /正在生活/);
  assert.match(element('#landing-title').innerHTML, /世界正在运行/);
  assert.match(element('#landing-status').textContent, /RUNNING/);
  assert.doesNotMatch(element('#landing-world-state').textContent, /继续时间/);
});

test('the assimilated Oracle continues her saved scene without a rebuild prompt', t => {
  const elements = new Map<string, { textContent: string; innerHTML: string; classList: { add(): void } }>();
  const element = (id: string) => {
    if (!elements.has(id)) elements.set(id, { textContent: '', innerHTML: '', classList: { add() {} } });
    return elements.get(id)!;
  };
  const document = globalThis.document; t.after(() => { globalThis.document = document; });
  globalThis.document = { body: { classList: { toggle() {} } } } as unknown as Document;
  const ui = Object.assign(Object.create(PlayerExperience.prototype), { root: { querySelector: element, querySelectorAll: () => [] },
    chosen: 'neo', lastPlayed: 'oracle', controlled: null, menuOpen: true, lastRender: -Infinity, search: '', entryExplicit: false, tipUntil: Infinity });
  const agents = { oracle: { id: 'oracle', name: 'The Oracle', faction: 'oracle', status: 'disconnected' } as AgentState,
    neo: { id: 'neo', name: 'Neo', faction: 'zion', status: 'dead' } as AgentState };
  const life = { journey: { scene: 'm3_oracle_absorbed', actor: 'oracle', oracleAbsorption: { phase: 'done' } } } as NeoLifeState;
  ui.update(agents, { running: false, population: 78 } as SimulationState, life);
  assert.match(element('#enter-world').innerHTML, /继续 The Oracle 的剧情存档/);
  const card = element('#character-grid').innerHTML.match(/data-play="oracle".*?<\/button>/)![0];
  assert.match(card, /继续剧情/);
  assert.doesNotMatch(card, /重建/);
  assert.match(element('#character-grid').innerHTML.match(/data-play="neo".*?<\/button>/)![0], /重建并接入/);
  life.journey!.oracleAbsorption!.phase = 'coating';
  ui.update(agents, { running: false, population: 78 } as SimulationState, life);
  assert.match(element('#enter-world').innerHTML, /重建并进入角色/);
  life.journey!.oracleAbsorption!.phase = 'done'; life.journey!.visiting = 'film_oracle_home';
  ui.update(agents, { running: false, population: 78 } as SimulationState, life);
  assert.match(element('#enter-world').innerHTML, /重建并进入角色/);
  assert.equal(agents.oracle.status, 'disconnected');
});

test('the Hammer interview keeps ambient Neo chat out of the dedicated questions and report controls', () => {
  for (const step of [0, 1, 2, 3, 4, 5, 6]) assert.equal(cinematicTalkSuppressed('m3_bane_questions', undefined, step), true);
  assert.equal(cinematicTalkSuppressed('m3_bane_questions', 'film_hammer_deck', 1), false);
});

test('the completed Neo transport is resumed from landing and roster without a rebuild prompt', t => {
  const elements = new Map<string, { textContent: string; innerHTML: string; classList: { add(): void } }>();
  const element = (id: string) => {
    if (!elements.has(id)) elements.set(id, { textContent: '', innerHTML: '', classList: { add() {} } });
    return elements.get(id)!;
  };
  const document = globalThis.document; t.after(() => { globalThis.document = document; });
  globalThis.document = { body: { classList: { toggle() {} } } } as unknown as Document;
  const ui = Object.assign(Object.create(PlayerExperience.prototype), { root: { querySelector: element, querySelectorAll: () => [] },
    chosen: 'neo', lastPlayed: 'neo', controlled: null, menuOpen: true, lastRender: -Infinity, search: '', entryExplicit: false, tipUntil: Infinity });
  const agents = { neo: { id: 'neo', name: 'Neo', faction: 'zion', status: 'disconnected', health: 0 } as AgentState,
    trinity: { id: 'trinity', name: 'Trinity', faction: 'zion', status: 'dead' } as AgentState };
  const saved = structuredClone(agents);
  const life = { journey: { scene: 'm3_neo_carried', actor: 'neo', epilogue: { kind: 'neo_carried', phase: 'done' } } } as NeoLifeState;
  ui.update(agents, { running: false, population: 74 } as SimulationState, life);
  assert.match(element('#enter-world').innerHTML, /继续 Neo 的剧情存档/);
  const card = element('#character-grid').innerHTML.match(/data-play="neo".*?<\/button>/)![0];
  assert.match(card, /继续剧情/); assert.doesNotMatch(card, /重建/);
  assert.match(element('#character-grid').innerHTML.match(/data-play="trinity".*?<\/button>/)![0], /重建并接入/);
  life.journey!.visiting = 'film_machine_core';
  ui.update(agents, { running: false, population: 74 } as SimulationState, life);
  assert.match(element('#enter-world').innerHTML, /重建并进入角色/);
  delete life.journey!.visiting; life.journey!.epilogue!.phase = 'departing';
  ui.update(agents, { running: false, population: 74 } as SimulationState, life);
  assert.match(element('#enter-world').innerHTML, /重建并进入角色/);
  assert.deepEqual(agents, saved, 'displaying the continuation cannot revive or move either body');
});

test('Hammer crew exchange and boarding do not overlay ambient E talk on their G controls', () => {
  for (const step of [0, 1, 2]) assert.equal(cinematicTalkSuppressed('m3_hammer_tunnels', undefined, step), true);
  assert.equal(cinematicTalkSuppressed('m3_hammer_tunnels', 'film_hammer_route', 1), false);
});
