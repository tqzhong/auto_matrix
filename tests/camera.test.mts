import { DIGGERS, diggerEye, fireDigger, newDiggers, newUpperDigger, upperDiggerRoot } from '@auto_matrix/shared';
import { APU_RIG, DOCK_GUNNERY, newDockGunnery, fireDockGunnery } from '@auto_matrix/shared';
import assert from 'node:assert/strict';
import { test, type TestContext } from 'node:test';
import * as THREE from 'three';
import type { AgentState, PlayerInput } from '@auto_matrix/shared';
import { PlayerControls } from '../packages/client/src/player/PlayerControls.js';
import { CameraController } from '../packages/client/src/engine/CameraController.js';
import { FilmSetRenderer } from '../packages/client/src/engine/FilmSetRenderer.js';
import { TheOneRenderer } from '../packages/client/src/engine/TheOneRenderer.js';
import { FILM_SCENE_BY_ID, filmEntry, type FilmJourney, type SandboxState } from '@auto_matrix/shared';
import { OPENING_HOTEL, OPENING_PHONE, WELLS_CURB, openingTruckPose, type OpeningHotelEncounter } from '@auto_matrix/shared';
import { PodSetRenderer } from '../packages/client/src/engine/PodSetRenderer.js';
import { ApartmentSetRenderer } from '../packages/client/src/engine/ApartmentSetRenderer.js';
import { NebDeckRenderer } from '../packages/client/src/engine/NebDeckRenderer.js';
import { LobbySetRenderer } from '../packages/client/src/engine/LobbySetRenderer.js';
import { LOBBY_COLUMNS, LOBBY_ENTRY } from '@auto_matrix/shared';
import { CREW_MEAL, crewMealPose, interludeRoot, type InterludeGesture } from '@auto_matrix/shared';
import { AmbushSetRenderer } from '../packages/client/src/engine/AmbushSetRenderer.js';
import { MachineCoreRenderer } from '../packages/client/src/engine/MachineCoreRenderer.js';
import { CABIN, CABIN_ROUTE_LENGTH, cabinBodyPose, downloadRoot, DOWNLOAD_OPERATOR, type DownloadSetup } from '@auto_matrix/shared';
import { WETWALL, WETWALL_SHAFT, WETWALL_ROLES, wetwallEntry, wetwallPose, type WetwallEncounter, type WetwallGesture } from '@auto_matrix/shared';
import { truthRoot, TRUTH_BEDSIDE, type TruthGesture } from '@auto_matrix/shared';
import { trainingRoot, redDressAttention } from '@auto_matrix/shared';
import { awakeningPose, podRescuePose, recoveryBodyPose, recoveryCrewPose, mirrorEntryPose, mirrorTime } from '@auto_matrix/shared';
import { APARTMENT_NETWORK, APARTMENT_ROOM, MORNING, morningRoot, morningWakePose } from '@auto_matrix/shared';
import { metacortexPosition, OFFICE_CUSTODY } from '@auto_matrix/shared';
import { SPOON_LESSON, spoonLessonSeat, type SpoonLesson } from '@auto_matrix/shared';
import { gardenPose, newTrilogyEpilogue } from '@auto_matrix/shared';
import { newDockLastStand } from '@auto_matrix/shared';
import { DOCK_GATE, dockGateAim, dockGateEye, dockGatePoint, dockGateAttacker, dockGateZee, fireDockGate, newDockGate, newApuRun } from '@auto_matrix/shared';
import { ZionHomecomingRenderer } from '../packages/client/src/engine/ZionHomecomingRenderer.js';
import { DockEmpRenderer } from '../packages/client/src/engine/DockEmpRenderer.js';
import { RevolutionsPreludeRenderer } from '../packages/client/src/engine/RevolutionsPreludeRenderer.js';
import { TrainmanChaseRenderer } from '../packages/client/src/engine/TrainmanChaseRenderer.js';
import { EMP_OPERATOR } from '@auto_matrix/shared';
import { HEL_ELEVATOR, helElevatorFloor, helElevatorHandle, helElevatorTrinityRoot } from '@auto_matrix/shared';
import { helDanceDoorContact, helDanceDoorRoot, type HelDanceDoorEncounter } from '@auto_matrix/shared';
import { dockReunionRoot, type DockReunion } from '@auto_matrix/shared';
import { mobilReunionRoot, type MobilReunion } from '@auto_matrix/shared';
import { ORACLE_LAST, newOracleLast } from '@auto_matrix/shared';
import { BANE_INQUIRY, newBaneInquiry } from '@auto_matrix/shared';
import { BaneInquiryRenderer } from '../packages/client/src/engine/BaneInquiryRenderer.js';
import { ORACLE_ABSORPTION, newOracleAbsorption } from '@auto_matrix/shared';
import { DOCK_BRIEFING, dockBriefingRoot, type DockBriefing } from '@auto_matrix/shared';
import { DockBriefingRenderer } from '../packages/client/src/engine/DockBriefingRenderer.js';
import { DockEvacuationRenderer } from '../packages/client/src/engine/DockEvacuationRenderer.js';
import { CharacterModels } from '../packages/client/src/agents/CharacterModel.js';
import { AgentRenderer } from '../packages/client/src/agents/AgentRenderer.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { TRAINMAN_CHASE, trainmanVaultLift, trainmanVaultProgress } from '@auto_matrix/shared';
import { WorldState } from '../packages/server/src/world/WorldState.js';
import { AgentManager } from '../packages/server/src/agents/AgentManager.js';
import { OpeningHotelSystem } from '../packages/server/src/story/OpeningHotelSystem.js';
import { DOCK_EVACUATION, SHAFT_SEAL, dockEvacuationRoot, shaftSealLever, type DockEvacuation } from '@auto_matrix/shared';
import { AIR_RESCUE, APARTMENT, playerBlocked, apartmentComputerPose, newFreewayRide, filmPosition, officeCrossingPose, OFFICE_LADDER, INTERROGATION_ROOM, pillRoot, PILL_ROOM, PILL_TIMING, MIRROR_SEAT, MIRROR_FACE, MIRROR_TIMING, POD_WATER_DROP, meetingRoot, meetingCarPose, MEETING_CAR, FILM_SETS, MOUNTAIN, ORACLE_VISIT, RESCUE, TV_EXIT, airRescueRoot, matrixEscapeRoot, subwayCrewRoot, theOneRoot, tvExitEmergeRoot, wakeCallRoot, sentinelMachinePose, type TheOneEncounter } from '@auto_matrix/shared';

test('observer camera releases drag and ignores pointer capture while a character controls the view', () => {
  let captures = 0;
  const element = Object.assign(new EventTarget(), { setPointerCapture() { captures++; } });
  const camera = new THREE.PerspectiveCamera();
  const observer = new CameraController(camera, element as unknown as HTMLElement);
  observer.setEnabled(false);
  element.dispatchEvent(Object.assign(new Event('pointerdown'), { pointerId: 1, clientX: 0, clientY: 0, button: 0 }));
  assert.equal(captures, 0);
  observer.setEnabled(true);
  element.dispatchEvent(Object.assign(new Event('pointerdown'), { pointerId: 1, clientX: 0, clientY: 0, button: 0 }));
  assert.equal(captures, 1);
  observer.dispose();
});

test('mouse pitch is included in authoritative player input', t => {
  const game = setup(t); game.controls.firearm = true;
  game.document.pointerLockElement = game.canvas;
  game.event(game.document, 'mousemove', { movementX: 0, movementY: -240 }); game.step(.1);
  assert.ok((game.sent.at(-1)?.pitch ?? 0) < -.15, 'upward camera input must reach server-side ballistics');
});

test('the cold Oracle return camera cannot put the apartment lintel between Neo and the lens', t => {
  const game = setup(t, Math.PI), center = FILM_SETS.film_oracle_home.center;
  t.mock.method(THREE.TextureLoader.prototype, 'load', () => new THREE.Texture());
  game.document.createElement = () => ({ getContext: () => ({ fillRect() {}, strokeRect() {}, fillText() {},
    beginPath() {}, closePath() {}, moveTo() {}, lineTo() {}, stroke() {}, ellipse() {}, fill() {} }) });
  Object.assign(game.state, { position: filmEntry(FILM_SCENE_BY_ID.m3_oracle_last),
    currentLocation: 'film_oracle_home', isAwakened: true, currentAction: null });
  const journey: FilmJourney = { version: 1, scene: 'm3_oracle_last', actor: 'neo', step: 0,
    enteredAt: 0, completed: [], reflections: {}, lastText: '', checkpoint: { ...game.state.position } };
  const renderer = new FilmSetRenderer(new THREE.Scene());
  try {
    renderer.update(game.state, { neoLife: { journey }, structures: [] } as unknown as SandboxState, 0);
    for (const aspect of [16 / 9, .8]) {
      game.camera.aspect = aspect; game.controls.possess(game.state); game.step(.3, .05, false);
      game.controls.syncTrainmanChaseCamera(game.group, renderer.root);
      renderer.root.updateWorldMatrix(true, true); game.camera.updateWorldMatrix(true, true);
      for (const height of [2.05, 3.03]) {
        const subject = new THREE.Vector3(game.state.position.x, game.state.position.y + height, game.state.position.z);
        const direction = subject.clone().sub(game.camera.position);
        const hits = new THREE.Raycaster(game.camera.position, direction.clone().normalize(), 0, direction.length() - .1)
          .intersectObject(renderer.root, true).filter(hit => {
            for (let object: THREE.Object3D | null = hit.object; object; object = object.parent) if (!object.visible) return false;
            return true;
          });
        assert.equal(hits.length, 0, `rendered architecture obscures Neo at aspect=${aspect}, height=${height}: ${hits.map(hit => hit.point.toArray()).join('; ')}`);
        const screen = subject.project(game.camera);
        assert.ok(Math.abs(screen.x) < .95 && Math.abs(screen.y) < .95 && screen.z > -1 && screen.z < 1);
      }
      const corrected = game.camera.position.clone();
      game.key('KeyV'); game.key('KeyV', false); game.step(.1, .05, false);
      const first = game.camera.position.clone(); game.controls.syncTrainmanChaseCamera(game.group, renderer.root);
      assert.ok(first.distanceTo(game.camera.position) < 1e-7, 'the Oracle obstruction correction is third-person only');
      assert.ok(first.distanceTo(corrected) > 1, 'V still enters the character eye');
      game.key('KeyV'); game.key('KeyV', false);
    }
    assert.equal(game.state.position.y, center.y);
  } finally { renderer.dispose(); }
});

test('the resumed Le Vrai exchange keeps both actors in view past the washroom partition', t => {
  const game = setup(t, .9), room = 'film_le_vrai';
  t.mock.method(THREE.TextureLoader.prototype, 'load', () => new THREE.Texture());
  game.document.createElement = () => ({ getContext: () => ({ fillRect() {}, strokeRect() {}, fillText() {},
    beginPath() {}, closePath() {}, moveTo() {}, lineTo() {}, stroke() {}, ellipse() {}, fill() {} }) });
  const performance = { phase: 'enacting' as const, role: 'neo' as const, route: 'memory' as const, elapsed: .73, attempts: 1 };
  Object.assign(game.state, { position: filmPosition(room, 22.1, 21.8), currentLocation: room, isAwakened: true,
    currentAction: { type: 'idle', parameters: { persephone: performance }, startedAt: 8867, duration: 1, progress: 0 } });
  const journey: FilmJourney = { version: 1, scene: 'm2_persephone', actor: 'neo', step: 2, persephone: performance,
    enteredAt: 8842, completed: [], reflections: {}, lastText: '', checkpoint: game.state.position };
  const renderer = new FilmSetRenderer(new THREE.Scene());
  t.after(() => renderer.dispose());
  renderer.update(game.state, { neoLife: { journey }, structures: [] } as unknown as SandboxState, 0);
  renderer.root.updateWorldMatrix(true, true);
  const before = structuredClone(game.state);
  for (const aspect of [16 / 9, 720 / 1024]) {
    game.camera.aspect = aspect; game.controls.possess(game.state); game.step(.3, .05, false);
    game.camera.updateMatrixWorld(true);
    for (const [x, z] of [[22.1, 21.8], [23.4, 22.5]]) for (const height of [2.15, 3.15]) {
      const target = new THREE.Vector3().copy(filmPosition(room, x, z)); target.y += height;
      const direction = target.clone().sub(game.camera.position);
      const blocked = new THREE.Raycaster(game.camera.position, direction.clone().normalize(), 0, direction.length() - .05)
        .intersectObject(renderer.root, true).some(hit => hit.object.visible);
      assert.equal(blocked, false, `washroom geometry blocks ${x}/${z} at height ${height} and aspect ${aspect}`);
      const screen = target.project(game.camera);
      assert.ok(Math.abs(screen.x) < .85 && Math.abs(screen.y) < .9 && Math.abs(screen.z) < 1);
    }
    const third = game.camera.position.clone();
    game.key('KeyV'); game.key('KeyV', false); game.step(.1, .05, false);
    assert.ok(game.controls.firstPerson && game.camera.position.distanceTo(third) > 1);
    assert.ok(Math.abs(angle(game.yaw(), game.state.rotation)) < .02, 'V preserves the player eye direction');
    game.key('KeyV'); game.key('KeyV', false);
    game.step(.75, .05, false);
    game.document.pointerLockElement = game.canvas;
    const framedYaw = game.yaw();
    game.event(game.document, 'mousemove', { movementX: 180, movementY: 0 }); game.step(.1, .05, false);
    assert.ok(Math.abs(angle(game.yaw(), framedYaw)) > .3, 'the player can look away during the exchange');
    game.document.pointerLockElement = null;
  }
  assert.deepEqual(game.state, before);
});

test('Mobil reunion keeps both saved partners in the third-person frame and V preserves free first-person look', t => {
  const game = setup(t), center = FILM_SETS.film_mobil_station.center;
  const reunion: MobilReunion = { phase: 'embracing', elapsed: 3.25,
    neo: { x: 0, z: -22, yaw: Math.PI / 2 }, trinity: { x: 2.2, z: -22, yaw: -Math.PI / 2 } };
  const root = mobilReunionRoot(reunion, 'neo');
  Object.assign(game.state, { id: 'neo', currentLocation: 'film_mobil_station', rotation: root.yaw,
    position: filmPosition('film_mobil_station', root.x, root.z),
    currentAction: { type: 'idle', parameters: { mobilReunion: { role: 'neo', reunion } }, startedAt: 0, duration: 6.2, progress: 0 } });
  for (const aspect of [16 / 9, .8]) {
    game.camera.aspect = aspect; game.controls.possess(game.state); game.step(.2, .05, false);
    game.camera.updateMatrixWorld(true);
    for (const role of ['neo', 'trinity'] as const) {
      const pose = mobilReunionRoot(reunion, role);
      for (const y of [0, 4.6]) {
        const screen = new THREE.Vector3(center.x + pose.x, center.y - 1 + y, center.z + pose.z).project(game.camera);
        assert.ok(Math.abs(screen.x) < .98 && Math.abs(screen.y) < .98 && screen.z > -1 && screen.z < 1,
          `${role} leaves the reunion frame at aspect ${aspect}, height ${y}: ${screen.toArray()}`);
      }
    }
  }
  game.key('KeyV'); game.key('KeyV', false); game.key('KeyW'); game.step(.3, .05, false);
  assert.equal(game.controls.performing, true); assert.equal(game.camera.near, .06);
  assert.ok(game.group.position.distanceTo(new THREE.Vector3().copy(game.state.position)) < 1e-7, 'paused contact cannot predict walking');
  const direction = game.camera.getWorldDirection(new THREE.Vector3()); game.document.pointerLockElement = game.canvas;
  game.event(game.document, 'mousemove', { movementX: 120, movementY: -30 }); game.step(.2, .05, false);
  assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).distanceTo(direction) > .15, 'V must retain mouse look during the reunion');
  assert.equal(reunion.elapsed, 3.25);
  game.state.currentAction!.parameters.mobilReunion = { role: 'neo', reunion: { ...reunion, phase: 'together' } };
  game.step(.1); assert.equal(game.controls.performing, false, 'the completed embrace releases the movement lock');
});

test('Trainman chase locks only the saved vault and V follows its posed eye while keeping mouse look', t => {
  const game = setup(t), center = FILM_SETS[TRAINMAN_CHASE.set].center;
  const gesture = { role: 'seraph' as const, phase: 'vaulting' as const, elapsed: .55, age: 12, vault: .5 };
  Object.assign(game.state, { id: 'seraph', currentLocation: TRAINMAN_CHASE.set, rotation: Math.PI / 2,
    position: { x: center.x - 3.2 + 6.4 * trainmanVaultProgress(.5), y: center.y + TRAINMAN_CHASE.upper + trainmanVaultLift(.5), z: center.z - 21.5 },
    currentAction: { type: 'idle', parameters: { trainmanChase: gesture }, startedAt: 0, duration: 1e9, progress: 0 } });
  game.controls.possess(game.state); game.key('KeyV'); game.key('KeyV', false); game.key('KeyW'); game.step(.3, .1, false);
  assert.deepEqual(game.controls.motion.trainmanChase, gesture, 'the player pose must receive the saved chase gesture');
  assert.equal(game.controls.performing, true);
  assert.ok(game.group.position.distanceTo(new THREE.Vector3().copy(game.state.position)) < 1e-7, 'paused vault cannot blend toward a standing prediction');
  const head = new THREE.Bone(); head.name = 'seraph-head'; head.position.set(0, 2.2, .1); head.userData.cameraEye = new THREE.Vector3(0, .12, .28); game.group.children[0].add(head);
  game.controls.syncTrainmanChaseCamera(game.group);
  assert.ok(game.camera.position.distanceTo(head.localToWorld(head.userData.cameraEye.clone())) < 1e-7);
  const before = game.camera.getWorldDirection(new THREE.Vector3()); game.document.pointerLockElement = game.canvas;
  game.event(game.document, 'mousemove', { movementX: 120, movementY: -40 }); game.step(.1, .1, false); game.controls.syncTrainmanChaseCamera(game.group);
  assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).distanceTo(before) > .2);
  assert.equal(game.controls.motion.trainmanChase!.elapsed, .55); assert.equal(game.camera.near, .06);
  game.state.position = filmPosition(TRAINMAN_CHASE.set, 17, -3);
  game.state.currentAction!.parameters.trainmanChase = { ...gesture, phase: 'running', vault: undefined };
  game.step(.8); assert.equal(game.controls.performing, false);
  assert.ok(game.group.position.distanceTo(new THREE.Vector3().copy(game.state.position)) > .5, 'ordinary chase movement must remain playable');
  game.state.currentAction!.parameters.trainmanChase = { ...gesture, phase: 'running', vault: undefined, paused: 'Morpheus' };
  game.step(.1); assert.equal(game.controls.performing, true);
  assert.ok(game.group.position.distanceTo(new THREE.Vector3().copy(game.state.position)) < 1e-7, 'an occupied companion also stops local prediction');
});

test('first-person chase keeps the bracing arm visible and restores the head when V leaves', t => {
  const game = setup(t); t.mock.method(THREE.TextureLoader.prototype, 'load', () => new THREE.Texture());
  t.mock.method(GLTFLoader.prototype, 'loadAsync', () => new Promise(() => {}));
  t.mock.method(game.document, 'createElement', () => ({ getContext: () => ({ fillRect() {}, strokeRect() {}, fillText() {}, createRadialGradient: () => ({ addColorStop() {} }),
    createImageData: (w: number, h: number) => ({ data: new Uint8ClampedArray(w * h * 4) }), putImageData() {} }) }));
  const world = new WorldState(); new AgentManager(world).initializeAllAgents(); const actor = world.agents.get('seraph')!;
  actor.currentLocation = TRAINMAN_CHASE.set; actor.position = filmPosition(TRAINMAN_CHASE.set, -30, 18.8);
  const chase = { role: 'seraph' as const, phase: 'braking' as const, elapsed: 1.5, age: 7.5, bracing: true };
  actor.currentAction = { type: 'idle', parameters: { trainmanChase: chase }, startedAt: 0, duration: 1e9, progress: 0 };
  const renderer = new AgentRenderer(new THREE.Scene()); t.after(() => renderer.dispose());
  renderer.updateAgent(actor.id, actor); renderer.setPlayer(actor.id, true);
  renderer.setPlayerMotion({ speed: 0, grounded: true, verticalVelocity: 0, turn: 0, trainmanChase: chase }); renderer.update(0, undefined, 0, 0);
  const body = renderer.getAgentBody(actor.id)!;
  assert.equal(body.visible, true, 'the held rail cannot lose its player hand in first person');
  assert.equal(body.getObjectByName('seraph-head')!.visible, false, 'the own head must stay out of the first-person camera');
  renderer.setPlayer(actor.id, false); renderer.update(0, undefined, 0, 0);
  assert.equal(body.getObjectByName('seraph-head')!.visible, true, 'V restores the visible head');
});

test('first-person Construct and truth aftermath retain the body and restore the ordinary view', t => {
  const game = setup(t); t.mock.method(THREE.TextureLoader.prototype, 'load', () => new THREE.Texture());
  t.mock.method(GLTFLoader.prototype, 'loadAsync', () => new Promise(() => {}));
  t.mock.method(game.document, 'createElement', () => ({ getContext: () => ({ fillRect() {}, strokeRect() {}, fillText() {}, createRadialGradient: () => ({ addColorStop() {} }),
    createImageData: (w: number, h: number) => ({ data: new Uint8ClampedArray(w * h * 4) }), putImageData() {} }) }));
  const world = new WorldState(); new AgentManager(world).initializeAllAgents(); const actor = world.agents.get('neo')!;
  actor.currentLocation = 'film_white_construct'; actor.position = filmPosition('film_white_construct', 6.95, 5);
  const renderer = new AgentRenderer(new THREE.Scene()); t.after(() => renderer.dispose());
  renderer.updateAgent(actor.id, actor); renderer.setPlayer(actor.id, true);
  const entry = (renderer as unknown as { agents: Map<string, { rig: CharacterRig }> }).agents.get(actor.id)!;
  const base = { speed: 0, grounded: true, verticalVelocity: 0, turn: 0 };
  for (const gesture of [{ construct: { phase: 'image' as const, elapsed: 2, role: 'neo' as const } },
    { reveal: { kind: 'construct' as const, elapsed: 3, role: 'neo' as const, started: true } },
    { cabin: { kind: 'core' as const, elapsed: 4, role: 'neo' as const } },
    { training: { kind: 'download' as const, elapsed: 4, role: 'neo' as const } },
    ...(['ready', 'exit', 'unplug', 'rest', 'question'] as const).map(phase => ({ truth: { phase, elapsed: 0, role: 'neo' as const } }))]) {
    actor.currentAction = { type: 'idle', parameters: gesture, startedAt: 0, duration: 1e9, progress: 0 };
    renderer.updateAgent(actor.id, actor); renderer.setPlayer(actor.id, true); renderer.setPlayerMotion({ ...base, ...gesture }); renderer.update(0, undefined, 0, 0);
    assert.equal(renderer.getAgentBody(actor.id)!.visible, true, 'V cannot hide the hands carrying out the Construct interaction');
    assert.equal(entry.rig.head.visible, false, 'the fallback head must not cover the first-person camera while hero assets load');
    renderer.setPlayer(actor.id, false); renderer.update(0, undefined, 0, 0);
    assert.equal(entry.rig.head.visible, true, 'V must restore the third-person head');
  }
  renderer.setPlayer(actor.id, true); renderer.update(0, undefined, 0, 0);
  actor.currentAction = undefined; actor.currentLocation = 'film_club_hel'; renderer.updateAgent(actor.id, actor);
  renderer.setPlayerMotion({ ...base, armed: true, weaponStyle: 'hel_pistol' }); renderer.update(0, undefined, 0, 0);
  assert.equal(entry.rig.head.visible, false, 'leaving Construct cannot restore the head over another active first-person interaction');
  renderer.setPlayerMotion(base); renderer.update(0, undefined, 0, 0);
  assert.equal(renderer.getAgentBody(actor.id)!.visible, false, 'leaving the Construct gesture restores ordinary first person');
  assert.equal(entry.rig.head.visible, true, 'a completed gesture cannot leave the head hidden');
});

test('first-person Hel pistol keeps the weapon visible, hides the own head and restores both view modes', t => {
  const game = setup(t); t.mock.method(THREE.TextureLoader.prototype, 'load', () => new THREE.Texture());
  t.mock.method(GLTFLoader.prototype, 'loadAsync', () => new Promise(() => {}));
  t.mock.method(game.document, 'createElement', () => ({ getContext: () => ({ fillRect() {}, strokeRect() {}, fillText() {}, createRadialGradient: () => ({ addColorStop() {} }),
    createImageData: (w: number, h: number) => ({ data: new Uint8ClampedArray(w * h * 4) }), putImageData() {} }) }));
  const world = new WorldState(); new AgentManager(world).initializeAllAgents(); const actor = world.agents.get('seraph')!;
  actor.currentLocation = 'film_club_hel'; actor.position = filmPosition('film_club_hel', 5, 18);
  const renderer = new AgentRenderer(new THREE.Scene()); t.after(() => renderer.dispose());
  renderer.updateAgent(actor.id, actor); renderer.setPlayer(actor.id, true);
  renderer.setPlayerMotion({ speed: 0, grounded: true, verticalVelocity: 0, turn: 0, armed: true, weaponStyle: 'hel_pistol', firstPerson: true }); renderer.update(0, undefined, 0, 0);
  const body = renderer.getAgentBody(actor.id)!;
  assert.equal(body.visible, true, 'hiding the complete player also hides the held gun');
  assert.ok(body.getObjectByName('character-hel_pistol')?.visible, 'the existing held pistol must be rendered');
  assert.equal(body.getObjectByName('seraph-head')!.visible, false, 'the own head must stay out of the firing view');
  renderer.setPlayer(actor.id, false); renderer.update(0, undefined, 0, 0);
  assert.equal(body.getObjectByName('seraph-head')!.visible, true, 'V restores the third-person head');
  renderer.setPlayer(actor.id, true); renderer.setPlayerMotion({ speed: 0, grounded: true, verticalVelocity: 0, turn: 0 }); renderer.update(0, undefined, 0, 0);
  assert.equal(body.visible, false, 'ordinary first person keeps its existing visibility outside the pistol encounter');
  assert.equal(body.getObjectByName('seraph-head')!.visible, true, 'leaving the pistol encounter cannot leave the head hidden');
});

test('Hel V frames the actual button and moving handle from the posed eye, then preserves mouse look', t => {
  const game = setup(t), center = FILM_SETS.film_club_hel.center;
  const head = new THREE.Bone(); head.name = 'head'; head.position.set(0, 3.25, .1);
  head.userData.cameraEye = new THREE.Vector3(0, .1, .32); game.group.children[0].add(head);
  for (const aspect of [16 / 9, 440 / 668]) for (const phase of ['descending', 'opening'] as const) {
    const lift = { physical: true, lastTick: 0, phase, elapsed: phase === 'descending' ? .569 : HEL_ELEVATOR.seconds, gateElapsed: phase === 'opening' ? .415 : 0 };
    const at = helElevatorTrinityRoot(lift), floor = helElevatorFloor(lift);
    Object.assign(game.state, { id: 'trinity', currentLocation: 'film_club_hel', rotation: at.yaw,
      position: { x: center.x + at.x, y: center.y + floor, z: center.z + at.z },
      currentAction: { type: 'idle', parameters: { helElevator: { role: 'trinity', ...lift } }, startedAt: 0, duration: 1e9, progress: 0 } });
    game.camera.aspect = aspect; game.controls.possess(game.state); game.step(.1, .1, false);
    game.key('KeyV'); game.key('KeyV', false); game.step(.1, .1, false); game.controls.syncTrainmanChaseCamera(game.group);
    game.camera.updateMatrixWorld(true);
    const point = phase === 'descending' ? HEL_ELEVATOR.button : helElevatorHandle(lift);
    const screen = new THREE.Vector3(center.x + point.x, center.y - 1 + floor + point.y, center.z + point.z).project(game.camera);
    assert.ok(Math.abs(screen.x) < .3 && Math.abs(screen.y) < .3 && screen.z > -1 && screen.z < 1,
      `${phase} hand target is outside the usable first-person frame at ${aspect}: ${screen.toArray()}`);
    assert.ok(game.camera.position.distanceTo(head.localToWorld(head.userData.cameraEye.clone())) < 1e-7);
    const direction = game.camera.getWorldDirection(new THREE.Vector3()); game.document.pointerLockElement = game.canvas;
    game.event(game.document, 'mousemove', { movementX: 180, movementY: -120 }); game.step(.1, .1, false); game.controls.syncTrainmanChaseCamera(game.group);
    const looked = game.camera.getWorldDirection(new THREE.Vector3()); assert.ok(looked.distanceTo(direction) > .2);
    game.step(1.2, .1, false); game.controls.syncTrainmanChaseCamera(game.group);
    assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).distanceTo(looked) < .001, 'the interaction aim must not overwrite the player’s mouse look');
    assert.equal(game.controls.motion.helElevator!.elapsed, lift.elapsed, 'looking around cannot advance the paused action');
  }
});

test('the chase third-person view stays below the ticket-hall roof and has a clear view of the player', t => {
  const game = setup(t), center = FILM_SETS[TRAINMAN_CHASE.set].center;
  t.mock.method(game.document, 'createElement', () => ({ getContext: () => ({ fillRect() {}, strokeRect() {}, fillText() {} }) }));
  const root = new THREE.Group(); root.position.set(center.x, center.y - 1, center.z);
  const renderer = new TrainmanChaseRenderer(root); t.after(() => renderer.dispose());
  Object.assign(game.state, { id: 'seraph', currentLocation: TRAINMAN_CHASE.set, rotation: Math.PI / 2,
    position: { ...filmPosition(TRAINMAN_CHASE.set, -2.9, -21.5), y: center.y + TRAINMAN_CHASE.upper },
    currentAction: { type: 'idle', parameters: { trainmanChase: { role: 'seraph', phase: 'running', elapsed: 0, age: 12 } }, startedAt: 0, duration: 1e9, progress: 0 } });
  for (const aspect of [16 / 9, .65]) {
    game.camera.aspect = aspect; game.controls.possess(game.state); game.step(.1, .1, false);
    game.controls.syncTrainmanChaseCamera(game.group, root); root.updateWorldMatrix(true, true);
    const chest = new THREE.Vector3(game.state.position.x, game.state.position.y + 2.05, game.state.position.z), direction = chest.clone().sub(game.camera.position);
    const hits = new THREE.Raycaster(game.camera.position, direction.clone().normalize(), .1, direction.length() - .15).intersectObject(root, true);
    assert.equal(hits.length, 0, `the rendered roof/walls must not cover the player: ${game.camera.position.toArray()}`);
    assert.ok(game.camera.position.y < center.y - 1 + 11.525, 'the camera belongs inside the hall');
  }
});

test('Hel door V shows both physical palm targets in the narrow sidebar and keeps the paused eye and mouse look', t => {
  const game = setup(t), center = FILM_SETS.film_club_hel.center;
  const head = new THREE.Bone(); head.name = 'head'; head.position.set(0, 3.62, .1);
  head.userData.cameraEye = new THREE.Vector3(0, .1, .32); game.group.children[0].add(head);
  for (const aspect of [16 / 9, 440 / 668]) {
    const door: HelDanceDoorEncounter = { phase: 'opening', physical: true, elapsed: 1.65, lastTick: 0, approach: { x: 0, z: 4, yaw: Math.PI } };
    const at = helDanceDoorRoot(door);
    Object.assign(game.state, { id: 'trinity', currentLocation: 'film_club_hel', rotation: at.yaw,
      position: { x: center.x + at.x, y: center.y, z: center.z + at.z },
      currentAction: { type: 'idle', parameters: { resolved: true, helDoorPush: door }, startedAt: 0, duration: 1e9, progress: 0 } });
    game.camera.aspect = aspect; game.controls.possess(game.state); game.step(.1, .1, false);
    game.key('KeyV'); game.key('KeyV', false); game.step(.1, .1, false); game.controls.syncTrainmanChaseCamera(game.group); game.camera.updateMatrixWorld(true);
    for (const side of [-1, 1] as const) {
      const point = helDanceDoorContact(door, side), screen = new THREE.Vector3(center.x + point.x, center.y - 1 + point.y, center.z + point.z).project(game.camera);
      assert.ok(Math.abs(screen.x) < .85 && Math.abs(screen.y) < .8 && screen.z > -1 && screen.z < 1, `the ${side} hand target is cropped at ${aspect}: ${screen.toArray()}`);
    }
    assert.ok(game.camera.position.distanceTo(head.localToWorld(head.userData.cameraEye.clone())) < 1e-7);
    const before = game.camera.getWorldDirection(new THREE.Vector3()); game.document.pointerLockElement = game.canvas;
    game.event(game.document, 'mousemove', { movementX: 180, movementY: -100 }); game.step(.1, .1, false); game.controls.syncTrainmanChaseCamera(game.group);
    const looked = game.camera.getWorldDirection(new THREE.Vector3()); assert.ok(looked.distanceTo(before) > .2);
    game.step(1.2, .1, false); game.controls.syncTrainmanChaseCamera(game.group);
    assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).distanceTo(looked) < .001, 'the door cannot continually force the view toward the hands');
    assert.equal(game.controls.motion.helDoorPush!.elapsed, 1.65);
    game.state.currentAction = null; game.step(.1, .1, false);
    assert.equal(game.controls.motion.helDoorPush, undefined); assert.equal(game.camera.near, .5, 'the close eye clipping plane cannot leak out of the door');
  }
});

test('Hel surrender keeps first person looking into the room instead of forcing it down into its own arms', t => {
  const game = setup(t), center = FILM_SETS.film_club_hel.center;
  const head = new THREE.Bone(); head.name = 'head'; head.position.set(0, 3.62, .1);
  head.userData.cameraEye = new THREE.Vector3(0, .1, .32); game.group.children[0].add(head);
  const disarm = { elapsed: 1.082, role: 'trinity', starts: { trinity: { x: 0, y: 1.2, z: -27.92, yaw: Math.PI },
    morpheus: { x: -2.5, y: .4, z: -24.65, yaw: Math.PI }, seraph: { x: 2.5, y: .4, z: -24.65, yaw: Math.PI } } };
  Object.assign(game.state, { id: 'trinity', currentLocation: 'film_club_hel', rotation: Math.PI,
    position: { x: center.x, y: center.y + 1.2, z: center.z - 27.92 },
    currentAction: { type: 'idle', parameters: { resolved: true, helDisarm: disarm }, startedAt: 0, duration: 3.5, progress: 0 } });
  game.controls.possess(game.state); game.key('KeyV'); game.key('KeyV', false); game.step(.1, .1, false);
  game.controls.syncTrainmanChaseCamera(game.group);
  const forward = game.camera.getWorldDirection(new THREE.Vector3());
  assert.ok(forward.y > -.3 && forward.z < -.9, `the initial view points into the torso: ${forward.toArray()}`);
  const eye = head.localToWorld(head.userData.cameraEye.clone()); assert.ok(game.camera.position.distanceTo(eye) < .000001);
  game.document.pointerLockElement = game.canvas; game.event(game.document, 'mousemove', { movementX: 100, movementY: -80 });
  game.step(.1, .1, false); game.controls.syncTrainmanChaseCamera(game.group);
  const looked = game.camera.getWorldDirection(new THREE.Vector3()); assert.ok(looked.distanceTo(forward) > .1);
  game.step(1.1, .1, false); game.controls.syncTrainmanChaseCamera(game.group);
  assert.ok(looked.distanceTo(game.camera.getWorldDirection(new THREE.Vector3())) < .001, 'saved disarm cannot continually override mouse look');
});

test('the descending evacuation camera remains inside the cage and sees Kid through the roof and gate in wide and portrait windows', t => {
  const game = setup(t), center = FILM_SETS.film_zion_dock_exit.center;
  t.mock.method(THREE.TextureLoader.prototype, 'load', () => new THREE.Texture());
  const root = new THREE.Group(); root.position.set(center.x, center.y - 1, center.z);
  const renderer = new DockEvacuationRenderer(root); t.after(() => renderer.dispose());
  for (const aspect of [16 / 9, .65]) for (const elapsed of [0, 1.5, 3.8, 5.5]) {
    const state: DockEvacuation = { phase: 'lowering', elapsed, crewAge: 11, remaining: 10, attempts: 0, delivered: true }, at = dockEvacuationRoot(state, 'kid');
    Object.assign(game.state, { id: 'kid', currentLocation: 'film_zion_dock_exit', isInMatrix: false, rotation: at.yaw,
      position: { ...filmPosition('film_zion_dock_exit', at.x, at.z), y: center.y + at.y },
      currentAction: { type: 'idle', parameters: { dockEvacuation: { ...state, role: 'kid' } }, startedAt: 0, duration: 1e9, progress: 0 } });
    game.camera.aspect = aspect; game.controls.possess(game.state); game.step(.1, .1, false); renderer.update(state);
    game.camera.updateWorldMatrix(true, true); root.updateWorldMatrix(true, true);
    const camera = root.worldToLocal(game.camera.position.clone());
    assert.ok(Math.abs(camera.x) < DOCK_EVACUATION.lift.width / 2 - .3);
    assert.ok(Math.abs(camera.z - DOCK_EVACUATION.lift.z) < DOCK_EVACUATION.lift.depth / 2 - .3);
    assert.ok(camera.y < at.y + DOCK_EVACUATION.lift.height - .3);
    for (const height of [-.8, 3.1]) {
      const target = new THREE.Vector3(game.state.position.x, game.state.position.y + height, game.state.position.z);
      const screen = target.clone().project(game.camera), direction = target.clone().sub(game.camera.position);
      assert.ok(Math.abs(screen.x) < .9 && Math.abs(screen.y) < .9 && screen.z > -1 && screen.z < 1, `Kid must stay within frame at ${elapsed}/${aspect}: ${screen.toArray()}`);
      assert.equal(new THREE.Raycaster(game.camera.position, direction.clone().normalize(), 0, direction.length() - .1).intersectObject(renderer.lift, true).length, 0, 'cage roof and gate cannot cover Kid');
    }
  }
});

test('shaft operation keeps the actual handbar in view and V follows the animated eye without advancing a paused lever', t => {
  const game = setup(t, Math.PI), center = FILM_SETS.film_zion_command_bunker.center;
  const state = { phase: 'throwing', elapsed: 0, turn: .45, role: 'citizen_15' } as const;
  Object.assign(game.state, { id: 'citizen_15', currentLocation: 'film_zion_command_bunker', isInMatrix: false, rotation: Math.PI,
    position: filmPosition('film_zion_command_bunker', SHAFT_SEAL.operator.x, SHAFT_SEAL.operator.z),
    currentAction: { type: 'idle', parameters: { shaftSeal: state }, startedAt: 0, duration: 1e9, progress: 0 } });
  for (const aspect of [16 / 9, .65]) {
    game.camera.aspect = aspect; game.controls.possess(game.state); game.step(.1, .1, false); game.camera.updateMatrixWorld(true);
    const lever = shaftSealLever(state);
    for (const side of [-1, 1]) {
      const target = new THREE.Vector3(center.x + lever.x + side * SHAFT_SEAL.lever.grip / 2, center.y - 1 + lever.y, center.z + lever.z).project(game.camera);
      assert.ok(Math.abs(target.x) < .9 && Math.abs(target.y) < .9 && target.z > -1 && target.z < 1, 'both hands and lever remain on screen');
    }
  }
  game.key('KeyV'); game.key('KeyV', false); game.step(.1, .1, false);
  const head = new THREE.Bone(); head.name = 'citizen_15-head'; head.position.set(0, 2.6, .1); head.userData.cameraEye = new THREE.Vector3(0, .12, .28); game.group.children[0].add(head);
  game.controls.syncDockReunionCamera(game.group);
  assert.ok(game.camera.position.distanceTo(head.localToWorld(head.userData.cameraEye.clone())) < 1e-7);
  const before = game.camera.getWorldDirection(new THREE.Vector3()); game.document.pointerLockElement = game.canvas;
  game.event(game.document, 'mousemove', { movementX: 160, movementY: -40 }); game.step(.1, .1, false); game.controls.syncDockReunionCamera(game.group);
  assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).distanceTo(before) > .2);
  assert.equal(game.controls.motion.shaftSeal!.turn, .45); assert.equal(game.camera.near, .06);
});

test('shaft report and blast shots remain on their own side of the opaque bunker wall in wide and narrow views', t => {
  const game = setup(t, Math.PI), center = FILM_SETS.film_zion_command_bunker.center;
  t.mock.method(THREE.TextureLoader.prototype, 'load', () => new THREE.Texture());
  const root = new THREE.Group(); root.position.set(center.x, center.y - 1, center.z);
  const renderer = new DockEvacuationRenderer(root, true); t.after(() => renderer.dispose());
  for (const aspect of [16 / 9, .65]) for (const [phase, elapsed] of [['reporting', 1], ['reporting', 3], ['detonating', 2], ['detonating', 6]] as const) {
    const state = { phase, elapsed, turn: phase === 'reporting' ? 0 : 1, role: 'citizen_15' } as const;
    Object.assign(game.state, { id: 'citizen_15', currentLocation: 'film_zion_command_bunker', isInMatrix: false, rotation: Math.PI,
      position: filmPosition('film_zion_command_bunker', SHAFT_SEAL.operator.x, SHAFT_SEAL.operator.z),
      currentAction: { type: 'idle', parameters: { shaftSeal: state }, startedAt: 0, duration: 1e9, progress: 0 } });
    game.camera.aspect = aspect; game.controls.possess(game.state); game.step(.1, .1, false);
    renderer.update(undefined, state); root.updateMatrixWorld(true); game.camera.updateMatrixWorld(true);
    const external = phase === 'detonating' && elapsed < 5.4;
    assert.ok(external ? game.camera.position.z < center.z - 6.6 : game.camera.position.z > center.z - 5.5, 'camera cannot sit inside or behind the blast wall during a command-room shot');
    const target = external ? new THREE.Vector3(center.x, center.y + 9, center.z - 13)
      : new THREE.Vector3(center.x - (phase === 'reporting' && elapsed < SHAFT_SEAL.report ? 11 : 7), center.y + 2.99, center.z);
    const screen = target.clone().project(game.camera);
    assert.ok(Math.abs(screen.x) < .9 && Math.abs(screen.y) < .9 && screen.z > -1 && screen.z < 1);
    if (external) {
      const eye = root.worldToLocal(game.camera.position.clone());
      assert.ok(Math.abs(eye.x) < 3.5 && eye.z < -9 && eye.z > -17, 'the shaft view must be inside the opening, clear of the side support ledges');
    } else {
      const direction = target.clone().sub(game.camera.position);
      const hits = new THREE.Raycaster(game.camera.position, direction.clone().normalize(), .06, direction.length() - .15).intersectObject(root, true);
      assert.equal(hits.length, 0, 'the commander and reporting operator cannot be hidden by their console or wall');
    }
  }
});

test('V initially frames both actual operator hands and the half-thrown lever from the delivered rig eye, then permits free look', t => {
  const game = setup(t, Math.PI), center = FILM_SETS.film_zion_command_bunker.center;
  t.mock.method(THREE.TextureLoader.prototype, 'load', () => new THREE.Texture());
  t.mock.method(game.document, 'createElement', () => ({ getContext: () => ({
    createImageData: (w: number, h: number) => ({ data: new Uint8ClampedArray(w * h * 4) }), putImageData() {}
  }) }));
  const world = new WorldState(); new AgentManager(world).initializeAllAgents();
  Object.assign(game.state, world.agents.get('citizen_15'), { currentLocation: 'film_zion_command_bunker', isInMatrix: false, rotation: Math.PI,
    position: filmPosition('film_zion_command_bunker', SHAFT_SEAL.operator.x, SHAFT_SEAL.operator.z),
    currentAction: { type: 'idle', parameters: { shaftSeal: { phase: 'throwing', elapsed: 0, turn: .5, role: 'citizen_15' } }, startedAt: 0, duration: 1e9, progress: 0 } });
  const models = new CharacterModels(), rig = models.create(game.state); t.after(() => models.dispose());
  game.group.clear(); game.group.add(rig.root); rig.root.position.y = -1;
  for (const aspect of [16 / 9, .65]) {
    game.camera.aspect = aspect; game.controls.possess(game.state); game.step(.1, .1, false);
    models.animate(rig, 0, game.controls.motion, 0);
    game.key('KeyV'); game.key('KeyV', false); game.step(.1, .1, false); game.controls.syncDockReunionCamera(game.group);
    game.camera.updateMatrixWorld(true);
    const lever = shaftSealLever(game.controls.motion.shaftSeal);
    for (let i = 0; i < 2; i++) {
      const target = new THREE.Vector3(center.x + lever.x + (i ? -1 : 1) * SHAFT_SEAL.lever.grip / 2, center.y - 1 + lever.y, center.z + lever.z);
      const palm = rig.elbows[i].localToWorld(new THREE.Vector3(0, -.79, .055));
      assert.ok(palm.distanceTo(target) < .065, 'the frame uses the delivered hand contacts');
      for (const point of [palm, target]) {
        const projected = point.clone().project(game.camera);
        assert.ok(Math.abs(projected.x) < .9 && Math.abs(projected.y) < .65 && projected.z > -1 && projected.z < 1,
          `first-person hands must stay above the lower HUD at ${aspect}: ${projected.toArray()}`);
      }
    }
    const before = game.camera.getWorldDirection(new THREE.Vector3()); game.document.pointerLockElement = game.canvas;
    game.event(game.document, 'mousemove', { movementX: 160, movementY: -70 }); game.step(.1, .1, false); game.controls.syncDockReunionCamera(game.group);
    assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).distanceTo(before) > .2, 'aiming once must not override subsequent mouse look');
    assert.equal(game.controls.motion.shaftSeal!.turn, .5);
  }
});

test('EMP exterior view frames the ship and V returns to the operator without moving his saved body', t => {
  const game = setup(t, Math.PI), dock = FILM_SETS.film_zion_hangar.center;
  game.state.id = 'link'; game.state.currentLocation = 'film_hammer_deck'; game.state.isInMatrix = false;
  game.state.position = filmPosition('film_hammer_deck', 0, -16);
  game.state.currentAction = { type: 'idle', parameters: { dockEmp: 2.5 }, startedAt: 0, duration: 1e9, progress: 0 };
  game.controls.possess(game.state); game.step(.1, .1, false); game.camera.updateMatrixWorld(true);
  const body = { ...game.controls.motion };
  const ship = new THREE.Vector3(dock.x + 12, dock.y + 15, dock.z + 22).project(game.camera);
  assert.ok(Math.abs(ship.x) < .7 && Math.abs(ship.y) < .7 && ship.z > -1 && ship.z < 1);
  game.key('KeyV'); game.key('KeyV', false); game.step(.1, .1, false);
  assert.ok(game.camera.position.distanceTo(new THREE.Vector3().copy(game.state.position)) < 4, 'V must return to the real operator eye');
  game.document.pointerLockElement = game.canvas;
  const before = game.camera.getWorldDirection(new THREE.Vector3());
  game.event(game.document, 'mousemove', { movementX: 100, movementY: -50 }); game.step(.1, .1, false);
  assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).distanceTo(before) > .2);
  assert.equal(game.controls.motion.dockEmp, body.dockEmp, 'mouse look cannot advance the frozen event');
});

for (const forward of [false, true]) test(`the dock reunion camera frames the descent and couple through the actual crashed hull in both window shapes (${forward ? 'forward' : 'legacy'})`, t => {
  const game = setup(t), center = FILM_SETS.film_zion_hangar.center;
  t.mock.method(THREE.TextureLoader.prototype, 'load', () => new THREE.Texture());
  const root = new THREE.Group(), renderer = new DockEmpRenderer(root); t.after(() => renderer.dispose());
  const journey = { scene: 'm3_dock_reunion', step: 0, completed: ['m3_gate', 'm3_emp'], emp: { firedAt: 5, elapsed: 9 },
    diggers: { ...newDiggers(), phase: 'done', damage: 3 } } as import('@auto_matrix/shared').FilmJourney;
  for (const aspect of [16 / 9, .65]) for (const reunion of [{ phase: 'ready', elapsed: 0, floor: 1 },
    { phase: 'exiting', elapsed: 2.668, floor: 1 }, { phase: 'exiting', elapsed: 7.9, floor: 1 },
    ...[0, 1.1, 3.4, 7.9].map(elapsed => ({ phase: 'exiting', elapsed, floor: 1, departure: 13 })),
    { phase: 'embrace', elapsed: 2, floor: 1 }] as DockReunion[]) {
    reunion.forward = forward;
    const pose = dockReunionRoot(reunion, 'link'); journey.dockReunion = reunion;
    Object.assign(game.state, { id: 'link', currentLocation: 'film_zion_hangar', isInMatrix: false, rotation: pose.yaw,
      position: { x: center.x + pose.x, y: center.y + pose.y, z: center.z + pose.z },
      currentAction: { type: 'idle', parameters: { dockReunion: { ...reunion, role: 'link' } }, startedAt: 0, duration: 1e9, progress: 0 } });
    game.camera.aspect = aspect; game.controls.possess(game.state); game.step(.1, .1, false); game.camera.updateMatrixWorld(true);
    renderer.update(journey); root.updateMatrixWorld(true);
    const ship = root.getObjectByName('gate-three-hammer')!;
    const roles = reunion.phase === 'embrace' ? ['link', 'zee'] as const : ['link'] as const;
    for (const role of roles) {
      const at = dockReunionRoot(reunion, role);
      for (const height of [-.8, 3.2]) {
        const target = new THREE.Vector3(center.x + at.x, center.y + at.y + height, center.z + at.z), screen = target.clone().project(game.camera);
        assert.ok(Math.abs(screen.x) < .86 && Math.abs(screen.y) < .88 && screen.z > -1 && screen.z < 1,
          `${aspect}/${reunion.phase}/${height}: ${role} outside playable frame ${screen.toArray()}`);
        const sight = target.clone().sub(game.camera.position);
        assert.equal(new THREE.Raycaster(game.camera.position, sight.clone().normalize(), 0, sight.length() - .1).intersectObject(ship, true).length, 0,
          `${aspect}/${reunion.phase}: crashed hull cannot block ${role}`);
      }
    }
  }
});

test('V in the reunion samples the current head and permits looking around without moving its saved progress', t => {
  const game = setup(t, Math.PI), reunion = { phase: 'embrace', elapsed: 2, floor: 1, role: 'link' } as const;
  Object.assign(game.state, { id: 'link', isInMatrix: false, currentLocation: 'film_zion_hangar', position: filmPosition('film_zion_hangar', 7, 58.18),
    currentAction: { type: 'idle', parameters: { dockReunion: reunion }, startedAt: 0, duration: 1e9, progress: 0 } });
  game.controls.possess(game.state); game.step(.1, .1, false); game.key('KeyV'); game.key('KeyV', false); game.step(.1, .1, false);
  const head = new THREE.Bone(); head.name = 'head'; head.position.set(0, 2.6, .1); head.userData.cameraEye = new THREE.Vector3(0, .12, .28); game.group.children[0].add(head);
  game.controls.syncDockReunionCamera(game.group);
  const eye = head.localToWorld(head.userData.cameraEye.clone()); assert.ok(game.camera.position.distanceTo(eye) < 1e-7);
  const before = game.camera.getWorldDirection(new THREE.Vector3()); game.document.pointerLockElement = game.canvas;
  game.event(game.document, 'mousemove', { movementX: 180, movementY: -50 }); game.step(.1, .1, false); game.controls.syncDockReunionCamera(game.group);
  assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).distanceTo(before) > .2);
  assert.equal(game.controls.motion.dockReunion!.elapsed, 2); assert.equal(game.camera.near, .06);
});

test('free walking after the reunion retains the ordinary camera easing through a turn', t => {
  const game = setup(t, Math.PI);
  Object.assign(game.state, { id: 'link', isInMatrix: false, currentLocation: 'film_zion_hangar',
    position: filmPosition('film_zion_hangar', 7, 63), rotation: Math.PI });
  const turn = (phase?: 'walking' | 'done') => {
    game.state.currentAction = phase ? { type: 'idle', parameters: { dockReunion: { phase, elapsed: 0, floor: 1, role: 'link' } },
      startedAt: 0, duration: 1e9, progress: 0 } : null;
    game.controls.possess(game.state); game.step(.5);
    const origin = game.camera.position.clone(), frames: THREE.Vector3[] = [];
    game.key('KeyD');
    for (let i = 0; i < 12; i++) { game.step(1 / 60); frames.push(game.camera.position.clone().sub(origin)); }
    game.key('KeyD', false); return frames;
  };
  const ordinary = turn();
  for (const phase of ['walking', 'done'] as const) {
    const frames = turn(phase);
    for (const [i, point] of frames.entries()) assert.ok(point.distanceTo(ordinary[i]) < .001,
      `${phase}/${i}: the free camera must ease like ordinary walking, rather than snapping each frame`);
  }
});

test('the personnel camera stays in the cage and sees Niobe and Lock through the actual pipework in both window shapes', t => {
  const game = setup(t, Math.PI), center = FILM_SETS.film_zion_personnel.center;
  t.mock.method(THREE.TextureLoader.prototype, 'load', () => new THREE.Texture());
  const root = new THREE.Group(); root.position.set(center.x, center.y - 1, center.z);
  const renderer = new DockBriefingRenderer(root); t.after(() => renderer.dispose());
  for (const aspect of [.65, 16 / 9]) for (const state of [{ phase: 'ready', elapsed: 0, escort: 0 },
    { phase: 'lowering', elapsed: 2.1, escort: 0 }, { phase: 'gate', elapsed: .9, escort: 0 },
    ...['warning', 'reply', 'reflection'].map(phase => ({ phase, elapsed: 3.5, escort: 5.6, approach: { x: 0, z: 1.4, yaw: Math.PI } }))] as DockBriefing[]) {
    const at = dockBriefingRoot(state, 'niobe'), lift = ['ready', 'lowering', 'gate'].includes(state.phase);
    Object.assign(game.state, { id: 'niobe', isInMatrix: false, currentLocation: 'film_zion_personnel', rotation: at.yaw,
      position: { x: center.x + at.x, y: center.y + at.y, z: center.z + at.z },
      currentAction: { type: 'idle', parameters: { dockBriefing: { ...state, role: 'niobe' } }, startedAt: 0, duration: 1e9, progress: 0 } });
    renderer.update(state); root.updateMatrixWorld(true); game.camera.aspect = aspect; game.camera.updateProjectionMatrix();
    game.controls.release(); game.controls.possess(game.state); game.step(.2, .1, false); game.camera.updateMatrixWorld(true);
    if (lift) assert.ok(Math.abs(game.camera.position.x - center.x) < DOCK_BRIEFING.lift.width / 2 - .25
      && game.camera.position.z - center.z > DOCK_BRIEFING.lift.gateZ + .2 && game.camera.position.z - center.z < 15.95, 'camera cannot look through the shaft wall');
    for (const role of lift ? ['niobe'] as const : ['niobe', 'lock'] as const) for (const height of [-.94, 3.2]) {
      const at = dockBriefingRoot(state, role), point = new THREE.Vector3(center.x + at.x, center.y + at.y + height, center.z + at.z);
      const screen = point.clone().project(game.camera);
      assert.ok(Math.abs(screen.x) < .95 && Math.abs(screen.y) < .95 && screen.z > -1 && screen.z < 1, `${aspect}/${state.phase}/${role}/${height}: out of frame ${screen.toArray()}`);
      const direction = point.clone().sub(game.camera.position);
      const hits = new THREE.Raycaster(game.camera.position, direction.clone().normalize(), 0, direction.length() - .1).intersectObject(root, true);
      assert.equal(hits.length, 0, `${aspect}/${state.phase}/${role}/${height}: camera=${game.camera.position.toArray()}, target=${point.toArray()}, obstruction=${hits.map(hit => `${hit.object.name || hit.object.type}@${hit.point.toArray()}`).join('; ')}`);
    }
  }
});

test('the personnel V view samples the animated eye and preserves live mouse look while the saved lift is paused', t => {
  const game = setup(t, Math.PI), state: DockBriefing = { phase: 'lowering', elapsed: 2, escort: 0 }, at = dockBriefingRoot(state, 'niobe');
  Object.assign(game.state, { id: 'niobe', isInMatrix: false, currentLocation: 'film_zion_personnel', rotation: at.yaw,
    position: { ...filmPosition('film_zion_personnel', at.x, at.z), y: FILM_SETS.film_zion_personnel.center.y + at.y },
    currentAction: { type: 'idle', parameters: { dockBriefing: { ...state, role: 'niobe' } }, startedAt: 0, duration: 1e9, progress: 0 } });
  game.controls.possess(game.state); game.key('KeyV'); game.key('KeyV', false); game.step(.1, .1, false);
  const head = new THREE.Bone(); head.name = 'head'; head.position.set(.1, 2.6, .1); head.userData.cameraEye = new THREE.Vector3(0, .12, .28); game.group.children[0].add(head);
  game.controls.syncDockReunionCamera(game.group);
  assert.ok(game.camera.position.distanceTo(head.localToWorld(head.userData.cameraEye.clone())) < 1e-7, 'the camera must use Niobe’s animated eye rather than the generic standing height');
  const before = game.camera.getWorldDirection(new THREE.Vector3()); game.document.pointerLockElement = game.canvas;
  game.event(game.document, 'mousemove', { movementX: 150, movementY: -50 }); game.step(.1, .1, false); game.controls.syncDockReunionCamera(game.group);
  assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).distanceTo(before) > .2);
  assert.equal(game.controls.motion.dockBriefing!.elapsed, 2); assert.equal(game.camera.near, .06);
});

test('free personnel walking retains ordinary camera easing and V follows a new turn', t => {
  const game = setup(t, Math.PI);
  Object.assign(game.state, { id: 'niobe', isInMatrix: false, currentLocation: 'film_zion_personnel', position: filmPosition('film_zion_personnel', 0, 6), rotation: Math.PI });
  const turning = (briefing: boolean) => {
    game.state.currentAction = briefing ? { type: 'idle', parameters: { dockBriefing: { phase: 'walking', elapsed: 0, escort: 1, role: 'niobe' } }, startedAt: 0, duration: 1e9, progress: 0 } : null;
    game.controls.possess(game.state); game.step(.5); const origin = game.camera.position.clone(), frames: THREE.Vector3[] = []; game.key('KeyD');
    for (let i = 0; i < 12; i++) { game.step(1 / 60); frames.push(game.camera.position.clone().sub(origin)); }
    game.key('KeyD', false); return frames;
  };
  const ordinary = turning(false), briefing = turning(true);
  briefing.forEach((point, i) => assert.ok(point.distanceTo(ordinary[i]) < .001, 'walking camera cannot snap to a film shot each frame'));
  game.key('KeyV'); game.key('KeyV', false); game.document.pointerLockElement = game.canvas;
  const before = game.yaw(); game.event(game.document, 'mousemove', { movementX: 200, movementY: 0 }); game.step(.2);
  assert.ok(Math.abs(angle(game.yaw(), before)) > .4); assert.equal(game.controls.performing, false);
});

test('EMP camera sees the Hammer through the retained upper pipework in both window shapes', t => {
  const game = setup(t, Math.PI);
  game.state.id = 'link'; game.state.currentLocation = 'film_hammer_deck'; game.state.isInMatrix = false;
  game.state.position = filmPosition('film_hammer_deck', 0, -16);
  game.state.currentAction = { type: 'idle', parameters: { dockEmp: 1.8 }, startedAt: 0, duration: 1e9, progress: 0 };
  t.mock.method(THREE.TextureLoader.prototype, 'load', () => new THREE.Texture());
  const root = new THREE.Group(), renderer = new DockEmpRenderer(root); t.after(() => renderer.dispose());
  const journey = { scene: 'm3_emp', step: 1, completed: ['m3_gate'], emp: { firedAt: 5, elapsed: 1.8 },
    diggers: { ...newDiggers(), phase: 'done', damage: 3 },
    upperDigger: { ...newUpperDigger(), phase: 'done', charraDead: true } } as import('@auto_matrix/shared').FilmJourney;
  renderer.update(journey); root.updateMatrixWorld(true);
  const pipework = root.getObjectByName('upper-digger-service-channel')!;
  const ship = root.getObjectByName('gate-three-hammer')!;
  for (const elapsed of [0, 1.8, 5, 9]) for (const aspect of [16 / 9, .65]) {
    journey.emp!.elapsed = elapsed; game.state.currentAction!.parameters.dockEmp = elapsed;
    renderer.update(journey); root.updateMatrixWorld(true);
    game.camera.aspect = aspect; game.controls.possess(game.state); game.step(.1, .1, false); game.camera.updateMatrixWorld(true);
    for (const x of [-7, 0, 7]) for (const y of [-4, 4]) for (const z of [-17, 0, 17]) {
      const target = ship.localToWorld(new THREE.Vector3(x, y, z));
      const projection = target.clone().project(game.camera);
      assert.ok(Math.abs(projection.x) < .85 && Math.abs(projection.y) < .8, `hull must stay within the playable frame at ${elapsed}s / ${aspect}: ${projection.toArray()}`);
      const sight = target.sub(game.camera.position);
      assert.equal(new THREE.Raycaster(game.camera.position, sight.clone().normalize(), 0, sight.length()).intersectObject(pipework, true).length, 0,
        'upper service pipes must not block the EMP ship shot');
    }
    const foreground = new THREE.Raycaster(); foreground.far = game.camera.position.distanceTo(ship.getWorldPosition(new THREE.Vector3()));
    for (const x of [-.5, -.25, 0, .25, .5]) for (const y of [-.5, 0, .5]) {
      foreground.setFromCamera(new THREE.Vector2(x, y), game.camera);
      assert.equal(foreground.intersectObject(pipework, true).length, 0, 'a foreground service pipe must not fill the central ship shot');
    }
    const scenery: THREE.Object3D[] = [];
    root.getObjectByName('zion-homecoming-set')!.traverseVisible(object => { if (object instanceof THREE.Mesh) scenery.push(object); });
    for (const z of [-9, 0, 9]) {
      const sight = ship.localToWorld(new THREE.Vector3(0, 0, z)).sub(game.camera.position);
      const hit = new THREE.Raycaster(game.camera.position, sight.clone().normalize(), 0, sight.length()).intersectObjects(scenery, false)[0];
      let owner = hit?.object; while (owner && owner !== ship) owner = owner.parent ?? undefined;
      assert.ok(owner === ship, 'the ship camera must remain inside the dock walls');
    }
  }
});

test('the operator camera shows the crank above the console and permits first-person inspection', t => {
  const game = setup(t, Math.PI), center = FILM_SETS.film_hammer_deck.center;
  game.state.id = 'link'; game.state.currentLocation = 'film_hammer_deck'; game.state.isInMatrix = false;
  game.state.position = filmPosition('film_hammer_deck', 0, -16);
  const operator = { phase: 'turning' as const, elapsed: 1.4, approach: { ...EMP_OPERATOR.entry } };
  game.state.currentAction = { type: 'idle', parameters: { empOperator: operator }, startedAt: 0, duration: 1e9, progress: 0 };
  const root = new THREE.Group(); root.position.set(center.x, center.y - 1, center.z);
  const renderer = new RevolutionsPreludeRenderer(root, 'm3_emp'); t.after(() => renderer.dispose());
  renderer.update({ scene: 'm3_emp', step: 0, completed: [], empOperator: operator } as import('@auto_matrix/shared').FilmJourney, 0);
  root.updateMatrixWorld(true); const grip = root.getObjectByName('emp-crank-grip')!;
  for (const aspect of [16 / 9, .65]) {
    game.camera.aspect = aspect; game.controls.possess(game.state); game.step(.1, .1, false); game.camera.updateMatrixWorld(true);
    const target = grip.getWorldPosition(new THREE.Vector3()), delta = target.clone().sub(game.camera.position);
    const hits = new THREE.Raycaster(game.camera.position, delta.clone().normalize(), 0, delta.length() - .12).intersectObject(root, true);
    assert.equal(hits.length, 0, 'the control housing or raised cover cannot hide the player’s hand contact');
    const screen = target.project(game.camera); assert.ok(Math.abs(screen.x) < .75 && Math.abs(screen.y) < .65);
  }
  const head = new THREE.Group(); head.name = 'head'; head.position.set(0, 2.7, -.08);
  head.userData.cameraEye = new THREE.Vector3(0, .1, .32); game.group.children[0].add(head);
  game.key('KeyV'); game.key('KeyV', false); game.step(.1, .1, false);
  game.controls.syncEmpOperatorCamera(game.group); game.camera.updateMatrixWorld(true);
  assert.ok(game.camera.position.distanceTo(head.localToWorld(head.userData.cameraEye.clone())) < 1e-8, 'V must use the seated head rather than the standing eye height');
  const visibleGrip = grip.getWorldPosition(new THREE.Vector3()).project(game.camera);
  assert.ok(Math.abs(visibleGrip.x) < .01 && Math.abs(visibleGrip.y) < .01, 'the first view is aimed at the hand contact');
  const position = { ...game.state.position }, before = game.camera.getWorldDirection(new THREE.Vector3());
  game.document.pointerLockElement = game.canvas;
  game.event(game.document, 'mousemove', { movementX: 100, movementY: 120 }); game.step(.1, .1, false);
  head.position.y -= .4; game.controls.syncEmpOperatorCamera(game.group);
  assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).distanceTo(before) > .2);
  assert.ok(game.camera.position.distanceTo(head.localToWorld(head.userData.cameraEye.clone())) < 1e-8, 'the camera follows the newly posed head in the same rendered frame');
  assert.deepEqual(game.state.position, position);
});

for (const available of [false, true]) test(`an unlocked browser can drag the first-person view without attacking (pointer lock API ${available})`, t => {
  const game = setup(t); game.key('KeyV'); game.step(.1, .1, false);
  if (available) Object.assign(game.canvas, { requestPointerLock() {} });
  const before = game.camera.getWorldDirection(new THREE.Vector3());
  game.event(game.canvas, 'mousedown', { button: 0, clientX: 100, clientY: 200 });
  game.event(game.document, 'mousemove', { clientX: 220, clientY: 160, movementX: 0, movementY: 0 }); game.step(.1, .1, false);
  const turned = game.camera.getWorldDirection(new THREE.Vector3());
  assert.ok(turned.distanceTo(before) > .25, 'dragging must turn the camera even when movementX/Y stay zero');
  assert.deepEqual(game.actions, [], 'dragging to look must not attack');
  game.event(game.window, 'mouseup', { button: 0 });
  game.event(game.document, 'mousemove', { clientX: 400, clientY: 100, movementX: 180, movementY: -60 }); game.step(.1, .1, false);
  assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).distanceTo(turned) < 1e-8, 'releasing the mouse stops dragging');
  game.event(game.canvas, 'mousedown', { button: 0, clientX: 400, clientY: 100 });
  game.event(game.window, 'blur', {});
  game.event(game.document, 'mousemove', { clientX: 550, clientY: 100, movementX: 150, movementY: 0 }); game.step(.1, .1, false);
  assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).distanceTo(turned) < 1e-8, 'losing focus releases the fallback too');
});

test('APU driving frames the moving feet and cockpit while V retains the pilot eye and free look', t => {
  const game = setup(t, Math.PI), center = FILM_SETS.film_zion_hangar.center;
  game.state.id = 'kid'; game.state.currentLocation = 'film_zion_hangar'; game.state.isInMatrix = false;
  game.state.currentAction = { type: 'idle', parameters: { seated: true, riding: true, apuDriving: true }, startedAt: 0, duration: 1e9, progress: 0 };
  game.controls.ride = { speed: 5 };
  for (const aspect of [.6, 16 / 9]) for (const [x, z] of [[0, 12], [7.2, -20], [-7.2, -50]]) {
    game.camera.aspect = aspect; game.camera.updateProjectionMatrix();
    game.state.position = filmPosition('film_zion_hangar', x, z); game.state.position.y += APU_RIG.floor + APU_RIG.pilot.y;
    game.controls.possess(game.state); game.step(.5, 1 / 60, false); game.camera.updateMatrixWorld(true);
    for (const point of [[0, 8.3, 0], [-4, 6.2, -5.4], [4, 6.2, -5.4], [-2.5, 0, 2.2], [2.5, .55, -4.2]]) {
      const screen = new THREE.Vector3(center.x + x + point[0], center.y - 1 + APU_RIG.floor + point[1], center.z + z + point[2]).project(game.camera);
      assert.ok(Math.abs(screen.x) < .9 && Math.abs(screen.y) < .86 && screen.z > -1 && screen.z < 1,
        `APU parts must stay inside the viewport at ${aspect}: ${point} => ${screen.toArray()}`);
    }
    game.key('KeyV'); game.key('KeyV', false); game.step(.4, 1 / 60, false);
    const eye = new THREE.Vector3(center.x + x + APU_RIG.eye.x, center.y - 1 + APU_RIG.floor + APU_RIG.eye.y, center.z + z + APU_RIG.eye.z);
    assert.ok(game.camera.position.distanceTo(eye) < 1e-6, 'first person must use the shared APU eye contact');
    const forward = game.camera.getWorldDirection(new THREE.Vector3());
    game.document.pointerLockElement = game.canvas;
    game.event(game.document, 'mousemove', { movementX: 100, movementY: -50 }); game.step(.2, 1 / 60, false);
    assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).distanceTo(forward) > .2, 'V must preserve mouse look even while the world is paused');
    assert.ok(game.camera.position.distanceTo(eye) < 1e-6, 'turning cannot move the eye out of the seat');
  }
});

for (const firstPerson of [false, true]) test(`APU ${firstPerson ? 'first' : 'third'}-person crosshair and server hit ray agree`, t => {
  const game = setup(t, Math.PI), battle = newDockGunnery(0), center = FILM_SETS.film_zion_hangar.center;
  battle.phase = 'firing'; battle.yaw = Math.PI - .3; battle.pitch = -.27;
  game.state.id = 'mifune'; game.state.currentLocation = 'film_zion_hangar'; game.state.isInMatrix = false;
  game.state.position = filmPosition('film_zion_hangar', 0, DOCK_GUNNERY.apuZ); game.state.position.y += APU_RIG.floor + APU_RIG.pilot.y;
  game.state.currentAction = { type: 'idle', parameters: { seated: true, riding: true, dockGunnery: { yaw: battle.yaw, pitch: battle.pitch } }, startedAt: 0, duration: 1e9, progress: 0 };
  game.controls.possess(game.state); game.controls.gunner = true; game.controls.firearm = true; game.step(.2);
  if (firstPerson) { game.key('KeyV'); game.key('KeyV', false); game.step(.2); }
  game.camera.updateMatrixWorld(true);
  const ray = game.camera.getWorldDirection(new THREE.Vector3());
  const target = game.camera.position.clone().addScaledVector(ray, 40).sub(new THREE.Vector3(center.x, center.y - 1, center.z));
  battle.targets = [{ x: target.x, z: target.z, altitude: target.y, spawnAt: 0, health: 3, struckKid: false, escaped: false }];
  const input = game.sent.at(-1)!;
  assert.equal(input.firstPerson, firstPerson);
  assert.equal(fireDockGunnery(battle, input.yaw, 1, input.pitch, input.firstPerson), true, 'the point under the actual rendered crosshair must be hit');
  const impact = new THREE.Vector3().copy(battle.lastShot!).add(new THREE.Vector3(center.x, center.y - 1, center.z)).project(game.camera);
  assert.ok(Math.hypot(impact.x, impact.y) < 1e-5);
  assert.ok(Math.abs(game.group.children[0].rotation.y - Math.PI) < .001, 'aim must not swivel the seated pilot out of the cockpit');
  game.key('KeyW'); game.key('Space'); game.step(1);
  assert.ok(game.group.position.distanceTo(new THREE.Vector3().copy(game.state.position)) < .001, 'walking or gravity must not pull the seated pilot away from the machine');
});

test('upper pipe shot camera returns to both fighters before they withdraw their hands, including a cold load', async t => {
  const { upperDiggerEye } = await import('../packages/client/src/agents/UpperDiggerPerformance.js');
  const game = setup(t), center = FILM_SETS.film_zion_hangar.center;
  const state = { ...newUpperDigger(), phase: 'shot' as const, climb: 44, crawl: 26, grip: 1, elapsed: 2 };
  game.state.id = 'zee'; game.state.currentLocation = 'film_zion_hangar'; game.state.isInMatrix = false;
  const point = upperDiggerRoot(state, 'zee');
  game.state.position = filmPosition('film_zion_hangar', point.x, point.z); game.state.position.y += point.y; game.state.rotation = point.yaw;
  t.mock.method(THREE.TextureLoader.prototype, 'load', () => new THREE.Texture());
  const stage = new THREE.Group(); stage.position.set(center.x, center.y - 1, center.z);
  const renderer = new ZionHomecomingRenderer(stage, 'film_zion_hangar'); t.after(() => renderer.dispose());
  for (const elapsed of [2, 2.4, 2.79]) for (const aspect of [.6, 16 / 9]) {
    state.elapsed = elapsed; game.camera.aspect = aspect;
    game.state.currentAction = { type: 'idle', parameters: { upperDigger: { ...state, role: 'zee' } }, startedAt: 0, duration: 1e9, progress: 0 };
    renderer.update({ scene: 'm3_upper_digger', actor: 'zee', step: 0, completed: [], diggers: { ...newDiggers(), phase: 'done', damage: 3 }, upperDigger: state } as import('@auto_matrix/shared').FilmJourney, 0);
    game.controls.possess(game.state); game.step(.1); game.camera.updateMatrixWorld(true); stage.updateMatrixWorld(true);
    for (const role of ['zee', 'charra'] as const) {
      const eye = upperDiggerEye({ ...state, role }).add(new THREE.Vector3(center.x, center.y, center.z));
      const projection = eye.clone().project(game.camera);
      assert.ok(Math.abs(projection.x) < .9 && Math.abs(projection.y) < .9 && projection.z > -1 && projection.z < 1,
        `${role} withdrawing at ${elapsed}s must remain visible at aspect=${aspect}: ${projection.toArray()}`);
      const direction = eye.clone().sub(game.camera.position);
      const hits = new THREE.Raycaster(game.camera.position, direction.clone().normalize(), 0, direction.length())
        .intersectObject(stage.getObjectByName('upper-digger-service-channel')!, true);
      assert.equal(hits.length, 0, `pipe blocks ${role} withdrawing at ${elapsed}s: ${hits[0]?.point.toArray()}`);
    }
  }
});

test('upper pipe attack camera has an unobstructed view of Charra in wide and narrow windows', t => {
  const game = setup(t), state = { ...newUpperDigger(), phase: 'attack' as const, climb: 44, crawl: 26, retreat: 7, elapsed: 1.6, charraDead: true };
  const point = upperDiggerRoot(state, 'zee'), center = FILM_SETS.film_zion_hangar.center;
  game.state.id = 'zee'; game.state.currentLocation = 'film_zion_hangar'; game.state.isInMatrix = false;
  game.state.position = filmPosition('film_zion_hangar', point.x, point.z); game.state.position.y += point.y; game.state.rotation = point.yaw;
  game.state.currentAction = { type: 'idle', parameters: { upperDigger: { ...state, role: 'zee' } }, startedAt: 0, duration: 1e9, progress: 0 };
  game.controls.possess(game.state);
  t.mock.method(THREE.TextureLoader.prototype, 'load', () => new THREE.Texture());
  const stage = new THREE.Group(); stage.position.set(center.x, center.y - 1, center.z);
  const renderer = new ZionHomecomingRenderer(stage, 'film_zion_hangar'); t.after(() => renderer.dispose());
  renderer.update({ scene: 'm3_upper_digger', actor: 'zee', step: 0, completed: [], diggers: { ...newDiggers(), phase: 'done', damage: 3 }, upperDigger: state } as import('@auto_matrix/shared').FilmJourney, 0);
  stage.updateMatrixWorld(true);
  const target = new THREE.Vector3(center.x - 19.7, center.y + 45.2, center.z + 28);
  for (const aspect of [.6, 16 / 9]) {
    game.camera.aspect = aspect; game.step(.1); game.camera.updateMatrixWorld(true);
    const direction = target.clone().sub(game.camera.position);
    const hits = new THREE.Raycaster(game.camera.position, direction.clone().normalize(), 0, direction.length()).intersectObject(stage.getObjectByName('upper-digger-service-channel')!, true);
    assert.equal(hits.length, 0, `pipe blocks the death scene: ${hits[0]?.point.toArray()}`);
    const projection = target.clone().project(game.camera); assert.ok(Math.abs(projection.x) < .8 && Math.abs(projection.y) < .8);
  }
});

test('Zee first-person view follows the saved hatch turn while retaining her mouse look offset', t => {
  const game = setup(t), state = { ...newUpperDigger(), phase: 'mounting' as const, climb: 44, elapsed: 0 };
  game.state.id = 'zee'; game.state.currentLocation = 'film_zion_hangar'; game.state.isInMatrix = false;
  const sync = () => {
    const root = upperDiggerRoot(state, 'zee'); game.state.rotation = root.yaw;
    game.state.position = filmPosition('film_zion_hangar', root.x, root.z); game.state.position.y += root.y;
    game.state.currentAction = { type: 'idle', parameters: { upperDigger: { ...state, role: 'zee' } }, startedAt: 0, duration: 1e9, progress: 0 };
  };
  sync(); game.controls.possess(game.state); game.key('KeyV'); game.key('KeyV', false); game.step(.1);
  game.document.pointerLockElement = game.canvas; game.event(game.document, 'mousemove', { movementX: 80, movementY: 0 }); game.step(.1);
  const offset = Math.atan2(Math.sin(game.yaw() - game.state.rotation), Math.cos(game.yaw() - game.state.rotation));
  state.elapsed = 1; sync(); game.step(.1);
  const actual = Math.atan2(Math.sin(game.yaw() - game.state.rotation), Math.cos(game.yaw() - game.state.rotation));
  assert.ok(Math.abs(actual - offset) < .005, 'the first-person camera must turn with the body without discarding mouse look');
});

for (const saved of [
  { phase: 'descending', climb: 19.844 }, { phase: 'mounting', climb: 44, elapsed: 0 },
  { phase: 'mounting', climb: 44, elapsed: .9 }, { phase: 'dismounting', climb: 44, elapsed: .6 },
  { phase: 'mounting', climb: 44, elapsed: 1.522 }, { phase: 'mounting', climb: 44, elapsed: 3.15 },
  { phase: 'dismounting', climb: 44, elapsed: 1.2 }, { phase: 'dismounting', climb: 44, elapsed: 3.18 },
  { phase: 'attack', climb: 44, crawl: 26, retreat: 7, elapsed: 1.8 },
  { phase: 'attack', climb: 44, crawl: 26, retreat: 7, elapsed: 2.05 },
] as const) test(`first-person ${saved.phase} at ${'elapsed' in saved ? saved.elapsed : saved.climb} follows Zee's actual eye`, async t => {
  const game = setup(t), state = { ...newUpperDigger(), ...saved, charraDead: saved.phase !== 'mounting' };
  t.mock.method(game.document, 'createElement', () => ({ getContext: () => ({ fillRect() {}, strokeRect() {}, fillText() {},
    createImageData: (w: number, h: number) => ({ data: new Uint8ClampedArray(w * h * 4) }), putImageData() {} }) }));
  const root = upperDiggerRoot(state, 'zee');
  game.state.id = 'zee'; game.state.currentLocation = 'film_zion_hangar'; game.state.isInMatrix = false;
  game.state.position = filmPosition('film_zion_hangar', root.x, root.z); game.state.position.y += root.y; game.state.rotation = root.yaw;
  game.state.currentAction = { type: 'idle', parameters: { upperDigger: { ...state, role: 'zee' } }, startedAt: 0, duration: 1e9, progress: 0 };
  game.controls.possess(game.state); game.key('KeyV'); game.key('KeyV', false); game.step(.1);
  const { CharacterModels } = await import('../packages/client/src/agents/CharacterModel.js');
  const { WorldState } = await import('../packages/server/src/world/WorldState.js');
  const { AgentManager } = await import('../packages/server/src/agents/AgentManager.js');
  t.mock.method(THREE.TextureLoader.prototype, 'load', () => new THREE.Texture());
  const world = new WorldState(); new AgentManager(world).initializeAllAgents(); const models = new CharacterModels();
  try {
    const rig = models.create(world.agents.get('zee')!); rig.root.position.copy(game.state.position); rig.root.rotation.y = root.yaw;
    models.animate(rig, 0, { speed: 0, grounded: true, verticalVelocity: 0, turn: 0, realWorld: true, upperDigger: { ...state, role: 'zee' } }, 1);
    rig.root.updateMatrixWorld(true);
    const eye = rig.head.localToWorld(new THREE.Vector3(0, -.012, .24));
    assert.ok(game.camera.position.distanceTo(eye) < .08, `camera is ${game.camera.position.distanceTo(eye)} behind the visible eye position`);
    if (state.phase === 'attack') {
      assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).x > .25, 'first person must follow the glance back at Charra');
      const charra = models.create(world.agents.get('charra')!), point = upperDiggerRoot(state, 'charra');
      charra.root.position.copy(filmPosition('film_zion_hangar', point.x, point.z)); charra.root.position.y += point.y; charra.root.rotation.y = point.yaw;
      models.animate(charra, 0, { speed: 0, grounded: true, verticalVelocity: 0, turn: 0, realWorld: true, upperDigger: { ...state, role: 'charra' } }, 1);
      charra.root.updateMatrixWorld(true); game.camera.updateMatrixWorld(true);
      const projection = charra.head.getWorldPosition(new THREE.Vector3()).project(game.camera);
      assert.ok(Math.abs(projection.x) < .55 && Math.abs(projection.y) < .6 && projection.z > -1 && projection.z < 1,
        `the glance must show Charra, not the pipe: ${projection.toArray()}`);
      const before = game.yaw(); game.document.pointerLockElement = game.canvas;
      game.event(game.document, 'mousemove', { movementX: 80, movementY: 0 }); game.step(.1);
      assert.ok(Math.abs(angle(game.yaw() - before, -80 * .0028)) < .005, 'glancing back must retain mouse look');
    }
    if (state.phase === 'mounting' || state.phase === 'dismounting') {
      game.key('KeyV'); game.key('KeyV', false); game.step(.1);
      const center = FILM_SETS.film_zion_hangar.center, stage = new THREE.Group(); stage.position.set(center.x, center.y - 1, center.z);
      const scenery = new ZionHomecomingRenderer(stage, 'film_zion_hangar');
      try {
        scenery.update({ scene: 'm3_upper_digger', actor: 'zee', completed: [], diggers: { ...newDiggers(), phase: 'done' }, upperDigger: state } as import('@auto_matrix/shared').FilmJourney, 0);
        stage.updateMatrixWorld(true);
        const direction = eye.clone().sub(game.camera.position);
        const hits = new THREE.Raycaster(game.camera.position, direction.clone().normalize(), 0, direction.length()).intersectObject(stage.getObjectByName('zion-upper-digger')!, true);
        assert.ok(!hits.length, `the hatch camera at ${game.camera.position.toArray()} is behind ${hits[0]?.object.parent?.name} at ${hits[0]?.point.toArray()}`);
      } finally { scenery.dispose(); }
    }
  } finally { models.dispose(); }
});

for (const stationIndex of [0, 1] as const) for (const firstPerson of [false, true]) test(`Charra aperture ${stationIndex + 1} ${firstPerson ? 'first' : 'third'} person mouse aims at the actual drill joint`, t => {
  const game = setup(t), drill = newDiggers(stationIndex); drill.phase = 'aiming'; drill.total = 2;
  const station = DIGGERS.stations[stationIndex]; game.state.id = 'charra'; game.state.currentLocation = 'film_zion_hangar'; game.state.isInMatrix = false;
  game.state.position = filmPosition('film_zion_hangar', station.x, station.z);
  game.state.currentAction = { type: 'idle', parameters: { diggers: { ...drill, role: 'charra' } }, startedAt: 0, duration: 1e9, progress: 0 };
  game.controls.possess(game.state); game.controls.gunner = true; game.controls.firearm = true; game.step(.1);
  if (firstPerson) { game.key('KeyV'); game.key('KeyV', false); }
  const eye = diggerEye(drill), target = DIGGERS.knees[stationIndex], dx = target.x - eye.x, dz = target.z - eye.z;
  const yaw = Math.atan2(dx, dz), pitch = -Math.atan2(target.y - eye.y, Math.hypot(dx, dz));
  game.document.pointerLockElement = game.canvas;
  game.event(game.document, 'mousemove', { movementX: (drill.yaw - yaw) / .0028, movementY: (pitch - drill.pitch) / .002 });
  game.step(.1); game.key('KeyT'); game.key('KeyT', false);
  const input = game.sent.at(-1)!; fireDigger(drill, input.yaw, input.pitch!);
  assert.equal(drill.shot?.result, 'joint'); assert.ok(game.actions.includes('shoot'));
  const joint = new THREE.Vector3(target.x, target.y, target.z).add(new THREE.Vector3().copy(FILM_SETS.film_zion_hangar.center)).project(game.camera);
  assert.ok(Math.abs(joint.x) < .04 && Math.abs(joint.y) < .04, `joint projection ${joint.x}, ${joint.y}`);
  t.mock.method(THREE.TextureLoader.prototype, 'load', () => new THREE.Texture());
  const stage = new THREE.Group(), center = FILM_SETS.film_zion_hangar.center;
  stage.position.set(center.x, center.y - 1, center.z);
  const renderer = new ZionHomecomingRenderer(stage, 'film_zion_hangar'); t.after(() => renderer.dispose());
  renderer.update({ scene: 'm3_diggers', actor: 'charra', step: 0, completed: [], diggers: drill } as import('@auto_matrix/shared').FilmJourney, 0);
  stage.updateMatrixWorld(true);
  for (const aspect of [.6, 16 / 9]) {
    game.camera.aspect = aspect; game.step(.1); game.camera.updateMatrixWorld(true);
    if (!firstPerson) {
      const head = new THREE.Vector3().copy(diggerEye(drill)).add(new THREE.Vector3().copy(center)).project(game.camera);
      assert.ok(Math.abs(head.x) < .9 && Math.abs(head.y) < .9, `Charra's head must stay inside the aiming shot: ${head.toArray()}`);
    }
    const point = new THREE.Vector3(target.x + center.x, target.y + center.y, target.z + center.z), direction = point.sub(game.camera.position);
    const blocked = new THREE.Raycaster(game.camera.position, direction.clone().normalize(), 0, direction.length() - 2)
      .intersectObject(stage, true).find(hit => { let object: THREE.Object3D | null = hit.object;
        while (object) { if (!object.visible || object.name === 'digger-body') return false; object = object.parent; } return true; });
    assert.ok(!blocked, `joint blocked at ${aspect}: ${blocked?.point.clone().sub(stage.position).toArray()}`);
    const crown = stage.getObjectByName('digger-body')!.localToWorld(new THREE.Vector3(0, 38, 0));
    const crownDirection = crown.clone().sub(game.camera.position);
    const crownBlocker = new THREE.Raycaster(game.camera.position, crownDirection.clone().normalize(), 0, crownDirection.length() - 8)
      .intersectObject(stage, true).find(hit => { let object: THREE.Object3D | null = hit.object;
        while (object) { if (!object.visible || object.name === 'digger-body') return false; object = object.parent; } return true; });
    assert.ok(!crownBlocker, `the firing hatch must reveal the towering drill, not a lintel at ${crownBlocker?.point.clone().sub(stage.position).toArray()}`);
  }
});

for (const phase of ['approach', 'relocate', 'done'] as const) test(`Charra ${phase} reconnect keeps the walking direction instead of the old firing angle`, t => {
  const game = setup(t), drill = { ...newDiggers(), phase };
  game.state.id = 'charra'; game.state.currentLocation = 'film_zion_hangar'; game.state.isInMatrix = false;
  game.state.position = filmPosition('film_zion_hangar', -42, 27); game.state.rotation = -2.2;
  game.state.currentAction = { type: 'idle', parameters: { diggers: { ...drill, role: 'charra' } }, startedAt: 0, duration: 1e9, progress: 0 };
  game.controls.possess(game.state); game.key('KeyV'); game.key('KeyV', false); game.key('KeyW'); game.step(.1);
  assert.ok(Math.abs(game.sent.at(-1)!.yaw - game.state.rotation) < .001, 'first-person movement must resume in the saved facing direction');
});

test('the collapsing drill stays in frame without the firing aperture blocking its crown', t => {
  t.mock.method(THREE.TextureLoader.prototype, 'load', () => new THREE.Texture());
  const game = setup(t), center = FILM_SETS.film_zion_hangar.center, drill = newDiggers(1);
  drill.phase = 'collapsing'; drill.damage = 3;
  game.state.id = 'charra'; game.state.currentLocation = 'film_zion_hangar'; game.state.isInMatrix = false;
  game.state.position = filmPosition('film_zion_hangar', -40, -16);
  const stage = new THREE.Group(); stage.position.set(center.x, center.y - 1, center.z);
  const renderer = new ZionHomecomingRenderer(stage, 'film_zion_hangar'); t.after(() => renderer.dispose());
  for (const aspect of [.6, 16 / 9]) for (const elapsed of [0, 2.5, 5.5]) {
    drill.elapsed = elapsed;
    game.state.currentAction = { type: 'idle', parameters: { diggers: { ...drill, role: 'charra' } }, startedAt: 0, duration: 1e9, progress: 0 };
    game.camera.aspect = aspect; game.controls.possess(game.state); game.step(.1); game.camera.updateMatrixWorld(true);
    renderer.update({ scene: 'm3_diggers', actor: 'charra', step: 0, completed: [], diggers: drill } as import('@auto_matrix/shared').FilmJourney, 0);
    stage.updateMatrixWorld(true);
    const body = stage.getObjectByName('digger-body')!, crown = body.localToWorld(new THREE.Vector3(0, 28, 0));
    const projected = crown.clone().project(game.camera);
    assert.ok(Math.abs(projected.x) < .85 && Math.abs(projected.y) < .85 && projected.z > -1 && projected.z < 1, `crown clipped at ${aspect}/${elapsed}: ${projected.toArray()}`);
    const direction = crown.clone().sub(game.camera.position);
    const blocker = new THREE.Raycaster(game.camera.position, direction.clone().normalize(), 0, direction.length() - 1).intersectObject(stage, true)
      .find(hit => { let object: THREE.Object3D | null = hit.object;
        while (object) { if (!object.visible || object.name === 'digger-body') return false; object = object.parent; } return true; });
    assert.ok(!blocker, `the player must see the collapse, not a wall at ${aspect}/${elapsed}: ${blocker?.point.clone().sub(stage.position).toArray()}`);
  }
});

for (const toppled of [false, true]) for (const firstPerson of [false, true]) test(`Gate Three ${toppled ? 'fallen' : 'upright'} ${firstPerson ? 'first' : 'third'} person can aim and fire at the actual high cable`, t => {
  const game = setup(t, Math.PI), center = FILM_SETS.film_zion_hangar.center;
  const gate = newDockGate(5, -50); gate.phase = 'aiming'; gate.toppled = toppled;
  game.state.id = 'kid'; game.state.currentLocation = 'film_zion_hangar'; game.state.isInMatrix = false;
  const pilot = dockGatePoint(gate, APU_RIG.pilot);
  game.state.position = filmPosition('film_zion_hangar', pilot.x, pilot.z); game.state.position.y += pilot.y;
  game.state.currentAction = { type: 'idle', parameters: { dockGate: gate, riding: true, seated: true }, startedAt: 0, duration: 1e9, progress: 0 };
  game.controls.possess(game.state); game.controls.gunner = true; game.controls.performing = true; game.controls.firearm = true;
  game.step(.1); if (firstPerson) { game.key('KeyV'); game.key('KeyV', false); }
  const eye = dockGateEye(gate), dx = DOCK_GATE.cable.x - eye.x, dz = DOCK_GATE.cable.z - eye.z;
  const yaw = Math.atan2(dx, dz), pitch = -Math.atan2(32 - eye.y, Math.hypot(dx, dz));
  game.document.pointerLockElement = game.canvas;
  game.event(game.document, 'mousemove', { movementX: (gate.yaw - yaw) / .0028, movementY: (pitch - gate.pitch) / .002 });
  game.step(.1); game.key('KeyT'); game.key('KeyT', false);
  const input = game.sent.at(-1)!;
  assert.ok(game.actions.includes('shoot')); assert.equal(fireDockGate(gate, input.yaw, input.pitch!), true, 'real mouse pitch must reach the upper cable');
  t.mock.method(THREE.TextureLoader.prototype, 'load', () => new THREE.Texture());
  const stage = new THREE.Group(); stage.position.set(center.x, center.y - 1, center.z);
  const renderer = new ZionHomecomingRenderer(stage, 'film_zion_hangar'); t.after(() => renderer.dispose());
  renderer.update({ scene: 'm3_gate', actor: 'kid', step: 2, completed: [], dockGate: gate, apu: { ...newApuRun(), x: gate.x, z: gate.z, phase: 'arrived' } } as import('@auto_matrix/shared').FilmJourney, 0);
  stage.updateMatrixWorld(true);
  for (const aspect of [.6, 16 / 9]) {
    game.camera.aspect = aspect; game.camera.updateProjectionMatrix(); game.step(.1); game.camera.updateMatrixWorld();
    const target = new THREE.Vector3().copy(dockGateAim({ ...gate, yaw: input.yaw, pitch: input.pitch! })).add(new THREE.Vector3(center.x, center.y - 1, center.z)).project(game.camera);
    assert.ok(Math.hypot(target.x, target.y) < .001 && target.z > -1 && target.z < 1, `crosshair and impact plane agree: ${target.toArray()}`);
    if (!firstPerson) {
      const pilot = new THREE.Vector3(eye.x + center.x, eye.y + center.y - 1, eye.z + center.z).project(game.camera);
      assert.ok(Math.abs(pilot.x) < .85 && pilot.y > -.85 && pilot.y < .85, `third person must retain the pilot while aiming upward: ${pilot.toArray()}`);
      const direction = new THREE.Vector3(eye.x + center.x, eye.y + center.y - 1, eye.z + center.z).sub(game.camera.position);
      const blocked = new THREE.Raycaster(game.camera.position, direction.clone().normalize(), 0, direction.length() - .3).intersectObject(stage, true)[0];
      assert.ok(!blocked, `the APU frame cannot cover the pilot's eye: ${blocked?.point.toArray()}`);
    }
  }
  const position = game.group.position.clone(); game.key('KeyW'); game.key('Space'); game.step(.2);
  assert.deepEqual(game.group.position, position, 'shooting cannot move the pilot out of the APU');
  game.state.currentAction.parameters.dockGate = { ...gate, phase: 'failed' }; game.step(.1);
  const retry = newDockGate(gate.x, gate.z);
  if (toppled) Object.assign(retry, { phase: 'braced', toppled: true, brace: 0 });
  game.state.currentAction.parameters.dockGate = retry;
  game.step(.1); assert.ok(Math.abs(game.sent.at(-1)!.yaw - retry.yaw) < .001, 'retry must face the visible counterweight instead of retaining a failed aim');
  if (!firstPerson) {
    for (const aspect of [.6, 16 / 9]) for (const elapsed of [0, 1, 2.1, 3, 4, 5.5, 6]) {
      game.camera.aspect = aspect;
      const arriving = { ...gate, phase: 'entering' as const, elapsed };
      game.state.currentAction.parameters.dockGate = arriving; game.step(.1);
      renderer.update({ scene: 'm3_gate', actor: 'kid', step: 2, completed: [], dockGate: arriving } as import('@auto_matrix/shared').FilmJourney, 0);
      stage.updateMatrixWorld(true); game.camera.updateMatrixWorld();
      const ship = stage.getObjectByName('gate-three-hammer')!.getWorldPosition(new THREE.Vector3()).project(game.camera);
      assert.ok(Math.abs(ship.x) < .5 && Math.abs(ship.y) < .7 && ship.z > -1 && ship.z < 1, `the camera follows Hammer into the dock: ${ship.toArray()}`);
      const bounds = new THREE.Box3().setFromObject(stage.getObjectByName('gate-three-hammer')!);
      for (const x of [bounds.min.x, bounds.max.x]) for (const y of [bounds.min.y, bounds.max.y]) for (const z of [bounds.min.z, bounds.max.z]) {
        const edge = new THREE.Vector3(x, y, z).project(game.camera);
        assert.ok(Math.abs(edge.x) < .98 && Math.abs(edge.y) < .98 && edge.z > -1 && edge.z < 1, `Hammer must fit the shot at ${elapsed}s / ${aspect}: ${edge.toArray()}`);
      }
    }
  }
});

test('handing the completed gate to Link clears Kid’s elevated cannon aim and keeps both walking views steerable', t => {
  const game = setup(t, Math.PI), gate = { ...newDockGate(7.2, -50), phase: 'done' as const, toppled: true, yaw: 1.964, pitch: -.671 };
  const pilot = dockGatePoint(gate, APU_RIG.pilot);
  game.state.id = 'kid'; game.state.isInMatrix = false; game.state.currentLocation = 'film_zion_hangar';
  game.state.position = filmPosition('film_zion_hangar', pilot.x, pilot.z); game.state.position.y += pilot.y;
  game.state.currentAction = { type: 'idle', parameters: { dockGate: gate, seated: true, riding: true }, startedAt: 0, duration: 1e9, progress: 0 };
  game.controls.possess(game.state); game.step(.1);
  game.state.id = 'link'; game.state.currentLocation = 'film_hammer_deck';
  game.state.position = filmPosition('film_hammer_deck', 0, 24); game.state.rotation = Math.PI; game.state.currentAction = null;
  game.controls.possess(game.state); game.step(.1);
  assert.ok(game.camera.position.y > game.state.position.y + 2, 'the new walking camera must not inherit an upward cannon angle that puts it below Link');
  game.key('KeyV'); game.key('KeyV', false); game.step(.1);
  const direction = game.camera.getWorldDirection(new THREE.Vector3());
  assert.ok(direction.y < .05 && direction.y > -.5, 'Link must start looking down the deck, not up at the ceiling');
  game.document.pointerLockElement = game.canvas;
  game.event(game.document, 'mousemove', { movementX: 120, movementY: -60 }); game.step(.1);
  assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).distanceTo(direction) > .2, 'the handoff must retain normal mouse look');
});

test('the fallen pilot can see the cable through the actual APU from his first person eye', t => {
  const game = setup(t, Math.PI), center = FILM_SETS.film_zion_hangar.center;
  t.mock.method(THREE.TextureLoader.prototype, 'load', () => new THREE.Texture());
  const stage = new THREE.Group(); stage.position.set(center.x, center.y - 1, center.z);
  const renderer = new ZionHomecomingRenderer(stage, 'film_zion_hangar'); t.after(() => renderer.dispose());
  game.state.id = 'kid'; game.state.currentLocation = 'film_zion_hangar'; game.state.isInMatrix = false;
  for (const x of [5, 7.2]) for (const height of [26, 32, 37]) for (const brace of [undefined, 1]) {
    const gate = { ...newDockGate(x, -50), toppled: true, phase: 'aiming' as const, brace };
    const eye = dockGateEye(gate), pilot = dockGatePoint(gate, APU_RIG.pilot);
    gate.yaw = Math.atan2(DOCK_GATE.cable.x - eye.x, DOCK_GATE.cable.z - eye.z);
    gate.pitch = -Math.atan2(height - eye.y, Math.hypot(DOCK_GATE.cable.x - eye.x, DOCK_GATE.cable.z - eye.z));
    game.state.position = filmPosition('film_zion_hangar', pilot.x, pilot.z); game.state.position.y += pilot.y;
    game.state.currentAction = { type: 'idle', parameters: { dockGate: gate, riding: true, seated: true }, startedAt: 0, duration: 1e9, progress: 0 };
    game.controls.release(); game.controls.possess(game.state); game.controls.gunner = true; game.controls.performing = true;
    game.step(.1); game.key('KeyV'); game.key('KeyV', false); game.step(.1);
    renderer.update({ scene: 'm3_gate', step: 2, completed: [], actor: 'kid', dockGate: gate } as import('@auto_matrix/shared').FilmJourney, 0);
    stage.updateMatrixWorld(true); game.camera.updateMatrixWorld(true);
    assert.ok(game.camera.position.distanceTo(new THREE.Vector3().copy(eye).add(stage.position)) < 1e-5, 'view must remain at the seated pilot eye');
    const target = new THREE.Vector3(DOCK_GATE.cable.x, height, DOCK_GATE.cable.z).add(stage.position);
    const projected = target.clone().project(game.camera);
    assert.ok(Math.hypot(projected.x, projected.y) < .001, 'reconnecting must restore the saved aim, including when the previous session also used this APU');
    const direction = target.sub(game.camera.position);
    const blocked = new THREE.Raycaster(game.camera.position, direction.clone().normalize(), 0, direction.length() - 1)
      .intersectObject(stage.getObjectByName('zion-kid-apu')!, true)[0];
    assert.ok(!blocked, `cable height ${height} is blocked by APU ${blocked?.object.name} at ${blocked?.point.clone().sub(stage.position).toArray()}`);
  }
});

test('the gate rescue frames the fallen pilot, Zee and her target without hiding them behind the APU frame', async t => {
  const game = setup(t, Math.PI), center = FILM_SETS.film_zion_hangar.center;
  t.mock.method(THREE.TextureLoader.prototype, 'load', () => new THREE.Texture());
  const stage = new THREE.Group(); stage.position.set(center.x, center.y - 1, center.z);
  const renderer = new ZionHomecomingRenderer(stage, 'film_zion_hangar'); t.after(() => renderer.dispose());
  const gate = { ...newDockGate(7.2, -50), toppled: true };
  game.state.id = 'kid'; game.state.currentLocation = 'film_zion_hangar'; game.state.isInMatrix = false;
  game.state.currentAction = { type: 'idle', parameters: { dockGate: gate, riding: true, seated: true }, startedAt: 0, duration: 1e9, progress: 0 };
  game.controls.possess(game.state); game.controls.gunner = true; game.controls.performing = true;
  t.mock.method(game.document, 'createElement', () => ({ getContext: () => ({ createImageData: (w: number, h: number) => ({ data: new Uint8ClampedArray(w * h * 4) }), putImageData() {} }) }));
  const { CharacterModels } = await import('../packages/client/src/agents/CharacterModel.js');
  const { WorldState } = await import('../packages/server/src/world/WorldState.js');
  const { AgentManager } = await import('../packages/server/src/agents/AgentManager.js');
  const world = new WorldState(); new AgentManager(world).initializeAllAgents(); const models = new CharacterModels(); t.after(() => models.dispose());
  const rig = models.create(world.agents.get('zee')!);
  for (const x of [5, 7.2]) for (const [phase, elapsed] of [['rescue', 0], ['rescue', .8], ['rescue', 1.6], ['rescue', 2.75], ['braced', .5]] as const) {
    Object.assign(gate, { x, phase, elapsed });
    const pilot = dockGatePoint(gate, APU_RIG.pilot), zee = dockGateZee(gate);
    game.state.position = filmPosition('film_zion_hangar', pilot.x, pilot.z); game.state.position.y += pilot.y;
    renderer.update({ scene: 'm3_gate', step: 2, completed: [], actor: 'kid', dockGate: gate } as import('@auto_matrix/shared').FilmJourney, 0); stage.updateMatrixWorld(true);
    rig.root.position.set(center.x + zee.x, center.y - 1, center.z + zee.z); rig.root.rotation.y = zee.yaw;
    models.animate(rig, 0, { speed: 0, grounded: true, verticalVelocity: 0, turn: 0, realWorld: true, armed: true, dockGateCover: gate }, 1);
    const hands = rig.elbows.map(elbow => elbow.localToWorld(new THREE.Vector3(0, -.79, .055)).sub(stage.position));
    const points = [dockGateEye(gate), { x: zee.x, y: 3.5, z: zee.z }, dockGateAttacker(gate), { x: zee.x, y: 2.4, z: zee.z }, ...hands];
    for (const aspect of [.6, 16 / 9]) {
      game.camera.aspect = aspect; game.step(.1); game.camera.updateMatrixWorld(true);
      points.forEach((point, index) => {
        const target = new THREE.Vector3().copy(point).add(stage.position), projected = target.clone().project(game.camera);
        assert.ok(Math.abs(projected.x) < .9 && projected.y > -.5 && projected.y < .7, `rescue subject ${index} lies behind HUD/outside frame: ${projected.toArray()}`);
        const direction = target.clone().sub(game.camera.position);
        const hit = new THREE.Raycaster(game.camera.position, direction.clone().normalize(), 0, direction.length() - (index === 2 ? 1.8 : .3))
          .intersectObject(stage, true).find(hit => { let object: THREE.Object3D | null = hit.object; while (object) { if (!object.visible) return false; object = object.parent; } return true; });
        assert.ok(!hit, `${phase}/${elapsed}: rescue subject ${index} is hidden by ${hit?.object.name} at ${hit?.point.toArray()}`);
      });
    }
  }
});

test('cuffed movement predicts a slow walk, preserves body space and keeps both views steerable', t => {
  const game = setup(t, Math.PI); game.state.currentLocation = 'film_metacortex_floor';
  game.state.position = filmPosition('film_metacortex_floor', 0, -20);
  game.state.currentAction = { type: 'idle', parameters: { officeCustody: { role: 'neo', phase: 'securing', elapsed: 1 } }, startedAt: 0, duration: 1, progress: 0 };
  game.controls.possess(game.state); game.step(.1);
  const start = game.group.position.clone(); game.key('KeyW'); game.key('ShiftLeft'); game.key('Space'); game.key('KeyZ'); game.step(.5);
  assert.deepEqual(game.group.position, start, 'securing the cuffs locks movement');
  game.state.currentAction.parameters.officeCustody = { role: 'neo', phase: 'escorting', elapsed: 3.2 }; game.step(.5);
  assert.equal(game.controls.motion.crouching, false, 'cuffs cannot retain a crouched animation while walking upright');
  assert.equal(game.controls.motion.grounded, true);
  assert.ok(game.group.position.distanceTo(start) > .3 && game.group.position.distanceTo(start) <= OFFICE_CUSTODY.speed * .5 + .01);
  game.controls.custodyBodies = [{ ...game.state.position, z: game.state.position.z - 3.5 }]; game.step(.5);
  assert.ok(game.group.position.z > game.state.position.z - 1.76, 'prediction cannot walk through the leading body');
  game.key('KeyW', false); game.key('Space', false); game.key('KeyZ', false); game.key('ShiftLeft', false);
  assert.equal(game.controls.triggerCombat('attack'), false, 'cuffs must not preview a punch before the server rejects it');
  assert.equal(game.controls.triggerCombat('dodge'), false);
  const actions = game.actions.length; game.controls.firearm = true;
  for (const key of ['KeyT', 'KeyQ', 'KeyC']) { game.key(key); game.key(key, false); }
  assert.equal(game.actions.length, actions, 'cuffed input cannot send shooting or skill actions');
  game.document.pointerLockElement = game.canvas;
  for (let view = 0; view < 2; view++) {
    const direction = game.camera.getWorldDirection(new THREE.Vector3());
    game.event(game.document, 'mousemove', { movementX: 200, movementY: -40 }); game.step(.3, 1 / 60, false);
    assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).distanceTo(direction) > .3);
    game.key('KeyV'); game.key('KeyV', false); game.step(.2);
  }
  game.controls.release(); assert.equal(game.controls.custodyBodies, undefined);
});

test('elevator cameras stay inside the car, support V and looking around, then release movement at the landing', t => {
  const game = setup(t); game.state.position = { ...metacortexPosition(0, -29), y: 33.5 };
  game.state.currentLocation = 'metacortex_office';
  game.state.currentAction = { type: 'idle', parameters: { metacortexLift: true }, startedAt: 0, duration: 1, progress: 0 };
  game.controls.possess(game.state); game.step(.3); assert.equal(game.controls.performing, true);
  game.document.pointerLockElement = game.canvas;
  for (const aspect of [.6, 16 / 9]) {
    game.camera.aspect = aspect; game.camera.updateProjectionMatrix();
    for (let i = 0; i < 8; i++) {
      game.event(game.document, 'mousemove', { movementX: 210, movementY: i % 2 ? 90 : -90 }); game.step(.15);
      assert.ok(game.camera.position.x >= 1137.35 && game.camera.position.x <= 1142.65);
      assert.ok(game.camera.position.z >= 795.35 && game.camera.position.z <= 800.8);
    }
  }
  const parked = game.group.position.clone(); game.key('KeyW'); game.step(.3); game.key('KeyW', false); assert.deepEqual(game.group.position, parked);
  game.state.position.y -= .7; game.step(.016);
  assert.equal(game.group.position.y, game.state.position.y, 'the displayed player and lift must share one height on every snapshot');
  game.key('KeyV'); game.key('KeyV', false); game.step(.1);
  assert.ok(game.camera.position.y > game.state.position.y + 2 && game.camera.position.y < game.state.position.y + 4);
  const direction = game.camera.getWorldDirection(new THREE.Vector3()); game.event(game.document, 'mousemove', { movementX: 200, movementY: -60 }); game.step(.2);
  assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).distanceTo(direction) > .3);
  game.state.position = metacortexPosition(0, -22, 1); game.state.currentAction = null; game.step(.2);
  assert.equal(game.controls.performing, false);
});

test('the riding camera frames Neo from head to shoes instead of filling the view with his back', t => {
  const game = setup(t, Math.PI); game.state.position = { ...metacortexPosition(0, -29), y: 33.5 };
  game.state.currentLocation = 'metacortex_office';
  game.state.currentAction = { type: 'idle', parameters: { metacortexLift: true }, startedAt: 0, duration: 1, progress: 0 };
  game.controls.possess(game.state); game.document.pointerLockElement = game.canvas;
  for (const aspect of [.6, 16 / 9]) {
    game.camera.aspect = aspect;
    for (let view = 0; view < 8; view++) {
      game.step(1); game.camera.updateMatrixWorld();
      for (const y of [.12, 3.5]) {
        const point = new THREE.Vector3(game.state.position.x, game.state.position.y + y, game.state.position.z).project(game.camera);
        assert.ok(Math.abs(point.y) < .9 && Math.abs(point.x) < .9 && point.z > -1 && point.z < 1, `head and shoes remain in frame at ${aspect}: ${point.toArray()}`);
      }
      game.event(game.document, 'mousemove', { movementX: 210, movementY: 0 });
    }
  }
  game.state.position = metacortexPosition(0, -22, 1); game.state.currentAction = null; game.step(2);
  assert.ok(Math.abs(game.camera.fov - 57) < .1, 'leaving the car restores the ordinary walking lens');
});

test('the last stand camera sees Mifune past the APU armour and preserves a freely turning first-person eye', t => {
  t.mock.method(THREE.TextureLoader.prototype, 'load', () => new THREE.Texture());
  const game = setup(t), center = FILM_SETS.film_zion_hangar.center;
  game.state.id = 'kid'; game.state.currentLocation = 'film_zion_hangar'; game.state.isInMatrix = false;
  game.state.position = filmPosition('film_zion_hangar', -1.55, 6.3); game.state.rotation = Math.PI / 2;
  const stage = new THREE.Group(); stage.position.set(center.x, center.y - 1, center.z);
  const set = new ZionHomecomingRenderer(stage, 'film_zion_hangar'); t.after(() => set.dispose());
  set.update(undefined, 0); stage.updateMatrixWorld(true);
  const apu = stage.getObjectByName('zion-kid-apu')!;
  const head = new THREE.Group(); head.name = 'kid-head'; head.position.y = 3.1; game.group.children[0].add(head);
  const encounter = { ...newDockLastStand(), phase: 'attack' as const, elapsed: 1.7, total: 1.7, role: 'kid' as const };
  game.state.currentAction = { type: 'idle', parameters: { dockLastStand: encounter }, startedAt: 0, duration: 1, progress: 0 };
  for (const aspect of [16 / 9, .72]) {
    game.camera.aspect = aspect; game.controls.possess(game.state); game.step(.02, .02, false); game.camera.updateMatrixWorld();
    const face = new THREE.Vector3(center.x, center.y + APU_RIG.floor + APU_RIG.eye.y - .8, center.z + 11.8);
    const projection = face.clone().project(game.camera);
    assert.ok(Math.abs(projection.x) < .85 && Math.abs(projection.y) < .7, 'the captain must stay inside the playable frame');
    const sight = face.clone().sub(game.camera.position), ray = new THREE.Raycaster(game.camera.position, sight.clone().normalize(), 0, sight.length() - .2);
    assert.equal(ray.intersectObject(apu, true).length, 0, 'the APU armour cannot hide the captain during the attack');
  }
  Object.assign(encounter, { phase: 'orders', elapsed: 1.2, total: 8 });
  game.controls.possess(game.state); game.step(.02, .02, false); game.camera.updateMatrixWorld();
  const body = new THREE.Vector3(center.x, center.y - .4, center.z + 6.3), sight = body.clone().sub(game.camera.position);
  const props: THREE.Mesh[] = []; stage.traverseVisible(object => { if (object instanceof THREE.Mesh) props.push(object); });
  assert.equal(new THREE.Raycaster(game.camera.position, sight.clone().normalize(), 0, sight.length() - .2).intersectObjects(props, false).length, 0,
    'the walkway railings cannot cover the final conversation');
  game.controls.firstPerson = true; game.step(.02, .02, false); game.controls.syncDockLastStandCamera(game.group);
  const eye = head.localToWorld(new THREE.Vector3(0, -.005, .275)); assert.ok(game.camera.position.distanceTo(eye) < 1e-8);
  game.camera.updateMatrixWorld();
  const woundedFace = new THREE.Vector3(center.x, center.y - .4, center.z + 5.1).project(game.camera);
  assert.ok(Math.abs(woundedFace.x) < .8 && Math.abs(woundedFace.y) < .8, 'entering first person must look toward the wounded captain instead of the empty floor');
  const direction = game.camera.getWorldDirection(new THREE.Vector3()); game.document.pointerLockElement = game.canvas;
  game.event(game.document, 'mousemove', { movementX: 200, movementY: -50 }); game.step(.02, .02, false); game.controls.syncDockLastStandCamera(game.group);
  assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).distanceTo(direction) > .2);
  assert.ok(game.camera.position.distanceTo(eye) < 1e-8, 'looking around cannot leave the saved eye');
});

test('the dock APU gunner sees past the frame, can turn the aim and fire from both views', t => {
  const game = setup(t, Math.PI); const center = FILM_SETS.film_zion_hangar.center;
  game.state.currentLocation = 'film_zion_hangar'; game.state.isInMatrix = false;
  game.state.position = { ...filmPosition('film_zion_hangar', 0, 12), y: center.y + APU_RIG.floor + APU_RIG.pilot.y };
  game.state.currentAction = { type: 'idle', parameters: { riding: true, seated: true }, startedAt: 0, duration: 1, progress: 0 };
  game.controls.possess(game.state); game.controls.gunner = true; game.controls.performing = true;
  game.controls.firearm = true; game.controls.fireInterval = .11; game.step(.4);
  assert.ok(Math.abs(game.camera.position.x - center.x) > 5, 'the third-person sightline must clear the APU back frame');
  assert.ok(game.camera.position.y > center.y + 8, 'the gunner must see over the cannon housing');
  const oldDirection = game.camera.getWorldDirection(new THREE.Vector3());
  game.document.pointerLockElement = game.canvas; game.event(game.document, 'mousemove', { movementX: 190, movementY: 0 }); game.step(.2);
  assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).distanceTo(oldDirection) > .3);
  game.key('KeyT'); assert.equal(game.actions.at(-1), 'shoot');
  game.key('KeyT', false); game.key('KeyV'); game.key('KeyV', false); game.step(.1);
  assert.ok(game.camera.position.z < game.state.position.z - 3, 'first-person gun sight stays in front of the frame');
  assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).z < -.4);
});

test('the lobby checkpoint has a readable authored camera and V returns to Neo eye height', t => {
  const game = setup(t, Math.PI); const center = FILM_SETS.film_government_lobby.center;
  t.mock.method(game.document, 'createElement', () => ({ getContext: () => ({
    createImageData: (width: number, height: number) => ({ data: new Uint8ClampedArray(width * height * 4) }), putImageData() {},
  }) }));
  const stage = new THREE.Group(); stage.position.set(center.x, center.y - 1, center.z);
  const lobby = new LobbySetRenderer(stage, FILM_SETS.film_government_lobby); t.after(() => lobby.dispose());
  const { neo } = LOBBY_ENTRY.roots;
  game.state.currentLocation = 'film_government_lobby'; game.state.position = filmPosition('film_government_lobby', neo.x, neo.z);
  const lobbyEntry = { phase: 'checkpoint' as const, elapsed: 0, role: 'neo' };
  game.state.currentAction = { type: 'idle', parameters: { lobbyEntry, armed: true }, startedAt: 0, duration: 1, progress: 0 };
  const journey = { scene: 'm1_lobby', step: 1, lobby: { phase: 'checkpoint', elapsed: 0, ammo: 24, wave: 0,
    columns: Array(LOBBY_COLUMNS.length).fill(0), allyShotAt: -10, shots: 0, kills: 0 } } as FilmJourney;
  for (const aspect of [16 / 9, .72]) {
    game.camera.aspect = aspect; game.camera.updateProjectionMatrix(); game.controls.possess(game.state);
    for (const elapsed of [.2, 1.7, 2.5, 3.8, 6.8]) {
      lobbyEntry.elapsed = journey.lobby!.elapsed = elapsed; game.step(.6);
      lobby.update(journey, elapsed);
      stage.updateMatrixWorld(true); game.camera.updateMatrixWorld(true);
      const eye = game.camera.position.clone().sub(stage.position);
      assert.ok(!LOBBY_COLUMNS.some(c => Math.abs(c.x - eye.x) < c.width / 2 && Math.abs(c.z - eye.z) < c.depth / 2 && eye.y < c.height),
        `the checkpoint camera enters a stone column at ${elapsed}s/${aspect}`);
      for (const [role, { x, z }] of Object.entries(LOBBY_ENTRY.roots)) {
        const y = role === 'guard' && elapsed > LOBBY_ENTRY.drawAt + 1.15 ? .8 : 3.75;
        const target = new THREE.Vector3(x, y, z).add(stage.position), sight = target.clone().sub(game.camera.position);
        const blocked = new THREE.Raycaster(game.camera.position, sight.clone().normalize(), .01, sight.length() - .1).intersectObject(stage, true)[0];
        assert.ok(!blocked, `the lobby blocks ${role} at ${elapsed}s/${aspect}`);
        const screen = target.project(game.camera);
        assert.ok(Math.abs(screen.x) < .94 && Math.abs(screen.y) < .9 && screen.z > -1 && screen.z < 1,
          `${role} leaves the checkpoint frame at ${elapsed}s/${aspect}: ${screen.toArray()}`);
      }
    }
  }
  const locked = game.group.position.clone(); game.key('KeyW'); game.step(.35); assert.deepEqual(game.group.position, locked, 'the entry performance owns movement until weapons are drawn');
  game.key('KeyW', false); game.key('KeyV'); game.key('KeyV', false); game.step(.1);
  assert.ok(game.camera.position.distanceTo(new THREE.Vector3(game.state.position.x, game.state.position.y + 2.99, game.state.position.z)) < .06);
});

test('the office ladder camera looks along the city canyon while Neo descends', t => {
  const game = setup(t, Math.PI / 2); const center = FILM_SETS.film_office_ledge.center;
  game.state.currentLocation = 'film_office_ledge';
  game.state.position = filmPosition('film_office_ledge', OFFICE_LADDER.x, OFFICE_LADDER.z);
  game.state.position.y -= OFFICE_LADDER.depth / 2; game.state.rotation = Math.PI / 2;
  game.state.currentAction = { type: 'move_to', parameters: { player: true, resolved: true, climbing: true, climbDirection: 0 }, startedAt: 0, duration: 1, progress: 0 };
  game.controls.possess(game.state); game.controls.climbing = true; game.step(.5);
  assert.ok(game.camera.position.z < game.state.position.z - 7, 'the camera should see down the facade rather than into a flat wall');
  for (const aspect of [16 / 9, .72]) {
    game.camera.aspect = aspect; game.camera.updateProjectionMatrix(); game.step(.5);
    for (const point of [new THREE.Vector3(game.state.position.x, game.state.position.y + 2, game.state.position.z),
      new THREE.Vector3(center.x - 32, center.y + 5, center.z + 108)]) {
      const screen = point.project(game.camera);
      assert.ok(Math.abs(screen.x) < .95 && Math.abs(screen.y) < .99 && screen.z > -1 && screen.z < 1,
        `Neo and a visible distant building must share the climbing frame at ${aspect}: ${screen.toArray().join(',')}`);
    }
  }
  game.key('KeyV'); game.key('KeyV', false); game.step(2);
  const view = game.camera.getWorldDirection(new THREE.Vector3());
  assert.ok(view.x < -.25 && view.z > .4 && view.y < -.2,
    'first person should keep the street drop in view instead of snapping back to the facade');
  game.event(game.canvas, 'mousedown', { button: 2 });
  game.event(game.document, 'mousemove', { movementX: 120, movementY: -60 }); game.step(.1);
  assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).distanceTo(view) > .2,
    'the authored first-person starting direction must still allow the player to look around');
  game.key('KeyV'); game.key('KeyV', false); game.step(.5);
  assert.ok(game.camera.position.z < game.state.position.z - 7, 'switching back restores the exterior third-person shot');
});

test('the 303 fire escape camera sees Trinity over the full climb and upper landing', t => {
  const game = setup(t, Math.PI), scene = FILM_SCENE_BY_ID.m1_room303;
  const { ladderHeight } = OPENING_HOTEL;
  t.mock.method(THREE.TextureLoader.prototype, 'load', () => new THREE.Texture());
  const renderer = new FilmSetRenderer(new THREE.Scene());
  const hotel: OpeningHotelEncounter = { phase: 'ladder_ready', elapsed: 0, lastTick: 0, attempts: 0, disarmed: true, ammo: 0, shots: 0 };
  const journey: FilmJourney = { version: 1, scene: scene.id, actor: 'trinity', step: 5, completed: [], enteredAt: 0,
    reflections: {}, lastText: '', checkpoint: filmEntry(scene), openingHotel: hotel };
  const sandbox = { neoLife: { journey }, structures: [] } as unknown as SandboxState;
  const system = new OpeningHotelSystem(new WorldState(), () => sandbox);
  Object.assign(game.state, { id: 'trinity', currentLocation: scene.set });
  try {
    for (const aspect of [16 / 9, .65]) for (const climbed of [ladderHeight, 0, 1.3, 3.6, 5.6, ladderHeight - .1]) {
      const top = climbed === ladderHeight;
      hotel.phase = top ? 'done' : climbed === 0 ? 'ladder_ready' : 'climbing';
      hotel.climbed = climbed; journey.step = top ? scene.steps.length : 5;
      game.camera.aspect = aspect; game.camera.updateProjectionMatrix();
      system.frame(game.state);
      game.controls.possess(game.state); game.controls.openingHotel = hotel;
      game.controls.climbing = hotel.phase === 'climbing'; game.controls.performing = hotel.phase !== 'climbing';
      renderer.update(game.state, sandbox, 0); renderer.root.updateMatrixWorld(true);
      game.step(.5, 1 / 60, false); game.camera.updateWorldMatrix(true, false);
      for (const height of [-.7, 1.2, 3.1]) {
        const { x, y, z } = game.state.position, point = new THREE.Vector3(x, y + height, z), direction = point.clone().sub(game.camera.position);
        const projected = point.clone().project(game.camera);
        assert.ok(Math.abs(projected.x) < .92 && Math.abs(projected.y) < .92 && projected.z > -1 && projected.z < 1,
          `Trinity must be in frame at ${aspect}/${climbed}/${height}: ${projected.toArray()}`);
        const hits = new THREE.Raycaster(game.camera.position, direction.clone().normalize(), 0, direction.length() - .14)
          .intersectObject(renderer.root, true).filter(hit => {
            for (let object: THREE.Object3D | null = hit.object; object; object = object.parent) if (!object.visible) return false;
            return hit.object instanceof THREE.Mesh && hit.object.castShadow && !hit.object.material.transparent;
          });
        assert.equal(hits.length, 0, `a set mesh blocks Trinity at ${aspect}/${climbed}/${height}: ${hits.map(hit => hit.point.toArray())}`);
      }
    }
    game.key('KeyV'); game.key('KeyV', false); game.step(.1);
    assert.ok(game.camera.position.distanceTo(new THREE.Vector3(game.state.position.x, game.state.position.y + 2.99, game.state.position.z)) < .05);
    const ahead = game.camera.getWorldDirection(new THREE.Vector3());
    game.event(game.canvas, 'mousedown', { button: 2 });
    game.event(game.document, 'mousemove', { movementX: 100, movementY: -65 });
    game.step(1);
    assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).distanceTo(ahead) > .2, 'first-person look must stay free on the ladder');
    game.key('KeyW'); game.step(.1); assert.equal(game.sent.at(-1)?.climb, 1);
    game.key('KeyW', false); game.key('KeyS'); game.step(.1); assert.equal(game.sent.at(-1)?.climb, -1);
  } finally { renderer.dispose(); }
});

test('the 303 alley view frames Trinity on the ladder and Smith on real ground below', t => {
  const game = setup(t, Math.PI), scene = FILM_SCENE_BY_ID.m1_room303;
  const { center } = FILM_SETS[scene.set], { alley } = OPENING_HOTEL;
  const smith = { x: center.x + alley.x, y: center.y + alley.y, z: center.z + alley.z };
  t.mock.method(THREE.TextureLoader.prototype, 'load', () => new THREE.Texture());
  const renderer = new FilmSetRenderer(new THREE.Scene());
  const hotel: OpeningHotelEncounter = { phase: 'ladder_ready', elapsed: 2.24, lastTick: 0, attempts: 0, disarmed: true, ammo: 0, shots: 0 };
  const journey: FilmJourney = { version: 1, scene: scene.id, actor: 'trinity', step: 5, completed: [], enteredAt: 0,
    reflections: {}, lastText: '', checkpoint: filmEntry(scene), openingHotel: hotel };
  const sandbox = { neoLife: { journey }, structures: [] } as unknown as SandboxState;
  const system = new OpeningHotelSystem(new WorldState(), () => sandbox);
  Object.assign(game.state, { id: 'trinity', currentLocation: scene.set }); system.frame(game.state);
  game.controls.possess(game.state); game.controls.openingHotel = hotel; game.controls.hotelAlleyGuard = smith; game.controls.performing = true;
  try {
    renderer.update(game.state, sandbox, 0); renderer.root.updateMatrixWorld(true);
    for (const aspect of [16 / 9, .65]) {
      game.camera.aspect = aspect; game.step(.3, 1 / 60, false); game.camera.updateWorldMatrix(true, false);
      for (const [role, position] of [['Trinity', game.state.position], ['Smith', smith]] as const) for (const height of [-.65, 1.2, 3]) {
        const point = new THREE.Vector3(position.x, position.y + height, position.z);
        const projected = point.clone().project(game.camera), ray = point.sub(game.camera.position);
        assert.ok(Math.abs(projected.x) < .96 && Math.abs(projected.y) < .96 && Math.abs(projected.z) < 1,
          `${role} must be in frame at ${aspect}/${height}: ${projected.toArray()}`);
        const hits = new THREE.Raycaster(game.camera.position, ray.clone().normalize(), 0, ray.length() - .14).intersectObject(renderer.root, true)
          .filter(hit => hit.object instanceof THREE.Mesh && hit.object.castShadow && !hit.object.material.transparent);
        assert.equal(hits.length, 0, `${role} is hidden behind the set at ${aspect}/${height}: ${hits.map(hit => hit.point.toArray())}`);
      }
    }
    const ground = new THREE.Raycaster(new THREE.Vector3(smith.x, smith.y + 2, smith.z), new THREE.Vector3(0, -1, 0), 0, 4)
      .intersectObject(renderer.root, true)[0];
    assert.ok(ground && Math.abs(ground.point.y - smith.y + 1) < .05, 'Smith must stand on the alley pavement');
  } finally { renderer.dispose(); }
});

for (const key of ['KeyW', 'ArrowDown']) {
  test(`the office ladder consumes held ${key} through the step back onto solid ground`, t => {
    const game = setup(t, Math.PI / 2), descending = key === 'KeyW';
    const depth = descending ? OFFICE_LADDER.depth - .2 : 0;
    game.state.currentLocation = 'film_office_ledge';
    game.state.position = filmPosition('film_office_ledge', OFFICE_LADDER.x, OFFICE_LADDER.z);
    game.state.position.y -= depth;
    game.state.currentAction = { type: 'move_to', parameters: { climbing: true, officeLadder: { depth } }, startedAt: 0, duration: 1, progress: 0 };
    game.controls.possess(game.state); game.controls.climbing = true;
    game.key(key); game.step(.2);
    const climbing = game.sent.at(-1)!;
    assert.equal(climbing.climb, descending ? 1 : -1);
    game.state.currentAction = null; game.controls.climbing = false;
    game.step(.15);
    game.key(key, true, true); game.step(.15);
    const landed = game.sent.at(-1)!;
    assert.equal(Math.hypot(landed.x, landed.z), 0, 'the held key and its repeat must not walk the player across the ladder');
    assert.equal(Math.hypot(climbing.x, climbing.z), 0, 'climb packets must contain no walking input');
    game.key(key, false); game.key(key); game.step(.15);
    assert.ok(Math.hypot(game.sent.at(-1)!.x, game.sent.at(-1)!.z) > .9, 'a fresh press must still walk on the platform');
    assert.equal(game.sent.at(-1)!.climb, 0);
  });
}

test('the interrogation entrance keeps Smith visible beside Neo in a narrow third-person view', t => {
  const room = FILM_SETS.film_agent_interrogation;
  const entry = filmPosition(room.id, 0, room.depth * .32);
  const smith = filmPosition(room.id, -INTERROGATION_ROOM.seat, 0);
  const game = setup(t, Math.atan2(smith.x - entry.x, smith.z - entry.z));
  game.state.currentLocation = room.id; game.state.position = entry;
  game.camera.aspect = 426 / 680; game.camera.updateProjectionMatrix();
  game.controls.possess(game.state); game.step(.5);
  const head = new THREE.Vector3(smith.x, smith.y + 3, smith.z).project(game.camera);
  assert.ok(Math.abs(head.x) < .85 && Math.abs(head.y) < .85, `Smith must fit the portrait frame: ${head.toArray()}`);
  assert.ok(game.camera.position.distanceTo(new THREE.Vector3(entry.x, entry.y + 3, entry.z)) > 5,
    'the room wall must not force the camera into Neo’s back');
  const before = game.camera.getWorldDirection(new THREE.Vector3());
  game.event(game.canvas, 'mousedown', { button: 2 });
  game.event(game.document, 'mousemove', { movementX: 100, movementY: 0 }); game.step(.2);
  assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).distanceTo(before) > .1, 'the player can still turn the camera');
});

test('Smith questioning keeps both faces readable and V uses Morpheus seated eye line', t => {
  const game = setup(t, Math.PI); const center = FILM_SETS.film_government_office.center;
  game.camera.aspect = .72; game.camera.updateProjectionMatrix();
  Object.assign(game.state, { id: 'morpheus', name: 'Morpheus', currentLocation: 'film_government_office',
    position: filmPosition('film_government_office', 0, -2.2), rotation: Math.PI });
  game.state.currentAction = { type: 'idle', parameters: { seated: true,
    government: { kind: 'questioning', phase: 'monologue', elapsed: 7.8, attempt: 0, resolve: .55, role: 'morpheus' } }, startedAt: 0, duration: 1, progress: 0 };
  game.controls.possess(game.state); game.step(.5);
  const morpheus = new THREE.Vector3(center.x, center.y + 2.8, center.z - 2.2).project(game.camera);
  const smith = new THREE.Vector3(center.x, center.y + 3, center.z - 6.2).project(game.camera);
  for (const face of [morpheus, smith]) assert.ok(Math.abs(face.x) < .9 && Math.abs(face.y) < .9 && face.z > -1 && face.z < 1);
  assert.ok(game.camera.position.x < center.x - 5, 'the portrait two-shot must clear the serum stand and exterior mullions');
  game.key('KeyV'); game.key('KeyV', false); game.step(.1);
  assert.ok(Math.abs(game.camera.position.y - (game.state.position.y + 2.18)) < .08, 'the chair view cannot float at standing height');
});

test('rooftop bullet time keeps Jones and bent Neo in frame while V follows the lowered body', t => {
  const game = setup(t, Math.PI); const center = FILM_SETS.film_government_roof.center;
  game.camera.aspect = .72; game.camera.updateProjectionMatrix();
  game.state.currentLocation = 'film_government_roof'; game.state.position = filmPosition('film_government_roof', 0, 2.5); game.state.rotation = Math.PI;
  game.state.currentAction = { type: 'idle', parameters: { armed: true,
    government: { kind: 'rooftop', phase: 'bullet_time', elapsed: 2.65, attempt: 0, dodges: 1, wounds: 0, resolved: [0], role: 'neo' } }, startedAt: 0, duration: 1, progress: 0 };
  game.controls.possess(game.state); game.step(.5);
  for (const point of [new THREE.Vector3(center.x, center.y + 2.1, center.z + 2.5), new THREE.Vector3(center.x, center.y + 3, center.z - 8.8)]) {
    const screen = point.project(game.camera); assert.ok(Math.abs(screen.x) < .72 && Math.abs(screen.y) < .9 && screen.z > -1 && screen.z < 1);
  }
  assert.ok(game.camera.position.x > center.x + 15, 'the portrait bullet-time shot keeps both complete bodies away from the crop');
  game.key('KeyV'); game.key('KeyV', false); game.step(.1);
  assert.ok(game.camera.position.y < game.state.position.y + 2.2, 'first person follows Neo under the bullets');
});

test('the portrait Trinity finish keeps the shooter, Jones and fallen Neo inside the action frame', t => {
  const game = setup(t, Math.PI); const center = FILM_SETS.film_government_roof.center;
  game.camera.aspect = .72; game.camera.updateProjectionMatrix();
  game.state.currentLocation = 'film_government_roof'; game.state.position = filmPosition('film_government_roof', 0, 2.5); game.state.rotation = Math.PI;
  game.state.currentAction = { type: 'idle', parameters: { armed: true,
    government: { kind: 'rooftop', phase: 'trinity', elapsed: 2.1, attempt: 0, dodges: 3, wounds: 0, resolved: [0, 1, 2], role: 'neo' } }, startedAt: 0, duration: 1, progress: 0 };
  game.controls.possess(game.state);
  for (const elapsed of [2.1, 2.8, 3.6]) {
    (game.state.currentAction.parameters.government as { elapsed: number }).elapsed = elapsed; game.step(.5);
    for (const point of [new THREE.Vector3(center.x, center.y + 1.6, center.z + 2.5), new THREE.Vector3(center.x - 4.2, center.y + 3, center.z + 5.5), new THREE.Vector3(center.x, center.y + 3, center.z - 8.8)]) {
      const screen = point.project(game.camera); assert.ok(Math.abs(screen.x) < .8 && Math.abs(screen.y) < .82 && screen.z > -1 && screen.z < 1, `portrait finish crop at ${elapsed}s: ${screen.toArray().join(',')}`);
    }
  }
  assert.ok(game.camera.position.distanceTo(new THREE.Vector3(center.x, center.y + 3, center.z - 8.8)) > 16, 'the finish cannot crop the target at Codex sidebar width');
});

test('the B-212 download uses a wide portrait establishing shot instead of filling the view with its hull', t => {
  const game = setup(t, -Math.PI * .75); const center = FILM_SETS.film_government_roof.center;
  game.camera.aspect = .72; game.camera.updateProjectionMatrix();
  game.state.currentLocation = 'film_government_roof'; game.state.position = filmPosition('film_government_roof', 11.5, -15.5);
  game.state.currentAction = { type: 'idle', parameters: { government: { kind: 'rooftop', phase: 'downloading', elapsed: 2.2,
    attempt: 0, dodges: 3, wounds: 0, resolved: [0, 1, 2], role: 'neo' } }, startedAt: 0, duration: 1, progress: 0 };
  game.controls.possess(game.state); game.step(.5);
  const helicopter = new THREE.Vector3(center.x + 7, center.y + 4, center.z - 20); const screen = helicopter.clone().project(game.camera);
  assert.ok(game.camera.position.distanceTo(helicopter) > 25, 'the camera needs enough distance to show the whole aircraft');
  assert.ok(Math.abs(screen.x) < .55 && Math.abs(screen.y) < .65 && screen.z > -1 && screen.z < 1);
  for (const point of [new THREE.Vector3(center.x - 6.4, center.y + 7.3, center.z - 20), new THREE.Vector3(center.x + 20.4, center.y + 7.3, center.z - 20),
    new THREE.Vector3(center.x + 7, center.y + 7.3, center.z - 6.6), new THREE.Vector3(center.x + 7, center.y + 7.3, center.z - 33.4)]) {
    const tip = point.project(game.camera); assert.ok(Math.abs(tip.x) < .72 && Math.abs(tip.y) < .72, `B-212 rotor crop: ${tip.toArray().join(',')}`);
  }
});

test('office air rescue keeps the B-212, broken-window target and both falling men readable in portrait', t => {
  const game = setup(t, Math.PI); const center = FILM_SETS.film_government_office.center;
  game.camera.aspect = .72; game.camera.updateProjectionMatrix(); game.state.currentLocation = 'film_government_office';
  const apply = (phase: 'firing' | 'catching', elapsed: number) => {
    const encounter = { kind: 'office' as const, phase, elapsed, attempt: 0, suppression: 1, bursts: 4 };
    const neo = airRescueRoot(encounter, 'neo'); game.state.position = { x: center.x + neo.x, y: center.y + neo.y, z: center.z + neo.z }; game.state.rotation = neo.yaw;
    game.state.currentAction = { type: 'idle', parameters: { airRescue: { ...encounter, role: 'neo' } }, startedAt: 0, duration: 1, progress: 0 };
    game.controls.possess(game.state); game.step(.5); return encounter;
  };
  apply('firing', 2);
  assert.ok(game.camera.position.z < center.z - 30, 'the fire camera must stay outside the facade instead of filming into the opaque side wall');
  for (const point of [new THREE.Vector3(center.x + 4, center.y + 5.8, center.z + AIR_RESCUE.office.flightZ), new THREE.Vector3(center.x, center.y + 4.8, center.z - 26.2),
    new THREE.Vector3(center.x, center.y + 2.8, center.z - 22.4)]) {
    const screen = point.project(game.camera); assert.ok(Math.abs(screen.x) < .86 && Math.abs(screen.y) < .88 && screen.z > -1 && screen.z < 1, `office approach crop: ${screen.toArray().join(',')}`);
  }
  game.key('KeyV'); game.key('KeyV', false); game.step(.2);
  assert.ok(game.camera.position.x < center.x - 1.4 && game.camera.position.z > game.state.position.z + .55,
    'the minigun first-person camera must clear the cabin and rear gun housing');
  const officeTarget = new THREE.Vector3(center.x, center.y + 4.6, center.z - 7).project(game.camera);
  assert.ok(Math.abs(officeTarget.x) < .65 && Math.abs(officeTarget.y) < .72 && officeTarget.z > -1 && officeTarget.z < 1,
    `the broken-window target must remain readable from the minigun view: ${officeTarget.toArray().join(',')}`);
  game.key('KeyV'); game.key('KeyV', false); game.step(.1);
  for (const elapsed of [.8, 2.2, 3.8]) {
    const encounter = apply('catching', elapsed); const neo = airRescueRoot(encounter, 'neo'); const morpheus = airRescueRoot(encounter, 'morpheus');
    for (const actor of [neo, morpheus]) {
      const screen = new THREE.Vector3(center.x + actor.x, center.y + actor.y + 2.2, center.z + actor.z).project(game.camera);
      assert.ok(Math.abs(screen.x) < .84 && Math.abs(screen.y) < .84 && screen.z > -1 && screen.z < 1, `catch crop at ${elapsed}s: ${screen.toArray().join(',')}`);
    }
  }
  const encounter = apply('catching', 1); const morpheus = airRescueRoot(encounter, 'morpheus');
  game.key('KeyV'); game.key('KeyV', false); game.step(.2);
  const target = new THREE.Vector3(center.x + morpheus.x, center.y + morpheus.y + 2.2, center.z + morpheus.z);
  const screen = target.clone().project(game.camera); const towardMorpheus = target.clone().sub(game.camera.position).normalize();
  assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).dot(towardMorpheus) > .75,
    'Neo first person must face the falling Morpheus instead of staring through the office');
  assert.ok(Math.abs(screen.x) < .55 && Math.abs(screen.y) < .7 && screen.z > -1 && screen.z < 1,
    `Morpheus must remain readable in Neo first person: ${screen.toArray().join(',')}`);
});

test('the office approach first-person camera stays on the moving side cabin', t => {
  const game = setup(t, 0);
  game.state.currentLocation = 'film_government_office';
  for (const elapsed of [0, 1.3, 2.5]) {
    const encounter = { kind: 'office', phase: 'approach', elapsed, attempt: 0, suppression: 0, bursts: 0 } as const;
    const neo = airRescueRoot(encounter, 'neo');
    game.state.position = filmPosition(game.state.currentLocation, neo.x, neo.z); game.state.position.y += neo.y;
    game.state.rotation = neo.yaw;
    game.state.currentAction = { type: 'idle', parameters: { airRescue: { ...encounter, role: 'neo' } }, startedAt: 0, duration: 1, progress: 0 };
    game.controls.possess(game.state); game.step(.5);
    if (!game.controls.firstPerson) { game.key('KeyV'); game.key('KeyV', false); game.step(.2); }
    const foot = new THREE.Vector3(game.state.position.x, game.state.position.y, game.state.position.z);
    const offset = game.camera.position.clone().sub(foot);
    assert.ok(Math.hypot(offset.x, offset.z) < 1.5 && offset.y > 2.5 && offset.y < 3.2,
      `the first-person view must follow the airframe from ${elapsed}s: ${offset.toArray()}`);
  }
});

test('roof rope camera holds Neo and dangling Trinity through shocks, impact and pull-up', t => {
  const game = setup(t, Math.PI); const center = FILM_SETS.film_government_roof.center;
  game.camera.aspect = .72; game.camera.updateProjectionMatrix(); game.state.currentLocation = 'film_government_roof';
  const apply = (phase: 'bracing' | 'pulling', elapsed: number) => {
    const encounter = { kind: 'roof' as const, phase, elapsed, attempt: 0, grip: .72, braces: phase === 'pulling' ? 2 : 1, misses: 0, resolved: [0], ropeCut: phase === 'pulling', crash: phase === 'pulling' };
    const neo = airRescueRoot(encounter, 'neo'); game.state.position = { x: center.x + neo.x, y: center.y + neo.y, z: center.z + neo.z }; game.state.rotation = neo.yaw;
    game.state.currentAction = { type: 'idle', parameters: { airRescue: { ...encounter, role: 'neo' } }, startedAt: 0, duration: 1, progress: 0 };
    game.controls.possess(game.state); game.step(.5); return encounter;
  };
  for (const elapsed of [1.25, 3.35, 5.55]) {
    const encounter = apply('bracing', elapsed); const neo = airRescueRoot(encounter, 'neo'); const trinity = airRescueRoot(encounter, 'trinity');
    assert.ok(game.camera.position.x < center.x - 31, 'the rope camera must stay beyond the west parapet so the roof deck cannot hide Trinity');
    for (const actor of [neo, trinity]) {
      const screen = new THREE.Vector3(center.x + actor.x, center.y + actor.y + 2.2, center.z + actor.z).project(game.camera);
      assert.ok(Math.abs(screen.x) < .82 && Math.abs(screen.y) < .9 && screen.z > -1 && screen.z < 1, `rope shock crop at ${elapsed}s: ${screen.toArray().join(',')}`);
      if (actor === trinity) assert.ok(screen.y > -.3, `Trinity must stay above the action prompt: ${screen.toArray().join(',')}`);
    }
  }
  const hanging = apply('bracing', 3.35); const hangingTrinity = airRescueRoot(hanging, 'trinity');
  game.key('KeyV'); game.key('KeyV', false); game.step(.2);
  assert.ok(game.camera.position.y > center.y + 2.8, 'Neo first person must lean above the west parapet instead of looking into it');
  assert.ok(game.camera.position.x < center.x - 31.1, 'Neo first person must look from beyond the parapet instead of through its concrete');
  const firstPersonTrinity = new THREE.Vector3(center.x + hangingTrinity.x, center.y + hangingTrinity.y + 2.2, center.z + hangingTrinity.z).project(game.camera);
  assert.ok(Math.abs(firstPersonTrinity.x) < .55 && Math.abs(firstPersonTrinity.y) < .7 && firstPersonTrinity.z > -1 && firstPersonTrinity.z < 1,
    `Trinity must remain readable in the roof first person view: ${firstPersonTrinity.toArray().join(',')}`);
  game.key('KeyV'); game.key('KeyV', false); game.step(.1);
  const encounter = apply('pulling', 3.4); const trinity = airRescueRoot(encounter, 'trinity');
  const pullPoints = [new THREE.Vector3(center.x - 28.5, center.y + 2.2, center.z - 22),
    new THREE.Vector3(center.x + trinity.x, center.y + trinity.y + 2.2, center.z + trinity.z),
    new THREE.Vector3(center.x - 3, center.y + 8, center.z - 48)];
  assert.ok(game.camera.position.distanceTo(pullPoints[0]) < 30, 'the crash shot must stay close enough to read Neo pulling Trinity');
  const actorScreens = pullPoints.slice(0, 2).map(point => point.clone().project(game.camera));
  assert.ok(Math.abs(actorScreens[0].x - actorScreens[1].x) > .45, 'Neo and Trinity need distinct silhouettes during the crash shot');
  assert.ok(actorScreens.every(actor => actor.y > -.3), 'the action prompt must not cover Neo or Trinity during the crash shot');
  for (const [index, point] of pullPoints.entries()) {
    const screen = point.project(game.camera); assert.ok(Math.abs(screen.x) < .88 && Math.abs(screen.y) < .9 && screen.z > -1 && screen.z < 1, `roof pull crop: ${screen.toArray().join(',')}`);
    if (index < 2) assert.ok(screen.x > -.65, `Neo and Trinity cannot be reduced to the left edge during the crash: ${screen.toArray().join(',')}`);
  }
});

test('the subway crew exit camera shows the phone and companions in both views and aspect ratios', t => {
  const game = setup(t), center = FILM_SETS.film_subway_platform.center;
  game.state.currentLocation = 'film_subway_platform';
  for (const aspect of [16 / 9, .72]) for (const index of [0, 1]) for (const elapsed of [1, 6]) {
    game.camera.aspect = aspect; game.camera.updateProjectionMatrix();
    const encounter = { kind: 'subway' as const, phase: 'crew_exit' as const, elapsed, attempt: 0, checkpoint: 'duel' as const,
      hits: 0, dodges: 0, pursuit: 0, segment: 0, possessions: 0, resolved: [],
      crewExit: { roles: ['morpheus', 'trinity'] as ('morpheus' | 'trinity')[], index, elapsed } };
    const neo = matrixEscapeRoot(encounter, 'neo'), companion = subwayCrewRoot(encounter.crewExit.roles[index], elapsed);
    game.state.position = filmPosition('film_subway_platform', neo.x, neo.z); game.state.rotation = neo.yaw;
    game.state.currentAction = { type: 'idle', parameters: { matrixEscape: { ...encounter, role: 'neo' } }, startedAt: 0, duration: 1, progress: 0 };
    if (game.controls.firstPerson) { game.key('KeyV'); game.key('KeyV', false); }
    game.controls.possess(game.state); game.step(.5);
    assert.equal(game.controls.performing, true);
    for (const point of [new THREE.Vector3(center.x - 7.52, center.y + 2.15, center.z + 31.72),
      new THREE.Vector3(center.x + companion.x, center.y + 3.5, center.z + companion.z),
      new THREE.Vector3(center.x + neo.x, center.y + 2.1, center.z + neo.z)]) {
      const screen = point.project(game.camera);
      assert.ok(Math.abs(screen.x) < .9 && Math.abs(screen.y) < .9 && screen.z > -1 && screen.z < 1,
        `the actual exit must stay visible at aspect ${aspect}, member ${index}, time ${elapsed}`);
    }
    const hook = new THREE.Vector3(center.x - 7.52, center.y + 2.15, center.z + 31.72);
    const backing = new THREE.Box3(new THREE.Vector3(center.x - 8.15, center.y - 1, center.z + 32.2),
      new THREE.Vector3(center.x - 5.85, center.y + 4.2, center.z + 32.7));
    const blocked = new THREE.Ray(game.camera.position, hook.clone().sub(game.camera.position).normalize()).intersectBox(backing, new THREE.Vector3());
    assert.ok(!blocked || blocked.distanceTo(game.camera.position) >= hook.distanceTo(game.camera.position), 'the phone backing must not hide the receiver');
    game.key('KeyV'); game.key('KeyV', false); game.step(.2);
    assert.ok(game.camera.position.distanceTo(new THREE.Vector3(game.state.position.x, game.state.position.y + 2.99, game.state.position.z)) < .02);
    const seen = new THREE.Vector3(center.x + companion.x, center.y + 2.25, center.z + companion.z).project(game.camera);
    assert.ok(Math.abs(seen.x) < .1 && Math.abs(seen.y) < .1 && seen.z > -1 && seen.z < 1, 'V must look at the exiting companion');
  }
});

test('the city phone camera shows the caller beside the opaque box in landscape and portrait', t => {
  const game = setup(t), center = FILM_SETS.film_escape_streets.center;
  game.state.currentLocation = 'film_escape_streets';
  const encounter = { kind: 'city' as const, phase: 'phone_failure' as const, elapsed: .9, attempt: 0, checkpoint: 'street' as const,
    hits: 0, dodges: 0, pursuit: .2, segment: 0, possessions: 0, resolved: [] };
  const neo = matrixEscapeRoot(encounter, 'neo');
  game.state.position = filmPosition('film_escape_streets', neo.x, neo.z); game.state.rotation = neo.yaw;
  game.state.currentAction = { type: 'idle', parameters: { matrixEscape: { ...encounter, role: 'neo' } }, startedAt: 0, duration: 1, progress: 0 };
  const box = new THREE.Box3(new THREE.Vector3(center.x - 8.55, center.y - 1, center.z + 16.65),
    new THREE.Vector3(center.x - 5.45, center.y + 5.8, center.z + 19.35));
  for (const aspect of [16 / 9, .72]) {
    game.camera.aspect = aspect; game.camera.updateProjectionMatrix(); game.controls.possess(game.state); game.step(.5);
    for (const dx of [-.6, .6]) for (const y of [1, 2.1, 3.2]) {
      const target = new THREE.Vector3(center.x + neo.x + dx, center.y + y, center.z + neo.z);
      const blocked = new THREE.Ray(game.camera.position, target.clone().sub(game.camera.position).normalize()).intersectBox(box, new THREE.Vector3());
      assert.ok(!blocked || blocked.distanceTo(game.camera.position) >= target.distanceTo(game.camera.position), 'the booth must not hide the caller’s body');
      const screen = target.project(game.camera);
      assert.ok(Math.abs(screen.x) < .9 && Math.abs(screen.y) < .9 && screen.z > -1 && screen.z < 1);
    }
  }
});

test('the subway train window owns a readable camera and V looks from Neo toward Smith on the rails', t => {
  const game = setup(t, Math.PI / 2); const center = FILM_SETS.film_subway_platform.center;
  game.camera.aspect = .72; game.camera.updateProjectionMatrix(); game.state.currentLocation = 'film_subway_platform';
  const encounter = { kind: 'subway' as const, phase: 'train_window' as const, elapsed: 2.7, attempt: 0, checkpoint: 'tracks' as const,
    hits: 4, dodges: 1, pursuit: 0, segment: 1, possessions: 0, resolved: [] };
  const neo = matrixEscapeRoot(encounter, 'neo'); const smith = matrixEscapeRoot(encounter, 'smith');
  game.state.position = { ...filmPosition('film_subway_platform', neo.x, neo.z), y: center.y + neo.y };
  game.state.rotation = neo.yaw;
  game.state.currentAction = { type: 'idle', parameters: { matrixEscape: { ...encounter, role: 'neo' } }, startedAt: 0, duration: 1, progress: 0 };
  game.controls.possess(game.state); game.step(.4);
  assert.equal(game.controls.performing, true);
  assert.ok(game.camera.position.x < center.x + 21.8, 'the train camera must stay inside the tiled tunnel wall');
  for (const actor of [neo, smith]) {
    const screen = new THREE.Vector3(center.x + actor.x, center.y + actor.y + 2.1, center.z + actor.z).project(game.camera);
    assert.ok(Math.abs(screen.x) < .85 && Math.abs(screen.y) < .88 && screen.z > -1 && screen.z < 1, `rail actor crop: ${screen.toArray().join(',')}`);
  }
  const locked = game.group.position.clone(); game.key('KeyW'); game.step(.25); game.key('KeyW', false); assert.deepEqual(game.group.position, locked);
  game.key('KeyV'); game.key('KeyV', false); game.step(.1);
  const target = new THREE.Vector3(center.x + smith.x, center.y + smith.y + 2.25, center.z + smith.z);
  assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).dot(target.clone().sub(game.camera.position).normalize()) > .9,
    'Neo first person follows his authored body and faces Smith instead of the global set direction');
});

test('the subway body-swap camera keeps its subject clear of the platform columns', t => {
  const game = setup(t, Math.PI); const center = FILM_SETS.film_subway_platform.center;
  game.state.currentLocation = 'film_subway_platform';
  const encounter = { kind: 'subway' as const, phase: 'body_swap' as const, elapsed: 1.35, attempt: 0, checkpoint: 'tracks' as const,
    hits: 4, dodges: 2, pursuit: 0, segment: 1, possessions: 1, resolved: [], host: 'citizen_13' as const };
  const neo = matrixEscapeRoot(encounter, 'neo'); game.state.position = { ...filmPosition('film_subway_platform', neo.x, neo.z), y: center.y + neo.y };
  game.state.currentAction = { type: 'idle', parameters: { matrixEscape: { ...encounter, role: 'neo' } }, startedAt: 0, duration: 1, progress: 0 };
  game.controls.possess(game.state); game.step(.4);
  const host = matrixEscapeRoot(encounter, 'citizen_13');
  const subject = new THREE.Vector3(center.x + host.x, center.y + host.y + 2.25, center.z + host.z);
  const screen = subject.clone().project(game.camera);
  assert.ok(Math.abs(screen.x) < .75 && Math.abs(screen.y) < .8 && screen.z > -1 && screen.z < 1, 'the changing host stays readable');
  const sight = new THREE.Line3(new THREE.Vector3(game.camera.position.x, 0, game.camera.position.z), new THREE.Vector3(subject.x, 0, subject.z));
  for (const x of [-15.3, 8.2]) for (let z = -46; z <= 46; z += 13) {
    const column = new THREE.Vector3(center.x + x, 0, center.z + z); const closest = new THREE.Vector3();
    sight.closestPointToPoint(column, true, closest);
    assert.ok(closest.distanceTo(column) > 1.1, `body-swap sightline crosses platform column ${x},${z}`);
  }
});

test('the garbage-truck dodge camera stays on the open lane and keeps Neo readable', t => {
  const game = setup(t, Math.PI); const center = FILM_SETS.film_escape_streets.center;
  game.state.currentLocation = 'film_escape_streets';
  const encounter = { kind: 'city' as const, phase: 'truck_window' as const, elapsed: 2.15, attempt: 0, checkpoint: 'street' as const,
    hits: 0, dodges: 1, pursuit: .4, segment: 1, possessions: 1, resolved: [], host: 'citizen_13' as const };
  const neo = matrixEscapeRoot(encounter, 'neo'); game.state.position = { ...filmPosition('film_escape_streets', neo.x, neo.z), y: center.y + neo.y };
  game.state.currentAction = { type: 'idle', parameters: { matrixEscape: { ...encounter, role: 'neo' } }, startedAt: 0, duration: 1, progress: 0 };
  game.controls.possess(game.state); game.step(.4);
  assert.ok(game.camera.position.z < center.z + neo.z - 10, 'the camera must get ahead of Neo and the truck instead of looking through its body');
  assert.ok(game.camera.position.distanceTo(new THREE.Vector3(center.x + neo.x, center.y + neo.y + 2.1, center.z + neo.z)) > 18,
    'the truck shot needs enough distance to show the vehicle instead of filling the frame with its body');
  const screen = new THREE.Vector3(center.x + neo.x, center.y + neo.y + 2.1, center.z + neo.z).project(game.camera);
  assert.ok(Math.abs(screen.x) < .72 && Math.abs(screen.y) < .82 && screen.z > -1 && screen.z < 1, 'Neo stays visible at the dodge line');
});

test('the truck-roof camera clears the passenger and rotates behind Morpheus when he turns', t => {
  const game = setup(t, Math.PI); const center = FILM_SETS.film_freeway_trucks.center;
  Object.assign(game.state, { id: 'morpheus', name: 'Morpheus', currentLocation: 'film_freeway_trucks',
    position: { ...filmPosition('film_freeway_trucks', 14, 29.5), y: center.y + 6.6 }, rotation: Math.PI });
  game.controls.possess(game.state); game.step(.5);
  assert.ok(game.camera.position.z > game.state.position.z + 13);
  assert.ok(game.camera.position.y > game.state.position.y + 6);
  game.state.rotation = 0; game.controls.possess(game.state); game.step(.5);
  assert.ok(game.camera.position.z < game.state.position.z - 13, 'turning around must move the camera behind the new heading');
  game.key('KeyV'); game.key('KeyV', false); game.step(.1);
  assert.ok(Math.abs(game.camera.position.z - game.state.position.z) < .1, 'V returns to Morpheus’s own eyes');
});

test('the truck rescue camera keeps the landed crew clear of the wrecked trailer', t => {
  const game = setup(t, Math.PI); const center = FILM_SETS.film_freeway_trucks.center;
  Object.assign(game.state, { id: 'morpheus', name: 'Morpheus', currentLocation: 'film_freeway_trucks',
    position: filmPosition('film_freeway_trucks', 20, 46), rotation: Math.PI });
  game.controls.possess(game.state); game.controls.truckRescue = true; game.step(.5);
  assert.ok(game.camera.position.x > center.x + 26 && game.camera.position.z > center.z + 55,
    'the side shot must stay beyond the truck and keep the landing in front of it');
  const crew = new THREE.Vector3(game.state.position.x, game.state.position.y + 2, game.state.position.z).project(game.camera);
  assert.ok(Math.abs(crew.x) < .5 && Math.abs(crew.y) < .5 && crew.z > -1 && crew.z < 1);
});

test('V during truck rescue follows the prone head and still permits free looking', t => {
  const game = setup(t);
  Object.assign(game.state, { id: 'morpheus', currentLocation: 'film_freeway_trucks',
    position: { ...filmPosition('film_freeway_trucks', 15, 36), y: 20 }, rotation: 0 });
  game.state.currentAction = { type: 'move_to', parameters: { truckPassenger: true,
    truckRescue: { role: 'morpheus', phase: 'rescue', elapsed: 10, rescueElapsed: 1.5, lastTick: 0, attempt: 0 } }, startedAt: 0, duration: 10, progress: .5 };
  const head = new THREE.Group(); head.name = 'head'; head.position.set(0, -.8, 4); head.rotation.x = .52; game.group.add(head);
  game.controls.possess(game.state); game.key('KeyV'); game.key('KeyV', false); game.step(.1);
  const eye = head.localToWorld(new THREE.Vector3(0, .1, .32));
  assert.ok(game.camera.position.distanceTo(eye) < .01, 'a horizontal passenger cannot use a standing eye-height offset');
  const before = game.camera.getWorldDirection(new THREE.Vector3());
  game.document.pointerLockElement = game.canvas;
  game.event(game.document, 'mousemove', { movementX: 100, movementY: -50 }); game.step(.1);
  assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).distanceTo(before) > .1);
  assert.ok(game.camera.position.distanceTo(eye) < .01);
});

test('the room 303 entry frames Neo and the pursuing possession in depth', t => {
  const game = setup(t, Math.PI); const center = FILM_SETS.film_escape_streets.center;
  game.state.currentLocation = 'film_escape_streets';
  const encounter = { kind: 'city' as const, phase: 'door' as const, elapsed: .8, attempt: 0, checkpoint: 'street' as const,
    hits: 0, dodges: 2, pursuit: .35, segment: 2, possessions: 2, resolved: [], host: 'citizen_14' as const };
  const neo = matrixEscapeRoot(encounter, 'neo'); game.state.position = { ...filmPosition('film_escape_streets', neo.x, neo.z), y: center.y + neo.y };
  game.state.currentAction = { type: 'idle', parameters: { matrixEscape: { ...encounter, role: 'neo' } }, startedAt: 0, duration: 1, progress: 0 };
  game.controls.possess(game.state); game.step(.4);
  for (const role of ['neo', 'citizen_14'] as const) {
    const root = matrixEscapeRoot(encounter, role);
    const screen = new THREE.Vector3(center.x + root.x, center.y + root.y + 2.1, center.z + root.z).project(game.camera);
    assert.ok(Math.abs(screen.x) < .86 && Math.abs(screen.y) < .85 && screen.z > -1 && screen.z < 1, `${role} is cropped from the 303 entry shot`);
  }
});

for (const phase of ['duel', 'running'] as const) test(`matrix ${phase} keeps V first person tied to the player's live turn`, t => {
  const game = setup(t); game.state.currentLocation = phase === 'duel' ? 'film_subway_platform' : 'film_escape_streets';
  game.state.position = filmPosition(game.state.currentLocation, 0, phase === 'duel' ? 10 : 35);
  game.state.currentAction = { type: 'idle', parameters: { matrixEscape: { kind: phase === 'duel' ? 'subway' : 'city', phase, elapsed: 0, attempt: 0,
    checkpoint: phase === 'duel' ? 'duel' : 'street', hits: 0, dodges: 0, pursuit: .2, segment: 0, possessions: 0, resolved: [], role: 'neo' } }, startedAt: 0, duration: 1, progress: 0 };
  game.controls.possess(game.state); game.key('KeyV'); game.key('KeyV', false); game.document.pointerLockElement = game.canvas;
  game.event(game.document, 'mousemove', { movementX: -560, movementY: 0 }); game.step(.2);
  assert.equal(game.controls.performing, false, 'free combat and chase phases must not lock player locomotion');
  assert.ok(Math.abs(angle(game.yaw(), Math.PI / 2)) < .08, 'V view follows the live mouse turn instead of the set entrance yaw');
  game.key('KeyW'); game.step(.45); game.key('KeyW', false);
  assert.ok(game.group.position.x > game.state.position.x + .6, 'forward movement follows the newly turned first-person view');
  assert.ok(Math.abs(angle(game.group.children[0].rotation.y, Math.PI / 2)) < .12, 'the avatar body follows the same live turn');
});

function setup(t: TestContext, rotation = 0) {
  class InputTarget extends EventTarget { matches() { return false; } }
  const window = new InputTarget(); const canvas = new InputTarget();
  const document = Object.assign(new InputTarget(), { pointerLockElement: null as unknown, hidden: false, exitPointerLock() {},
    createElement: () => ({ getContext: () => ({ fillRect() {}, strokeRect() {}, fillText() {} }) }) });
  const previous = ['window', 'document'].map(key => Object.getOwnPropertyDescriptor(globalThis, key));
  Object.assign(globalThis, { window, document });
  let time = 2000;
  t.mock.method(performance, 'now', () => time);
  const camera = new THREE.PerspectiveCamera(57, 16 / 9, .5, 5000);
  const group = new THREE.Group(); group.add(new THREE.Group());
  const sent: PlayerInput[] = [];
  const actions: string[] = [];
  const state: AgentState = { id: 'neo', name: 'Neo', faction: 'zion', status: 'alive',
    position: { x: 1120, y: 1, z: 960 }, rotation, velocity: { x: 0, y: 0, z: 0 }, targetPosition: null, currentPath: [],
    health: 100, maxHealth: 100, isAwakened: false, isInMatrix: true, currentLocation: 'downtown',
    currentGoal: '', currentAction: null, mood: '', alertness: 0, abilities: [], activeEffects: [],
    appearance: { bodyColor: '#000', headColor: '#aaa', clothing: 'coat', accessories: [], isAgent: false } };
  const controls = new PlayerControls(canvas as unknown as HTMLCanvasElement, camera, input => sent.push(input), action => actions.push(action));
  controls.possess(state);
  t.after(() => {
    controls.dispose();
    ['window', 'document'].forEach((key, i) => {
      if (previous[i]) Object.defineProperty(globalThis, key, previous[i]!);
      else Reflect.deleteProperty(globalThis, key);
    });
  });
  const event = (target: EventTarget, type: string, values = {}) => target.dispatchEvent(Object.assign(new Event(type, { cancelable: true }), values));
  const key = (code: string, down = true, repeat = false) => event(window, down ? 'keydown' : 'keyup', { code, repeat });
  const step = (seconds: number, dt = 1 / 60, running = true) => {
    for (let i = 0; i < Math.round(seconds / dt); i++) { time += dt * 1000; controls.update(dt, state, group, running); }
  };
  const yaw = () => { const direction = camera.getWorldDirection(new THREE.Vector3()); return Math.atan2(direction.x, direction.z); };
  step(.5);
  return { controls, camera, group, state, document, window, canvas, sent, actions, event, key, step, yaw };
}

test('both red-dress views follow actual mouse attention instead of a timed camera turn', t => {
  const game = setup(t, Math.PI), attention = redDressAttention(5.3, Math.PI);
  const gesture = { kind: 'red_dress' as const, elapsed: 5.3, attention, role: 'neo' as const };
  const root = trainingRoot({ ...gesture, started: true }, 'neo');
  Object.assign(game.state, { currentLocation: 'film_red_dress_plaza', position: filmPosition('film_red_dress_plaza', root.x, root.z),
    rotation: Math.PI, currentAction: { type: 'idle', parameters: { training: gesture }, startedAt: 0, duration: 1e9, progress: 0 } });
  game.controls.possess(game.state); game.document.pointerLockElement = game.canvas;
  for (const firstPerson of [false, true]) {
    game.controls.firstPerson = firstPerson; game.step(.3, .05, false);
    const before = game.camera.getWorldDirection(new THREE.Vector3());
    game.event(game.document, 'mousemove', { movementX: 180, movementY: 0 }); game.step(.6, .05, false);
    const direction = game.camera.getWorldDirection(new THREE.Vector3());
    assert.ok(direction.distanceTo(before) > .3, 'the player can look around while the scene clock is paused');
    assert.ok(Math.abs(angle(game.yaw(), game.sent.at(-1)!.yaw)) < .03, 'the direction checked by the server matches the rendered camera');
    assert.equal(game.controls.motion.training!.elapsed, 5.3);
  }
});

test('the final Oracle reply locks predicted movement, uses Neo actual eyes and releases walking afterwards', t => {
  const game = setup(t, Math.PI), center = FILM_SETS.film_oracle_home.center;
  const visit = { ...newOracleLast(1, 61), phase: 'answering' as const, role: 'neo' as const, step: 1 };
  Object.assign(game.state, { position: filmPosition('film_oracle_home', ORACLE_LAST.question.x, ORACLE_LAST.question.z),
    rotation: Math.PI, currentLocation: 'film_oracle_home',
    currentAction: { type: 'idle', parameters: { oracleLast: visit }, startedAt: 0, duration: 1e9, progress: 0 } });
  const head = new THREE.Group(); head.name = 'head'; head.position.set(0, 2.99, 0); head.userData.cameraEye = new THREE.Vector3(0, .08, .22); game.group.children[0].add(head);
  game.controls.possess(game.state); game.step(.2);
  assert.equal(game.controls.performing, true);
  const position = game.group.position.clone(); game.key('KeyW'); game.key('Space'); game.step(.2); game.key('KeyW', false); game.key('Space', false);
  assert.ok(position.distanceTo(game.group.position) < .01, 'client prediction must not walk or jump out of a server-locked reply');
  for (const aspect of [16 / 9, .8]) {
    game.camera.aspect = aspect; game.camera.updateProjectionMatrix(); game.step(.2);
    const face = new THREE.Vector3(center.x + ORACLE_LAST.oracle.x, center.y - 1 + 3.5, center.z + ORACLE_LAST.oracle.z).project(game.camera);
    assert.ok(Math.abs(face.x) < .88 && Math.abs(face.y) < .85 && face.z > -1 && face.z < 1, 'Oracle remains readable in both window shapes');
  }
  game.key('KeyV'); game.key('KeyV', false); game.step(.1); game.controls.syncTrainmanChaseCamera(game.group);
  game.group.updateWorldMatrix(true, true);
  const eye = head.localToWorld(head.userData.cameraEye.clone());
  assert.ok(game.camera.position.distanceTo(eye) < 1e-6, 'first-person view follows the actual posed eye');
  const yaw = game.yaw(); game.event(game.canvas, 'mousedown', { button: 2 }); game.event(game.document, 'mousemove', { movementX: 85, movementY: 0 }); game.step(.1);
  assert.ok(Math.abs(angle(game.yaw(), yaw)) > .08, 'a locked reply still permits mouse looking');
  game.state.currentAction = null; game.step(.1); assert.equal(game.controls.performing, false);
  const released = game.group.position.clone(); game.key('KeyW'); game.step(.25); game.key('KeyW', false);
  assert.ok(game.group.position.distanceTo(released) > .25, 'the final reply releases normal walking');
});

test('the seated Oracle camera shows Smith and the doorway copies and keeps the actual first-person eye', t => {
  const game = setup(t), center = FILM_SETS.film_oracle_home.center;
  const visit = { ...newOracleAbsorption(3, 61), phase: 'confrontation' as const, role: 'oracle' as const, invasion: 44 };
  Object.assign(game.state, { id: 'oracle', name: 'Oracle', position: filmPosition('film_oracle_home', ORACLE_ABSORPTION.seat.x, ORACLE_ABSORPTION.seat.z),
    rotation: 0, currentLocation: 'film_oracle_home', currentAction: { type: 'idle', parameters: { oracleAbsorption: visit }, startedAt: 0, duration: 1e9, progress: 0 } });
  const head = new THREE.Group(); head.name = 'head'; head.position.set(0, 2.15, 0); head.userData.cameraEye = new THREE.Vector3(0, .08, .22); game.group.children[0].add(head);
  game.controls.possess(game.state);
  for (const aspect of [16 / 9, .8]) {
    game.camera.aspect = aspect; game.camera.updateProjectionMatrix(); game.step(.5); game.camera.updateWorldMatrix(true, true);
    const faces = [{ ...ORACLE_ABSORPTION.seat, y: 3.2 }, { ...ORACLE_ABSORPTION.smith, y: 3.95 }];
    if (aspect > 1) faces.push({ x: -.3, y: 3.95, z: -15.8 });
    for (const point of faces) {
      const screen = new THREE.Vector3(center.x + point.x, center.y - 1 + point.y, center.z + point.z).project(game.camera);
      assert.ok(Math.abs(screen.x) < .94 && Math.abs(screen.y) < .9 && screen.z > -1 && screen.z < 1,
        `Oracle kitchen face ${point.x}/${point.z} must remain in view at ${aspect}: ${screen.toArray()}`);
    }
  }
  game.key('KeyV'); game.key('KeyV', false); game.step(.1); game.group.updateWorldMatrix(true, true);
  assert.ok(game.camera.position.distanceTo(head.localToWorld(head.userData.cameraEye.clone())) < 1e-6);
  const yaw = game.yaw(); game.event(game.canvas, 'mousedown', { button: 2 }); game.event(game.document, 'mousemove', { movementX: 80, movementY: 0 }); game.step(.1);
  assert.ok(Math.abs(angle(game.yaw(), yaw)) > .08, 'the seated first-person view permits looking towards the invaders');
  const position = game.group.position.clone(); game.key('KeyW'); game.key('Space'); game.step(.2); game.key('KeyW', false); game.key('Space', false);
  assert.ok(position.distanceTo(game.group.position) < .01, 'the seated scene cannot predict walking through the table');
  const replacementHead = new THREE.Group(); replacementHead.position.copy(head.getWorldPosition(new THREE.Vector3())).add(new THREE.Vector3(0, 1.3, 0));
  replacementHead.userData.cameraEye = head.userData.cameraEye.clone(); game.group.userData.oracleSmithHead = replacementHead;
  game.state.currentAction!.parameters.oracleAbsorption = { ...visit, phase: 'laughing', coating: 1, elapsed: 2.6 }; game.step(.1);
  assert.ok(game.camera.position.distanceTo(replacementHead.localToWorld(replacementHead.userData.cameraEye.clone())) < 1e-6,
    'after assimilation the first-person eye rises with the standing Smith body');
});

test('wetwall third person stays inside the actual shaft and frames Neo head and shoes in both aspect ratios', t => {
  const game = setup(t), center = FILM_SETS.film_ambush_house.center;
  t.mock.method(THREE.TextureLoader.prototype, 'load', () => new THREE.Texture());
  const starts = Object.fromEntries(WETWALL_ROLES.map(role => [role, { x: WETWALL.lanes[role], y: WETWALL_SHAFT.top, z: -26.9 }])) as WetwallEncounter['starts'];
  const wall = { starts } as WetwallEncounter, entry = wetwallEntry(wall, 'neo');
  const parent = new THREE.Group(); parent.position.set(center.x, center.y - 1, center.z);
  const renderer = new AmbushSetRenderer(parent);
  try {
    for (const aspect of [.72, 16 / 9]) for (const depth of [.1, 4, 9.4, 14.8]) {
      game.camera.aspect = aspect; game.camera.updateProjectionMatrix();
      const wetwall: WetwallGesture = { role: 'neo', phase: 'climbing', elapsed: 0, progress: entry + depth, entry, hanging: true, freed: true, start: starts.neo };
      const pose = wetwallPose(starts.neo, 'neo', wetwall.progress, wetwall.phase, 0);
      game.state.currentLocation = 'film_ambush_house'; game.state.position = { x: center.x + pose.x, y: center.y + pose.y, z: center.z + pose.z }; game.state.rotation = Math.PI;
      game.state.currentAction = { type: 'idle', parameters: { resolved: true, wetwall }, startedAt: 0, duration: 1, progress: 0 };
      game.controls.possess(game.state); game.step(.5); game.camera.updateWorldMatrix(true, true); parent.updateWorldMatrix(true, true);
      const shaft = parent.getObjectByName('ambush-wetwall-shaft')!;
      for (const height of [-.8, 3.1]) {
        const point = new THREE.Vector3(game.state.position.x, game.state.position.y + height, game.state.position.z), direction = point.clone().sub(game.camera.position);
        const screen = point.clone().project(game.camera);
        assert.ok(Math.abs(screen.x) < .95 && Math.abs(screen.y) < .95 && screen.z > -1 && screen.z < 1,
          `Neo head and shoes must remain in frame at aspect=${aspect}, depth=${depth}, height=${height}: ${screen.toArray()}`);
        const hits = new THREE.Raycaster(game.camera.position, direction.clone().normalize(), 0, direction.length() - .1).intersectObject(shaft, true)
          .filter(hit => { for (let object: THREE.Object3D | null = hit.object; object; object = object.parent) if (!object.visible) return false; return hit.object instanceof THREE.Mesh && hit.object.castShadow; });
        assert.equal(hits.length, 0, `actual shaft masonry or fittings obstruct Neo at depth=${depth}, height=${height}: ${hits.map(hit => `${hit.object.name || hit.object.type} ${hit.point.toArray()}`).join('; ')}`);
      }
    }
  } finally { renderer.dispose(); }
});

test('wetwall V uses the animated eye, sends W/S climb and keeps free look after the normal follow delay', t => {
  const game = setup(t), center = FILM_SETS.film_ambush_house.center, start = { x: -18, y: WETWALL_SHAFT.top, z: -26.9 };
  const wall = { starts: { neo: start } } as WetwallEncounter, entry = wetwallEntry(wall, 'neo');
  const wetwall: WetwallGesture = { role: 'neo', phase: 'climbing', elapsed: 0, progress: entry + 4, entry, hanging: true, freed: false, start };
  const pose = wetwallPose(start, 'neo', wetwall.progress, wetwall.phase, 0);
  game.state.currentLocation = 'film_ambush_house'; game.state.position = { x: center.x + pose.x, y: center.y + pose.y, z: center.z + pose.z }; game.state.rotation = Math.PI;
  game.state.currentAction = { type: 'idle', parameters: { resolved: true, wetwall }, startedAt: 0, duration: 1, progress: 0 };
  game.controls.possess(game.state); game.controls.climbing = true;
  const head = new THREE.Bone(); head.name = 'head'; head.position.set(.1, 2.9, .25); game.group.children[0].add(head);
  game.key('KeyV'); game.key('KeyV', false); game.step(.2);
  assert.ok(game.camera.position.distanceTo(head.localToWorld(new THREE.Vector3(0, .1, .32))) < .01,
    'the eye is in front of the delivered animated face rather than at default walking height');
  game.document.pointerLockElement = game.canvas;
  const before = game.camera.getWorldDirection(new THREE.Vector3()); game.event(game.document, 'mousemove', { movementX: 100, movementY: -70 }); game.step(.2);
  const looked = game.camera.getWorldDirection(new THREE.Vector3()); assert.ok(looked.distanceTo(before) > .2);
  game.key('KeyW'); game.step(2);assert.equal(game.controls.motion.climbing,1,'the rendered pipe stroke follows the held descent input');game.key('KeyW', false);game.step(.05);
  assert.equal(game.controls.motion.climbing,0,'releasing W settles the physical grip without moving the saved height');
  assert.equal(game.sent.at(-2)?.climb, 1); assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).distanceTo(looked) < .001);
  game.key('KeyS'); game.step(.2); game.key('KeyS', false); assert.equal(game.sent.at(-2)?.climb, -1);
  const height = game.group.position.y; game.step(.5, 1 / 60, false); assert.equal(game.group.position.y, height);
  game.key('KeyV'); game.key('KeyV', false); game.step(.2);
  assert.equal(game.controls.firstPerson, false); assert.ok(game.camera.position.distanceTo(game.group.position) > 4);
});

test('the street-exit shaft frames the current climber in both views and sends W as ladder input', t => {
  const game=setup(t),center=FILM_SETS.film_tv_repair.center,neo=tvExitEmergeRoot('neo',.25);
  game.camera.aspect=.72;game.camera.updateProjectionMatrix();game.state.currentLocation='film_tv_repair';
  game.state.position={x:center.x+neo.x,y:center.y+neo.y,z:center.z+neo.z};game.state.rotation=0;
  game.state.currentAction={type:'idle',parameters:{resolved:true,tvExit:{phase:'emerging',elapsed:0,role:'neo',emerge:{neo:.25,trinity:0,apoc:0,switch:0}},crosscut:{phase:'phone',elapsed:0,view:'matrix',attempts:0,tankHealth:100,tankHit:false,dozerDead:false,apocDead:false,switchDead:false,cypherDead:false,trinityOut:false,neoOut:false,role:'neo'}},startedAt:0,duration:1,progress:0};
  game.controls.possess(game.state);game.step(.4);
  const climber=new THREE.Vector3(game.state.position.x,game.state.position.y+2,game.state.position.z).project(game.camera);
  assert.ok(Math.abs(climber.x)<.8&&Math.abs(climber.y)<.82&&climber.z>-1&&climber.z<1,`shaft climber is outside the authored frame: ${climber.toArray()}`);
  assert.ok(game.camera.position.y<center.y,'the ladder phase uses the shaft cutaway instead of reducing the climber to a head above the road');
  game.key('KeyW');game.step(.2);game.key('KeyW',false);assert.equal(game.sent.at(-2)?.climb,1);
  const mantle=tvExitEmergeRoot('neo',.84);game.state.position={x:center.x+mantle.x,y:center.y+mantle.y,z:center.z+mantle.z};
  game.state.currentAction.parameters.tvExit={phase:'emerging',elapsed:.84,role:'neo',emerge:{neo:.84,trinity:0,apoc:0,switch:0}};game.step(.4);
  const rimGrip=new THREE.Vector3(center.x+TV_EXIT.street.drain.x,center.y-.85,center.z+TV_EXIT.street.drain.z).project(game.camera);
  assert.ok(game.camera.position.y<center.y,'the side camera must hold through the hand-on-rim mantle instead of jumping above the street');
  assert.ok(Math.abs(rimGrip.x)<.8&&Math.abs(rimGrip.y)<.82&&rimGrip.z>-1&&rimGrip.z<1,'the mantle camera keeps the physical rim in frame');
  game.state.position={x:center.x+TV_EXIT.emerge.exits.neo.x,y:center.y,z:center.z+TV_EXIT.emerge.exits.neo.z};
  game.state.currentAction.parameters.tvExit={phase:'emerging',elapsed:1.25,role:'neo',emerge:{neo:1,trinity:.25,apoc:0,switch:0}};
  game.step(.4);const trinity=tvExitEmergeRoot('trinity',.25),next=new THREE.Vector3(center.x+trinity.x,center.y+trinity.y+1.7,center.z+trinity.z).project(game.camera);
  assert.ok(Math.abs(next.x)<.8&&Math.abs(next.y)<.82&&next.z>-1&&next.z<1,'third person follows the current companion instead of the surfaced player');
  const head=new THREE.Bone();head.name='head';head.position.set(0,2.9,.1);game.group.children[0].add(head);
  game.key('KeyV');game.key('KeyV',false);game.step(.2);
  assert.ok(game.camera.position.distanceTo(head.localToWorld(new THREE.Vector3(0,.1,.32)))<.02,'first person follows the climbing head inside the shaft');
});

test('both player views predict solid companions on the eighth floor and allow retreat away from them', t => {
  const game = setup(t), center = FILM_SETS.film_ambush_house.center;
  game.state.currentLocation = 'film_ambush_house'; game.state.position = { x: center.x, y: center.y - 37, z: center.z - 10 };
  const companion = { ...game.state.position, z: game.state.position.z + 3 };
  game.controls.ambushCompany = [companion];
  for (const firstPerson of [false, true]) {
    game.controls.possess(game.state); if (firstPerson) game.key('KeyV');
    assert.equal(game.controls.firstPerson, firstPerson);
    game.key('KeyW'); game.step(1.2); game.key('KeyW', false);
    assert.ok(game.group.position.distanceTo(new THREE.Vector3(companion.x, companion.y, companion.z)) >= 2.24,
      'client prediction cannot phase through a companion before the server corrects it');
    const stopped = game.group.position.clone();
    game.key('KeyS'); game.step(.4); game.key('KeyS', false);
    assert.ok(game.group.position.z < stopped.z - .5, 'body contact must still allow the player to move away');
    assert.ok(Math.abs(game.group.position.y - game.state.position.y) < .01);
  }
});

test('the Sentinel sweep camera keeps the machine and forward viewport readable together', t => {
  const game = setup(t, Math.PI); const center = FILM_SETS.film_service_tunnels.center;
  const gesture = { phase: 'sweep' as const, elapsed: 6, noise: .14, attempt: 0, role: 'neo' as const };
  game.state.currentLocation = 'film_service_tunnels'; game.state.isInMatrix = false;
  game.state.position = filmPosition('film_service_tunnels', 0, -38); game.state.rotation = Math.PI;
  game.state.currentAction = { type: 'idle', parameters: { sentinel: gesture }, startedAt: 0, duration: 1, progress: 0 };
  for (const aspect of [16 / 9, .72]) {
    game.camera.aspect = aspect; game.camera.updateProjectionMatrix(); game.controls.possess(game.state); game.step(.4);
    const pose = sentinelMachinePose(gesture);
    const machine = new THREE.Vector3(center.x + pose.x, center.y - 1 + pose.y, center.z + pose.z).project(game.camera);
    const viewport = new THREE.Vector3(center.x, center.y + 4.25, center.z - 49.4).project(game.camera);
    assert.ok(Math.abs(machine.x) < .82 && Math.abs(machine.y) < .76 && machine.z > -1 && machine.z < 1,
      `the moving Sentinel must stay in the sweep frame at ${aspect}: ${machine.toArray()}`);
    assert.ok(Math.abs(viewport.x) < .7 && Math.abs(viewport.y) < .72 && viewport.z > -1 && viewport.z < 1,
      `the physical forward viewport must remain in the same shot at ${aspect}: ${viewport.toArray()}`);
  }
});

const angle = (a: number, b: number) => Math.atan2(Math.sin(a - b), Math.cos(a - b));

test('the connected phone shot holds the local player at the exit until the next scene', t => {
  const game = setup(t); game.state.currentLocation = 'film_wells_phone';
  game.state.position = filmPosition('film_wells_phone', 0, -18); game.controls.possess(game.state);
  game.key('KeyW'); const start = { ...game.state.position };
  for (let i = 0; i < 30; i++) game.controls.update(1 / 60, game.state, game.group, true, true);
  assert.ok(game.group.position.distanceTo(new THREE.Vector3(start.x, start.y, start.z)) < .01);
  for (let i = 0; i < 30; i++) game.controls.update(1 / 60, game.state, game.group, true, false);
  assert.ok(game.group.position.distanceTo(new THREE.Vector3(start.x, start.y, start.z)) > .2,
    'loading an earlier running checkpoint must restore local movement');
  game.key('KeyW', false);
});

test('the opening phone camera frames the booth and truck from outside their rendered geometry', t => {
  const game = setup(t, Math.PI), film = FILM_SCENE_BY_ID.m1_phone_escape;
  t.mock.method(THREE.TextureLoader.prototype, 'load', () => new THREE.Texture());
  Object.assign(game.state, { id: 'trinity', currentLocation: film.set, position: filmPosition(film.set, 0, -25) });
  const journey: FilmJourney = { version: 1, scene: film.id, actor: 'trinity', step: 2, completed: [film.id], enteredAt: 0,
    reflections: {}, lastText: '', checkpoint: { ...game.state.position },
    openingPhone: { phase: 'done', remaining: 8, lastTick: 0, attempts: 1, impactElapsed: 1.35, impactFrom: 8 } };
  const renderer = new FilmSetRenderer(new THREE.Scene()), sandbox = { neoLife: { journey }, structures: [] } as unknown as SandboxState;
  try {
    for (const aspect of [16 / 9, .72]) for (const firstPerson of [false, true]) for (const rotation of [Math.PI, 0, Math.PI / 2]) {
      for (const [phase, elapsed] of [['done', 1.35], ['connected', 0], ['connected', .6], ['connected', 1.35]] as const) {
        journey.openingPhone!.phase = phase; journey.openingPhone!.impactElapsed = elapsed;
        game.state.rotation = rotation; game.camera.aspect = aspect;
        game.controls.possess(game.state); game.controls.firstPerson = firstPerson;
        game.controls.update(0, game.state, game.group, false, true);
        renderer.update(game.state, sandbox, 0); renderer.root.updateWorldMatrix(true, true); game.camera.updateWorldMatrix(true, true);
        const label = `${phase}/${elapsed}, aspect=${aspect}, firstPerson=${firstPerson}, rotation=${rotation}`;
        for (const name of ['opening-garbage-truck', 'opening-phone-booth']) {
          const bounds = new THREE.Box3().setFromObject(renderer.root.getObjectByName(name)!);
          assert.equal(bounds.containsPoint(game.camera.position), false, `${label}: camera is inside ${name}`);
          for (const x of [bounds.min.x, bounds.max.x]) for (const y of [bounds.min.y, bounds.max.y]) for (const z of [bounds.min.z, bounds.max.z]) {
            const screen = new THREE.Vector3(x, y, z).project(game.camera);
            assert.ok(Math.abs(screen.x) < .98 && Math.abs(screen.y) < .98 && screen.z > -1 && screen.z < 1,
              `${label}: ${name} leaves the impact frame: ${screen.toArray()}`);
          }
        }
        const roof = renderer.root.getObjectByName('opening-booth-roof')!;
        const sign = roof.localToWorld(new THREE.Vector3(-1.95, 0, -1.6)), direction = sign.clone().sub(game.camera.position);
        const hits = new THREE.Raycaster(game.camera.position, direction.clone().normalize(), 0, direction.length() - .1)
          .intersectObject(renderer.root, true).filter(hit => {
            for (let object: THREE.Object3D | null = hit.object; object; object = object.parent) if (!object.visible) return false;
            return true;
          });
        assert.equal(hits.length, 0, `${label}: rendered geometry hides the booth sign`);
      }
    }
  } finally { renderer.dispose(); }
});

test('the opening phone camera restores its paused exterior shot and releases it for an earlier playable save', t => {
  const game = setup(t, Math.PI); game.state.currentLocation = 'film_wells_phone';
  game.state.position = filmPosition('film_wells_phone', 0, -25); game.controls.possess(game.state);
  game.camera.aspect = .72; game.controls.firstPerson = true;
  game.controls.update(.1, game.state, game.group, false, true);
  const position = game.camera.position.clone(), rotation = game.camera.quaternion.clone(), fov = game.camera.fov;
  game.controls.possess(game.state); game.controls.update(0, game.state, game.group, false, true);
  assert.ok(game.camera.position.distanceTo(position) < 1e-9 && game.camera.quaternion.angleTo(rotation) < 1e-7);
  assert.equal(game.camera.fov, fov, 'cold entry must not depend on the previous view mode or frame time');
  game.controls.update(.1, game.state, game.group, false, false);
  assert.ok(game.camera.position.distanceTo(position) > 2, 'an earlier running checkpoint restores the player camera');
  game.step(.4, .05, false);
  const yaw = game.yaw(); game.event(game.canvas, 'mousedown', { button: 2 });
  game.event(game.document, 'mousemove', { movementX: 100, movementY: 0 });
  game.step(.3, .05, false);
  assert.ok(Math.abs(angle(game.yaw(), yaw)) > .08, 'normal mouse look is restored');
});

test('the Wells impact camera keeps the wall, booth and approaching cab in view', t => {
  const game = setup(t, Math.PI), film = FILM_SCENE_BY_ID.m1_phone_escape, set = FILM_SETS[film.set];
  t.mock.method(THREE.TextureLoader.prototype, 'load', () => new THREE.Texture());
  Object.assign(game.state, { id: 'trinity', currentLocation: film.set, position: filmPosition(film.set, -.55, -28.85) });
  const phone = { phase: 'connected' as const, remaining: 5.5, lastTick: 0, attempts: 1, impactElapsed: 0, curbside: true as const };
  const journey: FilmJourney = { version: 1, scene: film.id, actor: 'trinity', step: 2, completed: [], enteredAt: 0,
    reflections: {}, lastText: '', checkpoint: { ...game.state.position }, openingPhone: phone };
  const renderer = new FilmSetRenderer(new THREE.Scene()), sandbox = { neoLife: { journey }, structures: [] } as unknown as SandboxState;
  t.after(() => renderer.dispose());
  game.controls.possess(game.state);
  for (const aspect of [16 / 9, 780 / 1080]) for (const [remaining, elapsed] of [[13, 0], [5.5, 0], [5.5, .6], [5.5, 1.025], [.02, 1.35]]) {
    phone.remaining = remaining; phone.impactElapsed = elapsed; game.camera.aspect = aspect;
    game.controls.update(0, game.state, game.group, false, true, undefined, true);
    renderer.update(game.state, sandbox, 0); renderer.root.updateWorldMatrix(true, true); game.camera.updateWorldMatrix(true, true);
    const wall = renderer.root.getObjectByName('wells-booth-wall')!;
    for (const y of [-.6, 0, .6]) {
      const direction = new THREE.Vector3(-.92, y, .5).unproject(game.camera).sub(game.camera.position).normalize();
      const nearWall = new THREE.Raycaster(game.camera.position, direction, .1, 8).intersectObject(wall, false);
      assert.equal(nearWall.length, 0, `the near wall blocks the left side of the frame at aspect ${aspect}`);
    }
    const cab = openingTruckPose(phone);
    const points = [
      [4.5, 2.8, WELLS_CURB.wallZ],
      [0, 4, OPENING_PHONE.boothZ],
      [cab.x - 2.5 * Math.sin(cab.yaw), 2.8, cab.z - 2.5 * Math.cos(cab.yaw)],
    ];
    for (const [x, y, z] of points) {
      const screen = new THREE.Vector3(set.center.x + x, set.center.y + y, set.center.z + z).project(game.camera);
      assert.ok(Math.abs(screen.x) < .96 && Math.abs(screen.y) < .9 && Math.abs(screen.z) < 1,
        `a subject leaves the impact frame at ${elapsed}s, aspect ${aspect}: ${screen.toArray()}`);
    }
  }
});

test('the club whisper keeps Trinity visible beside Neo and first person can still look around', t => {
  const game = setup(t, Math.PI); const center = FILM_SETS.film_white_rabbit_club.center;
  game.state.currentLocation = 'film_white_rabbit_club'; game.state.position = filmPosition('film_white_rabbit_club', 7, -4);
  game.state.currentAction = { type: 'idle', parameters: { club: { phase: 'question', elapsed: 0, role: 'neo' } }, startedAt: 0, duration: 1, progress: 0 };
  game.controls.possess(game.state);
  for (const aspect of [16 / 9, 426 / 680]) {
    game.camera.aspect = aspect; game.camera.updateProjectionMatrix(); game.step(2);
    const face = new THREE.Vector3(center.x + 6.45, center.y + 2.93, center.z - 4.55);
    const neo = new THREE.Sphere(new THREE.Vector3(center.x + 7, center.y + 3.02, center.z - 4.1), .34);
    const ray = new THREE.Ray(game.camera.position, face.clone().sub(game.camera.position).normalize());
    assert.equal(ray.intersectsSphere(neo), false, 'Neo must not obscure Trinity’s face during her warning');
    const fromFace = game.camera.position.clone().sub(face).setY(0).normalize();
    assert.ok(fromFace.dot(new THREE.Vector3(.77, 0, .64)) > .55, 'the close shot sees Trinity’s eyes from in front of her cheek');
    const forehead = face.clone().add(new THREE.Vector3(0, .31, 0)).project(game.camera);
    const chin = face.clone().add(new THREE.Vector3(0, -.36, 0)).project(game.camera);
    assert.ok(forehead.y - chin.y > .52, `the warning remains a close shot at aspect ${aspect}`);
    const screen = face.project(game.camera); assert.ok(Math.abs(screen.x) < .8 && Math.abs(screen.y) < .8);
  }
  game.camera.aspect = 16 / 9;
  game.key('KeyV'); game.key('KeyV', false); game.step(.2);
  for (const aspect of [16 / 9, 426 / 680]) {
    game.camera.aspect = aspect; game.step(.1);
    const face = new THREE.Vector3(center.x + 6.27, center.y + 2.85, center.z - 4.39).project(game.camera);
    assert.ok(Math.abs(face.x) < .8 && Math.abs(face.y) < .8 && Math.abs(face.z) < 1,
      `the face from the cold whisper save must fit first person at aspect ${aspect}: ${face.toArray()}`);
  }
  const nearbyTemple = new THREE.Vector3(center.x + 6.7, center.y + 2.95, center.z - 4.48).project(game.camera);
  assert.ok(nearbyTemple.z > -1 && nearbyTemple.z < 1, 'the first-person near plane must not slice through the nearby speaker');
  const initial = game.yaw(), initialView = game.camera.getWorldDirection(new THREE.Vector3());
  game.event(game.canvas, 'mousedown', { button: 2 });
  game.event(game.document, 'mousemove', { movementX: 80, movementY: 0 }); game.step(.1);
  assert.ok(Math.abs(angle(game.yaw(), initial)) > .08);
  assert.ok(initialView.angleTo(game.camera.getWorldDirection(new THREE.Vector3())) > .08);
  game.state.currentAction = null; game.step(.1); assert.equal(game.controls.performing, false);
});

test('the Wells handoff frames the CRT on Neo’s first rendered update', t => {
  const { controls, camera, group, state } = setup(t, Math.PI);
  const position = filmPosition('film_wells_phone', -.55, -28.85);
  const trinity: AgentState = { ...state, id: 'trinity', currentLocation: 'film_wells_phone', position,
    currentAction: { type: 'idle', parameters: { openingAnswer: { elapsed: 1.6, origin: { x: -.55, y: 0, z: -28.85 }, yaw: Math.PI } }, startedAt: 0, duration: 1, progress: 0 } };
  const flat = FILM_SETS.film_anderson_flat.center, screen = APARTMENT_NETWORK.screen;
  state.currentLocation = 'film_anderson_flat'; state.position = filmPosition(state.currentLocation, -9, -8.8);
  state.currentAction = { type: 'idle', parameters: { contact: { role: 'neo', phase: 'arrival', elapsed: 0, chairMotion: 'seated' } }, startedAt: 0, duration: 1, progress: 0 };
  for (const aspect of [16 / 9, .648]) {
    camera.aspect = aspect;
    controls.possess(trinity); controls.update(0, trinity, group, false, true, 12.5);
    controls.possess(state); controls.update(0, state, group, false);
    assert.equal(controls.performing, true, 'the incoming computer performance is active on the cut');
    camera.updateWorldMatrix(true, false);
    for (const x of [-1, 1]) for (const y of [-.63, .63]) {
      const corner = new THREE.Vector3(flat.x + screen.x + x, flat.y - 1 + screen.y + y, flat.z + screen.z).project(camera);
      assert.ok(Math.abs(corner.x) < .98 && Math.abs(corner.y) < .98 && corner.z > -1 && corner.z < 1, `CRT outside the first frame at ${aspect}: ${corner.toArray()}`);
    }
  }
});

test('the first-person computer view lowers with the seated body and stays steerable while paused', t => {
  const game = setup(t, Math.PI); game.state.currentLocation = 'film_anderson_flat';
  game.state.position = filmPosition('film_anderson_flat', APARTMENT.computer.x, APARTMENT.computer.z);
  game.controls.possess(game.state); game.controls.firstPerson = true; game.step(.1, 1 / 60, false);
  const standing = game.camera.position.y;
  for (const phase of ['signal', 'knocking'] as const) {
    let previous = phase === 'signal' ? standing : standing - .65;
    for (let i = 0; i <= 28; i++) {
      const elapsed = (phase === 'signal' ? 0 : 2) + i * .05, contact = { phase, elapsed, role: 'neo' };
      const pose = apartmentComputerPose(contact);
      game.state.position = filmPosition('film_anderson_flat', pose.x, pose.z);
      game.state.currentAction = { type: 'idle', parameters: { contact }, startedAt: 0, duration: 1, progress: 0 };
      game.step(.05, .05, false);
      assert.ok(Math.abs(game.camera.position.y - previous) < .05, `${phase} ${elapsed}: the eye drops before the character sits`);
      assert.ok(Math.abs(game.camera.position.y - (standing - .65 * pose.seated)) < .005);
      previous = game.camera.position.y;
    }
  }
  const position = game.group.position.clone(), direction = game.camera.getWorldDirection(new THREE.Vector3()), elapsed = game.controls.motion.contact!.elapsed;
  game.document.pointerLockElement = game.canvas;
  game.event(game.document, 'mousemove', { movementX: 160, movementY: -60 }); game.step(.3, 1 / 60, false);
  assert.deepEqual(game.group.position, position); assert.equal(game.controls.motion.contact?.elapsed, elapsed);
  assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).distanceTo(direction) > .2);
  game.state.currentAction = null; game.step(.1, 1 / 60, false);
  assert.equal(game.controls.performing, false); assert.ok(Math.abs(game.camera.position.y - standing) < .005);
});

test('the chair step turns first person with the saved body, preserves free look and freezes the body while paused', t => {
  const game = setup(t, Math.PI); game.state.currentLocation = 'film_anderson_flat';
  const frame = (elapsed: number) => {
    const contact = { role: 'neo', phase: 'signal', elapsed, chairMotion: 'stepping' } as const, pose = apartmentComputerPose(contact);
    game.state.position = filmPosition('film_anderson_flat', pose.x, pose.z); game.state.rotation = pose.yaw;
    game.state.currentAction = { type: 'idle', parameters: { contact }, startedAt: 0, duration: 1, progress: 0 };
    game.step(.05, .05, false); return pose;
  };
  frame(0); game.controls.firstPerson = true; game.document.pointerLockElement = game.canvas;
  game.event(game.document, 'mousemove', { movementX: 100, movementY: -20 }); game.step(.05, .05, false);
  const offset = angle(game.yaw(), Math.PI);
  for (const elapsed of [.15, .3, .5, .9, 1.3, 1.7, 2.4, 3.1]) {
    const pose = frame(elapsed);
    assert.ok(Math.abs(angle(game.group.children[0].rotation.y, pose.yaw)) < .001, 'the paused body must already use the same authored turn as its foot contacts');
    assert.ok(Math.abs(angle(game.yaw(), pose.yaw) - offset) < .001, 'the body turn must carry the mouse look offset with it');
  }
  const body = game.group.children[0].rotation.y; game.step(.6, 1 / 60, false); assert.equal(game.group.children[0].rotation.y, body);
  game.controls.release(); game.controls.possess(game.state); game.key('KeyV'); game.key('KeyV', false); game.step(.1, .05, false);
  assert.ok(Math.abs(angle(game.yaw(), game.state.rotation)) < .001, 'reconnecting midway must begin at the saved heading without applying the last turn twice');
});

test('the wider chair approach camera includes Neo’s head and planted feet before closing on the CRT', t => {
  const game = setup(t, Math.PI); game.state.currentLocation = 'film_anderson_flat';
  t.mock.method(THREE.TextureLoader.prototype, 'load', () => new THREE.Texture());
  const center = FILM_SETS.film_anderson_flat.center, room = new THREE.Group(); room.position.set(center.x, center.y - 1, center.z);
  const renderer = new ApartmentSetRenderer(room); room.updateMatrixWorld(true); t.after(() => renderer.dispose());
  for (const aspect of [.72, 16 / 9]) for (const elapsed of [0, .3, .8, 1.3, 1.75]) {
    const contact = { role: 'neo', phase: 'signal', elapsed, chairMotion: 'stepping' } as const, pose = apartmentComputerPose(contact);
    game.camera.aspect = aspect; game.camera.updateProjectionMatrix();
    game.state.position = filmPosition('film_anderson_flat', pose.x, pose.z); game.state.rotation = pose.yaw;
    game.state.currentAction = { type: 'idle', parameters: { contact }, startedAt: 0, duration: 1, progress: 0 };
    game.controls.possess(game.state); game.step(.3, .05, false); game.camera.updateMatrixWorld(true);
    for (const y of [0, 4.4]) {
      const point = new THREE.Vector3(game.state.position.x, y, game.state.position.z).project(game.camera);
      assert.ok(Math.abs(point.x) < .94 && Math.abs(point.y) < .94 && point.z > -1 && point.z < 1, `${aspect} ${elapsed}: the approach crops the ${y ? 'head' : 'feet'} at ${point.toArray()}`);
      if (!y) assert.ok(point.y > -.48, `${aspect} ${elapsed}: the lower story HUD covers the footwork at ${point.y}`);
    }
    for (const foot of Object.values(pose.feet!)) {
      const point = new THREE.Vector3(center.x + foot.x, .2 + foot.lift, center.z + foot.z), direction = point.clone().sub(game.camera.position);
      const sole = new THREE.Vector3(center.x + foot.x, foot.lift, center.z + foot.z).project(game.camera);
      assert.ok(sole.y > -.48, `${aspect} ${elapsed}: the story HUD hides the actual planted shoe at ${sole.y}`);
      const hits = new THREE.Raycaster(game.camera.position, direction.clone().normalize(), .01, direction.length() - .1).intersectObject(room, true).filter(hit => hit.object instanceof THREE.Mesh && hit.object.castShadow);
      assert.equal(hits.length, 0, `${aspect} ${elapsed}: room furniture hides a stepping shoe at ${hits.map(hit => hit.point.toArray())}`);
    }
  }
});

test('the white-rabbit close-up clears the visitor beside the door and releases control afterwards', t => {
  const game = setup(t); const center = FILM_SETS.film_anderson_flat.center;
  game.state.currentLocation = 'film_anderson_flat'; game.state.position = filmPosition('film_anderson_flat', 0, 10.2);
  game.controls.possess(game.state);
  game.state.currentAction = { type: 'idle', parameters: { contact: { phase: 'inspecting', elapsed: 1, role: 'neo' } }, startedAt: 0, duration: 1, progress: 0 };
  game.step(.5);
  const visitor = new THREE.Box3(new THREE.Vector3(center.x - .75, center.y + 2, center.z + 12.35), new THREE.Vector3(center.x + .75, center.y + 3.6, center.z + 13.65));
  assert.ok(visitor.distanceToPoint(game.camera.position) > game.camera.near, 'the near plane cannot cut into Choi’s head');
  const sightline = new THREE.Ray(game.camera.position, game.camera.getWorldDirection(new THREE.Vector3()));
  assert.equal(sightline.intersectsBox(visitor), false, 'Choi cannot block the shoulder being inspected');
  game.state.currentAction = null; game.step(.1); assert.equal(game.controls.performing, false);
  const start = game.group.position.clone(); game.key('KeyS'); game.step(.3);
  assert.ok(game.group.position.distanceTo(start) > .2, 'finishing the inspection restores walking');
});

test('carrying the apartment disc keeps ordinary movement and the player camera available', t => {
  const game = setup(t, 0); game.state.currentLocation = 'film_anderson_flat';
  game.state.position = filmPosition('film_anderson_flat', APARTMENT.book.x, APARTMENT.book.z);
  game.state.currentAction = { type: 'idle', parameters: { contact: { role: 'neo', phase: 'disk', elapsed: 0, propMotion: 'minidisc' } }, startedAt: 0, duration: 1, progress: 0 };
  game.controls.possess(game.state); const start = game.state.position.z;
  assert.equal(playerBlocked(game.state.position, true), false, 'finishing the retrieval must leave Neo outside the bed and the floor book colliders');
  game.key('KeyW'); game.step(.1, .05, true);
  assert.equal(game.controls.performing, false, 'an owned disc cannot turn the carry phase into a locked cinematic');
  assert.ok(game.group.position.z > start, `the player must be able to walk back from the book: ${start} -> ${game.group.position.toArray()}, input ${JSON.stringify(game.sent.at(-1))}`);
  const player = game.group.position.clone().add(new THREE.Vector3(0, 2, 0)).project(game.camera);
  assert.ok(Math.abs(player.x) < .85 && Math.abs(player.y) < .85 && player.z < 1, 'the ordinary camera must follow Neo rather than remaining at the doorway');
});

test('the floor-book camera shows the cartridge beside the bed in both aspect ratios and V lowers with the crouch', t => {
  const game = setup(t, 0), center = FILM_SETS.film_anderson_flat.center;
  game.state.currentLocation = 'film_anderson_flat'; game.state.position = filmPosition('film_anderson_flat', APARTMENT.book.x, APARTMENT.book.z);
  game.state.currentAction = { type: 'idle', parameters: { contact: { role: 'neo', phase: 'retrieving', elapsed: 1.9, propMotion: 'minidisc' } }, startedAt: 0, duration: 1, progress: 0 };
  for (const aspect of [16 / 9, 426 / 680]) {
    game.controls.possess(game.state); game.camera.aspect = aspect; game.step(.5);
    const book = new THREE.Vector3(center.x + 6, center.y - 1 + .2, center.z - 5.3).project(game.camera);
    assert.ok(Math.abs(book.x) < .8 && Math.abs(book.y) < .8 && book.z > -1 && book.z < 1, `the floor cartridge must be inside the usable frame at ${aspect}: ${book.toArray()}`);
    assert.ok(game.camera.position.x < center.x + 7.1, 'the camera cannot look through the bed from its far side');
    game.key('KeyV'); game.key('KeyV', false); game.step(.2);
    assert.ok(game.camera.position.y < game.state.position.y + 2, 'first person must follow Neo down instead of floating above a crouched body');
    const firstPersonBook = new THREE.Vector3(center.x + 6, center.y - 1 + .2, center.z - 5.3).project(game.camera);
    assert.ok(Math.abs(firstPersonBook.x) < .8 && Math.abs(firstPersonBook.y) < .8 && firstPersonBook.z > -1 && firstPersonBook.z < 1, `V must initially show the floor book: ${firstPersonBook.toArray()}`);
    game.document.pointerLockElement = game.canvas;
    const direction = game.camera.getWorldDirection(new THREE.Vector3());
    game.event(game.document, 'mousemove', { movementX: 100, movementY: -50 }); game.step(.1);
    assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).distanceTo(direction) > .1, 'the first-person look remains steerable during retrieval');
  }
});

test('the morning camera shows the bedside clock in portrait and landscape and V follows the reclining eyes', t => {
  const game = setup(t); const center = FILM_SETS.film_anderson_flat.center;
  const morning = { phase: 'stopping' as const, elapsed: .55 }; const root = morningRoot(morning);
  game.state.currentLocation = 'film_anderson_flat'; game.state.position = filmPosition('film_anderson_flat', root.x, root.z); game.state.rotation = root.yaw;
  game.state.currentAction = { type: 'idle', parameters: { morning, wakeCall: morningWakePose(morning) }, startedAt: 0, duration: 1, progress: 0 };
  game.controls.possess(game.state);
  for (const aspect of [16 / 9, 426 / 680]) {
    game.camera.aspect = aspect; game.camera.updateProjectionMatrix(); game.step(.5);
    for (const point of [new THREE.Vector3(center.x + MORNING.alarm.x, MORNING.alarm.y, center.z + MORNING.alarm.z),
      new THREE.Vector3(game.state.position.x, 1.9, game.state.position.z - 1.7)]) {
      const view = point.project(game.camera);
      assert.ok(Math.abs(view.x) < .85 && Math.abs(view.y) < .85 && view.z < 1, 'Neo and the alarm stay inside the frame');
    }
    assert.ok(game.camera.position.x < game.state.position.x - 2, 'the camera sees the clock from the open bedside rather than behind Neo');
  }
  game.key('KeyV'); game.key('KeyV', false); game.step(.1);
  assert.ok(game.camera.position.y < 2.3 && game.camera.position.z < game.state.position.z - 1, 'reclining eyes cannot float at standing head height');
  const direction = game.camera.getWorldDirection(new THREE.Vector3());
  game.document.pointerLockElement = game.canvas; game.event(game.document, 'mousemove', { movementX: 120, movementY: -40 }); game.step(.1);
  assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).distanceTo(direction) > .15, 'V retains mouse look');
  game.state.currentAction = null; game.step(.1); assert.equal(game.controls.performing, false);
});

test('the 101 street handoff keeps the third-person lens and Neo clear of the rendered lintels', t => {
  const game = setup(t), { center, depth } = APARTMENT_ROOM;
  t.mock.method(THREE.TextureLoader.prototype, 'load', () => new THREE.Texture());
  const room = new THREE.Group(); room.position.set(center.x, center.y - 1, center.z);
  const renderer = new ApartmentSetRenderer(room); room.updateWorldMatrix(true, true);
  t.after(() => renderer.dispose());
  game.state.currentLocation = 'neo_apartment';
  for (const aspect of [16 / 9, 9 / 16]) for (const z of [depth / 2 + 2.67, depth / 2 - .3, depth / 2 + 7]) {
    game.state.position = filmPosition('film_anderson_flat', 0, z);
    game.camera.aspect = aspect; game.controls.possess(game.state); game.step(.3, 1 / 60, false);
    game.camera.updateWorldMatrix(true, false);
    const eye = game.camera.position;
    const ends = [new THREE.Vector3(center.x, center.y + 3.05, center.z + z),
      ...[-1, 1].flatMap(x => [-1, 1].map(y => new THREE.Vector3(x, y, -1).unproject(game.camera)))];
    for (const end of ends) {
      const direction = end.clone().sub(eye);
      const hit = new THREE.Raycaster(eye, direction.clone().normalize(), .001, direction.length() - .005).intersectObject(room, true)[0];
      assert.ok(!hit, `the aperture must clear the camera at ${aspect}/${z}, obstruction=${hit?.point.toArray()}`);
    }
    const head = ends[0].project(game.camera);
    assert.ok(Math.abs(head.x) < .85 && Math.abs(head.y) < .85 && head.z < 1);
  }
  game.key('KeyV'); game.key('KeyV', false); game.step(.2, 1 / 60, false);
  assert.ok(game.camera.position.distanceTo(new THREE.Vector3(game.state.position.x, game.state.position.y + 2.99, game.state.position.z)) < .06);
});

test('the apartment wake call frames the bed and the front of Neo at the physical telephone', t => {
  const game = setup(t, APARTMENT.bed.yaw); const center = FILM_SETS.film_anderson_flat.center;
  game.state.currentLocation = 'film_anderson_flat'; game.state.position = filmPosition('film_anderson_flat', APARTMENT.bed.x, APARTMENT.bed.z);
  game.state.rotation = APARTMENT.bed.yaw;
  game.state.currentAction = { type: 'idle', parameters: { wakeCall: { phase: 'waking', elapsed: .5, nightmare: true } }, startedAt: 0, duration: 1, progress: 0 };
  game.controls.possess(game.state); game.step(.5);
  assert.ok(game.camera.position.x > center.x + 13 && game.camera.position.z < center.z - 3.5, 'the opening angle must show Neo across the bed');

  game.state.position = filmPosition('film_anderson_flat', APARTMENT.phone.approachX, APARTMENT.phone.approachZ);
  game.state.rotation = APARTMENT.phone.yaw;
  game.state.currentAction = { type: 'idle', parameters: { wakeCall: { phase: 'decision', elapsed: 1, nightmare: true } }, startedAt: 0, duration: 1, progress: 0 };
  game.controls.possess(game.state); game.step(.5);
  assert.ok(game.camera.position.z < game.state.position.z - 1.5, 'the call shot must see Neo from the front instead of filming the back of his head');
  assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).z > .45);
  const face = new THREE.Vector3(game.state.position.x, game.state.position.y + 3.05, game.state.position.z).project(game.camera);
  assert.ok(Math.abs(face.x) < .7 && Math.abs(face.y) < .75, 'Neo face must remain inside the readable frame');

  game.key('KeyV'); game.key('KeyV', false); game.step(.1);
  assert.ok(game.camera.position.distanceTo(new THREE.Vector3(game.state.position.x, game.state.position.y + 2.99, game.state.position.z)) < .06,
    'first-person call view must start at Neo eyes');
});

test('leaving apartment 101 keeps Neo and the doorway readable before V returns to his eyes', t => {
  const game = setup(t); const center = FILM_SETS.film_anderson_flat.center;
  game.state.currentLocation = 'film_anderson_flat'; game.camera.aspect = 426 / 680; game.camera.updateProjectionMatrix();
  for (const elapsed of [.7, 3.2]) {
    const call = { phase: 'leaving' as const, elapsed, nightmare: true }; const root = wakeCallRoot(call);
    game.state.position = filmPosition('film_anderson_flat', root.x, root.z); game.state.rotation = root.yaw;
    game.state.currentAction = { type: 'idle', parameters: { wakeCall: call }, startedAt: 0, duration: 1, progress: 0 };
    game.controls.possess(game.state); game.step(.5);
    assert.ok(game.camera.position.x > center.x + 4,
      'the departure camera must stay on the latch side instead of looking through the open door panel and left wall');
    if (game.state.position.z > center.z + APARTMENT.doorZ) {
      const atDoor = (center.z + APARTMENT.doorZ - game.camera.position.z) / (game.state.position.z - game.camera.position.z);
      const doorwayX = THREE.MathUtils.lerp(game.camera.position.x, game.state.position.x, atDoor) - center.x;
      assert.ok(Math.abs(doorwayX) < 1.65, `the sightline to Neo must clear the door jamb: ${doorwayX}`);
    }
    for (const point of [new THREE.Vector3(game.state.position.x, game.state.position.y + 3.05, game.state.position.z),
      new THREE.Vector3(center.x, center.y + 3, center.z + APARTMENT.doorZ)]) {
      const screen = point.project(game.camera);
      assert.ok(Math.abs(screen.x) < .86 && Math.abs(screen.y) < .88 && screen.z > -1 && screen.z < 1,
        `Neo and the physical door must share the portrait departure frame at ${elapsed}s: ${screen.toArray().join(',')}`);
    }
  }
  game.key('KeyV'); game.key('KeyV', false); game.step(.1);
  assert.ok(game.camera.position.distanceTo(new THREE.Vector3(game.state.position.x, game.state.position.y + 2.99, game.state.position.z)) < .06,
    'first-person departure view starts at Neo eyes');
  const before = game.yaw(); game.document.pointerLockElement = game.canvas;
  game.event(game.document, 'mousemove', { movementX: 90, movementY: 0 }); game.step(.1);
  assert.ok(Math.abs(angle(game.yaw(), before)) > .08, 'the first-person departure view still allows looking around');

  const closing = { phase: 'leaving' as const, elapsed: 3.6, nightmare: true }; const closingRoot = wakeCallRoot(closing);
  game.state.position = filmPosition('film_anderson_flat', closingRoot.x, closingRoot.z); game.state.rotation = closingRoot.yaw;
  game.state.currentAction = { type: 'idle', parameters: { wakeCall: closing }, startedAt: 0, duration: 1, progress: 0 };
  game.controls.possess(game.state); game.step(.5); game.key('KeyV'); game.key('KeyV', false); game.step(.1);
  const towardDoor = new THREE.Vector3(center.x, game.camera.position.y, center.z + APARTMENT.doorZ).sub(game.camera.position).normalize();
  assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).dot(towardDoor) > .8,
    'Neo must turn back toward the closing 101 door instead of switching V into the blank hallway wall');
});

test('office conversation and signing frame the performers and restore walking after the response', t => {
  const game = setup(t, -Math.PI / 2); game.state.currentLocation = 'film_metacortex_floor';
  game.state.position = filmPosition('film_metacortex_floor', -17, 27.4); game.controls.possess(game.state);
  game.state.currentAction = { type: 'idle', parameters: { workday: { phase: 'answer', elapsed: 0, role: 'neo' } }, startedAt: 0, duration: 1, progress: 0 };
  game.step(.5); assert.equal(game.controls.performing, true); assert.equal(game.controls.motion.officeShirt, true);
  const center = FILM_SETS.film_metacortex_floor.center;
  assert.ok(game.camera.position.x - center.x < -6.2 && game.camera.position.z - center.z < 32.5, 'the office shot remains inside the glass room');
  const locked = game.group.position.clone(); game.key('KeyW'); game.step(.5); assert.deepEqual(game.group.position, locked);
  game.key('KeyW', false); game.key('KeyV'); game.key('KeyV', false); game.step(.2);
  game.event(game.canvas, 'mousedown', { button: 2 }); game.event(game.document, 'mousemove', { movementX: 80, movementY: 0 }); game.step(.1);
  assert.ok(Math.abs(angle(game.yaw(), -Math.PI / 2)) > .08, 'first-person conversation still allows looking around');
  game.state.currentAction = null; game.step(.1); assert.equal(game.controls.performing, false);
  game.key('KeyD'); game.step(.35); assert.ok(game.group.position.distanceTo(locked) > .2, 'answering gives movement back');
});

test('passenger first-person look follows a car turn while preserving the chosen look offset', t => {
  const game = setup(t, Math.PI); game.state.currentLocation = 'film_extraction_car';
  const pose = (elapsed: number) => {
    const gesture = { phase: 'driving' as const, elapsed, role: 'neo' as const, bugged: false };
    const root = meetingRoot({ ...gesture, approach: { ...MEETING_CAR.approach, yaw: Math.PI } }, 'neo');
    game.state.position = filmPosition('film_extraction_car', root.x, root.z); game.state.rotation = root.yaw;
    game.state.currentAction = { type: 'idle', parameters: { meeting: gesture }, startedAt: 0, duration: 1, progress: 0 };
    return meetingCarPose(gesture).yaw;
  };
  const initial = pose(5); game.controls.possess(game.state); game.step(.1); game.key('KeyV'); game.key('KeyV', false); game.step(.1);
  game.event(game.canvas, 'mousedown', { button: 2 });
  game.event(game.document, 'mousemove', { movementX: 75, movementY: 0 }); game.step(.1);
  const offset = angle(game.yaw(), Math.PI + initial);
  assert.ok(Math.abs(offset) > .05, 'the passenger actually looked away from forward');
  const turned = pose(10); game.step(.5);
  assert.ok(Math.abs(angle(game.yaw(), Math.PI + turned) - offset) < .01, 'the car turn preserves relative free look');
  const dx = game.camera.position.x - game.state.position.x; const dz = game.camera.position.z - game.state.position.z;
  const localX = Math.cos(turned) * dx - Math.sin(turned) * dz;
  const localZ = Math.sin(turned) * dx + Math.cos(turned) * dz;
  assert.ok(localX < -.8 && localX > -1.3, 'the interior view moves toward the gap between the front seats');
  assert.ok(localZ < -.55 && localZ > -1.05, 'the interior view moves forward enough to clear the rear seat back');
  assert.ok(game.camera.position.y > game.state.position.y + 2.7, 'the passenger eye line clears the front seat instead of staring into its back');
});

test('first-person boarding ducks under the cabin light before settling into the rear seat', t => {
  const game = setup(t, Math.PI);
  const pose = (elapsed: number) => {
    const gesture = { phase: 'boarding' as const, elapsed, role: 'neo' as const, bugged: false };
    const root = meetingRoot({ ...gesture, approach: { ...MEETING_CAR.approach, yaw: Math.PI } }, 'neo');
    game.state.currentLocation = 'film_extraction_car'; game.state.position = filmPosition('film_extraction_car', root.x, root.z);
    game.state.rotation = root.yaw;
    game.state.currentAction = { type: 'idle', parameters: { meeting: gesture }, startedAt: 0, duration: 1, progress: 0 };
  };
  pose(3.8); game.controls.possess(game.state); game.step(.1); game.key('KeyV'); game.key('KeyV', false); game.step(.1);
  const crouched = game.camera.position.y;
  assert.ok(crouched < game.state.position.y + 2.55, 'Neo must lower his first-person eye before passing beneath the cabin light');
  pose(7.4); game.step(.5);
  assert.ok(game.camera.position.y > crouched + .35, 'the eye line must rise smoothly after Neo clears the door opening');
  assert.ok(game.camera.position.y < game.state.position.y + 2.78, 'the settled eye must remain clear of the low cabin light');
});

test('opening the meeting car door frames Neo and the rainy exit in portrait view', t => {
  const game = setup(t, Math.PI); const gesture = { phase: 'hesitating' as const, elapsed: 2, role: 'neo' as const, bugged: true };
  const root = meetingRoot({ ...gesture, approach: { ...MEETING_CAR.approach, yaw: -Math.PI / 2 } }, 'neo');
  game.state.currentLocation = 'film_adams_bridge'; game.state.position = filmPosition('film_adams_bridge', root.x, root.z);
  game.state.rotation = root.yaw;
  game.state.currentAction = { type: 'idle', parameters: { meeting: gesture }, startedAt: 0, duration: 1, progress: 0 };
  game.camera.aspect = 426 / 680; game.camera.updateProjectionMatrix(); game.controls.possess(game.state); game.step(.5);
  const center = FILM_SETS.film_adams_bridge.center; const car = meetingCarPose(gesture);
  const origin = new THREE.Vector3(center.x + car.x, center.y - 1, center.z + car.z);
  const neo = new THREE.Vector3(1.28, 2.8, 1.65).add(origin).project(game.camera);
  const exit = new THREE.Vector3(3.3, 2.8, 1.65).add(origin).project(game.camera);
  for (const point of [neo, exit]) assert.ok(Math.abs(point.x) < .9 && Math.abs(point.y) < .9 && point.z > -1 && point.z < 1,
    `Neo and the opened right rear door should share the portrait frame: ${point.toArray()}`);
});

test('the bridge capture frames Neo and his pursuer separately in both views', t => {
  const game = setup(t, Math.PI);
  const neo = filmPosition('film_adams_bridge', 4, -9.15);
  const pursuer = filmPosition('film_adams_bridge', 3.85, -7.06);
  game.state.currentLocation = 'film_adams_bridge'; game.state.position = neo;
  game.state.currentAction = { type: 'idle', parameters: { bridgeCaught: { x: pursuer.x, z: pursuer.z } }, startedAt: 0, duration: 1, progress: 0 };
  for (const aspect of [16 / 9, 426 / 680]) {
    game.camera.aspect = aspect; game.camera.updateProjectionMatrix(); game.controls.possess(game.state); game.step(.1);
    game.camera.updateMatrixWorld();
    const neoFace = new THREE.Vector3(neo.x, neo.y + 3, neo.z).project(game.camera);
    const pursuerFace = new THREE.Vector3(pursuer.x, neo.y + 3, pursuer.z).project(game.camera);
    for (const face of [neoFace, pursuerFace]) assert.ok(Math.abs(face.x) < .88 && Math.abs(face.y) < .82 && face.z > -1 && face.z < 1,
      `both faces should fit in the ${aspect} capture frame: ${face.toArray()}`);
    assert.ok(Math.abs(neoFace.x - pursuerFace.x) > .2, 'the agent cannot appear merged with Neo from behind');
    game.key('KeyV'); game.key('KeyV', false); game.step(.1);
    assert.ok(game.camera.position.distanceTo(new THREE.Vector3(neo.x, neo.y + 2.99, neo.z)) < .06, 'V uses Neo eye position');
    const view = game.camera.getWorldDirection(new THREE.Vector3());
    assert.ok(Math.abs(angle(Math.atan2(view.x, view.z), Math.atan2(pursuer.x - neo.x, pursuer.z - neo.z))) < .15,
      'first person starts aimed toward the agent');
    game.document.pointerLockElement = game.canvas;
    game.event(game.document, 'mousemove', { movementX: 120, movementY: 0 }); game.step(.1);
    assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).distanceTo(view) > .1, 'first-person look remains steerable');
    game.key('KeyV'); game.key('KeyV', false); game.step(.1);
    assert.ok(game.camera.position.distanceTo(new THREE.Vector3(neo.x, neo.y + 2.99, neo.z)) > 5,
      'V returns to the side view of both characters');
  }
  game.state.currentAction = null; game.step(.1);
  assert.equal(game.controls.performing, false, 'retry releases the capture camera and movement lock');
});

test('the meeting camera cuts outside as Neo opens the door instead of crossing the car body', t => {
  const game = setup(t, Math.PI); const gesture = { phase: 'choice' as const, elapsed: 0, role: 'neo' as const, bugged: true };
  const root = meetingRoot({ ...gesture, approach: { ...MEETING_CAR.approach, yaw: -Math.PI / 2 } }, 'neo');
  game.state.currentLocation = 'film_adams_bridge'; game.state.position = filmPosition('film_adams_bridge', root.x, root.z);
  game.state.rotation = root.yaw;
  game.state.currentAction = { type: 'idle', parameters: { meeting: gesture }, startedAt: 0, duration: 1, progress: 0 };
  game.controls.possess(game.state); game.step(.5);
  game.state.currentAction = { type: 'idle', parameters: { meeting: { ...gesture, phase: 'hesitating', elapsed: 0 } }, startedAt: 0, duration: 1, progress: 0 };
  game.step(.05);
  assert.ok(game.camera.position.x > FILM_SETS.film_adams_bridge.center.x + 6,
    'the camera must not interpolate through the rear door and roof on its way outside');
  game.state.currentLocation = 'film_extraction_car';
  game.state.currentAction = { type: 'idle', parameters: { meeting: { ...gesture, phase: 'scanning', elapsed: 0 } }, startedAt: 0, duration: 1, progress: 0 };
  game.step(.05);
  assert.ok(game.camera.position.x < FILM_SETS.film_adams_bridge.center.x + 1.5,
    'closing the door and starting the scan must cut back inside instead of crossing the car shell');
});

test('the meeting camera cuts inside when boarding changes to rolling', t => {
  const game = setup(t, Math.PI); const center = FILM_SETS.film_adams_bridge.center;
  const boarding = { phase: 'boarding' as const, elapsed: 7.9, role: 'neo' as const, bugged: true, roadTime: 0 };
  const root = meetingRoot({ ...boarding, approach: { ...MEETING_CAR.approach, yaw: Math.PI } }, 'neo');
  game.state.currentLocation = 'film_adams_bridge'; game.state.position = filmPosition('film_adams_bridge', root.x, root.z);
  game.state.rotation = root.yaw;
  game.state.currentAction = { type: 'idle', parameters: { meeting: boarding }, startedAt: 0, duration: 1, progress: 0 };
  game.controls.possess(game.state); game.step(.1);
  assert.ok(game.camera.position.x > center.x + 6, 'boarding is filmed from outside the open rear door');
  game.state.currentAction = { type: 'idle', parameters: { meeting: { ...boarding, phase: 'rolling', elapsed: 0 } }, startedAt: 0, duration: 1, progress: 0 };
  game.step(.05);
  assert.ok(game.camera.position.x < center.x + 1.5, 'the first rolling frame must be inside the cabin, not passing through the roof and side panel');
});

test('switching to first person during extraction frames Trinity’s scanner and still permits free look', t => {
  const game = setup(t, Math.PI); const gesture = { phase: 'located' as const, elapsed: 0, role: 'neo' as const, bugged: true };
  const root = meetingRoot({ ...gesture, approach: { ...MEETING_CAR.approach, yaw: Math.PI } }, 'neo');
  game.state.currentLocation = 'film_extraction_car'; game.state.position = filmPosition('film_extraction_car', root.x, root.z);
  game.state.rotation = root.yaw;
  game.state.currentAction = { type: 'idle', parameters: { meeting: gesture }, startedAt: 0, duration: 1, progress: 0 };
  game.camera.aspect = 426 / 680; game.camera.updateProjectionMatrix(); game.controls.possess(game.state); game.step(.1);
  game.key('KeyV'); game.key('KeyV', false); game.step(.1);
  const car = meetingCarPose(gesture); const center = FILM_SETS.film_adams_bridge.center;
  const eyeX = game.camera.position.x - game.state.position.x; const eyeZ = game.camera.position.z - game.state.position.z;
  const localX = Math.cos(car.yaw) * eyeX - Math.sin(car.yaw) * eyeZ;
  const localZ = Math.sin(car.yaw) * eyeX + Math.cos(car.yaw) * eyeZ;
  assert.ok(Math.abs(localX) < .2 && localZ > .3 && localZ < .5, 'the extraction view stays at Neo’s seat instead of the front-seat gap');
  const scanner = new THREE.Vector3(center.x + car.x + 1.02, center.y - 1 + 2.7, center.z + car.z + 1.38).project(game.camera);
  assert.ok(Math.abs(scanner.x) < .7 && Math.abs(scanner.y) < .7 && scanner.z > -1 && scanner.z < 1,
    `the scanner mechanism should be in view on V: ${scanner.toArray()}`);
  const view = game.camera.getWorldDirection(new THREE.Vector3());
  game.event(game.canvas, 'mousedown', { button: 2 }); game.event(game.document, 'mousemove', { movementX: 120, movementY: 0 }); game.step(.1);
  assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).distanceTo(view) > .1, 'the opening angle does not lock the player’s view');
  const startingScan = { ...gesture, phase: 'scanning' as const, elapsed: 0 };
  game.state.currentAction = { type: 'idle', parameters: { meeting: startingScan }, startedAt: 0, duration: 1, progress: 0 };
  game.controls.possess(game.state); game.step(.1); game.key('KeyV'); game.key('KeyV', false); game.step(.1);
  const startingTool = new THREE.Vector3(center.x + car.x - .6, center.y - 1 + 2.37, center.z + car.z + 1.05).project(game.camera);
  assert.ok(Math.abs(startingTool.x) < .7 && Math.abs(startingTool.y) < .7 && startingTool.z > -1 && startingTool.z < 1,
    `the earlier scanning beat should aim at the tool in Trinity’s hands: ${startingTool.toArray()}`);
});

test('the passenger eye does not jump when either scan result returns control to the car', t => {
  const game = setup(t, Math.PI);
  for (const [phase, elapsed, bugged] of [['scanning', 7.95, false], ['discarding', 4.95, true]] as const) {
    const gesture = { phase, elapsed, role: 'neo' as const, bugged };
    const root = meetingRoot({ ...gesture, approach: { ...MEETING_CAR.approach, yaw: Math.PI } }, 'neo');
    game.state.currentLocation = 'film_extraction_car'; game.state.position = filmPosition('film_extraction_car', root.x, root.z);
    game.state.rotation = root.yaw;
    game.state.currentAction = { type: 'idle', parameters: { meeting: gesture }, startedAt: 0, duration: 1, progress: 0 };
    game.controls.possess(game.state); game.step(.1); game.key('KeyV'); game.key('KeyV', false); game.step(.1);
    const before = game.camera.position.clone();
    game.state.currentAction = { type: 'idle', parameters: { meeting: { ...gesture, phase: 'done', elapsed: 0 } }, startedAt: 0, duration: 1, progress: 0 };
    game.step(.05);
    assert.ok(game.camera.position.distanceTo(before) < .2, `${phase} to done must not jump the first-person camera`);
  }
});

test('the portrait driving shot keeps the moving car large enough to read', t => {
  const game = setup(t, Math.PI); const gesture = { phase: 'driving' as const, elapsed: 24, role: 'neo' as const, bugged: false };
  const root = meetingRoot({ ...gesture, approach: { ...MEETING_CAR.approach, yaw: Math.PI } }, 'neo');
  game.state.currentLocation = 'film_extraction_car'; game.state.position = filmPosition('film_extraction_car', root.x, root.z); game.state.rotation = root.yaw;
  game.state.currentAction = { type: 'idle', parameters: { meeting: gesture }, startedAt: 0, duration: 1, progress: 0 };
  game.camera.aspect = 426 / 680; game.camera.updateProjectionMatrix(); game.controls.possess(game.state); game.step(.5);
  const car = meetingCarPose(gesture); const center = filmPosition('film_extraction_car', car.x, car.z);
  assert.ok(game.camera.position.distanceTo(new THREE.Vector3(center.x, center.y + 2.1, center.z)) < 20,
    'portrait framing must not reduce the car and four occupants to a distant silhouette');
});

test('Cypher interludes use directed scene cameras while V keeps a freely steerable player view', t => {
  const game = setup(t, Math.PI / 2); const console = filmPosition('film_neb_deck', 3.4, 7.2);
  Object.assign(game.state, { position: console, rotation: Math.PI / 2, isInMatrix: false, currentLocation: 'film_neb_deck',
    currentAction: { type: 'idle', parameters: { seated: false, interlude: { kind: 'console', phase: 'performing', elapsed: 2, role: 'neo' } }, startedAt: 0, duration: 1, progress: 0 } });
  game.controls.possess(game.state); game.step(.5);
  assert.ok(game.camera.position.distanceTo(game.group.position) > 6, 'the console scene uses a readable two-person shot');
  const directed = game.yaw();
  game.key('KeyV'); game.key('KeyV', false); game.step(.1);
  assert.ok(game.camera.position.distanceTo(new THREE.Vector3(console.x, console.y + 3, console.z)) < .06, 'V moves the camera to Neo eyes');
  game.event(game.canvas, 'mousedown', { button: 2 }); game.event(game.document, 'mousemove', { movementX: 90, movementY: 0 }); game.step(.1);
  assert.ok(Math.abs(angle(game.yaw(), directed)) > .08, 'the player view can turn instead of staying fixed forward');
  game.key('KeyV'); game.key('KeyV', false); game.step(.5);
  assert.ok(game.camera.position.distanceTo(game.group.position) > 5, 'V returns to the authored scene angle');

  const seat = filmPosition('film_cypher_restaurant', 0, -11.1);
  Object.assign(game.state, { position: seat, rotation: Math.PI, isInMatrix: true, currentLocation: 'film_cypher_restaurant',
    currentAction: { type: 'idle', parameters: { seated: true, interlude: { kind: 'steak', phase: 'performing', elapsed: 8, role: 'smith' } }, startedAt: 0, duration: 1, progress: 0 } });
  const tablePosition = filmPosition('film_cypher_restaurant', 0, -13);
  for (const aspect of [16 / 9, .72]) {
    game.camera.aspect = aspect; game.camera.updateProjectionMatrix(); game.controls.possess(game.state); game.step(.5);
    const table = new THREE.Vector3(tablePosition.x, tablePosition.y + 2.6, tablePosition.z).project(game.camera);
    assert.ok(Math.abs(table.x) < .65 && Math.abs(table.y) < .72, 'the restaurant reverse angle keeps the physical table in frame');
    for (const z of [-11.1, -14.9]) {
      const actor = filmPosition('film_cypher_restaurant', 0, z);
      const face = new THREE.Vector3(actor.x, actor.y + 3, actor.z).project(game.camera);
      assert.ok(Math.abs(face.x) < .66 && Math.abs(face.y) < .72 && face.z > -1 && face.z < 1,
        `the restaurant two-shot must keep both seated faces readable at ${aspect}: ${face.toArray().join(',')}`);
    }
  }
  game.key('KeyV'); game.key('KeyV', false); game.step(.1);
  assert.ok(game.camera.position.y > tablePosition.y + 2.55, 'the seated Smith view clears the table and chair back');
});

test('the crew meal camera frames the long-table handoff and Neo’s tasting space in wide and portrait views', t => {
  const game = setup(t, -Math.PI / 2), center = FILM_SETS.film_neb_deck.center;
  t.mock.method(THREE.TextureLoader.prototype, 'load', () => new THREE.Texture());
  t.mock.method(game.document, 'createElement', () => ({ getContext: () => ({ fillRect() {}, strokeRect() {}, fillText() {},
    createImageData: (w: number, h: number) => ({ data: new Uint8ClampedArray(w * h * 4) }), putImageData() {},
    beginPath() {}, moveTo() {}, lineTo() {}, stroke() {} }) }));
  const stage = new THREE.Group(); stage.position.set(center.x, center.y - 1, center.z);
  const neb = new NebDeckRenderer(stage); t.after(() => neb.dispose());
  for (const aspect of [16 / 9, .72]) for (const [phase, elapsed] of [['performing', 1.2], ['accept_ready', 0], ['accepting', 3], ['accepting', 8.2], ['accepting', 10], ['accepting', 10.85]] as const) {
    const gesture: InterludeGesture = { kind: 'meal', phase, elapsed, role: 'neo', physicalMeal: true }, at = interludeRoot('meal', 'neo', gesture);
    Object.assign(game.state, { position: filmPosition('film_neb_deck', at.x, at.z), rotation: at.yaw, isInMatrix: false, currentLocation: 'film_neb_deck',
      currentAction: { type: 'idle', parameters: { seated: true, interlude: gesture }, startedAt: 0, duration: 1, progress: 0 } });
    const journey: FilmJourney = { version: 1, scene: 'm1_meal', actor: 'neo', step: 0, completed: [], enteredAt: 0,
      checkpoint: game.state.position, reflections: {}, lastText: '', interlude: gesture };
    game.camera.aspect = aspect; game.camera.updateProjectionMatrix(); game.controls.possess(game.state); game.step(.5);
    neb.update(journey, elapsed); stage.updateMatrixWorld(true); game.camera.updateMatrixWorld(true);
    const tasting = phase === 'accepting' && elapsed === 3;
    const points: [string, THREE.Vector3][] = tasting ? [
      ['Neo mouth', new THREE.Vector3(at.x + Math.sin(at.yaw) * .25, 3.15, at.z + Math.cos(at.yaw) * .25).add(stage.position)],
      ['Neo held bowl', new THREE.Vector3(.3, 2.3, .65).applyAxisAngle(new THREE.Vector3(0, 1, 0), at.yaw).add(new THREE.Vector3(at.x, 0, at.z)).add(stage.position)],
    ] : [
      ['served bowl', new THREE.Box3().setFromObject(stage.getObjectByName('neb-neo-protein-bowl')!).getCenter(new THREE.Vector3())],
      ...Object.keys(CREW_MEAL.seats).map((role): [string, THREE.Vector3] => {
        const root = interludeRoot('meal', role as keyof typeof CREW_MEAL.seats, gesture);
        return [role, new THREE.Vector3(root.x, 3.25 + (role === 'neo' ? crewMealPose(gesture).rise * 1.05 : 0), root.z).add(stage.position)];
      }),
    ];
    for (const [label, target] of points) {
      const point = target.clone().project(game.camera);
      assert.ok(Math.abs(point.x) < .84 && Math.abs(point.y) < .78 && point.z > -1 && point.z < 1,
        `${label} must remain readable at ${aspect}, ${phase}:${elapsed}: ${point.toArray().join(',')}`);
      const direction = target.clone().sub(game.camera.position);
      const hits = new THREE.Raycaster(game.camera.position, direction.clone().normalize(), 0, direction.length() - .4).intersectObject(stage, true)
        .filter(hit => { for (let object: THREE.Object3D | null = hit.object; object; object = object.parent) if (!object.visible) return false; return hit.object instanceof THREE.Mesh && hit.object.castShadow; });
      assert.equal(hits.length, 0, `the actual ship fittings must not obscure ${label}: ${hits.map(hit => hit.object.name).join(',')}`);
    }
  }
});

test('the Oracle consultation frames both speakers and V keeps a freely steerable player view', t => {
  const game = setup(t, ORACLE_VISIT.neo.yaw); const center = FILM_SETS.film_oracle_home.center;
  Object.assign(game.state, { position: filmPosition('film_oracle_home', ORACLE_VISIT.neo.x, ORACLE_VISIT.neo.z),
    rotation: ORACLE_VISIT.neo.yaw, currentLocation: 'film_oracle_home',
    currentAction: { type: 'idle', parameters: { oracleVisit: { phase: 'examining', elapsed: 3, role: 'neo' } }, startedAt: 0, duration: 1, progress: 0 } });
  game.controls.possess(game.state); game.step(.5);
  assert.equal(game.controls.performing, true, 'the consultation must lock ordinary movement while the examination plays');
  const neoFace = new THREE.Vector3(center.x + ORACLE_VISIT.neo.x, center.y + 3.03, center.z + ORACLE_VISIT.neo.z).project(game.camera);
  const oracleFace = new THREE.Vector3(center.x + ORACLE_VISIT.oracle.x, center.y + 3.03, center.z + ORACLE_VISIT.oracle.z).project(game.camera);
  for (const face of [neoFace, oracleFace]) assert.ok(Math.abs(face.x) < .88 && Math.abs(face.y) < .82 && face.z > -1 && face.z < 1,
    'the kitchen two-shot must keep both faces readable');
  const locked = game.group.position.clone(); game.key('KeyW'); game.step(.25); game.key('KeyW', false);
  assert.ok(game.group.position.distanceTo(locked) < .01, 'walking cannot pull Neo out of the examination');

  game.key('KeyV'); game.key('KeyV', false); game.step(.1);
  const eye = new THREE.Vector3(game.state.position.x, game.state.position.y + 2.99, game.state.position.z);
  assert.ok(game.camera.position.distanceTo(eye) < .06, 'V places the camera at Neo eyes');
  const initial = game.yaw(); game.event(game.canvas, 'mousedown', { button: 2 });
  game.event(game.document, 'mousemove', { movementX: 85, movementY: 0 }); game.step(.1);
  assert.ok(Math.abs(angle(game.yaw(), initial)) > .08, 'first-person consultation still allows looking around');
  game.state.currentAction = null; game.step(.1); assert.equal(game.controls.performing, false);
});

test('the Oracle farewell frames both speakers, supports V and returns to freely steered walking', t => {
  const game = setup(t, -Math.PI / 2), center = FILM_SETS.film_oracle_home.center;
  Object.assign(game.state, { position: filmPosition('film_oracle_home', -6.8, 10.8), rotation: -Math.PI / 2, currentLocation: 'film_oracle_home',
    currentAction: { type: 'idle', parameters: { oracleDeparture: { phase: 'talking', elapsed: 3, rise: 3.8, role: 'neo' } }, startedAt: 0, duration: 1, progress: 0 } });
  game.controls.possess(game.state);
  for (const aspect of [.6, 16 / 9]) {
    game.camera.aspect = aspect; game.step(1);
    assert.equal(game.controls.performing, true, 'the shoulder contact owns movement during the farewell');
    for (const x of [-6.8, -8.2]) {
      const face = new THREE.Vector3(center.x + x, center.y + 3.03, center.z + 10.8).project(game.camera);
      assert.ok(Math.abs(face.x) < .88 && Math.abs(face.y) < .82 && face.z > -1 && face.z < 1, 'both speakers must fit in the farewell shot');
    }
  }
  game.key('KeyV'); game.key('KeyV', false); game.step(.1);
  assert.ok(game.camera.position.distanceTo(new THREE.Vector3(game.state.position.x, game.state.position.y + 2.99, game.state.position.z)) < .06);
  game.document.pointerLockElement = game.canvas;
  const direction = game.camera.getWorldDirection(new THREE.Vector3()); game.event(game.document, 'mousemove', { movementX: 170, movementY: -50 }); game.step(.1);
  assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).distanceTo(direction) > .3, 'the farewell must leave first-person free look available');
  Object.assign(game.state.currentAction!.parameters.oracleDeparture as object, { phase: 'leaving', elapsed: 0 }); game.step(.1);
  assert.equal(game.controls.performing, false, 'carrying the bitten cookie must not freeze normal walking');
  const origin = game.group.position.clone(); game.key('KeyW'); game.step(.4); game.key('KeyW', false);
  assert.ok(game.group.position.distanceTo(origin) > .3, 'Neo must walk to the exit himself');
});

test('V during the Oracle vase incident uses Neo eyes and preserves mouse looking', t => {
  const game = setup(t, Math.PI);
  Object.assign(game.state, { position: filmPosition('film_oracle_home', 7, -14), rotation: Math.PI, currentLocation: 'film_oracle_home',
    currentAction: { type: 'idle', parameters: { vase: .8 }, startedAt: 0, duration: 1, progress: 0 } });
  game.controls.possess(game.state); game.controls.performing = true; game.step(.3);
  game.key('KeyV'); game.key('KeyV', false); game.step(.1);
  const eye = new THREE.Vector3(game.state.position.x, game.state.position.y + 2.99, game.state.position.z);
  assert.ok(game.camera.position.distanceTo(eye) < .06, 'the vase cinematic must release its fixed scene camera in first person');
  const before = game.camera.getWorldDirection(new THREE.Vector3());
  game.event(game.canvas, 'mousedown', { button: 2 }); game.event(game.document, 'mousemove', { movementX: 120, movementY: -25 }); game.step(.1);
  assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).distanceTo(before) > .15, 'Neo can choose where to look while the vase falls');
});

test('arrival hands back a clear third-person view toward the alley entrance', t => {
  const game = setup(t); game.state.currentLocation = 'film_extraction_car';
  const encounter = { phase: 'outside' as const, elapsed: 0, bugged: false, approach: { ...MEETING_CAR.approach, yaw: Math.PI } };
  const root = meetingRoot(encounter, 'neo');
  game.state.position = filmPosition('film_extraction_car', root.x, root.z); game.state.rotation = root.yaw;
  game.controls.possess(game.state); game.step(.5);
  assert.ok(game.camera.position.distanceTo(game.group.position) > 6, 'the parked car must not squeeze the camera against Neo');
  const doorway = filmPosition('film_extraction_car', 640, 29);
  const targetYaw = Math.atan2(doorway.x - game.state.position.x, doorway.z - game.state.position.z);
  assert.ok(Math.abs(angle(game.yaw(), targetYaw)) < .2, 'the entrance is ahead when control returns');
});

test('crossing a window synchronizes the exit heading and does not fall back to the phone camera between updates', t => {
  const game = setup(t, -Math.PI / 2);
  game.state.position = filmPosition('film_metacortex_floor', -25.25, -27.65); game.state.currentLocation = 'film_metacortex_floor';
  game.controls.possess(game.state); game.controls.performing = true; game.controls.phone = { phase: 'connected', elapsed: 11 };
  for (let frame = 0; frame < 64; frame++) {
    const elapsed = frame / 10; const pose = officeCrossingPose(elapsed);
    game.state.position = { ...filmPosition('film_metacortex_floor', pose.x, pose.z), y: 1 + pose.y }; game.state.rotation = pose.yaw;
    game.state.currentAction = { type: 'idle', parameters: { crossing: elapsed }, startedAt: 0, duration: 1, progress: 0 };
    game.step(.1);
    assert.ok(Math.abs(angle(game.sent.at(-1)!.yaw, pose.yaw)) < .001, 'stale pre-crossing aim must not overwrite the exit orientation');
  }
  game.state.currentLocation = 'film_office_ledge'; game.state.position = filmPosition('film_office_ledge', 0, -27); game.state.rotation = 0; game.state.currentAction = null;
  // Actor updates arrive more frequently than the journey snapshot.
  game.step(.1); assert.equal(game.controls.performing, false);
  game.step(.5);
  assert.ok(Math.abs(angle(game.yaw(), 0)) < .1);
  assert.ok(game.camera.position.distanceTo(game.group.position) < 14, 'the camera stays on the ledge, not at the parcel');
});

test('motorcycle throttle and steering are independent of the view, and opening a panel brakes', t => {
  const game = setup(t, Math.PI); game.controls.ride = newFreewayRide();
  game.key('KeyW'); game.key('KeyD'); game.step(.2);
  assert.deepEqual(game.sent.at(-1)!.drive, { throttle: 1, steer: 1, brake: false });
  game.key('KeyV'); game.document.pointerLockElement = game.canvas;
  game.event(game.document, 'mousemove', { movementX: 450, movementY: 0 }); game.step(.2);
  assert.deepEqual(game.sent.at(-1)!.drive, { throttle: 1, steer: 1, brake: false });
  assert.equal(game.controls.motion.riding, true); assert.equal(game.controls.motion.speed, 0, 'the rider must not run on the saddle');
  game.controls.setEnabled(false); game.step(.1);
  assert.deepEqual(game.sent.at(-1)!.drive, { throttle: 0, steer: 0, brake: true });
});

test('spoon focus is a held input and is released when a panel opens or the window loses focus', t => {
  const game = setup(t);
  game.key('KeyG'); game.step(.2); assert.equal(game.sent.at(-1)!.focus, true);
  game.key('KeyG', false); game.step(.1); assert.equal(game.sent.at(-1)!.focus, false);
  game.key('KeyG'); game.controls.setEnabled(false); game.step(.1); assert.equal(game.sent.at(-1)!.focus, false);
  game.controls.setEnabled(true); game.key('KeyG'); game.event(game.window, 'blur'); game.step(.1);
  assert.equal(game.sent.at(-1)!.focus, false);
});

test('sitting with Spoon Boy frames both faces and the handoff, and V follows seated eye height with free look', t => {
  const game = setup(t, SPOON_LESSON.neo.yaw), center = FILM_SETS.film_oracle_home.center;
  game.state.currentLocation = 'film_oracle_home'; game.state.position = filmPosition('film_oracle_home', SPOON_LESSON.neo.x, SPOON_LESSON.neo.z);
  game.controls.possess(game.state);
  const apply = (phase: SpoonLesson['phase'], elapsed: number) => {
    const gesture = { phase, elapsed, role: 'neo' };
    game.state.currentAction = { type: 'idle', parameters: { spoonLesson: gesture }, startedAt: 0, duration: 1, progress: 0 }; game.step(1);
    return spoonLessonSeat(gesture);
  };
  for (const aspect of [16 / 9, .72]) {
    game.camera.aspect = aspect;
    for (const [phase, elapsed] of [['sitting', 0], ['sitting', 4], ['receiving', 1.1], ['focus', 2], ['rising', 2.5]] as const) {
      const seated = apply(phase, elapsed);
      for (const point of [new THREE.Vector3(game.state.position.x, center.y + 2.99 - seated * 2.1, game.state.position.z),
        new THREE.Vector3(center.x - 9, center.y + .9, center.z + 8),
        new THREE.Vector3(center.x + SPOON_LESSON.contact.x, center.y - 1 + SPOON_LESSON.contact.y, center.z + SPOON_LESSON.contact.z)]) {
        const screen = point.project(game.camera);
        assert.ok(Math.abs(screen.x) < .82 && Math.abs(screen.y) < .82 && screen.z > -1 && screen.z < 1,
          `${aspect} ${phase} must frame both faces and the exchange: ${screen.toArray()}`);
      }
    }
  }
  apply('focus', 0); game.key('KeyV'); game.key('KeyV', false); game.step(.2);
  assert.ok(Math.abs(game.camera.position.y - center.y - .89) < .05, 'first-person eyes must descend with the seated body');
  const heading = game.camera.getWorldDirection(new THREE.Vector3());
  game.document.pointerLockElement = game.canvas; game.event(game.document, 'mousemove', { movementX: 200, movementY: -70 }); game.step(.2);
  assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).distanceTo(heading) > .3);
  game.key('KeyW'); game.step(.2); game.key('KeyW', false);
  assert.ok(game.group.position.distanceTo(new THREE.Vector3(game.state.position.x, game.state.position.y, game.state.position.z)) < .02,
    'free look must not let the body walk away during the exchange');
  game.state.currentAction = null; game.step(.2); assert.equal(game.controls.performing, false);
});

test('spoon inspection keeps a front-side view of the hand, while V returns to steerable eyes', t => {
  const game = setup(t, Math.PI);
  game.state.position = filmPosition('film_oracle_home', -7, 10); game.state.currentLocation = 'film_oracle_home';
  game.controls.possess(game.state); game.controls.spoon = .4;
  const spoon = new THREE.Group(); spoon.name = 'held-spoon'; spoon.position.set(-.55, 2.1, 1.05); game.group.children[0].add(spoon);
  game.document.pointerLockElement = game.canvas;
  for (const aspect of [16 / 9, .72]) {
    game.camera.aspect = aspect; game.step(1.5); game.group.updateMatrixWorld(true);
    const forward = new THREE.Vector3(0, 0, 1).applyQuaternion(game.group.children[0].getWorldQuaternion(new THREE.Quaternion()));
    assert.ok(game.camera.position.clone().sub(game.group.position).dot(forward) > 1,
      'the detail camera must stay in front of Neo, not behind the shoulder');
    for (const point of [spoon.localToWorld(new THREE.Vector3(.1, .55, 0)), game.group.localToWorld(new THREE.Vector3(0, 2.99, 0))]) {
      const screen = point.project(game.camera);
      assert.ok(Math.abs(screen.x) < .9 && Math.abs(screen.y) < .85 && screen.z > -1 && screen.z < 1,
        `the face and spoon must remain together in frame at ${aspect}: ${screen.toArray()}`);
    }
    game.event(game.document, 'mousemove', { movementX: 800, movementY: 0 }); game.step(.2);
  }
  game.key('KeyV'); game.key('KeyV', false); game.step(1);
  assert.ok(Math.hypot(game.camera.position.x - game.group.position.x, game.camera.position.z - game.group.position.z) < .35,
    'V must leave the spoon orbit and place the camera at Neo’s eyes');
  assert.ok(Math.abs(game.camera.position.y - game.group.position.y - 2.99) < .15);
  assert.ok(game.camera.fov > 65, 'first person restores a walking lens instead of retaining the 42 degree prop close-up');
  const direction = game.camera.getWorldDirection(new THREE.Vector3());
  game.event(game.document, 'mousemove', { movementX: 210, movementY: -70 }); game.step(.2);
  assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).distanceTo(direction) > .3, 'looking around remains available while holding the spoon');
});

test('the guided dojo attack turns toward a nearby sparring partner behind the current camera', t => {
  const game = setup(t);
  game.controls.targets = [{ x: game.state.position.x, y: game.state.position.y, z: game.state.position.z - 2 }];
  assert.equal(game.controls.triggerCombat('attack', true), true);
  assert.ok(Math.abs(angle(game.sent.at(-1)!.yaw, Math.PI)) < .01);
  game.step(1.6);
  assert.equal(game.controls.triggerCombat('attack', true), true);
  assert.equal(game.controls.motion.combo, 1, 'the readable dojo timing keeps the second guided strike as a straight punch');
  game.step(3.2);
  assert.equal(game.controls.triggerCombat('attack', true, 2), true);
  assert.equal(game.controls.motion.combo, 2, 'a saved lesson stage restores the correct kick animation after reconnecting');
  assert.deepEqual(game.actions, ['attack', 'attack', 'attack']);
});

test('the pod descent camera stays outside the drain instead of collapsing against an obsolete floor', t => {
  const game = setup(t, Math.PI); const position = filmPosition('film_power_plant_pods', 0, 2); position.y -= 9;
  Object.assign(game.state, { position, isInMatrix: false, currentLocation: 'film_power_plant_pods' });
  game.controls.possess(game.state); game.controls.performing = true; game.step(.5);
  assert.ok(game.camera.position.z > position.z + 8, 'the authored descent needs a clear follow distance below the tank floor');
  assert.ok(game.camera.position.y > position.y + 4);
  game.key('KeyW'); game.key('Space'); game.key('KeyF'); game.step(.5);
  assert.deepEqual(game.group.position.toArray(), [position.x, position.y, position.z]);
  assert.equal(game.actions.length, 0);
});

test('the recovery camera frames the medical bed and first person moves to Neo eyes instead of standing height', t => {
  const game = setup(t, Math.PI); const position = filmPosition('film_neb_deck', -7, -22);
  position.y += awakeningPose({ kind: 'recovery', elapsed: 0 }).y;
  Object.assign(game.state, { position, isInMatrix: false, currentLocation: 'film_neb_deck',
    currentAction: { type: 'idle', parameters: { filmPose: 'recover', recovery: 0 }, startedAt: 0, duration: 1, progress: 0 } });
  game.controls.possess(game.state); game.controls.performing = true; game.step(.5);
  assert.ok(game.camera.position.x > position.x + 2.5 && game.camera.position.x < position.x + 3.5, 'the third-person shot clears the needle rack at a readable angle');
  assert.ok(game.camera.position.y > position.y + 3.5);
  assert.ok(game.camera.position.z > position.z + 5, 'the opening shot looks diagonally across Neo instead of through the gantry support');
  game.key('KeyV'); game.key('KeyV', false); game.step(.1);
  assert.ok(Math.abs(game.camera.position.y - position.y - 1.7) < .05, 'lying first-person camera sits at Neo actual eye height');
  assert.ok(Math.abs(game.camera.position.z - position.z - 1.78) < .05, 'lying eyes sit at the actual head end of the bed after actor rotation');
  assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).y > .8, 'lying first person starts looking upward from the bed');
  game.key('KeyW'); game.key('Space'); game.key('KeyF'); game.step(.3);
  assert.deepEqual(game.group.position.toArray(), [position.x, position.y, position.z]);
  assert.equal(game.actions.length, 0);
});

test('lying recovery first person can look down at treatment without moving the patient or saved clock', t => {
  const game = setup(t, Math.PI), position = filmPosition('film_neb_deck', -7, -22);
  position.y += awakeningPose({ kind: 'recovery', elapsed: 4 }).y;
  Object.assign(game.state, { position, isInMatrix: false, currentLocation: 'film_neb_deck',
    currentAction: { type: 'idle', parameters: { filmPose: 'recover', recovery: 4 }, startedAt: 0, duration: 1, progress: 0 } });
  game.controls.possess(game.state); game.controls.performing = true; game.step(.2, .05, false);
  game.key('KeyV'); game.key('KeyV', false); game.step(.1, .05, false);
  const eye = game.camera.position.clone();
  assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).y > .8, 'the resting view starts looking up');
  game.document.pointerLockElement = game.canvas;
  game.event(game.document, 'mousemove', { movementX: 0, movementY: 900 }); game.step(.2, .05, false);
  assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).y < -.15, 'mouse look must reach the body instead of staying in a narrow ceiling cone');
  assert.ok(game.camera.position.distanceTo(eye) < .00001, 'looking down cannot leave the patient eye');
  assert.deepEqual(game.group.position.toArray(), [position.x, position.y, position.z]);
  assert.equal(game.state.currentAction!.parameters.recovery, 4);
  const head = new THREE.Group(); head.name = 'head'; head.position.set(0, 1.55, 1.78);
  head.userData.cameraEye = new THREE.Vector3(0, .13, .26); game.group.children[0].add(head);
  head.userData.patientEye = new THREE.Vector3(0, .13, .35);
  game.group.updateWorldMatrix(true, true); game.step(.1, .05, false);
  const actualEye = head.localToWorld(head.userData.patientEye.clone());
  assert.ok(game.camera.position.distanceTo(actualEye) < .00001, 'the delivered head anchor replaces the approximate eye height');
});

test('the recovery opening keeps Neo above subtitles and visible past the medical frame in both aspect ratios', t => {
  t.mock.method(THREE.TextureLoader.prototype, 'load', () => new THREE.Texture());
  const game = setup(t, Math.PI); const center = FILM_SETS.film_neb_deck.center;
  const root = new THREE.Group(); root.position.set(center.x, center.y - 1, center.z);
  const set = new NebDeckRenderer(root);
  const position = filmPosition('film_neb_deck', -7, -22);
  const pose = awakeningPose({ kind: 'recovery', elapsed: 0 }); position.y += pose.y;
  Object.assign(game.state, { position, isInMatrix: false, currentLocation: 'film_neb_deck',
    currentAction: { type: 'idle', parameters: { filmPose: 'recover', recovery: 0 }, startedAt: 0, duration: 1, progress: 0 } });
  try {
    for (const aspect of [16 / 9, 449 / 680]) {
      game.camera.aspect = aspect; game.camera.updateProjectionMatrix();
      game.controls.possess(game.state); game.controls.performing = true; game.step(.5); root.updateMatrixWorld(true);
      // Head, both shoulders and feet, in the lying body's local deck coordinates.
      for (const [x, y, z] of [[0, 2.5, 1.78], [-.48, 2.55, .9], [.48, 2.55, .9], [-.24, 2.45, -1.8], [.24, 2.45, -1.8]]) {
        const point = new THREE.Vector3(center.x - 7 + x, center.y - 1 + y + pose.y, center.z - 22 + z);
        const screen = point.clone().project(game.camera);
        assert.ok(Math.abs(screen.x) < .88 && screen.y > -.48 && screen.y < .65 && screen.z > -1 && screen.z < 1,
          `the body cannot be cropped or covered by the subtitles at ${aspect}: ${screen.toArray()}`);
        const sight = point.clone().sub(game.camera.position);
        const ray = new THREE.Raycaster(game.camera.position, sight.clone().normalize(), .01, sight.length() - .04);
        const obstruction = ray.intersectObject(root, true).find(hit => hit.object instanceof THREE.Mesh
          && !Array.isArray(hit.object.material) && !hit.object.material.transparent);
        assert.ok(!obstruction, `the ${aspect} medical camera looks through ${obstruction?.object.name || obstruction?.object.parent?.name}`);
      }
    }
    game.key('KeyV'); game.key('KeyV', false); game.step(.1);
    const forward = game.camera.getWorldDirection(new THREE.Vector3());
    const ceiling = new THREE.Raycaster(game.camera.position, forward, .01, 6).intersectObject(root, true);
    assert.equal(ceiling.length, 0, 'Neo must see through the treatment frame, not stare at an opaque overhead slab');
  } finally { set.dispose(); }
});

test('first person follows the cabin sit and turn, keeps free look and restores the same direction after reconnecting', t => {
  const game = setup(t, Math.PI); game.state.currentLocation = 'film_neb_deck'; game.state.isInMatrix = false;
  const apply = (elapsed: number) => {
    const pose = cabinBodyPose(elapsed);
    game.state.position = filmPosition('film_neb_deck', pose.x, pose.z); game.state.position.y += pose.y;
    game.state.rotation = pose.yaw;
    game.state.currentAction = { type: 'idle', parameters: { filmPose: 'cabin', recovery: pose.clock, cabin: { kind: 'wake', elapsed, role: 'neo' } }, startedAt: 0, duration: 1, progress: 0 };
  };
  apply(.8); game.controls.possess(game.state); game.controls.performing = true; game.key('KeyV'); game.key('KeyV', false); game.step(.2);
  for (const elapsed of [2.4, 2.8, 3.2, 6, 11.7]) {
    apply(elapsed); game.step(.2);
    const expected = new THREE.Vector3(Math.sin(game.state.rotation), 0, Math.cos(game.state.rotation));
    const direction = game.camera.getWorldDirection(new THREE.Vector3()); direction.y = 0;
    assert.ok(direction.normalize().dot(expected) > .99, `the gaze follows the body at ${elapsed}s`);
    assert.ok(game.camera.position.y > game.state.position.y + 2.9, 'sitting eye height must rise with the head');
  }
  game.document.pointerLockElement = game.canvas;
  game.event(game.document, 'mousemove', { movementX: 180, movementY: 0 }); game.step(.2);
  const direction = game.camera.getWorldDirection(new THREE.Vector3());
  assert.ok(direction.distanceTo(new THREE.Vector3(1, 0, 0)) > .2, 'the authored turn cannot erase player mouse input');
  game.step(.4); assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).distanceTo(direction) < .001);
  game.controls.possess(game.state); game.controls.performing = true; game.key('KeyV'); game.key('KeyV', false); game.step(.2);
  const resumed = game.camera.getWorldDirection(new THREE.Vector3()); resumed.y = 0;
  assert.ok(resumed.normalize().x > .99, 'resuming after the bed turn cannot rotate the view a second time');
});

test('the ordinary follow view stays below the real cabin roof while Neo walks through its pressure hatch', t => {
  t.mock.method(THREE.TextureLoader.prototype, 'load', () => new THREE.Texture());
  const game = setup(t, -1.5559414332800228), center = FILM_SETS.film_neb_deck.center;
  const root = new THREE.Group(); root.position.set(center.x, center.y - 1, center.z); const set = new NebDeckRenderer(root);
  game.state.currentLocation = 'film_neb_deck'; game.state.isInMatrix = false; game.state.currentAction = null;
  try {
    set.update({ scene: 'm1_cabin', step: 1, awakening: { kind: 'cabin', elapsed: 12, started: true } } as FilmJourney, 12); root.updateMatrixWorld(true);
    for (const aspect of [16 / 9, .65]) for (const x of [8.2, 6, 4.5, 2.5369683924991477]) {
      game.camera.aspect = aspect; game.camera.updateProjectionMatrix();
      game.state.position = filmPosition('film_neb_deck', x, -28.6887557689588);
      game.controls.possess(game.state); game.step(.5, 1 / 60, false);
      const chest = new THREE.Vector3(game.state.position.x, game.state.position.y + 2.1, game.state.position.z), sight = chest.clone().sub(game.camera.position);
      const hit = new THREE.Raycaster(game.camera.position, sight.clone().normalize(), .01, sight.length() - .1).intersectObject(root, true)
        .find(hit => hit.object instanceof THREE.Mesh && !Array.isArray(hit.object.material) && !hit.object.material.transparent);
      assert.ok(!hit, `the ${aspect} hatch exit view at ${x} is blocked by ${hit?.object.name || hit?.object.parent?.name}`);
    }
  } finally { set.dispose(); }
});

test('after recovery the ordinary follow camera cannot enter the medical equipment cabinet', t => {
  t.mock.method(THREE.TextureLoader.prototype, 'load', () => new THREE.Texture());
  const game = setup(t, Math.PI / 2); const center = FILM_SETS.film_neb_deck.center;
  game.state.position = filmPosition('film_neb_deck', -3.6, -22); game.state.isInMatrix = false; game.state.currentLocation = 'film_neb_deck';
  const root = new THREE.Group(); root.position.set(center.x, center.y - 1, center.z); const set = new NebDeckRenderer(root);
  try {
    set.update({ scene: 'm1_recovery', awakening: { kind: 'recovery', elapsed: 12, started: true } } as Parameters<NebDeckRenderer['update']>[0], 12);
    root.updateMatrixWorld(true);
    for (const aspect of [16 / 9, 449 / 680]) {
      game.camera.aspect = aspect; game.camera.updateProjectionMatrix(); game.controls.possess(game.state); game.step(.5);
      const chest = new THREE.Vector3(game.state.position.x, game.state.position.y + 2.1, game.state.position.z);
      const sight = chest.clone().sub(game.camera.position);
      const hit = new THREE.Raycaster(game.camera.position, sight.clone().normalize(), .01, sight.length() - .1).intersectObject(root, true)
        .find(hit => hit.object instanceof THREE.Mesh && !Array.isArray(hit.object.material) && !hit.object.material.transparent);
      assert.ok(!hit, `follow camera ${game.camera.position.clone().sub(new THREE.Vector3(center.x, center.y - 1, center.z)).toArray()} blocked by ${hit?.object.name || hit?.object.parent?.name} at ${hit?.object.position.toArray()}`);
    }
  } finally { set.dispose(); }
});

test('the cabin camera stays inside the room and frames Neo during the sit, turn and rise', t => {
  t.mock.method(THREE.TextureLoader.prototype, 'load', () => new THREE.Texture());
  const game = setup(t, Math.PI); const center = FILM_SETS.film_neb_deck.center;
  const root = new THREE.Group(); root.position.set(center.x, center.y - 1, center.z); const set = new NebDeckRenderer(root);
  game.state.currentLocation = 'film_neb_deck'; game.state.isInMatrix = false;
  try {
    for (const aspect of [16 / 9, 449 / 680]) {
      game.camera.aspect = aspect; game.camera.updateProjectionMatrix();
      for (const elapsed of [0, .8, 1.5, 2.4, 2.8, 3.2, 4, 5, 8, 10, 10.8, 11.3, 11.7]) {
        const body = cabinBodyPose(elapsed), pose = awakeningPose({ kind: 'cabin', elapsed });
        game.state.position = filmPosition('film_neb_deck', pose.x, pose.z); game.state.position.y += pose.y;
        game.state.rotation = body.yaw;
        game.state.currentAction = { type: 'idle', parameters: { filmPose: 'cabin', recovery: body.clock, cabin: { kind: 'wake', elapsed, role: 'neo' } }, startedAt: 0, duration: 1, progress: 0 };
        game.controls.possess(game.state); game.controls.performing = true; game.step(.5);
        set.update({ scene: 'm1_cabin', step: 0, awakening: { kind: 'cabin', elapsed, started: true } } as Parameters<NebDeckRenderer['update']>[0], elapsed);
        root.updateMatrixWorld(true);
        const guide = new THREE.Vector3(center.x + CABIN.morpheus.x, center.y + 2.9, center.z + CABIN.morpheus.z).project(game.camera);
        assert.ok(Math.abs(guide.x) < .88 && guide.y < .75 && guide.y > -.5, `Morpheus is cropped at ${elapsed}s / ${aspect}: ${guide.toArray()}`);
        for (const [x, y, z] of [[0, 1.5 + body.sit * 1.5, -1.7 * (1 - body.sit)], [-.3, 1.4 + body.sit, -.9 * (1 - body.sit)], [.3, 1.4 + body.sit, -.9 * (1 - body.sit)]]) {
          const point = new THREE.Vector3(x, y, z).applyAxisAngle(new THREE.Vector3(0, 1, 0), body.yaw)
            .add(new THREE.Vector3(game.state.position.x, game.state.position.y, game.state.position.z));
          const screen = point.clone().project(game.camera);
          assert.ok(Math.abs(screen.x) < .85 && screen.y > -.5 && screen.y < .75, `body crop at ${elapsed}s / ${aspect}`);
          const sight = point.sub(game.camera.position);
          const hit = new THREE.Raycaster(game.camera.position, sight.clone().normalize(), .01, sight.length() - .1).intersectObject(root, true)
            .find(hit => /neb-cabin-(wall|door|ceiling|locker)/.test(hit.object.name));
          assert.ok(!hit, `${hit?.object.name} blocks Neo at ${elapsed}s / ${aspect}`);
        }
      }
    }
  } finally { set.dispose(); }
});

test('the Construct keeps movement locked when inspection hands off directly to the television', t => {
  const game = setup(t, Math.PI); game.state.currentLocation = 'film_white_construct';
  game.state.position = filmPosition('film_white_construct', 6.35, -4.75);
  game.state.currentAction = { type: 'idle', parameters: { construct: { phase: 'image', elapsed: 5, role: 'neo' } }, startedAt: 0, duration: 1, progress: 0 };
  game.controls.possess(game.state); game.step(.1); assert.equal(game.controls.performing, true);
  game.state.currentAction.parameters = { filmPose: 'construct', seated: false, reveal: { kind: 'construct', elapsed: 1, role: 'neo' } };
  game.controls.update(1 / 60, game.state, game.group, true);
  assert.equal(game.controls.performing, true, 'clearing the arrival gesture cannot unlock the television performance');
});

test('training frames Neo, Tank and the console in wide and narrow views throughout connection and upload', t => {
  t.mock.method(THREE.TextureLoader.prototype, 'load', () => new THREE.Texture());
  const game = setup(t), center = FILM_SETS.film_neb_deck.center;
  const stage = new THREE.Group(); stage.position.set(center.x, center.y - 1, center.z);
  const deck = new NebDeckRenderer(stage); stage.updateMatrixWorld(true); t.after(() => deck.dispose());
  game.state.currentLocation = 'film_neb_deck'; game.state.isInMatrix = false;
  for (const aspect of [16 / 9, 449 / 680]) {
    game.camera.aspect = aspect;
    for (const [phase, elapsed] of [['connecting', 1], ['connecting', 4], ['connecting', 9], ['ready', 0], ['ready', 5]] as const) {
      const gesture: DownloadSetup = { phase, elapsed, progress: CABIN_ROUTE_LENGTH, approach: CABIN.approach };
      const neo = downloadRoot(gesture, 'neo'), tank = downloadRoot(gesture, 'tank');
      game.state.position = filmPosition('film_neb_deck', neo.x, neo.z); game.state.position.y += neo.y; game.state.rotation = neo.yaw;
      game.state.currentAction = { type: 'idle', parameters: phase === 'connecting'
        ? { download: { ...gesture, role: 'neo' }, cabin: { kind: 'core', elapsed, role: 'neo' }, filmPose: 'core' }
        : { training: { kind: 'download', elapsed, role: 'neo' }, seated: true }, startedAt: 0, duration: 1, progress: 0 };
      game.controls.possess(game.state); game.step(1);
      const targets = [[neo.x, elapsed < 1.8 && phase === 'connecting' ? 4 : 3.55, neo.z], [tank.x, 4.1, tank.z]];
      if (phase === 'ready') targets.push([DOWNLOAD_OPERATOR.x, 3.7, -10.2]);
      for (const [x, y, z] of targets) {
        const screen = new THREE.Vector3(center.x + x, center.y - 1 + y, center.z + z).project(game.camera);
        assert.ok(Math.abs(screen.x) < .9 && screen.y > -.55 && screen.y < .85 && screen.z > -1 && screen.z < 1,
          `training crop ${phase}/${elapsed}s at ${aspect}: ${screen.toArray()}`);
      }
      if (phase === 'ready') for (const x of [6.1, 6.4, 6.7]) for (const y of [3.25, 3.45, 3.65]) for (const z of [-5.2, -5, -4.8]) {
        const point = new THREE.Vector3(center.x + x, center.y - 1 + y, center.z + z), sight = point.sub(game.camera.position);
        const hit = new THREE.Raycaster(game.camera.position, sight.clone().normalize(), .01, sight.length() - .1).intersectObject(stage, true)
          .find(hit => /neb-core-chair-neo-cable/.test(hit.object.name));
        assert.ok(!hit, `${hit?.object.name} crosses Neo's face at ${aspect}`);
      }
      if (phase === 'ready') for (const y of [3.8, 4.1, 4.4]) {
        const sight = new THREE.Vector3(center.x + tank.x, center.y - 1 + y, center.z + tank.z).sub(game.camera.position);
        const hit = new THREE.Raycaster(game.camera.position, sight.clone().normalize(), .01, sight.length() - .1).intersectObject(stage, true)
          .find(hit => hit.object.parent?.name === 'neb-core-monitor');
        assert.ok(!hit, `the old core monitors hide Tank at ${aspect}`);
      }
    }
  }
});

test('the truth aftermath frames the unplugging and bedside conversation without cabin walls in the sightline', t => {
  t.mock.method(THREE.TextureLoader.prototype, 'load', () => new THREE.Texture());
  const game = setup(t, Math.PI), center = FILM_SETS.film_neb_deck.center;
  const stage = new THREE.Group(); stage.position.set(center.x, center.y - 1, center.z); const deck = new NebDeckRenderer(stage);
  game.state.currentLocation = 'film_neb_deck'; game.state.isInMatrix = false;
  try {
    for (const aspect of [16 / 9, 449 / 680]) {
      game.camera.aspect = aspect;
      for (const [phase, elapsed] of [['unplug', 1], ['unplug', 5.5], ['unplug', 11], ['rest', 8], ['question', 0]] as const) {
        const truth: TruthGesture = { phase, elapsed, role: 'neo' }, body = truthRoot(truth, 'neo'), resting = phase !== 'unplug';
        game.state.position = filmPosition('film_neb_deck', body.x, body.z); game.state.position.y += body.y;
        game.state.rotation = body.yaw;
        game.state.currentAction = { type: 'idle', parameters: { truth, filmPose: resting ? 'cabin' : undefined, recovery: resting ? 0 : undefined }, startedAt: 0, duration: 1, progress: 0 };
        game.controls.possess(game.state); game.step(1);
        deck.update({ scene: 'm1_truth_return', truthRecovery: truth } as Parameters<NebDeckRenderer['update']>[0], elapsed); stage.updateMatrixWorld(true);
        const neo = resting ? new THREE.Vector3(12, 1.65, -32.2) : new THREE.Vector3(body.x, elapsed >= 10.8 ? 1.2 : elapsed >= 5.5 ? 3.2 : 2.4, body.z);
        const partner = resting ? new THREE.Vector3(TRUTH_BEDSIDE.x, 2.7, TRUTH_BEDSIDE.z) : new THREE.Vector3(CABIN.connector.x, 3.2, CABIN.connector.z);
        for (const point of [neo, partner]) {
          point.add(new THREE.Vector3(center.x, center.y - 1, center.z));
          const screen = point.clone().project(game.camera);
          assert.ok(Math.abs(screen.x) < .9 && screen.y > -.65 && screen.y < .8 && screen.z > -1 && screen.z < 1, `truth crop at ${phase}/${elapsed}s / ${aspect}: ${screen.toArray()}`);
          const sight = point.sub(game.camera.position);
          const hit = new THREE.Raycaster(game.camera.position, sight.clone().normalize(), .01, sight.length() - .1).intersectObject(stage, true)
            .find(hit => /neb-cabin-(wall|door|ceiling|locker)/.test(hit.object.name));
          assert.ok(!hit, `${hit?.object.name} blocks the truth conversation at ${phase}/${elapsed}s / ${aspect}`);
        }
      }
    }
  } finally { deck.dispose(); }
});

for (const firstPerson of [false, true]) test(`leaving the training bed carries the authored turn into ${firstPerson ? 'first' : 'third'}-person walking`, t => {
    const game = setup(t, Math.PI), wake = { phase: 'greeting' as const, elapsed: 0, progress: 0, role: 'neo' as const };
    const start = downloadRoot(wake, 'neo');
    Object.assign(game.state, { currentLocation: 'film_neb_deck', isInMatrix: false, rotation: start.yaw,
      position: { ...filmPosition('film_neb_deck', start.x, start.z), y: FILM_SETS.film_neb_deck.center.y + start.y },
      currentAction: { type: 'idle', parameters: { download: wake, recovery: 0, cabin: { kind: 'wake', elapsed: 0, role: 'neo' } }, startedAt: 0, duration: 1, progress: 0 } });
    game.controls.possess(game.state); if (firstPerson) { game.key('KeyV'); game.key('KeyV', false); }
    game.step(.1); game.document.pointerLockElement = game.canvas;
    const beforeLook = game.sent.at(-1)?.yaw;
    game.event(game.document, 'mousemove', { movementX: 100, movementY: 0 }); game.step(.1);
    const afterLook = game.sent.at(-1)?.yaw;
    const finish = downloadRoot({ phase: 'waking', elapsed: 12, progress: 0 }, 'neo');
    game.state.position = filmPosition('film_neb_deck', finish.x, finish.z); game.state.rotation = 0; game.state.currentAction = null;
    game.step(.1); game.key('KeyW'); game.step(.2);
    const input = game.sent.at(-1)!; game.key('KeyW', false);
    const expected = finish.yaw - (firstPerson ? .28 : 0);
    assert.ok(input.x * Math.sin(expected) + input.z * Math.cos(expected) > .99,
      `W must follow the released body turn: ${JSON.stringify({ firstPerson, input, expected, beforeLook, afterLook, documentMatches: globalThis.document === game.document })}`);
    assert.ok(Math.cos(input.yaw - expected) > .999, 'the handoff keeps the existing mouse look offset');
});

test('first-person rest follows the cabin head end, retains free look and releases movement for training', t => {
  const game = setup(t, Math.PI), truth: TruthGesture = { phase: 'rest', elapsed: 8, role: 'neo' }, body = truthRoot(truth, 'neo');
  game.state.currentLocation = 'film_neb_deck'; game.state.isInMatrix = false;
  game.state.position = filmPosition('film_neb_deck', body.x, body.z); game.state.position.y += body.y; game.state.rotation = body.yaw;
  game.state.currentAction = { type: 'idle', parameters: { truth, filmPose: 'cabin', recovery: 0 }, startedAt: 0, duration: 1, progress: 0 };
  game.controls.possess(game.state); game.key('KeyV'); game.key('KeyV', false); game.step(.3);
  const eye = new THREE.Vector3(0, 1.7, -1.78).applyAxisAngle(new THREE.Vector3(0, 1, 0), body.yaw)
    .add(new THREE.Vector3(game.state.position.x, game.state.position.y, game.state.position.z));
  assert.ok(game.camera.position.distanceTo(eye) < .05, 'the eye must be at the head end of the rotated bed');
  game.document.pointerLockElement = game.canvas; const before = game.camera.getWorldDirection(new THREE.Vector3());
  game.event(game.document, 'mousemove', { movementX: 180, movementY: 60 }); game.step(.2);
  assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).distanceTo(before) > .08, 'bedside first person still permits free look');
  game.state.currentAction = null; game.step(.2); assert.equal(game.controls.performing, false);
  game.key('KeyW'); game.step(.2); assert.ok(game.group.position.distanceTo(new THREE.Vector3(game.state.position.x, game.state.position.y, game.state.position.z)) > .1);
});

test('first person turns with Neo through unplugging and uses the animated head while retaining the mouse offset', t => {
  const game = setup(t, -Math.PI / 2), truth: TruthGesture = { phase: 'unplug', elapsed: 6, role: 'neo' };
  game.state.currentLocation = 'film_neb_deck'; game.state.isInMatrix = false;
  game.state.currentAction = { type: 'idle', parameters: { truth }, startedAt: 0, duration: 1, progress: 0 };
  game.controls.possess(game.state); game.key('KeyV'); game.key('KeyV', false); game.step(.3);
  game.document.pointerLockElement = game.canvas; game.event(game.document, 'mousemove', { movementX: 100, movementY: 0 }); game.step(.2);
  const before = game.camera.getWorldDirection(new THREE.Vector3());
  truth.elapsed = 8.1; game.state.rotation += .35; game.step(.3);
  const expected = before.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), .35); expected.y = 0;
  const after = game.camera.getWorldDirection(new THREE.Vector3()); after.y = 0;
  assert.ok(after.normalize().dot(expected.normalize()) > .999, 'the authored turn adds to, rather than erases or ignores, the player gaze');
  const head = new THREE.Bone(); head.name = 'head'; head.position.set(.1, .85, .9); game.group.children[0].add(head);
  truth.elapsed = 11; game.step(.1);
  assert.ok(game.camera.position.distanceTo(head.localToWorld(new THREE.Vector3(0, .18, .17))) < .001, 'kneeling first person follows the rendered head, not a standing-height estimate');
});

test('the Construct and truth aftermath use the registered body eye while keeping free look', t => {
  const game = setup(t, Math.PI);
  Object.assign(game.state, { position: filmPosition('film_white_construct', 6.95, 5), rotation: Math.PI,
    isInMatrix: true, currentLocation: 'film_white_construct' });
  const head = new THREE.Bone(); head.name = 'head'; head.position.set(0, 3.6, .1);
  head.userData.cameraEye = new THREE.Vector3(0, .12, .2);
  head.userData.patientEye = new THREE.Vector3(0, .12, .42); game.group.children[0].add(head);
  const marker = head.userData.patientEye.clone();
  for (const gesture of [{ construct: { phase: 'image', elapsed: 2, role: 'neo' } },
    { reveal: { kind: 'construct', elapsed: 3, role: 'neo', started: true } },
    { cabin: { kind: 'core', elapsed: 4, role: 'neo' }, download: { phase: 'connecting', elapsed: 4, progress: 0, role: 'neo' } },
    { training: { kind: 'download', elapsed: 4, role: 'neo' } },
    ...(['ready', 'exit', 'unplug', 'rest', 'question'] as const).map(phase => ({ truth: { phase, elapsed: 8, role: 'neo' } }))]) {
    game.state.currentAction = { type: 'idle', parameters: gesture, startedAt: 0, duration: 1e9, progress: 0 };
    game.controls.possess(game.state); game.key('KeyV'); game.key('KeyV', false); game.step(.1, .1, false);
    assert.equal(game.controls.firstPerson, true, 'possession resets the view; exercise the camera after a real V switch');
    const eye = head.localToWorld(marker.clone());
    assert.ok(game.camera.position.distanceTo(eye) < 1e-6, 'the fallback body-origin camera can sit inside the collar instead of at the delivered eyes');
    const direction = game.camera.getWorldDirection(new THREE.Vector3()); game.document.pointerLockElement = game.canvas;
    game.event(game.document, 'mousemove', { movementX: 100, movementY: 140 }); game.step(.1, .1, false);
    assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).distanceTo(direction) > .2, 'the body eye cannot lock the player gaze');
    assert.deepEqual(head.userData.patientEye.toArray(), marker.toArray(), 'camera transforms cannot mutate the reusable eye marker');
    game.event(game.document, 'mousemove', { movementX: -100, movementY: -140 }); game.step(.1, .1, false);
    if ('truth' in gesture && ['rest', 'question'].includes(gesture.truth.phase)) {
      game.event(game.document, 'mousemove', { movementX: 0, movementY: 1050 }); game.step(.1, .1, false);
      assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).y < -.5, 'Neo must be able to look down at his body from the bed');
      game.event(game.document, 'mousemove', { movementX: 0, movementY: -1050 }); game.step(.1, .1, false);
    }
  }
});

test('the ruined lesson frames its seated guide above the subtitle area before surveying the skyline', t => {
  const game = setup(t, Math.PI), center = FILM_SETS.film_real_desert.center;
  for (const aspect of [16 / 9, 4 / 3]) for (const elapsed of [0, 1.8, 3.8]) {
    game.camera.aspect = aspect; game.camera.updateProjectionMatrix();
    Object.assign(game.state, { position: filmPosition('film_real_desert', 1.8, -28), rotation: Math.PI, isInMatrix: false, currentLocation: 'film_real_desert',
      currentAction: { type: 'idle', parameters: { filmPose: 'desert', reveal: { kind: 'desert', elapsed, role: 'neo' } }, startedAt: 0, duration: 1, progress: 0 } });
    game.controls.possess(game.state); game.controls.performing = true; game.step(.5); game.camera.updateMatrixWorld(true);
    const face = new THREE.Vector3(center.x - 3.2, center.y - 1 + 2.7, center.z - 26.8).project(game.camera);
    assert.ok(face.y > -.35 && face.y < .65 && Math.abs(face.x) < .8, `the seated guide falls behind HUD or off-screen at ${elapsed}s / ${aspect}: ${face.toArray()}`);
  }
});

test('the Construct and desert reveals use authored wide shots while first person remains at Neo eyes', t => {
  const game = setup(t, Math.PI); const construct = filmPosition('film_white_construct', 6.35, -4.75);
  Object.assign(game.state, { position: construct, rotation: Math.PI, isInMatrix: true, currentLocation: 'film_white_construct',
    currentAction: { type: 'idle', parameters: { filmPose: 'construct', seated: false, reveal: { kind: 'construct', elapsed: 0, role: 'neo' } }, startedAt: 0, duration: 1, progress: 0 } });
  game.controls.possess(game.state); game.controls.performing = true; game.step(.5);
  const constructCenter = FILM_SETS.film_white_construct.center;
  assert.ok(game.camera.position.x > constructCenter.x + 10, 'the waiting two-shot starts beside the chairs instead of hiding both actors behind their backs');
  assert.ok(Math.abs(game.camera.getWorldDirection(new THREE.Vector3()).z) < .4, 'the waiting shot sees both actors beside the armchairs');
  assert.ok(game.camera.position.z < constructCenter.z - 8 && game.camera.position.z > constructCenter.z - 12, 'the side angle keeps the television and seated actors in the same shot');
  game.key('KeyV'); game.key('KeyV', false); game.step(.1);
  assert.ok(Math.abs(game.camera.position.y - construct.y - 3.02) < .05, 'first person remains at standing Neo’s eye height');
  assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).z < -.8, 'Neo initially faces the television');
  game.key('KeyW'); game.key('Space'); game.key('KeyF'); game.step(.3);
  assert.deepEqual(game.group.position.toArray(), [construct.x, construct.y, construct.z]); assert.equal(game.actions.length, 0);
  game.key('KeyV'); game.key('KeyV', false);
  (game.state.currentAction!.parameters.reveal as { elapsed: number }).elapsed = 10.8;
  game.controls.possess(game.state); game.step(1.5);
  assert.ok(Math.abs(game.camera.position.x - constructCenter.x) < 1.5
    && game.camera.position.z < constructCenter.z - 10,
  'the final Construct shot pushes into the television instead of turning back toward the chairs');
  assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).z < -.8, 'the camera enters the televised ruined world');

  const desert = filmPosition('film_real_desert', 1.8, -28); Object.assign(game.state, { position: desert, rotation: Math.PI, isInMatrix: false, currentLocation: 'film_real_desert',
    currentAction: { type: 'idle', parameters: { filmPose: 'desert', reveal: { kind: 'desert', elapsed: 6, role: 'neo' } }, startedAt: 0, duration: 1, progress: 0 } });
  game.controls.firstPerson = false; game.controls.performing = true; game.controls.possess(game.state); game.step(.5);
  const desertCenter = FILM_SETS.film_real_desert.center;
  assert.ok(game.camera.position.x > desertCenter.x + 8 && game.camera.position.y > desertCenter.y + 5, 'the ruined skyline starts in a readable wide shot');
  assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).z < -.7, 'the wide shot looks toward the harvesting towers');
});

test('Lafayette close follow keeps the lens in the room and the route visible beside Neo', t => {
  const game = setup(t), center = FILM_SETS.film_lafayette.center;
  t.mock.method(THREE.TextureLoader.prototype, 'load', () => new THREE.Texture());
  game.document.createElement = () => ({ getContext: () => ({ fillRect() {}, strokeRect() {}, fillText() {}, beginPath() {}, closePath() {}, moveTo() {}, lineTo() {}, stroke() {}, fill() {} }) });
  Object.assign(game.state, { position: filmPosition('film_lafayette', -11, -9.73), currentLocation: 'film_lafayette' });
  const renderer = new FilmSetRenderer(new THREE.Scene());
  renderer.update(game.state, undefined, 0); renderer.root.updateMatrixWorld(true);
  try { for (const aspect of [16 / 9, .65]) for (const [x, z, yaw] of [[-11, -9.73, 0], [-11, -13.3, Math.PI]] as const) {
    game.camera.aspect = aspect; game.camera.updateProjectionMatrix();
    Object.assign(game.state, { position: filmPosition('film_lafayette', x, z), rotation: yaw, currentLocation: 'film_lafayette' });
    game.controls.possess(game.state); game.step(.6, 1 / 60, false);
    const eye = new THREE.Vector3(center.x + x, game.state.position.y + 3.1, center.z + z);
    const sight = game.camera.position.clone().sub(eye);
    const obstruction = new THREE.Raycaster(eye, sight.clone().normalize(), .01, sight.length() + .12).intersectObject(renderer.root, true).find(hit => {
      for (let object: THREE.Object3D | null = hit.object; object; object = object.parent) if (!object.visible) return false;
      const mesh = hit.object as THREE.Mesh;
      return mesh.castShadow && !Array.isArray(mesh.material) && !mesh.material.transparent;
    });
    assert.ok(!obstruction, `the minimum follow distance cannot put a rendered partition between Neo and the lens: ${aspect}/${x}/${z}/${yaw}, hit=${obstruction?.point.toArray()}`);
    const ahead = new THREE.Vector3(center.x + x + Math.sin(yaw) * 6, game.state.position.y + .8, center.z + z + Math.cos(yaw) * 6).project(game.camera);
    assert.ok(Math.abs(ahead.x) < .95 && Math.abs(ahead.y) < .95 && ahead.z > -1 && ahead.z < 1, `the nearby walking surface must stay in view: ${aspect}/${x}/${z}/${yaw}, ahead=${ahead.toArray()}`);
    const head = new THREE.Vector3(center.x + x, game.state.position.y + 3.1, center.z + z).project(game.camera);
    assert.ok(Math.abs(head.x) > .55 || Math.abs(head.y) > .65, `a compressed view must leave the central route clear of Neo’s head: ${aspect}/${x}/${z}/${yaw}, head=${head.toArray()}`);
  } } finally { renderer.dispose(); }
});

for (const view of ['third-person', 'first-person']) for (const [key, turn] of [['KeyA', Math.PI / 2], ['KeyD', -Math.PI / 2], ['KeyS', Math.PI]] as const) {
  test(`${view} fresh ${key} between render frames uses the followed view`, t => {
    const game = setup(t); if (view === 'first-person') game.key('KeyV');
    game.key(key); game.step(2);
    const expected = game.yaw() + turn;
    game.key(key, false); game.key(key); game.step(.1);
    const input = game.sent.at(-1)!;
    assert.ok(Math.abs(angle(Math.atan2(input.x, input.z), expected)) < .001,
      'a released and pressed direction must rebase even when no neutral render frame occurs');
  });
}

for (const view of ['third-person', 'first-person']) for (const dt of [1 / 30, 1 / 60]) {
  test(`${view} wall sliding keeps the intended walking view at ${Math.round(1 / dt)} fps`, t => {
    const heading = -2.7, game = setup(t, heading), center = FILM_SETS.film_lafayette.center;
    Object.assign(game.state, { position: filmPosition('film_lafayette', -9.15, -9.73), currentLocation: 'film_lafayette' });
    game.controls.possess(game.state); if (view === 'first-person') { game.key('KeyV'); game.key('KeyV', false); }
    game.step(.1, dt); game.key('KeyW'); game.step(1.5, dt);
    assert.ok(game.group.position.x < center.x - 11, 'the actual partition must permit sliding along its face');
    assert.ok(game.group.position.z > center.z - 9.8, 'the same partition must block the forward component');
    assert.ok(Math.abs(angle(game.yaw(), heading)) < .03, 'the collision tangent must not turn the player view');
    assert.ok(Math.abs(angle(game.group.children[0].rotation.y, heading)) < .03, 'the body keeps trying to walk in the requested direction');
    game.key('KeyW', false); game.step(.5, dt); game.key('KeyW'); game.step(.25, dt);
    const input = game.sent.at(-1)!;
    assert.ok(Math.abs(angle(Math.atan2(input.x, input.z), heading)) < .03, 'pressing W again cannot inherit a collision-induced turn');
  });
}

test('Lafayette follow keeps the eased lens clear while turning inside the actual tracking doorway', t => {
  const game = setup(t), center = FILM_SETS.film_lafayette.center;
  t.mock.method(THREE.TextureLoader.prototype, 'load', () => new THREE.Texture());
  game.document.createElement = () => ({ getContext: () => ({ fillRect() {}, strokeRect() {}, fillText() {}, beginPath() {}, closePath() {}, moveTo() {}, lineTo() {}, stroke() {}, fill() {} }) });
  Object.assign(game.state, { position: filmPosition('film_lafayette', -6, -11.5), currentLocation: 'film_lafayette' });
  const renderer = new FilmSetRenderer(new THREE.Scene());
  renderer.update(game.state, undefined, 0); renderer.root.updateMatrixWorld(true);
  try { for (const aspect of [16 / 9, .65]) for (const yaw of [0, Math.PI]) {
    game.camera.aspect = aspect; game.camera.updateProjectionMatrix(); game.state.rotation = yaw;
    game.controls.possess(game.state); game.step(.5, 1 / 60, false);
    game.event(game.canvas, 'mousedown', { button: 2 });
    for (let frame = 0; frame < 60; frame++) {
      game.event(game.document, 'mousemove', { movementX: -(Math.PI / 2) / (.0028 * 60), movementY: 0 });
      game.step(1 / 60, 1 / 60, false); game.camera.updateMatrixWorld(true);
      const head = new THREE.Vector3(center.x - 6, game.state.position.y + 3.1, center.z - 11.5);
      for (const corner of [[0, 0], [-1, -1], [-1, 1], [1, -1], [1, 1]]) {
        const centerRay = corner[0] === 0 && corner[1] === 0;
        const origin = centerRay ? head : game.camera.position.clone();
        const lens = centerRay ? game.camera.position.clone() : new THREE.Vector3(corner[0], corner[1], -1).unproject(game.camera), sight = lens.sub(origin);
        const obstruction = new THREE.Raycaster(origin, sight.clone().normalize(), .01, sight.length() + .05).intersectObject(renderer.root, true).find(hit => {
          for (let object: THREE.Object3D | null = hit.object; object; object = object.parent) if (!object.visible) return false;
          const mesh = hit.object as THREE.Mesh;
          return mesh.castShadow && !Array.isArray(mesh.material) && !mesh.material.transparent;
        });
        assert.ok(!obstruction, `eased lens crosses visible scenery at ${aspect}/${yaw}, frame=${frame}, corner=${corner}, camera=${game.camera.position.toArray()}, hit=${obstruction?.point.toArray()}`);
      }
    }
    game.event(game.window, 'mouseup');
  } } finally { renderer.dispose(); }
});

for (const view of ['third-person', 'first-person']) for (const [key, heading] of [['KeyD', -Math.PI / 2], ['KeyA', Math.PI / 2], ['KeyS', Math.PI]] as const) {
  test(`${view} camera follows ${key} without steering a held direction into circles`, t => {
    const game = setup(t); if (view === 'first-person') game.key('KeyV'); game.key(key);
    game.step(.1);
    assert.ok(Math.abs(angle(game.yaw(), 0)) < Math.abs(heading) / 4, 'camera turns smoothly instead of snapping');
    game.step(1.9);
    assert.ok(Math.abs(angle(game.yaw(), heading)) < .08, 'camera aligns with the movement direction');
    for (const input of game.sent.filter(input => Math.hypot(input.x, input.z) > .1)) {
      assert.ok(Math.abs(angle(Math.atan2(input.x, input.z), heading)) < .001, 'automatic camera movement must not change the movement sent to the server');
    }
    game.key(key, true, true); game.step(.5);
    assert.ok(Math.abs(angle(game.yaw(), heading)) < .08, 'key repeat does not rebase movement');
    game.key(key, false); game.step(.5);
    game.key('KeyW'); game.step(.5);
    const input = game.sent.at(-1)!;
    assert.ok(Math.abs(angle(Math.atan2(input.x, input.z), heading)) < .08, 'the next movement starts relative to the new view');
  });
}

for (const view of ['third-person', 'first-person']) for (const dt of [1 / 30, 1 / 60]) {
  test(`${view} diagonal follow crosses the angle seam by the short route at ${Math.round(1 / dt)} fps`, t => {
    const game = setup(t, Math.PI - .1); if (view === 'first-person') game.key('KeyV'); game.key('KeyW'); game.key('KeyA');
    const heading = Math.PI - .1 + Math.PI / 4;
    let previous = game.yaw(); let totalTurn = 0;
    for (let i = 0; i < 2 / dt; i++) {
      game.step(dt, dt); const next = game.yaw(); totalTurn += Math.abs(angle(next, previous)); previous = next;
    }
    assert.ok(Math.abs(angle(game.yaw(), heading)) < .08);
    assert.ok(totalTurn < 1.1, 'no full spin at the -PI/PI boundary');
  });
}

for (const view of ['third-person', 'first-person']) test(`${view} manual look has priority, then follow resumes while walking and leaves an idle view alone`, t => {
  const game = setup(t); if (view === 'first-person') game.key('KeyV'); game.key('KeyD'); game.step(1);
  game.event(game.canvas, 'mousedown', { button: 2 });
  const beforeLook = game.yaw();
  game.event(game.document, 'mousemove', { movementX: 180, movementY: 0 });
  game.step(1.5);
  assert.ok(Math.abs(angle(game.yaw(), beforeLook - 180 * .0028)) < .08, 'holding right mouse prevents auto-centering');
  game.event(game.window, 'mouseup'); game.step(.5);
  assert.ok(Math.abs(angle(game.yaw(), beforeLook - 180 * .0028)) < .08, 'release leaves time to finish looking around');
  game.step(1);
  assert.ok(Math.abs(angle(game.yaw(), -Math.PI / 2)) < .08, 'follow resumes after releasing the view');
  game.key('KeyD', false); game.step(.5);
  game.document.pointerLockElement = game.canvas;
  game.event(game.document, 'mousemove', { movementX: -150, movementY: 0 });
  game.step(.5); const idleView = game.yaw(); game.step(2);
  assert.ok(Math.abs(angle(game.yaw(), idleView)) < .01, 'standing still preserves free look');
});

test('V switches perspective mid-turn without redirecting a held movement key', t => {
  const game = setup(t); game.key('KeyD'); game.step(.2);
  game.key('KeyV'); game.step(1.8);
  assert.ok(Math.abs(angle(game.yaw(), -Math.PI / 2)) < .08, 'first-person continues the same turn');
  game.key('KeyV'); game.step(2);
  assert.ok(Math.abs(angle(game.yaw(), -Math.PI / 2)) < .08, 'third-person retains the heading');
  for (const input of game.sent.filter(input => Math.hypot(input.x, input.z) > .1)) {
    assert.ok(Math.abs(angle(Math.atan2(input.x, input.z), -Math.PI / 2)) < .001, 'V must not change the path');
  }
});

for (const firstPerson of [false, true]) test(`film scene entry aligns the ${firstPerson ? 'first' : 'third'}-person view with the new entrance`, t => {
  const game = setup(t, .7); if (firstPerson) game.key('KeyV');
  const next = { ...game.state, position: { x: 4416, y: 1, z: 4110 }, rotation: Math.PI, currentLocation: 'film_hotel_roofs' };
  game.controls.update(1 / 60, next, game.group, true);
  assert.ok(Math.abs(angle(game.yaw(), Math.PI)) < .01);
  assert.equal(game.controls.firstPerson, firstPerson);
});

test('first-person mouse steering turns the view and movement together after keyboard follow', t => {
  const game = setup(t); game.key('KeyV'); game.key('KeyD'); game.step(2);
  const beforeLook = game.yaw();
  game.document.pointerLockElement = game.canvas;
  game.event(game.document, 'mousemove', { movementX: 100, movementY: 0 }); game.step(.5);
  assert.ok(Math.abs(angle(game.yaw(), beforeLook - .28)) < .001, 'mouse look has immediate priority');
  const input = game.sent.at(-1)!;
  assert.ok(Math.abs(angle(Math.atan2(input.x, input.z), -.28 - Math.PI / 2)) < .001, 'only the manual turn redirects movement');
  game.step(2);
  assert.ok(Math.abs(angle(game.yaw(), -.28 - Math.PI / 2)) < .08);
});

test('a late attack press buffers one follow-up, while pauses cannot queue attacks or jumps', t => {
  const game = setup(t);
  game.key('KeyF'); game.step(.25); game.key('KeyF');
  assert.deepEqual(game.actions, ['attack']);
  game.step(.2); assert.deepEqual(game.actions, ['attack', 'attack']);
  assert.equal(game.controls.motion.combo, 1);
  game.step(.6); assert.equal(game.actions.length, 2, 'one press cannot loop attacks');
  game.step(.1, 1 / 60, false); game.key('KeyF'); game.key('Space');
  game.step(.1, 1 / 60, false); game.step(.3);
  assert.equal(game.actions.length, 2); assert.equal(game.group.position.y, 1);
});

test('awakening and speed abilities do not turn an ordinary space press into a super jump', t => {
  const game = setup(t); game.state.isAwakened = true;
  game.state.activeEffects = [{ abilityId: 'test-speed', visualEffect: 'speed_blur', remainingTicks: 10 }];
  game.key('Space'); let peak = 1;
  for (let i = 0; i < 60; i++) { game.step(1 / 60); peak = Math.max(peak, game.group.position.y); }
  assert.ok(peak > 2.3 && peak < 2.9); assert.equal(game.group.position.y, 1);
});

test('the bathroom sacrifice owns a readable two-shot and still supports Morpheus first person', t => {
  const game = setup(t, Math.PI); const center = FILM_SETS.film_ambush_house.center;
  game.state.currentLocation = 'film_ambush_house'; game.state.position = filmPosition('film_ambush_house', 0, 0); game.state.rotation = Math.PI;
  game.state.currentAction = { type: 'idle', parameters: { betrayal: { kind: 'bathroom', phase: 'sacrifice', elapsed: 1.2, attempt: 0, role: 'morpheus' } }, startedAt: 0, duration: 1, progress: 0 };
  game.controls.possess(game.state); game.step(.4);
  assert.equal(game.controls.performing, true); assert.ok(game.camera.position.x > center.x + 7, 'the wide shot keeps Morpheus and Smith on the same axis');
  const locked = game.group.position.clone(); game.key('KeyW'); game.step(.25); game.key('KeyW', false); assert.deepEqual(game.group.position, locked);
  game.key('KeyV'); game.key('KeyV', false); game.step(.1);
  assert.ok(game.camera.position.distanceTo(new THREE.Vector3(game.state.position.x, game.state.position.y + 2.99, game.state.position.z)) < .06);
});

test('Neo third-person view sees the repeated cat without the bathroom partition filling the camera', t => {
  t.mock.method(THREE.TextureLoader.prototype, 'load', () => new THREE.Texture());
  const game = setup(t, -Math.PI + .004), center = FILM_SETS.film_ambush_house.center;
  game.state.currentLocation = 'film_ambush_house'; game.state.position = filmPosition('film_ambush_house', 0, -7.77);
  const root = new THREE.Group(); root.position.set(center.x, center.y - 1, center.z);
  const renderer = new AmbushSetRenderer(root); root.updateMatrixWorld(true);
  try {
    for (const aspect of [.72, 16 / 9]) {
      game.camera.aspect = aspect; game.camera.updateProjectionMatrix(); game.controls.possess(game.state); game.step(.4);
      const cat = new THREE.Vector3(center.x + .06, center.y - 1 + .8, center.z - 23), direction = cat.clone().sub(game.camera.position);
      const hits = new THREE.Raycaster(game.camera.position, direction.clone().normalize(), 0, direction.length()).intersectObject(root.getObjectByName('ambush-bathroom-partition-intact')!, true);
      assert.equal(hits.length, 0, 'the third-person cat sightline must not run through the bathroom partition');
      const screen = cat.project(game.camera); assert.ok(Math.abs(screen.x) < .9 && Math.abs(screen.y) < .9, 'the cat remains visible in wide and compact windows');
    }
    game.key('KeyV'); game.step(.1);
    assert.ok(Math.abs(game.camera.position.x - game.state.position.x) < .1, 'V still uses Neo actual eye position');
  } finally { renderer.dispose(); }
});

test('the stair-cat observation initially points Neo toward the cat, preserves V and releases looking and movement', t => {
  t.mock.method(THREE.TextureLoader.prototype, 'load', () => new THREE.Texture());
  const game = setup(t, Math.PI / 2), center = FILM_SETS.film_ambush_house.center;
  game.state.currentLocation = 'film_ambush_house'; game.state.position = filmPosition('film_ambush_house', 11, 31.8);
  game.state.rotation = Math.PI / 2;
  const root = new THREE.Group(); root.position.set(center.x, center.y - 1, center.z);
  const renderer = new AmbushSetRenderer(root);
  try {
    for (const time of [.8, 4.2]) for (const aspect of [.72, 16 / 9]) {
      game.camera.aspect = aspect; game.camera.updateProjectionMatrix(); game.controls.possess(game.state);
      game.controls.ambushObservation = time;
      game.step(.4);
      const facing = game.group.children[0].rotation.y;
      assert.ok(Math.cos(facing - game.yaw()) > .99, 'Neo turns toward the cat when the observation begins instead of looking east while the camera turns west');
      renderer.update({ version: 1, scene: 'm1_dejavu', actor: 'neo', step: 0, completed: [], enteredAt: 0, reflections: {}, lastText: '',
        checkpoint: { ...game.state.position }, ambush: { elapsed: time },
        ambushApproach: { ready: true, stairCat: true, progress: { morpheus: 0, switch: 0, apoc: 0, trinity: 0, cypher: 0 } } }, [], 0);
      root.updateMatrixWorld(true); game.camera.updateMatrixWorld(true);
      const cat = root.getObjectByName('ambush-black-cat')!;
      const focus = cat.localToWorld(new THREE.Vector3(.45, .9, 0)), direction = focus.clone().sub(game.camera.position);
      const screen = focus.clone().project(game.camera);
      assert.ok(Math.abs(screen.x) < .9 && Math.abs(screen.y) < .9 && screen.z > -1 && screen.z < 1,
        `the cat starts in frame after Neo has walked east onto the platform: ${screen.toArray()}`);
      const hits = new THREE.Raycaster(game.camera.position, direction.clone().normalize(), 0, direction.length() - .4).intersectObject(root, true);
      assert.equal(hits.filter(hit => !cat.getObjectById(hit.object.id)).length, 0, 'the camera cannot see the cat through a solid wall or rail');
      game.key('KeyV'); game.key('KeyV', false); game.step(.1);
      const eye = new THREE.Vector3(game.state.position.x, game.state.position.y + 2.99, game.state.position.z);
      assert.ok(game.camera.position.distanceTo(eye) < .06, 'V uses Neo actual eye rather than an orbit shot');
      const firstPerson = focus.clone().project(game.camera);
      assert.ok(Math.abs(firstPerson.x) < .9 && Math.abs(firstPerson.y) < .9 && firstPerson.z > -1 && firstPerson.z < 1);
      game.document.pointerLockElement = game.canvas;
      const before = game.camera.getWorldDirection(new THREE.Vector3());
      game.event(game.document, 'mousemove', { movementX: 180, movementY: -20 }); game.step(.2);
      assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).distanceTo(before) > .3, 'observation only sets the initial direction; the player remains free to look');
      const position = game.group.position.clone(); game.key('KeyW'); game.step(.2); game.key('KeyW', false);
      assert.ok(game.group.position.distanceTo(position) > .15, 'the cat does not lock ordinary player movement');
      game.controls.ambushObservation = undefined;
      game.step(.1); game.document.pointerLockElement = null;
    }
  } finally { renderer.dispose(); }
});

test('Tank sees the short Cypher counter window from the deck and from his saved prone viewpoint', t => {
  const game = setup(t); const center = FILM_SETS.film_neb_deck.center;
  game.state.currentLocation = 'film_neb_deck'; game.state.position = filmPosition('film_neb_deck', -7, -14);
  game.state.currentAction = { type: 'idle', parameters: { betrayal: { kind: 'unplugged', phase: 'window', elapsed: .4, attempt: 0, role: 'tank' } }, startedAt: 0, duration: 1, progress: 0 };
  game.controls.possess(game.state); game.step(.4);
  assert.ok(game.camera.position.x < center.x - 8 && game.camera.position.z < center.z - 13, 'the counter angle sees Tank, the rifle and Cypher');
  game.key('KeyV'); game.key('KeyV', false); game.step(.1);
  assert.ok(Math.abs(game.camera.position.y - (game.state.position.y + 1.35)) < .06, 'Tank first person stays at his prone eye height');
  game.key('KeyV'); game.key('KeyV', false);
  game.state.currentAction = { type: 'idle', parameters: { betrayal: { kind: 'unplugged', phase: 'reconnect', elapsed: 0, attempt: 0, rescued: 1, role: 'tank' } }, startedAt: 0, duration: 1, progress: 0 };
  game.step(.5);
  assert.ok(Math.abs(game.camera.position.x - center.x) < 3 && game.camera.position.z < center.z - 16,
    'the reconnect overview looks down the open center aisle instead of sitting behind a console');
  for (const chair of [new THREE.Vector3(center.x + 6.5, center.y + 2.7, center.z - 5), new THREE.Vector3(center.x - 6.5, center.y + 2.7, center.z + 6)]) {
    const screen = chair.project(game.camera); assert.ok(Math.abs(screen.x) < .92 && Math.abs(screen.y) < .92, 'both surviving chairs remain readable');
  }
  game.state.currentAction = null; game.step(.1); assert.equal(game.controls.performing, false);
});

test('the rescue briefing, arriving racks and selected weapon each own a readable camera while V remains playable', t => {
  t.mock.method(THREE.TextureLoader.prototype, 'load', () => new THREE.Texture());
  const game = setup(t); const deck = FILM_SETS.film_neb_deck.center;
  const stage = new THREE.Group(); stage.position.set(deck.x, deck.y - 1, deck.z);
  const renderer = new NebDeckRenderer(stage); t.after(() => renderer.dispose());
  game.state.currentLocation = 'film_neb_deck'; game.state.isInMatrix = false;
  game.state.position = filmPosition('film_neb_deck', RESCUE.briefingRoots.neo.x, RESCUE.briefingRoots.neo.z);
  game.state.rotation = RESCUE.briefingRoots.neo.yaw;
  const briefing = { phase: 'briefing' as const, elapsed: 0, role: 'neo' };
  game.state.currentAction = { type: 'idle', parameters: { rescue: briefing }, startedAt: 0, duration: 1, progress: 0 };
  for (const aspect of [16 / 9, .72]) {
    game.camera.aspect = aspect; game.camera.updateProjectionMatrix(); game.controls.possess(game.state);
    for (const elapsed of [.2, 3.5, 6.75, 8.35]) {
      briefing.elapsed = elapsed; game.step(.6);
      renderer.update({ scene: 'm1_rescue_decision', rescue: briefing } as FilmJourney, elapsed);
      stage.updateMatrixWorld(true); game.camera.updateMatrixWorld(true);
      const fixtures: THREE.Mesh[] = [];
      stage.traverseVisible(object => {
        if (object instanceof THREE.Mesh && !Array.isArray(object.material) && !object.material.transparent) fixtures.push(object);
      });
      for (const [x, y, z] of [[0, 1.3, -1.35], [.72, 2.72, -1.45], ...Object.values(RESCUE.briefingRoots).map(({ x, z }) => [x, 4, z])]) {
        const target = new THREE.Vector3(x, y, z).add(stage.position), sight = target.clone().sub(game.camera.position);
        const hit = new THREE.Raycaster(game.camera.position, sight.clone().normalize(), .01, sight.length() - .1).intersectObjects(fixtures, false)[0];
        assert.ok(!hit, `briefing target ${[x, y, z]} at ${elapsed}s/${aspect} is blocked by ${hit?.object.name || hit?.object.parent?.name}`);
        const screen = target.project(game.camera);
        assert.ok(Math.abs(screen.x) < .94 && Math.abs(screen.y) < .9 && screen.z > -1 && screen.z < 1,
          `briefing target ${[x, y, z]} at ${elapsed}s/${aspect} falls outside the frame: ${screen.toArray()}`);
      }
    }
  }
  game.camera.aspect = 16 / 9; game.camera.updateProjectionMatrix();
  assert.equal(game.controls.performing, true);
  const locked = game.group.position.clone(); game.key('KeyW'); game.step(.25); game.key('KeyW', false); assert.deepEqual(game.group.position, locked);
  game.key('KeyV'); game.key('KeyV', false); game.step(.1);
  assert.ok(game.camera.position.distanceTo(new THREE.Vector3(game.state.position.x, game.state.position.y + 2.99, game.state.position.z)) < .06);

  game.key('KeyV'); game.key('KeyV', false); const construct = FILM_SETS.film_white_construct.center;
  game.state.currentLocation = 'film_white_construct'; game.state.position = filmPosition('film_white_construct', 0, -10.3);
  game.state.currentAction = { type: 'idle', parameters: { rescue: { phase: 'racks_arriving', elapsed: 3.4, role: 'neo' } }, startedAt: 0, duration: 1, progress: 0 };
  game.controls.possess(game.state); game.step(.4);
  assert.ok(game.camera.position.y > construct.y + 3.5 && game.camera.position.z > construct.z,
    'the rack arrival uses an elevated long-axis view instead of clipping into the props');

  const choice = RESCUE.loadoutRoots.compact;
  game.state.position = filmPosition('film_white_construct', choice.x, choice.z + 1.7);
  game.state.currentAction = { type: 'idle', parameters: { weaponStyle: 'compact', armed: true,
    rescue: { phase: 'equipping', elapsed: 3.2, loadout: 'compact', role: 'neo' } }, startedAt: 0, duration: 1, progress: 0 };
  game.controls.possess(game.state); game.step(.4);
  const weapon = new THREE.Vector3(construct.x + choice.x, construct.y + 1.65, construct.z + choice.z + .4).project(game.camera);
  assert.ok(Math.abs(weapon.x) < .72 && Math.abs(weapon.y) < .72, 'the chosen physical weapon stays in the equip frame');
  game.key('KeyV'); game.key('KeyV', false); game.step(.1);
  assert.ok(game.camera.position.distanceTo(new THREE.Vector3(game.state.position.x, game.state.position.y + 2.99, game.state.position.z)) < .06);
});

for (const firstPerson of [false, true]) test(`armed ${firstPerson ? 'first' : 'third'}-person movement strafes without pulling the aim away`, t => {
  const game = setup(t); game.controls.firearm = true; if (firstPerson) game.key('KeyV');
  game.key('KeyD'); game.step(2);
  assert.ok(game.sent.filter(input => input.x < -.1).every(input => Math.abs(input.yaw) < .01));
  game.key('KeyD', false); game.step(.5); // Let the following camera settle at the stopped position.
  assert.ok(Math.abs(game.yaw()) < .01);
  assert.ok(Math.abs(game.group.children[0].rotation.y) < .01);
  game.key('KeyT'); game.step(1); game.key('KeyT', false);
  const shots = game.actions.filter(action => action === 'shoot').length;
  assert.ok(shots >= 4 && shots <= 5);
  game.step(1); assert.equal(game.actions.filter(action => action === 'shoot').length, shots);
  game.key('KeyR'); assert.equal(game.actions.at(-1), 'reload');
  game.controls.setEnabled(false); game.key('KeyT'); game.step(.5);
  assert.equal(game.actions.filter(action => action === 'shoot').length, shots);
});


test('the pill choice frames both complete chairs above the choice overlay', t => {
  const game = setup(t, -Math.PI / 2); const center = FILM_SETS.film_lafayette.center;
  game.state.currentLocation = 'film_lafayette'; game.state.position = filmPosition('film_lafayette', PILL_ROOM.seat, PILL_ROOM.z);
  game.state.currentAction = { type: 'idle', parameters: { pills: { phase: 'choice', elapsed: 5, role: 'neo' } }, startedAt: 0, duration: 1, progress: 0 };
  for (const aspect of [16 / 9, .72]) {
    game.camera.aspect = aspect; game.camera.updateProjectionMatrix(); game.controls.possess(game.state); game.step(.6);
    for (const x of [-2.9, 2.9]) for (const y of [.08, 3.5]) {
      const point = new THREE.Vector3(center.x + x, center.y - 1 + y, center.z - 5.3).project(game.camera);
      assert.ok(Math.abs(point.x) < .88 && point.y > -.4 && point.y < .82 && point.z > -1 && point.z < 1,
        `the full silhouette must clear the bottom choice controls at aspect ${aspect}: ${point.toArray()}`);
    }
  }
});

test('the pill camera supports seated first person and releases movement when the actor finishes before the journey snapshot', t => {
  const game = setup(t, Math.PI);
  game.state.currentLocation = 'film_lafayette'; game.state.position = filmPosition('film_lafayette', 0, -3.3);
  game.controls.possess(game.state);
  const draw = (elapsed: number) => {
    const gesture = { phase: 'taking' as const, elapsed, choice: 'red' as const, role: 'neo' as const };
    const root = pillRoot({ ...gesture, approach: { x: 0, z: -3.3, yaw: Math.PI } });
    game.state.position = filmPosition('film_lafayette', root.x, root.z); game.state.rotation = root.yaw;
    game.state.currentAction = { type: 'idle', parameters: { pills: gesture }, startedAt: 0, duration: 1, progress: 0 }; game.step(.15);
  };
  draw(0); game.key('KeyV'); game.key('KeyV', false); draw(1);
  assert.equal(game.controls.firstPerson, true); assert.ok(Math.abs(angle(game.yaw(), -Math.PI / 2)) < .02);
  assert.ok(Math.abs(game.camera.position.y - game.group.position.y - 2.09) < .02, 'first-person eyes sit at the seated height');
  game.key('KeyV'); game.key('KeyV', false); draw(PILL_TIMING.take);
  game.state.currentAction = null; game.step(.1); assert.equal(game.controls.performing, false);
  assert.equal(game.controls.motion.pills, undefined);
  const start = game.group.position.clone();
  game.key('KeyW'); game.step(.5); game.key('KeyW', false);
  const stride = game.group.position.clone().sub(start);
  assert.ok(stride.x * Math.sin(game.state.rotation) + stride.z * Math.cos(game.state.rotation) > .4,
    'ordinary movement must resume in the direction Neo faces, clear of the chair');
});

test('the red pill hands the first-person camera to the tracking-room doorway when the performance ends', t => {
  const game = setup(t, Math.PI);
  game.state.currentLocation = 'film_lafayette';
  const gesture = { phase: 'taking' as const, elapsed: PILL_TIMING.take - .2, choice: 'red' as const, role: 'neo' as const };
  const root = pillRoot({ ...gesture, approach: { x: 0, z: -3.3, yaw: Math.PI } });
  game.state.position = filmPosition('film_lafayette', root.x, root.z); game.state.rotation = root.yaw;
  game.state.currentAction = { type: 'idle', parameters: { pills: gesture }, startedAt: 0, duration: 1, progress: 0 };
  game.controls.possess(game.state); game.key('KeyV'); game.key('KeyV', false); game.step(.15);
  const door = filmPosition('film_lafayette', PILL_ROOM.trackingDoor.x, PILL_ROOM.trackingDoor.z);
  const doorYaw = Math.atan2(door.x - game.state.position.x, door.z - game.state.position.z);
  game.state.currentAction = null; game.state.rotation = doorYaw; game.step(.15);
  assert.equal(game.controls.performing, false);
  assert.ok(Math.abs(angle(game.yaw(), doorYaw)) < .05, 'the first-person view should follow Morpheus through the rear doorway');
  game.key('KeyV'); game.key('KeyV', false); game.step(.6);
  assert.ok(Math.abs(angle(game.yaw(), doorYaw)) < .15, 'third person should keep the doorway in front of Neo');
});

test('the tracking-chair entry carries first-person free look through the saved body turn', t => {
  const game = setup(t, .45); game.state.currentLocation = 'film_lafayette';
  game.state.position = filmPosition('film_lafayette', -7.1, -14.6);
  game.state.currentAction = { type: 'idle', parameters: { filmPose: 'touch', mirrorBeat: 0,
    mirrorEntry: { kind: 'mirror', elapsed: 0, chairMotion: 'stepping', approach: { x: -7.1, z: -14.6, yaw: .45 } } }, startedAt: 0, duration: 1, progress: 0 };
  game.controls.possess(game.state); game.controls.performing = true; game.step(.05, .05, false);
  game.key('KeyV'); game.key('KeyV', false); game.step(.05, .05, false);
  assert.ok(Math.abs(angle(game.yaw(), .45)) < .001, 'V during entry must look along the saved body rather than snap to the mirror');
  game.document.pointerLockElement = game.canvas;
  game.event(game.document, 'mousemove', { movementX: 100, movementY: -20 }); game.step(.05, .05, false);
  const offset = angle(game.yaw(), .45);
  for (const yaw of [1.2, 2.4, Math.PI, -2.1, -Math.PI / 2]) {
    game.state.rotation = yaw;
    game.state.currentAction.parameters.mirrorEntry = { ...game.state.currentAction.parameters.mirrorEntry as object, elapsed: 1 };
    game.step(.05, .05, false);
    assert.ok(Math.abs(angle(game.yaw(), yaw) - offset) < .001, 'saved turns must carry the mouse look offset without replaying motion');
  }
  const body = game.group.children[0].rotation.y; game.step(.6, 1 / 60, false);
  assert.equal(game.group.children[0].rotation.y, body, 'pausing cannot advance the entry turn');
});

test('the tracking-chair entry frames the head and planted feet in narrow and wide views', t => {
  const game = setup(t), beat = { kind: 'mirror' as const, elapsed: 0, chairMotion: 'stepping' as const,
    approach: { x: -7.1, z: -14.6, yaw: -2.61 } };
  game.state.currentLocation = 'film_lafayette';
  for (const aspect of [440 / 670, 16 / 9]) {
    game.camera.aspect = aspect; game.camera.updateProjectionMatrix();
    for (const elapsed of [0, .7, 2.6, 3.5, 5.2, mirrorEntryPose(beat).seatStart]) {
      const saved = { ...beat, elapsed }, pose = mirrorEntryPose(saved);
      game.state.position = filmPosition('film_lafayette', pose.x, pose.z); game.state.rotation = pose.yaw;
      game.state.currentAction = { type: 'idle', parameters: { filmPose: 'touch', mirrorBeat: mirrorTime(saved), mirrorEntry: saved }, startedAt: 0, duration: 1, progress: 0 };
      game.controls.possess(game.state); game.controls.performing = true; game.step(.5, 1 / 60, false);
      for (const y of [-.95, 3.1]) {
        const screen = new THREE.Vector3(game.state.position.x, game.state.position.y + y, game.state.position.z).project(game.camera);
        assert.ok(Math.abs(screen.x) < .9 && Math.abs(screen.y) < .9 && screen.z > -1 && screen.z < 1,
          `entry head/feet leave the view at aspect ${aspect}, ${elapsed}s: ${screen.toArray()}`);
      }
      const center = FILM_SETS.film_lafayette.center;
      const glass = new THREE.Vector3(center.x + PILL_ROOM.mirror.x, center.y + MIRROR_FACE.y, center.z + PILL_ROOM.mirror.z);
      const towardCamera = game.camera.position.clone().sub(glass).normalize();
      assert.ok(towardCamera.z > .28, `the entry sees the glass edge-on at ${elapsed}s: ${towardCamera.toArray()}`);
      assert.ok(game.camera.position.z < center.z - 11.8, 'the entry camera must stay behind the tracking-room partition');
      const screen = glass.project(game.camera);
      assert.ok(Math.abs(screen.x) < .95 && Math.abs(screen.y) < .95 && screen.z > -1 && screen.z < 1,
        `the mirror leaves the entry shot at aspect ${aspect}, ${elapsed}s: ${screen.toArray()}`);
    }
  }
});

test('the paused tracking-chair body uses the saved position on the first rendered frame', t => {
  const game = setup(t, Math.PI), beat = { kind: 'mirror' as const, elapsed: 0, chairMotion: 'stepping' as const, approach: { x: -7.1, z: -14.6, yaw: Math.PI } };
  game.state.currentLocation = 'film_lafayette'; game.state.position = filmPosition('film_lafayette', beat.approach.x, beat.approach.z);
  game.controls.possess(game.state); game.controls.performing = true;
  for (const elapsed of [.1, .35, 3.5, 4.6]) {
    const saved = { ...beat, elapsed }, pose = mirrorEntryPose(saved);
    game.state.position = filmPosition('film_lafayette', pose.x, pose.z); game.state.rotation = pose.yaw;
    game.state.currentAction = { type: 'idle', parameters: { filmPose: 'touch', mirrorBeat: mirrorTime(saved), mirrorEntry: saved }, startedAt: 0, duration: 1, progress: 0 };
    game.step(.02, .02, false);
    assert.ok(game.group.position.distanceTo(new THREE.Vector3(game.state.position.x, game.state.position.y, game.state.position.z)) < 1e-8,
      `the authored feet cannot follow an interpolating body at ${elapsed}s`);
  }
});

test('first-person entry finds the mirror once Neo sits and leaves later free look alone', t => {
  const game = setup(t, Math.PI), center = FILM_SETS.film_lafayette.center;
  const head = new THREE.Bone(); head.name = 'head'; head.position.y = 2.4; game.group.children[0].add(head);
  const beat = { kind: 'mirror' as const, elapsed: 0, chairMotion: 'stepping' as const, approach: { x: -7.1, z: -14.6, yaw: Math.PI } };
  game.state.currentLocation = 'film_lafayette'; game.state.position = filmPosition('film_lafayette', beat.approach.x, beat.approach.z);
  game.state.currentAction = { type: 'idle', parameters: { filmPose: 'touch', mirrorBeat: 0, mirrorEntry: beat }, startedAt: 0, duration: 1, progress: 0 };
  game.controls.possess(game.state); game.controls.performing = true; game.step(.1, .1, false);
  game.key('KeyV'); game.key('KeyV', false); game.step(.1, .1, false);
  const duration = mirrorEntryPose(beat).duration;
  for (let i = 1; i <= Math.ceil(duration / .1); i++) {
    const saved = { ...beat, elapsed: Math.min(duration, i * .1) }, pose = mirrorEntryPose(saved);
    game.state.position = filmPosition('film_lafayette', pose.x, pose.z); game.state.rotation = pose.yaw;
    head.position.y = 2.4 - .66 * pose.seated;
    game.state.currentAction.parameters.mirrorEntry = saved;
    game.state.currentAction.parameters.mirrorBeat = mirrorTime(saved); game.state.currentAction.parameters.seated = pose.seated === 1;
    game.step(.1, .1, false);
  }
  game.camera.updateMatrixWorld();
  const glass = new THREE.Vector3(center.x + PILL_ROOM.mirror.x, center.y + MIRROR_FACE.y, center.z + PILL_ROOM.mirror.z).project(game.camera);
  assert.ok(Math.abs(glass.x) < .85 && Math.abs(glass.y) < .85 && glass.z > -1 && glass.z < 1, `seated entry looks below the glass: ${glass.toArray()}`);
  game.document.pointerLockElement = game.canvas;
  game.event(game.document, 'mousemove', { movementX: 140, movementY: -40 }); game.step(.1, .1, false);
  const view = game.camera.getWorldDirection(new THREE.Vector3()); game.step(1, .1, false);
  assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).distanceTo(view) < .001, 'the mirror aim cannot override the player every frame');
});

test('the tracking-chair shot contains Neo and the mirror while V lowers to seated eye height', t => {
  const game = setup(t, Math.PI); const center = FILM_SETS.film_lafayette.center;
  game.camera.aspect = .72; game.camera.updateProjectionMatrix();
  game.state.currentLocation = 'film_lafayette'; game.state.position = filmPosition('film_lafayette', MIRROR_SEAT.x, MIRROR_SEAT.z);
  game.state.rotation = Math.PI;
  game.state.currentAction = { type: 'idle', parameters: { filmPose: 'touch', mirrorBeat: MIRROR_TIMING.wired, mirror: 0, seated: true }, startedAt: 0, duration: 1, progress: 0 };
  game.controls.possess(game.state); game.controls.performing = true; game.step(.5);
  for (const point of [new THREE.Vector3(center.x + MIRROR_SEAT.x, center.y + 2.4, center.z + MIRROR_SEAT.z),
    new THREE.Vector3(center.x + PILL_ROOM.mirror.x, center.y + MIRROR_FACE.y, center.z + PILL_ROOM.mirror.z)]) {
    const screen = point.project(game.camera);
    assert.ok(Math.abs(screen.x) < .88 && Math.abs(screen.y) < .9 && screen.z > -1 && screen.z < 1, `chair and mirror must share the shot: ${screen.toArray()}`);
  }
  game.key('KeyV'); game.key('KeyV', false); game.step(.6);
  assert.ok(Math.abs(game.camera.position.y - (center.y + 2.09)) < .08, 'first-person eyes must sit at the chair height');
  for (const point of [new THREE.Vector3(center.x - 8.94, center.y + 2.5, center.z + PILL_ROOM.mirror.z),
    new THREE.Vector3(center.x + PILL_ROOM.mirror.x, center.y + MIRROR_FACE.y, center.z + PILL_ROOM.mirror.z)]) {
    const screen = point.project(game.camera);
    assert.ok(Math.abs(screen.x) < .75 && Math.abs(screen.y) < .85 && screen.z > -1 && screen.z < 1,
      `first person must see Neo's touching finger and its mirror: ${screen.toArray()}`);
  }
  const view = game.camera.getWorldDirection(new THREE.Vector3());
  game.document.pointerLockElement = game.canvas; game.event(game.document, 'mousemove', { movementX: 120, movementY: -40 }); game.step(.1);
  assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).distanceTo(view) > .2, 'Neo can still look around from the chair');
});

test('starting the mirror performance while already in first person finds the glass once', t => {
  const game = setup(t, Math.PI); const center = FILM_SETS.film_lafayette.center;
  game.state.currentLocation = 'film_lafayette'; game.state.position = filmPosition('film_lafayette', MIRROR_SEAT.x, MIRROR_SEAT.z);
  game.state.rotation = Math.PI; game.controls.possess(game.state);
  game.key('KeyV'); game.key('KeyV', false); game.step(.1);
  game.state.currentAction = { type: 'idle', parameters: { filmPose: 'touch', mirrorBeat: MIRROR_TIMING.wired, mirror: 0, seated: true }, startedAt: 0, duration: 1, progress: 0 };
  game.controls.performing = true; game.step(.6);
  const mirror = new THREE.Vector3(center.x + PILL_ROOM.mirror.x, center.y + MIRROR_FACE.y, center.z + PILL_ROOM.mirror.z).project(game.camera);
  assert.ok(Math.abs(mirror.x) < .75 && Math.abs(mirror.y) < .85, 'the newly seated Neo sees the mirror without pressing V again');
  const view = game.camera.getWorldDirection(new THREE.Vector3()); game.step(.2);
  assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).distanceTo(view) < .01, 'the initial aim is not reapplied every frame');
});

test('the pod reveal frames Neo in the tank and V opens at the immersed eye line', t => {
  const game = setup(t, Math.PI); const center = FILM_SETS.film_power_plant_pods.center;
  game.state.currentLocation = 'film_power_plant_pods'; game.state.isInMatrix = false;
  game.state.position = filmPosition('film_power_plant_pods', 0, -12); game.state.rotation = Math.PI;
  game.state.currentAction = { type: 'idle', parameters: { filmPose: 'pod', player: true }, startedAt: 0, duration: 1, progress: 0 };
  game.controls.possess(game.state); game.controls.performing = true; game.step(.5);
  for (const point of [new THREE.Vector3(center.x, center.y + 2.5, center.z - 12),
    new THREE.Vector3(center.x, center.y + 8, center.z - 14)]) {
    const screen = point.project(game.camera);
    assert.ok(Math.abs(screen.x) < .88 && Math.abs(screen.y) < .9 && screen.z > -1 && screen.z < 1,
      `the patient and maintenance machine must share the tank shot: ${screen.toArray()}`);
  }
  game.key('KeyV'); game.key('KeyV', false); game.step(.1);
  assert.ok(Math.abs(game.camera.position.y - (center.y + 1.45)) < .12, 'eyes must stay just above the immersed face');
  assert.ok(Math.abs(game.camera.position.z - (center.z - 15)) < .12, 'the viewpoint belongs near Neo’s head, not the pod center');
  assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).y > .3, 'Neo first looks up at the maintenance machine');
});

test('the rescue camera stays clear of the cultivation towers throughout the lift', t => {
  const game = setup(t, Math.PI); const center = FILM_SETS.film_power_plant_pods.center;
  t.mock.method(THREE.TextureLoader.prototype, 'load', () => new THREE.Texture());
  game.state.currentLocation = 'film_power_plant_pods'; game.state.isInMatrix = false;
  game.state.currentAction = { type: 'idle', parameters: { filmPose: 'lift', player: true }, startedAt: 0, duration: 1, progress: 0 };
  const root = new THREE.Group(); root.position.set(center.x, center.y - 1, center.z);
  const set = new PodSetRenderer(root);
  try {
    for (const aspect of [449 / 680, 16 / 9]) {
      game.camera.aspect = aspect; game.camera.updateProjectionMatrix();
      game.state.position = filmPosition('film_power_plant_pods', 0, 12); game.state.position.y += awakeningPose({ kind: 'disconnect', elapsed: 9 }).y;
      game.controls.possess(game.state); game.controls.performing = true;
      for (let frame = 0; frame <= 139; frame++) {
        const elapsed = frame / 10;
        game.state.currentAction!.parameters.podRescue = elapsed;
        game.state.position.y = center.y + awakeningPose({ kind: 'rescue', elapsed }).y;
        game.step(.1);
        set.update({ awakening: { kind: 'rescue', elapsed } } as Parameters<PodSetRenderer['update']>[0], elapsed);
        root.updateMatrixWorld(true);
        const chest = new THREE.Vector3(game.state.position.x, game.state.position.y + 2.3, game.state.position.z);
        const direction = chest.clone().sub(game.camera.position);
        const ray = new THREE.Raycaster(game.camera.position, direction.clone().normalize(), .01, direction.length() * .65);
        const obstruction = ray.intersectObject(root, true).find(hit => hit.object instanceof THREE.Mesh && hit.object.visible
          && !Array.isArray(hit.object.material) && !hit.object.material.transparent);
        assert.ok(!obstruction, `${aspect} at ${elapsed}s: the camera looks through a solid pod ${obstruction?.distance.toFixed(2)} units away`);
      }
    }
  } finally { set.dispose(); }
});

test('the floating first-person view finds the descending rescue claw above the water', t => {
  t.mock.method(THREE.TextureLoader.prototype, 'load', () => new THREE.Texture());
  const game = setup(t, Math.PI); const center = FILM_SETS.film_power_plant_pods.center;
  game.state.currentLocation = 'film_power_plant_pods'; game.state.isInMatrix = false;
  game.state.position = filmPosition('film_power_plant_pods', 0, 12); game.state.position.y += awakeningPose({ kind: 'disconnect', elapsed: 9 }).y;
  game.state.rotation = Math.PI;
  game.state.currentAction = { type: 'idle', parameters: { filmPose: 'float', player: true }, startedAt: 0, duration: 1, progress: 0 };
  game.controls.possess(game.state); game.controls.performing = true;
  game.key('KeyV'); game.key('KeyV', false); game.step(.4);
  const root = new THREE.Group(); root.position.set(center.x, center.y - 1, center.z); const set = new PodSetRenderer(root);
  try {
    set.update({ awakening: { kind: 'disconnect', elapsed: 9 } } as Parameters<PodSetRenderer['update']>[0], 9, true);
    root.updateMatrixWorld(true);
    const claw = root.getObjectByName('pod-rescue-claw')!.getWorldPosition(new THREE.Vector3()).project(game.camera);
    assert.ok(Math.abs(claw.x) < .7 && Math.abs(claw.y) < .95 && claw.z > -1 && claw.z < 1,
      `the actual rescue device must be in the player's view: ${claw.toArray()}`);
    const eyeAboveWater = game.camera.position.y - (center.y - POD_WATER_DROP + .7);
    assert.ok(eyeAboveWater > .25 && eyeAboveWater < 1, 'the camera stays at the floating face, above the water');
  } finally { set.dispose(); }
});

test('first person faces the receiving crew as Neo loses strength instead of looking at the ceiling', t => {
  const game = setup(t, Math.PI); const center = FILM_SETS.film_power_plant_pods.center;
  game.state.currentLocation = 'film_power_plant_pods'; game.state.isInMatrix = false;
  game.state.position = filmPosition('film_power_plant_pods', 0, 12);
  game.controls.possess(game.state); game.controls.performing = true;
  game.key('KeyV'); game.key('KeyV', false);
  for (const aspect of [449 / 680, 16 / 9]) for (const elapsed of [10.1, 10.8, 11.4, 12.8]) {
    game.camera.aspect = aspect; game.camera.updateProjectionMatrix();
    game.state.currentAction = { type: 'idle', parameters: { filmPose: 'lift', podRescue: elapsed, player: true }, startedAt: 0, duration: 1, progress: 0 };
    game.step(.1);
    const crew = recoveryCrewPose({ elapsed, role: 'morpheus', boarding: true });
    const face = new THREE.Vector3(center.x + crew.x, center.y + 3.2 - .75 * podRescuePose(elapsed).settle, center.z + crew.z).project(game.camera);
    assert.ok(Math.abs(face.x) < .65 && Math.abs(face.y) < .65 && face.z > -1 && face.z < 1,
      `Morpheus must be visible above the subtitles at ${elapsed}s, aspect ${aspect}: ${face.toArray()}`);
  }
  const forward = game.camera.getWorldDirection(new THREE.Vector3());
  game.document.pointerLockElement = game.canvas;
  game.event(game.document, 'mousemove', { movementX: 80, movementY: 0 }); game.step(.1);
  assert.ok(forward.distanceTo(game.camera.getWorldDirection(new THREE.Vector3())) > .1, 'the player can still look away');
});

test('the red-pill departure keeps Neo in the third-person frame and reveals the mirror before handoff', t => {
  const game = setup(t, Math.PI); const center = FILM_SETS.film_lafayette.center;
  game.state.currentLocation = 'film_lafayette';
  game.camera.aspect = .72; game.camera.updateProjectionMatrix();
  game.state.position = filmPosition('film_lafayette', PILL_ROOM.seat, PILL_ROOM.z);
  game.controls.possess(game.state);
  for (const elapsed of [11.5, 13, 14.5, PILL_TIMING.take - .2]) {
    const gesture = { phase: 'taking' as const, elapsed, choice: 'red' as const, role: 'neo' as const };
    const root = pillRoot({ ...gesture, approach: { x: 0, z: -3.3, yaw: Math.PI } });
    game.state.position = filmPosition('film_lafayette', root.x, root.z); game.state.rotation = root.yaw;
    game.state.currentAction = { type: 'idle', parameters: { pills: gesture }, startedAt: 0, duration: 1, progress: 0 };
    game.step(.5);
    const actor = new THREE.Vector3(game.state.position.x, game.state.position.y + 2.3, game.state.position.z).project(game.camera);
    assert.ok(Math.abs(actor.x) < .82 && Math.abs(actor.y) < .86 && actor.z > -1 && actor.z < 1,
      `Neo must remain visible at ${elapsed}s: ${actor.toArray().join(',')}`);
    if (elapsed > PILL_TIMING.exit) {
      const mirror = new THREE.Vector3(center.x + PILL_ROOM.mirror.x, center.y + MIRROR_FACE.y, center.z + PILL_ROOM.mirror.z).project(game.camera);
      assert.ok(Math.abs(mirror.x) < .9 && Math.abs(mirror.y) < .9 && mirror.z > -1 && mirror.z < 1,
        `the cracked mirror must enter the frame before the cut: ${mirror.toArray().join(',')}`);
    }
  }
});

const oneEncounter = (kind: TheOneEncounter['kind'], phase: TheOneEncounter['phase'], elapsed: number): TheOneEncounter => ({
  kind, phase, elapsed, attempt: 0, checkpoint: kind === 'death' ? 'door' : kind === 'return' ? 'bullets' : 'phone',
  signal: 0, hits: 0, blocks: 0, deadline: 0, altitude: kind === 'flight' ? 18 : 0, flightX: 2, flightZ: -1, resolved: [],
});

test('room 303 gunfire frames Neo and Smith while V follows Neo toward the shooter', t => {
  const game = setup(t, Math.PI); const center = FILM_SETS.film_heart_hotel.center; const encounter = oneEncounter('death', 'gunfire', 1.15);
  const neo = theOneRoot(encounter, 'neo'); const smith = theOneRoot(encounter, 'smith'); game.state.currentLocation = neo.set;
  game.state.position = { ...filmPosition(neo.set, neo.x, neo.z), y: center.y + neo.y }; game.state.rotation = neo.yaw;
  game.state.currentAction = { type: 'idle', parameters: { theOne: { ...encounter, role: 'neo' } }, startedAt: 0, duration: 1, progress: 0 };
  game.controls.possess(game.state); game.step(.4); assert.equal(game.controls.performing, true);
  assert.ok(Math.abs(game.camera.position.x - center.x) < 6.35, '303 camera must stay inside the corridor walls');
  for (const root of [neo, smith]) {
    const screen = new THREE.Vector3(center.x + root.x, center.y + root.y + 2.1, center.z + root.z).project(game.camera);
    assert.ok(Math.abs(screen.x) < .82 && Math.abs(screen.y) < .86 && screen.z > -1 && screen.z < 1, `303 gunfire crop: ${screen.toArray().join(',')}`);
  }
  game.key('KeyV'); game.key('KeyV', false); game.step(.1);
  const target = new THREE.Vector3(center.x + smith.x, center.y + smith.y + 2.2, center.z + smith.z);
  assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).dot(target.clone().sub(game.camera.position).normalize()) > .88);
});

test('Trinity revival and the EMP each keep the ship crew readable', t => {
  const game = setup(t); const center = FILM_SETS.film_neb_deck.center;
  const apply = (encounter: TheOneEncounter) => {
    const neo = theOneRoot(encounter, 'neo'); game.state.currentLocation = neo.set;
    game.state.position = { ...filmPosition(neo.set, neo.x, neo.z), y: center.y + neo.y }; game.state.rotation = neo.yaw;
    game.state.currentAction = { type: 'idle', parameters: { theOne: { ...encounter, role: 'neo' } }, startedAt: 0, duration: 1, progress: 0 };
    game.controls.possess(game.state); game.step(.4);
  };
  const kiss = oneEncounter('death', 'kiss', 1.45); apply(kiss);
  for (const role of ['neo', 'trinity'] as const) {
    const root = theOneRoot(kiss, role); const screen = new THREE.Vector3(center.x + root.x, center.y + root.y + 1.8, center.z + root.z).project(game.camera);
    assert.ok(Math.abs(screen.x) < .75 && Math.abs(screen.y) < .82 && screen.z > -1 && screen.z < 1, `${role} missing from revival`);
  }
  const emp = oneEncounter('return', 'emp', 1.55); emp.empFired = true; apply(emp);
  assert.ok(Math.abs(game.camera.position.x - center.x) < 8 && game.camera.position.z - center.z > 8,
    'EMP camera must use the open center aisle instead of looking through the operator CRTs');
  for (const role of ['neo', 'trinity', 'morpheus', 'tank'] as const) {
    const root = theOneRoot(emp, role); const screen = new THREE.Vector3(center.x + root.x, center.y + root.y + 2, center.z + root.z).project(game.camera);
    assert.ok(Math.abs(screen.x) < .9 && Math.abs(screen.y) < .9 && screen.z > -1 && screen.z < 1, `${role} missing from EMP`);
  }
});

test('stopped bullets and Smith destruction hold every body in the hotel composition', t => {
  const game = setup(t); const center = FILM_SETS.film_heart_hotel.center;
  const apply = (phase: 'bullet_stop' | 'dive' | 'burst', elapsed: number) => {
    const encounter = oneEncounter('return', phase, elapsed); const neo = theOneRoot(encounter, 'neo'); game.state.currentLocation = neo.set;
    game.state.position = { ...filmPosition(neo.set, neo.x, neo.z), y: center.y + neo.y }; game.state.rotation = neo.yaw;
    game.state.currentAction = { type: 'idle', parameters: { theOne: { ...encounter, role: 'neo' } }, startedAt: 0, duration: 1, progress: 0 };
    game.controls.possess(game.state); game.step(.4);
    assert.ok(Math.abs(game.camera.position.x - center.x) < 6.35, `${phase} camera must stay inside the corridor walls`);
    return encounter;
  };
  const stopped = apply('bullet_stop', 1.2);
  for (const role of ['neo', 'smith', 'agent_brown', 'agent_jones'] as const) {
    const root = theOneRoot(stopped, role); const screen = new THREE.Vector3(center.x + root.x, center.y + root.y + 2.1, center.z + root.z).project(game.camera);
    assert.ok(Math.abs(screen.x) < .9 && Math.abs(screen.y) < .9 && screen.z > -1 && screen.z < 1, `${role} missing from stopped volley`);
  }
  for (const phase of ['dive', 'burst'] as const) {
    const encounter = apply(phase, 1.15); const neo = theOneRoot(encounter, 'neo'); const smith = theOneRoot(encounter, 'smith');
    for (const root of [neo, smith]) {
      const screen = new THREE.Vector3(center.x + root.x, center.y + root.y + 2, center.z + root.z).project(game.camera);
      assert.ok(Math.abs(screen.x) < .88 && Math.abs(screen.y) < .88 && screen.z > -1 && screen.z < 1, `${phase} crop`);
    }
  }
});

test('room 303 open door leaves the actual counter camera a clear view of Smith', t => {
  const game = setup(t, Math.PI), center = FILM_SETS.film_heart_hotel.center;
  const encounter = oneEncounter('return', 'counter', 0), neo = theOneRoot(encounter, 'neo');
  game.state.currentLocation = neo.set; game.state.position = filmPosition(neo.set, neo.x, neo.z); game.state.rotation = neo.yaw;
  game.state.currentAction = { type: 'idle', parameters: { theOne: { ...encounter, role: 'neo' } }, startedAt: 0, duration: 1, progress: 0 };
  const root = new THREE.Group(); root.position.set(center.x, center.y - 1, center.z);
  const set = new TheOneRenderer(root, 'film_heart_hotel'); t.after(() => set.dispose());
  const story = { version: 1, scene: 'm1_return', actor: 'neo', step: 1, completed: [], enteredAt: 0, reflections: {}, lastText: '',
    checkpoint: game.state.position, theOne: encounter } as FilmJourney;
  const castRay = (x: number, z: number, height: number) => {
    const target = new THREE.Vector3(center.x + x, center.y - 1 + height, center.z + z), direction = target.clone().sub(game.camera.position);
    const meshes: THREE.Mesh[] = [];
    root.traverseVisible(object => { if (object instanceof THREE.Mesh && object.material instanceof THREE.Material && !object.material.transparent) meshes.push(object); });
    return new THREE.Raycaster(game.camera.position, direction.clone().normalize(), game.camera.near, direction.length() - .15).intersectObjects(meshes, false);
  };
  for (const first of [false, true]) {
    if (game.controls.firstPerson !== first) { game.key('KeyV'); game.key('KeyV', false); }
    game.controls.possess(game.state); game.step(.4); game.camera.updateMatrixWorld(true);
    set.update({ ...story, theOne: oneEncounter('death', 'ready', 0) }, 0); root.updateMatrixWorld(true);
    assert.ok(castRay(0, -20.7, 2.6).some(hit => hit.object.name === 'one-room-303-door'), 'the closed door must still block the shooter');
    set.update(story, 0); root.updateMatrixWorld(true);
    for (const x of [-.6, 0, .6]) for (const z of [-20.7, -18.6]) for (const height of [1.8, 2.6, 3.5]) {
      const screen = new THREE.Vector3(center.x + x, center.y - 1 + height, center.z + z).project(game.camera);
      assert.ok(Math.abs(screen.x) < 1 && Math.abs(screen.y) < 1 && screen.z > -1 && screen.z < 1, 'the tested body point must be in the actual frame');
      const hits = castRay(x, z, height);
      assert.equal(hits.length, 0, `${first ? 'eye' : 'follow'} view at ${x}/${z}/${height} is blocked by ${hits[0]?.object.name || hits[0]?.object.type}`);
    }
  }
});

test('the final takeoff camera follows Neo above the skyline and V enters the airborne eye line', t => {
  const game = setup(t); const center = FILM_SETS.film_final_phone.center; const encounter = oneEncounter('flight', 'takeoff', 4.3);
  encounter.altitude = 22; encounter.flightX = 5; encounter.flightZ = -2; const neo = theOneRoot(encounter, 'neo'); game.state.currentLocation = neo.set;
  game.state.position = { ...filmPosition(neo.set, neo.x, neo.z), y: center.y + neo.y }; game.state.rotation = neo.yaw;
  game.state.currentAction = { type: 'idle', parameters: { theOne: { ...encounter, role: 'neo' } }, startedAt: 0, duration: 1, progress: 0 };
  game.controls.possess(game.state); game.step(.4); assert.ok(game.camera.position.y > center.y + 20);
  const screen = new THREE.Vector3(game.state.position.x, game.state.position.y + 2, game.state.position.z).project(game.camera);
  assert.ok(Math.abs(screen.x) < .6 && Math.abs(screen.y) < .65 && screen.z > -1 && screen.z < 1);
  game.key('KeyV'); game.key('KeyV', false); game.step(.1);
  assert.ok(game.camera.position.distanceTo(new THREE.Vector3(game.state.position.x, game.state.position.y + 2.35, game.state.position.z)) < .1);
  assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).z < -.7);
});

test('the machine funeral camera keeps carried Neo readable inside the central aisle', t => {
  const game = setup(t, Math.PI); const center = FILM_SETS.film_machine_core.center;
  game.camera.aspect = .72; game.camera.updateProjectionMatrix(); game.state.currentLocation = 'film_machine_core';
  game.state.isInMatrix = false; game.state.position = filmPosition('film_machine_core', 0, -30);
  game.state.currentAction = { type: 'idle', parameters: { epilogue: {
    kind: 'neo_carried', phase: 'transfer', elapsed: 1.6, total: 7.5, role: 'neo',
  } }, startedAt: 0, duration: 1, progress: 0 };
  game.controls.possess(game.state); game.step(.5);
  const stage = new THREE.Group(); stage.position.set(center.x, center.y - 1, center.z);
  const machine = new MachineCoreRenderer(stage); t.after(() => machine.dispose()); stage.updateMatrixWorld(true);
  const body = new THREE.Vector3(game.state.position.x, game.state.position.y + 1.1, game.state.position.z - .5).project(game.camera);
  assert.ok(Math.abs(body.x) < .55 && Math.abs(body.y) < .6 && body.z > -1 && body.z < 1,
    `Neo must remain the subject of the funeral shot: ${body.toArray().join(',')}`);
  for (const z of [-3, 3]) {
    const target = new THREE.Vector3(game.state.position.x, game.state.position.y + .4, game.state.position.z + z);
    const direction = target.clone().sub(game.camera.position);
    const hits = new THREE.Raycaster(game.camera.position, direction.clone().normalize(), .06, direction.length() - .05)
      .intersectObject(stage, true).filter(hit => {
        for (let object: THREE.Object3D | null = hit.object; object; object = object.parent) if (!object.visible) return false;
        return true;
      });
    assert.equal(hits.length, 0, 'the machine scenery must not obscure either end of the carried body');
    const end = target.project(game.camera);
    assert.ok(Math.abs(end.x) < .8 && Math.abs(end.y) < .76, `the whole carried silhouette must fit: ${end.toArray().join(',')}`);
  }
  game.key('KeyV'); game.key('KeyV', false); game.step(.1);
  assert.ok(game.camera.position.distanceTo(new THREE.Vector3(game.state.position.x, game.state.position.y + 1.25, game.state.position.z + .7)) < .08,
    'first person must stay at Neo eye height while the barge carries him');
});

test('the park establishing shot frames both speakers and V follows the seated Oracle’s actual eye line', t => {
  const game = setup(t, Math.PI), center = FILM_SETS.film_sunrise_garden.center;
  const encounter = { ...newTrilogyEpilogue('dawn'), phase: 'architect' as const, elapsed: 3.8 }, oracle = gardenPose(encounter, 'oracle');
  game.state.id = 'oracle'; game.state.currentLocation = 'film_sunrise_garden';
  game.state.position = filmPosition(game.state.currentLocation, oracle.x, oracle.z); game.state.rotation = oracle.yaw;
  game.state.currentAction = { type: 'idle', parameters: { epilogue: { ...encounter, role: 'oracle' } }, startedAt: 0, duration: 1, progress: 0 };
  for (const aspect of [16 / 9, 4 / 3, 9 / 16]) {
    game.camera.aspect = aspect; game.camera.updateProjectionMatrix(); game.controls.possess(game.state); game.step(.3);
    for (const role of ['oracle', 'architect'] as const) {
      const pose = gardenPose(encounter, role), subject = new THREE.Vector3(center.x + pose.x, center.y + (role === 'oracle' ? 1.5 : 1.9), center.z + pose.z).project(game.camera);
      assert.ok(Math.abs(subject.x) < .95 && Math.abs(subject.y) < .9 && subject.z > -1 && subject.z < 1, `${aspect}: ${role} missing from conversation ${subject.toArray()}`);
    }
  }
  const head = new THREE.Group(); head.name = 'oracle-head'; head.position.set(0, 2.05, 0); game.group.add(head);
  game.key('KeyV'); game.key('KeyV', false); game.step(.1); game.controls.syncNeoCarryCamera(game.group);
  const eye = head.localToWorld(new THREE.Vector3(0, 0, .27));
  assert.ok(game.camera.position.distanceTo(eye) < .001, 'sitting first person must use the animated head, not a standing camera offset');
  const direction = game.camera.getWorldDirection(new THREE.Vector3());
  game.document.pointerLockElement = game.canvas;
  game.event(game.document, 'mousemove', { movementX: 160, movementY: 30 }); game.step(.1); game.controls.syncNeoCarryCamera(game.group);
  assert.ok(direction.distanceTo(game.camera.getWorldDirection(new THREE.Vector3())) > .1, 'seated first person remains lookable');
});

test('mountain return flight keeps Neo and the southern route in frame in both views', t => {
  const game = setup(t, Math.PI); const center = FILM_SETS.film_mountain_range.center;
  game.state.currentLocation = 'film_mountain_range';
  game.state.position = { ...filmPosition('film_mountain_range', 0, 50), y: center.y + MOUNTAIN.altitude };
  game.state.currentAction = { type: 'move_to', parameters: { mountainFlight: { phase: 'flying', elapsed: 3, x: 0, z: 50, altitude: MOUNTAIN.altitude, attempt: 0 } }, startedAt: 0, duration: 1, progress: 0 };
  game.controls.possess(game.state); game.step(.5);
  const neo = new THREE.Vector3(game.state.position.x, game.state.position.y + 1.5, game.state.position.z).project(game.camera);
  assert.ok(Math.abs(neo.x) < .5 && Math.abs(neo.y) < .58 && neo.z > -1 && neo.z < 1, 'the flight body must clear the lower HUD');
  assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).z < -.6);
  game.key('KeyV'); game.key('KeyV', false); game.step(.1);
  assert.ok(game.camera.position.distanceTo(new THREE.Vector3(game.state.position.x, game.state.position.y + 2.3, game.state.position.z)) < .1);
  assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).z < -.9);
});

test('Smith courtyard flight is framed from beyond the wall with the courtyard behind Neo', t => {
  const game = setup(t, Math.PI); const center = FILM_SETS.film_oracle_courtyard.center;
  game.state.currentLocation = 'film_oracle_courtyard';
  game.state.position = { ...filmPosition('film_oracle_courtyard', 0, -42), y: center.y + 34 };
  game.state.currentAction = { type: 'idle', parameters: { burly: { phase: 'flight', elapsed: 1.2, attempt: 0, repelled: 2,
    staffSwings: 3, assimilation: 0, nextCopyAt: 0, role: 'neo' } }, startedAt: 0, duration: 1, progress: 0 };
  game.controls.possess(game.state); game.step(.5);
  assert.ok(game.camera.position.z < game.state.position.z - 8, 'the camera is outside the wall, facing into the courtyard');
  assert.ok(game.camera.position.y > game.state.position.y + 8, 'the camera sees the courtyard from above');
  const screen = new THREE.Vector3(game.state.position.x, game.state.position.y + 2, game.state.position.z).project(game.camera);
  assert.ok(Math.abs(screen.x) < .65 && Math.abs(screen.y) < .65 && screen.z > -1 && screen.z < 1);
  game.key('KeyV'); game.key('KeyV', false); game.step(.1);
  assert.ok(game.camera.position.distanceTo(new THREE.Vector3(game.state.position.x, game.state.position.y + 2.35, game.state.position.z)) < .1);
});

for (const phase of ['counter', 'exit_run'] as const) test(`the One ${phase} phase keeps V turning and locomotion live`, t => {
  const game = setup(t); const encounter = oneEncounter('return', phase, 0); const neo = theOneRoot(encounter, 'neo');
  game.state.currentLocation = neo.set; game.state.position = filmPosition(neo.set, 0, phase === 'counter' ? -9.5 : 8); game.state.rotation = Math.PI;
  game.state.currentAction = { type: 'idle', parameters: { theOne: { ...encounter, role: 'neo' } }, startedAt: 0, duration: 1, progress: 0 };
  game.controls.possess(game.state); game.key('KeyV'); game.key('KeyV', false); game.document.pointerLockElement = game.canvas;
  game.event(game.document, 'mousemove', { movementX: 560, movementY: 0 }); game.step(.2);
  assert.equal(game.controls.performing, false); assert.ok(Math.abs(angle(game.yaw(), Math.PI / 2)) < .08);
  game.key('KeyW'); game.step(.45); game.key('KeyW', false); assert.ok(game.group.position.x > game.state.position.x + .6);
});

test('the keyboard attack reaches the dream encounter while its camera owns movement', async t => {
  const { newReloaded } = await import('@auto_matrix/shared');
  const game = setup(t); game.state.currentLocation = 'film_trinity_roof'; game.state.position = filmPosition('film_trinity_roof', 0, -25);
  game.state.currentAction = { type: 'idle', parameters: { reloaded: { ...newReloaded('dream'), phase: 'falling', elapsed: 3.2, role: 'trinity' } }, startedAt: 0, duration: 1, progress: 0 };
  game.controls.possess(game.state); game.step(.2); assert.equal(game.controls.performing, true);
  game.key('KeyF'); assert.deepEqual(game.actions, ['attack']);
  game.key('KeyF', false); game.controls.update(.1, game.state, game.group, false); game.key('KeyF'); assert.deepEqual(game.actions, ['attack'], 'paused dream cannot fire');
});

test('the keyboard attack reaches Source corridor cover while the movement lock is active', t => {
  const game = setup(t);
  game.state.currentLocation = 'film_source_corridor';
  game.state.position = filmPosition('film_source_corridor', 1.65, -37.25);
  game.controls.possess(game.state);
  for (const [phase, running, attacks] of [['opening', true, 0], ['cover', false, 0], ['cover', true, 1], ['escaping', true, 1]] as const) {
    game.state.currentAction = { type: 'idle', parameters: { sourcePortal: { phase, elapsed: .4, attempts: 1, role: 'neo' } }, startedAt: 0, duration: 1, progress: 0 };
    game.controls.update(.1, game.state, game.group, running);
    assert.equal(game.controls.performing, true);
    game.key('KeyF'); game.key('KeyF', false);
    assert.deepEqual(game.actions, Array(attacks).fill('attack'), phase);
  }
});

test('F reaches the Hel garage disarm and counter windows while movement is locked', t => {
  const game = setup(t);
  game.state.id = 'trinity'; game.state.currentLocation = 'film_hel_garage';
  game.state.position = filmPosition('film_hel_garage', 5.3, -16.35);
  game.controls.possess(game.state);
  for (const [phase, running, paused, attacks] of [
    ['drawing', true, undefined, 0], ['counter', false, undefined, 0], ['counter', true, 'Seraph', 0],
    ['counter', true, undefined, 1], ['disarming', true, undefined, 1], ['combo', true, undefined, 2], ['striking', true, undefined, 2],
  ] as const) {
    game.state.currentAction = { type: 'idle', parameters: { helGarage: { phase, elapsed: .1, age: 4, hits: 0, door: 0,
      role: 'trinity', pair: 2, paused } }, startedAt: 0, duration: 1, progress: 0 };
    game.controls.update(.1, game.state, game.group, running);
    assert.equal(game.controls.performing, true);
    game.key('KeyF'); game.key('KeyF', false);
    assert.deepEqual(game.actions, Array(attacks).fill('attack'), phase);
  }
});

test('the keyboard attack reaches Trinity revival while the rooftop camera owns movement', async t => {
  const { newCatch } = await import('@auto_matrix/shared');
  const game = setup(t); game.state.currentLocation = 'film_trinity_roof'; game.state.position = filmPosition('film_trinity_roof', 0, -15);
  game.state.currentAction = { type: 'idle', parameters: { catch: { ...newCatch(), phase: 'pulse', elapsed: 1.1, role: 'neo' } }, startedAt: 0, duration: 1, progress: 0 };
  game.controls.possess(game.state); game.step(.2); assert.equal(game.controls.performing, true);
  game.key('KeyF'); assert.deepEqual(game.actions, ['attack']);
});

test('V enters the pickup rider view looking along the road and keeps mouse pitch available', async t => {
  const { newFreewayPickup } = await import('@auto_matrix/shared');
  const game = setup(t); game.state.id = 'trinity'; game.state.currentLocation = 'film_freeway_101';
  game.state.position = filmPosition('film_freeway_101', 12.25, 572);
  game.state.currentAction = { type: 'idle', parameters: { freewayPickup: { ...newFreewayPickup(), phase: 'mounted', role: 'trinity' } }, startedAt: 0, duration: 1e9, progress: 0 };
  game.controls.possess(game.state); game.step(.1);
  game.key('KeyV'); game.key('KeyV', false); game.controls.syncFreewayPickupCamera(game.group);
  const direction = game.camera.getWorldDirection(new THREE.Vector3());
  assert.ok(direction.y > -.1 && direction.z > .95, `rider V starts looking into the motorcycle: ${direction.toArray()}`);
  game.document.pointerLockElement = game.canvas;
  game.event(game.document, 'mousemove', { movementX: 160, movementY: 100 }); game.step(.1); game.controls.syncFreewayPickupCamera(game.group);
  assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).distanceTo(direction) > .25, 'mouse must still turn and look down');
});

test('F fires the carrier chain shot only while mounted, chained and running', async t => {
  const { newFreewayPickup } = await import('@auto_matrix/shared');
  const game = setup(t);
  game.state.id = 'trinity'; game.state.currentLocation = 'film_freeway_101';
  const pickup = { ...newFreewayPickup(), phase: 'mounted' as const, key: true, role: 'trinity' as const };
  game.state.currentAction = { type: 'idle', parameters: { freewayPickup: pickup }, startedAt: 0, duration: 1e9, progress: 0 };
  game.controls.possess(game.state); game.step(.1);
  assert.equal(game.controls.performing, true);
  game.key('KeyF'); game.key('KeyF', false);
  assert.deepEqual(game.actions, ['attack']);
  game.state.currentAction.parameters.freewayPickup = { ...pickup, phase: 'shooting' };
  game.step(.1); game.key('KeyF'); game.key('KeyF', false);
  game.state.currentAction.parameters.freewayPickup = { ...pickup, chain: false };
  game.step(.1); game.key('KeyF'); game.key('KeyF', false);
  game.state.currentAction.parameters.freewayPickup = pickup;
  game.step(.1, .1, false); game.key('KeyF');
  assert.deepEqual(game.actions, ['attack']);
});

test('pickup turns carry the first-person view with the body while preserving the player mouse offset', async t => {
  const { newFreewayPickup, freewayPickupRoot } = await import('@auto_matrix/shared');
  const game = setup(t); game.state.id = 'trinity'; game.state.currentLocation = 'film_freeway_101';
  const mounted = { ...newFreewayPickup(), phase: 'mounted' as const, key: true, role: 'trinity' as const };
  game.state.currentAction = { type: 'idle', parameters: { freewayPickup: mounted }, startedAt: 0, duration: 1e9, progress: 0 };
  game.controls.possess(game.state); game.step(.1); game.key('KeyV'); game.key('KeyV', false);
  game.document.pointerLockElement = game.canvas; game.event(game.document, 'mousemove', { movementX: 80, movementY: 0 }); game.step(.1);
  game.controls.syncFreewayPickupCamera(game.group);
  const before = game.camera.getWorldDirection(new THREE.Vector3());
  const key = { ...mounted, phase: 'key' as const, elapsed: 1.3 };
  game.state.currentAction.parameters.freewayPickup = key; game.state.rotation = freewayPickupRoot(key, 'trinity').yaw;
  game.step(.1); game.controls.syncFreewayPickupCamera(game.group);
  const after = game.camera.getWorldDirection(new THREE.Vector3());
  const angle = Math.atan2(after.x, after.z) - Math.atan2(before.x, before.z), expected = game.state.rotation;
  assert.ok(Math.abs(Math.atan2(Math.sin(angle - expected), Math.cos(angle - expected))) < .01,
    'the view must follow the scripted body turn without erasing mouse-look');
});

test('V frames the pickup chain shot once and leaves mouse look and the paused shot clock intact', async t => {
  const { newFreewayPickup, freewayPickupRoot } = await import('@auto_matrix/shared');
  const game = setup(t); game.state.id = 'trinity'; game.state.currentLocation = 'film_freeway_101';
  const shot = { ...newFreewayPickup(), phase: 'shooting' as const, elapsed: .52, key: true, chain: false, shotAt: 12, total: 12.02, role: 'trinity' as const };
  const pose = freewayPickupRoot(shot, 'trinity'); game.state.rotation = pose.yaw;
  game.state.position = { ...filmPosition('film_freeway_101', pose.x, pose.z), y: FILM_SETS.film_freeway_101.center.y + pose.y };
  game.state.currentAction = { type: 'idle', parameters: { freewayPickup: shot }, startedAt: 0, duration: 1e9, progress: 0 };
  game.controls.possess(game.state); game.step(.1, .1, false);
  for (let i = 0; i < 2; i++) {
    game.key('KeyV'); game.key('KeyV', false); game.controls.syncFreewayPickupCamera(game.group);
    const direction = game.camera.getWorldDirection(new THREE.Vector3());
    assert.ok(Math.abs(angle(Math.atan2(direction.x, direction.z), pose.yaw - .8)) < .001, 'repeated view changes cannot accumulate the shot framing offset');
    assert.ok(Math.abs(direction.y + Math.sin(.55)) < .001);
    game.document.pointerLockElement = game.canvas;
    game.event(game.document, 'mousemove', { movementX: 160, movementY: -40 }); game.step(.1, .1, false); game.controls.syncFreewayPickupCamera(game.group);
    const looked = game.camera.getWorldDirection(new THREE.Vector3());
    assert.ok(looked.distanceTo(direction) > .2, 'shot framing cannot overwrite subsequent mouse look');
    game.step(.3, .1, false); game.controls.syncFreewayPickupCamera(game.group);
    assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).distanceTo(looked) < .001);
    assert.deepEqual(game.controls.motion.freewayPickup, shot, 'free look cannot advance or refire the saved shot');
    game.key('KeyV'); game.key('KeyV', false); game.step(.1, .1, false);
  }
});

test('Trinity rescue first-person view responds to mouse yaw and pitch during flight and revival', async t => {
  const { newCatch, catchRoot } = await import('@auto_matrix/shared'); const game = setup(t, Math.PI);
  game.state.currentLocation = 'film_trinity_roof';
  for (const phase of ['flight', 'pulse'] as const) {
    const state = { ...newCatch(), phase, elapsed: 1 }, at = catchRoot(state, 'neo');
    game.state.position = filmPosition('film_trinity_roof', at.x, at.z); game.state.position.y += at.y;
    game.state.rotation = at.yaw; game.state.currentAction = { type: 'idle', parameters: { catch: { ...state, role: 'neo' } }, startedAt: 0, duration: 1e9, progress: 0 };
    game.controls.possess(game.state); game.controls.firstPerson = true; game.step(.1);
    const before = game.camera.getWorldDirection(new THREE.Vector3()); game.document.pointerLockElement = game.canvas;
    game.event(game.document, 'mousemove', { movementX: 180, movementY: 90 }); game.step(.1);
    assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).distanceTo(before) > .25, `${phase} keeps forcing the view forward`);
  }
});

test('the paused rescue first-person view uses the posed rig eye without erasing mouse direction', async t => {
  const { newCatch, catchRoot } = await import('@auto_matrix/shared'), game = setup(t);
  const state = { ...newCatch(), phase: 'pulse' as const, elapsed: .7 }, root = catchRoot(state, 'neo');
  game.state.id = 'neo'; game.state.currentLocation = 'film_trinity_roof'; game.state.position = filmPosition(game.state.currentLocation, root.x, root.z);
  game.state.currentAction = { type: 'idle', parameters: { catch: { ...state, role: 'neo' } }, startedAt: 0, duration: 1e9, progress: 0 };
  game.controls.possess(game.state); game.controls.firstPerson = true; game.step(.1, .1, false);
  const head = new THREE.Bone(); head.name = 'head'; head.position.set(-1.3, 1.95, .2); head.rotation.x = .5;
  head.userData.cameraEye = new THREE.Vector3(0, .1, .28); game.group.children[0].add(head);
  const before = game.camera.getWorldDirection(new THREE.Vector3()); game.controls.syncReloadedCatchCamera(game.group);
  assert.ok(game.camera.position.distanceTo(head.localToWorld(head.userData.cameraEye.clone())) < 1e-7);
  assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).distanceTo(before) < .001);
  assert.equal(game.controls.motion.catch!.elapsed, .7);
});

test('the rooftop rescue camera keeps the patient above the bottom subtitle panel', async t => {
  const { CATCH, newCatch, catchRoot } = await import('@auto_matrix/shared'), game = setup(t);
  for (const aspect of [16 / 9, .7]) {
    const state = { ...newCatch(), phase: 'extract_ready' as const }, root = catchRoot(state, 'neo');
    game.state.id = 'neo'; game.state.currentLocation = 'film_trinity_roof'; game.state.position = filmPosition(game.state.currentLocation, root.x, root.z);
    game.state.currentAction = { type: 'idle', parameters: { catch: { ...state, role: 'neo' } }, startedAt: 0, duration: 1e9, progress: 0 };
    game.camera.aspect = aspect; game.camera.updateProjectionMatrix(); game.controls.possess(game.state); game.step(.1, .1, false);
    game.camera.updateWorldMatrix(true, true);
    for (const z of [CATCH.patient.z - 1.17, CATCH.patient.z + .7]) {
      const point = filmPosition(game.state.currentLocation, CATCH.patient.x, z); point.y -= .4;
      const screen = new THREE.Vector3(point.x, point.y, point.z).project(game.camera);
      assert.ok(Math.abs(screen.x) < .85 && screen.y > -.28 && screen.y < .65, `patient is outside the usable frame: ${screen.toArray()}`);
    }
  }
});

test('switching V beside the rooftop patient initially aims from the posed eye at the wound, then permits free look', async t => {
  const { newCatch, catchRoot } = await import('@auto_matrix/shared'), game = setup(t), state = { ...newCatch(), phase: 'extract_ready' as const };
  const root = catchRoot(state, 'neo'); game.state.currentLocation = 'film_trinity_roof'; game.state.rotation = root.yaw;
  game.state.position = filmPosition(game.state.currentLocation, root.x, root.z);
  game.state.currentAction = { type: 'idle', parameters: { catch: { ...state, role: 'neo' } }, startedAt: 0, duration: 1e9, progress: 0 };
  game.controls.possess(game.state); game.step(.1, .1, false);
  const head = new THREE.Bone(); head.name = 'head'; head.position.set(0, 2.03, 1.12); head.userData.cameraEye = new THREE.Vector3(); game.group.children[0].add(head);
  game.group.updateWorldMatrix(true, true);
  const patient = new THREE.Group(), chest = new THREE.Bone(); chest.name = 'chest'; patient.add(chest);
  const wound = head.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(-.05, -1.4, -.12));
  chest.position.copy(wound).sub(new THREE.Vector3(-.02, .18, .3)); patient.updateWorldMatrix(true, true);
  game.key('KeyV'); game.key('KeyV', false); game.step(.1, .1, false); game.controls.syncReloadedCatchCamera(game.group, patient);
  game.camera.updateWorldMatrix(true, true); const screen = wound.clone().project(game.camera);
  assert.ok(Math.abs(screen.x) < .3 && Math.abs(screen.y) < .3 && screen.z > -1 && screen.z < 1, `V points at the empty roof instead of the wound: ${screen.toArray()}`);
  const before = game.camera.getWorldDirection(new THREE.Vector3()); game.document.pointerLockElement = game.canvas;
  game.event(game.document, 'mousemove', { movementX: 160, movementY: -120 }); game.step(.1, .1, false); game.controls.syncReloadedCatchCamera(game.group, patient);
  assert.ok(game.camera.getWorldDirection(new THREE.Vector3()).distanceTo(before) > .2, 'the patient aim overwrites mouse input');
  assert.equal(game.controls.motion.catch!.phase, 'extract_ready');
});

test('the rescue first-person camera preserves nearby sleeves and restores its regular clipping plane on exit', async t => {
  const { newCatch, catchRoot } = await import('@auto_matrix/shared'), game = setup(t);
  const state = { ...newCatch(), phase: 'reviving' as const, elapsed: .477 }, root = catchRoot(state, 'neo'), regular = game.camera.near;
  game.state.currentLocation = 'film_trinity_roof'; game.state.rotation = root.yaw;
  game.state.position = filmPosition(game.state.currentLocation, root.x, root.z);
  game.state.currentAction = { type: 'idle', parameters: { catch: { ...state, role: 'neo' } }, startedAt: 0, duration: 1e9, progress: 0 };
  game.controls.possess(game.state); game.step(.1, .1, false);
  assert.equal(game.camera.near, regular);
  game.key('KeyV'); game.key('KeyV', false); game.step(.1, .1, false);
  assert.equal(game.camera.near, .06, 'a half-metre clipping plane slices the medical sleeves open');
  game.key('KeyV'); game.key('KeyV', false); game.step(.1, .1, false);
  assert.equal(game.camera.near, regular, 'third-person rescue keeps its regular clipping plane');
  game.state.currentAction = null; game.controls.firstPerson = true; game.step(.1, .1, false);
  assert.equal(game.camera.near, regular, 'the close-interaction setting must not leak into ordinary play');
});


test('Roland’s table camera shows the interview across window shapes and V retains the actual seated eye and free mouse look', t => {
  const game = setup(t), center = FILM_SETS.film_hammer_deck.center;
  const visit = { ...newBaneInquiry(1,37), phase:'hearing' as const, role:'roland' as const, step:1, elapsed:13 };
  Object.assign(game.state,{id:'roland',position:filmPosition('film_hammer_deck',2.8,-18.7),rotation:-Math.PI/2,currentLocation:'film_hammer_deck',isInMatrix:false,
    currentAction:{type:'idle',parameters:{baneInquiry:visit},startedAt:0,duration:1e9,progress:0}});
  const head = new THREE.Group(); head.name='head';head.position.set(0,2.7,0);head.userData.cameraEye=new THREE.Vector3(0,.1,.22);game.group.children[0].add(head);
  game.controls.possess(game.state);game.step(.1,.05,false);
  const position=game.group.position.clone();game.key('KeyW');game.key('Space');game.step(.2);game.key('KeyW',false);game.key('Space',false);
  assert.ok(game.group.position.distanceTo(position)<.01,'predicted movement cannot walk or jump through the chair');
  t.mock.method(THREE.TextureLoader.prototype,'load',()=>new THREE.Texture());
  game.document.createElement=()=>({getContext:()=>({fillRect(){},fillText(){},beginPath(){},moveTo(){},lineTo(){},stroke(){}})});
  const room=new THREE.Group();room.position.set(center.x,center.y-1,center.z);const renderer=new BaneInquiryRenderer(room);
  try {
    for(const aspect of [16/9,.8]) {
      game.camera.aspect=aspect;game.camera.updateProjectionMatrix();game.step(.2,.05,false);game.controls.syncTrainmanChaseCamera(game.group,room);
      room.updateMatrixWorld(true);
      for(const role of ['bane','morpheus','maggie'] as const) {
        const root=BANE_INQUIRY.roots[role], face=new THREE.Vector3(center.x+root.x,center.y-1+3.45,center.z+root.z);
        const screen=face.clone().project(game.camera);assert.ok(Math.abs(screen.x)<.9&&Math.abs(screen.y)<.83,`${role}: face outside screen at ${aspect}`);
        const direction=face.clone().sub(game.camera.position),hits=new THREE.Raycaster(game.camera.position,direction.clone().normalize(),0,direction.length()-.2).intersectObject(room,true);
        assert.equal(hits.length,0,`${role}: furniture blocks the interview face`);
      }
    }
    game.key('KeyV');game.key('KeyV',false);game.step(.1);game.controls.syncTrainmanChaseCamera(game.group,room);
    const eye=head.localToWorld(head.userData.cameraEye.clone());assert.ok(game.camera.position.distanceTo(eye)<1e-6);
    const yaw=game.yaw();game.event(game.canvas,'mousedown',{button:2});game.event(game.document,'mousemove',{movementX:100,movementY:20});game.step(.1);
    assert.ok(Math.abs(angle(game.yaw(),yaw))>.08,'seated mouse look must remain free');
    game.state.currentAction=null;game.step(.1);assert.equal(game.controls.performing,false,'rising releases normal walking');
  } finally {renderer.dispose();}
});
