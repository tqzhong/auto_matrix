import assert from 'node:assert/strict';
import test from 'node:test';
import * as THREE from 'three';
import { filmPosition, type PlayerInput } from '@auto_matrix/shared';
import { PlayerControls } from '../packages/client/src/player/PlayerControls.js';
import { WorldState } from '../packages/server/src/world/WorldState.js';
import { AgentManager } from '../packages/server/src/agents/AgentManager.js';
import { PlayerController } from '../packages/server/src/player/PlayerController.js';
import type { ConversationEngine } from '../packages/server/src/agents/ConversationEngine.js';
import type { ActionExecutor } from '../packages/server/src/agents/ActionExecutor.js';
import type { WorldDynamics } from '../packages/server/src/story/WorldDynamics.js';

function setup(t: test.TestContext) {
  class Target extends EventTarget { matches() { return false; } }
  const previous = ['window', 'document'].map(key => Object.getOwnPropertyDescriptor(globalThis, key));
  const window = new Target(), canvas = new Target();
  Object.assign(globalThis, { window, document: Object.assign(new Target(), { pointerLockElement: null, hidden: false, exitPointerLock() {} }) });
  let now = 100; t.mock.method(performance, 'now', () => now);
  const world = new WorldState(); new AgentManager(world).initializeAllAgents(); const actor = world.agents.get('neo')!;
  Object.assign(actor, { currentLocation: 'film_ambush_house', position: filmPosition('film_ambush_house', 5.5, 31.8), rotation: Math.PI, isInMatrix: true,
    currentAction: { type: 'idle', parameters: { resolved: true, player: true }, startedAt: 0, duration: 1e9, progress: 0 } });
  const sent: PlayerInput[] = [], actions: string[] = [], group = new THREE.Group(); group.add(new THREE.Group());
  const controls = new PlayerControls(canvas as unknown as HTMLCanvasElement, new THREE.PerspectiveCamera(), input => sent.push(input), action => actions.push(action));
  controls.possess(actor); controls.update(0, actor, group, true); sent.length = 0;
  t.after(() => { controls.dispose(); ['window', 'document'].forEach((key, i) => {
    if (previous[i]) Object.defineProperty(globalThis, key, previous[i]!); else Reflect.deleteProperty(globalThis, key);
  }); });
  return { controls, actor, world, sent, actions,
    key(code: string, down = true, repeat = false) { window.dispatchEvent(Object.assign(new Event(down ? 'keydown' : 'keyup'), { code, repeat })); },
    time(value: number) { now = value; }, step(running = true) { controls.update(.02, actor, group, running); } };
}

for (const firstPerson of [false, true]) test(`${firstPerson ? 'first' : 'third'} person ambush walking sends a short press and its release without a render frame`, t => {
  const game = setup(t); game.controls.firstPerson = firstPerson;
  game.time(110); game.key('KeyW');
  assert.equal(game.sent.at(-1)?.z, -1, 'walking must reach the server before another rendered frame');
  game.time(130); game.key('KeyW', false);
  assert.equal(game.sent.length, 2); assert.equal(game.sent.at(-1)!.z, 0);
  assert.equal(game.sent.at(-1)!.firstPerson, firstPerson);
});

test('ambush diagonals, arrow keys, sprint and crouch keep their live state on each edge', t => {
  const game = setup(t); game.key('ArrowUp'); game.key('ArrowRight');
  assert.ok(Math.abs(game.sent.at(-1)!.x - Math.SQRT1_2) < 1e-9);
  assert.ok(Math.abs(game.sent.at(-1)!.z + Math.SQRT1_2) < 1e-9);
  for (const key of ['ShiftLeft', 'ShiftRight']) {
    game.key(key); assert.equal(game.sent.at(-1)!.sprint, true);
    game.key(key, false); assert.equal(game.sent.at(-1)!.sprint, false);
  }
  game.key('KeyZ'); assert.equal(game.sent.at(-1)!.crouch, true);
  game.key('KeyZ', false); assert.equal(game.sent.at(-1)!.crouch, false);
  game.key('ArrowRight', false); assert.ok(Math.abs(game.sent.at(-1)!.x) < 1e-9); assert.equal(game.sent.at(-1)!.z, -1);
});

test('ambush held keys retain the periodic cadence without duplicate edge packets', t => {
  const game = setup(t); game.time(110); game.key('KeyA');
  assert.equal(game.sent.length, 1);
  game.time(120); game.key('KeyA', true, true); game.key('KeyA'); game.time(130); game.step();
  assert.equal(game.sent.length, 1);
  game.time(160); game.step(); assert.equal(game.sent.length, 2);
  game.time(170); game.key('KeyA', false); game.key('KeyA', false); assert.equal(game.sent.length, 3);
  assert.ok(game.sent.every((packet, index) => !index || packet.sequence > game.sent[index - 1].sequence));
});

test('a stale paused view can send ambush walking while the server alone decides whether time advances', t => {
  const game = setup(t), position = { ...game.actor.position };
  const players = new PlayerController(game.world, { interrupt() {}, isAgentInConversation: () => false } as unknown as ConversationEngine,
    {} as ActionExecutor, {} as WorldDynamics);
  players.possess('walking-player', 'neo', 0); game.actor.position = position; game.controls.possess(game.actor);
  game.step(false); game.sent.length = 0;
  game.key('KeyW'); assert.equal(game.sent.at(-1)?.z, -1);
  players.receiveInput('walking-player', game.sent.at(-1)!); players.step(.05, false, 1);
  assert.deepEqual(game.actor.position, position, 'a received key cannot advance a genuinely paused server');
  game.key('KeyW', false); players.receiveInput('walking-player', game.sent.at(-1)!);
  players.step(.05, true, 2); assert.deepEqual(game.actor.position, position, 'a released paused key must not start movement on resume');
  game.key('KeyW'); players.receiveInput('walking-player', game.sent.at(-1)!); players.step(.05, true, 3);
  assert.ok(game.actor.position.z < position.z, 'a resumed server must not wait for the client to render its running snapshot');
});

test('ambush edge sending excludes menus, locked motion, interactions and other locations', t => {
  const game = setup(t); game.controls.setEnabled(false); game.sent.length = 0;
  game.key('KeyW'); game.key('KeyW', false); assert.equal(game.sent.length, 0);
  game.controls.setEnabled(true); game.controls.performing = true;
  game.key('KeyW'); game.key('KeyW', false); assert.equal(game.sent.length, 0);
  game.controls.performing = false; game.key('KeyG'); assert.equal(game.sent.length, 0); game.key('KeyG', false);
  game.sent.length = 0; game.actor.currentLocation = 'times_square';
  game.key('KeyW'); game.key('KeyW', false); assert.equal(game.sent.length, 0);
});

for (const [code, action] of [['KeyQ', 'ability'], ['KeyC', 'ability2']] as const) test(`ambush ${code} reaches the server before a resumed snapshot is rendered`, t => {
  const game = setup(t); game.step(false); game.sent.length = 0;
  game.key(code);
  assert.deepEqual(game.actions, [action], 'the server has resumed even though the last rendered view still says paused');
  assert.equal(game.sent.length, 1, 'send the current aim and movement with the skill request');
  game.key(code, true, true); game.key(code, false);
  assert.deepEqual(game.actions, [action], 'holding the skill key cannot cast repeatedly');
});

test('ambush paused-view skill requests still exclude menus, dead roles and other locations', t => {
  const game = setup(t); game.step(false);
  game.actor.currentLocation = 'times_square'; game.key('KeyQ'); game.key('KeyQ', false);
  assert.deepEqual(game.actions, []);
  game.actor.currentLocation = 'film_ambush_house'; game.controls.setEnabled(false);
  game.key('KeyQ'); game.key('KeyQ', false); assert.deepEqual(game.actions, []);
  game.controls.setEnabled(true); game.actor.status = 'dead';
  game.key('KeyQ'); game.key('KeyQ', false); assert.deepEqual(game.actions, []);
});
