import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { FILM_SETS, ambushRetreatRoot } from '@auto_matrix/shared';
import { HeroModels } from '../packages/client/src/agents/HeroModel.js';
import { advanceMotion, newMotion, type MotionInput } from '../packages/client/src/agents/CharacterMotion.js';
import type { AmbushCoatSeam } from '../packages/client/src/agents/AmbushCoatSeam.js';

async function model() {
  const raw = await readFile(new URL('../packages/client/public/assets/characters/morpheus.glb', import.meta.url)), length = raw.readUInt32LE(12);
  const document = JSON.parse(raw.subarray(20, 20 + length).toString());
  for (const material of document.materials) { delete material.pbrMetallicRoughness.baseColorTexture; delete material.normalTexture; }
  document.images = []; document.textures = [];
  const json = Buffer.from(JSON.stringify(document)), padded = Buffer.alloc(Math.ceil(json.length / 4) * 4, 32); json.copy(padded);
  const bin = raw.subarray(20 + length), result = Buffer.alloc(20 + padded.length + bin.length);
  result.writeUInt32LE(0x46546c67); result.writeUInt32LE(2, 4); result.writeUInt32LE(result.length, 8);
  result.writeUInt32LE(padded.length, 12); result.writeUInt32LE(0x4e4f534a, 16); padded.copy(result, 20); bin.copy(result, 20 + padded.length);
  const source = await new GLTFLoader().parseAsync(result.buffer.slice(result.byteOffset, result.byteOffset + result.byteLength), '');
  const models = new HeroModels(new THREE.Texture(), new THREE.Texture());
  (models as unknown as { load: () => Promise<typeof source> }).load = async () => source;
  const rig = (await models.create('morpheus'))!, motion = newMotion();
  const input: MotionInput = { speed: 0, grounded: true, verticalVelocity: 0, turn: 0, ambushWardrobe: 'shirt' };
  models.animate(rig, advanceMotion(motion, input, 0), motion, input, 0); rig.root.updateMatrixWorld(true);
  return { models, rig };
}

function wardrobe(h: Awaited<ReturnType<typeof model>>) {
  return (h.models as unknown as { ambushWardrobes: Map<typeof h.rig, { sleeveBend: { update(enabled: boolean): void };
    tails: { setEnabled(enabled: boolean): void; seam: AmbushCoatSeam } }> }).ambushWardrobes.get(h.rig)!;
}
function surface(h: Awaited<ReturnType<typeof model>>) {
  return ['morpheus-ambush-coat', 'morpheus-ambush-shirt'].map(name => {
    const mesh = h.rig.root.getObjectByName(name) as THREE.SkinnedMesh;
    return ['position', 'normal'].map(name => Array.from(mesh.geometry.attributes[name].array));
  });
}

test('holding a corrected old-building sleeve pose reuses its complete surface instead of repeating vertex inversions', async t => {
  const h = await model(); t.after(() => h.models.dispose());
  const state = newMotion(), input: MotionInput = { speed: 0, grounded: true, verticalVelocity: 0, turn: 0, attack: 1, combo: 2, ambushWardrobe: 'coat' };
  for (let frame = 0; frame <= 15; frame++) h.models.animate(h.rig, advanceMotion(state, input, 1 / 60), state, input, 1 / 60);
  const sleeve = wardrobe(h).sleeveBend, before = surface(h), invert = THREE.Matrix3.prototype.invert;
  let inversions = 0;
  t.mock.method(THREE.Matrix3.prototype, 'invert', function(this: THREE.Matrix3) { inversions++; return invert.call(this); });
  for (let frame = 0; frame < 5; frame++) sleeve.update(true);
  assert.deepEqual(surface(h), before, 'keep every complete position and shading normal');
  assert.equal(inversions, 0, 'an unchanged corrected pose must not redo per-vertex skin inversions');
});

test('sleeve reuse invalidates on a changed elbow or morph and after costume release', async t => {
  const h = await model(); t.after(() => h.models.dispose());
  const state = newMotion(), input: MotionInput = { speed: 0, grounded: true, verticalVelocity: 0, turn: 0, attack: 1, combo: 2, ambushWardrobe: 'coat' };
  for (let frame = 0; frame <= 15; frame++) h.models.animate(h.rig, advanceMotion(state, input, 1 / 60), state, input, 1 / 60);
  const sleeve = wardrobe(h).sleeveBend, invert = THREE.Matrix3.prototype.invert;
  let inversions = 0;
  t.mock.method(THREE.Matrix3.prototype, 'invert', function(this: THREE.Matrix3) { inversions++; return invert.call(this); });
  const before = surface(h);
  h.rig.bones.get('elbow_R')!.rotation.x += .07;
  sleeve.update(true);
  assert.ok(inversions > 100, 'a real arm change refits its vertices');
  assert.notDeepEqual(surface(h), before, 'the changed arm is visibly represented');
  inversions = 0;
  const shirt = h.rig.root.getObjectByName('morpheus-ambush-shirt') as THREE.SkinnedMesh;
  shirt.morphTargetInfluences![0] = .5;
  sleeve.update(true);
  assert.ok(inversions > 100, 'a changed material-coordinate morph invalidates reuse');
  inversions = 0; sleeve.update(false); sleeve.update(true);
  assert.ok(inversions > 100, 'costume release must not leave a cached correction on the restored original');
});

test('holding the saved stair retreat reuses body contacts and retains the complete floor-clamped coat', async t => {
  const h = await model(); t.after(() => h.models.dispose());
  const progress = 53.775371300973724, root = ambushRetreatRoot(progress, 'morpheus'), center = FILM_SETS.film_ambush_house.center;
  // AgentRenderer's body origin is one metre below the player's saved centre.
  h.rig.root.position.set(center.x + root.x, center.y - 1 + root.y, center.z + root.z); h.rig.root.rotation.y = root.yaw;
  const state = newMotion(), input: MotionInput = { speed: 0, grounded: true, verticalVelocity: 0, turn: 0, armed: true, ambushWardrobe: 'coat',
    ambushEscort: { role: 'morpheus', progress, watching: false, retreat: true } };
  h.models.animate(h.rig, advanceMotion(state, input, 0), state, input, 0);
  const cloth = () => h.rig.panels.map(({ mesh }) => ['position', 'normal'].map(name => Array.from(mesh.geometry.attributes[name].array)));
  const before = cloth(), original = THREE.Mesh.prototype.getVertexPosition;
  assert.ok(before.flat(2).every(Number.isFinite), 'sample actual supported cloth, never accept NaN equality');
  let reads = 0;
  const inner = new Set(['morpheus-ambush-shirt', 'morpheus-ambush-coat', 'Tailored_trousers', 'shoes01']);
  t.mock.method(THREE.Mesh.prototype, 'getVertexPosition', function(this: THREE.Mesh, id: number, target: THREE.Vector3) {
    if (inner.has(this.name)) reads++; return original.call(this, id, target);
  });
  for (let frame = 0; frame < 5; frame++) h.models.animate(h.rig, advanceMotion(state, input, 0), state, input, 0);
  assert.deepEqual(cloth(), before, 'preserve every sewn, clamped position and shading normal at the actual stair save');
  assert.equal(reads, 0, 'an unchanged retreat must not skin the entire inner outfit again');
  input.ambushEscort!.progress += .2; input.speed = 4.2;
  h.models.animate(h.rig, advanceMotion(state, input, 0), state, input, 0);
  assert.ok(reads > 1000, 'real route and gait changes recompute contact');
  assert.notDeepEqual(cloth(), before, 'the moving garment follows the changed body');
  reads = 0;
  const outside = { ...input, realWorld: true, ambushWardrobe: undefined, ambushEscort: undefined };
  h.models.animate(h.rig, advanceMotion(state, outside, 0), state, outside, 0);
  h.models.animate(h.rig, advanceMotion(state, input, 0), state, input, 0);
  assert.ok(reads > 1000, 'leaving and returning refits the complete original costume');
  const tails = wardrobe(h).tails, update = tails.seam.update, rejected = new Error('contact fit rejected'); let fits = 0;
  t.mock.method(tails.seam, 'update', function(this: AmbushCoatSeam, ...args: Parameters<typeof update>) {
    if (++fits === 1) throw rejected; return update.apply(this, args);
  });
  tails.setEnabled(false); tails.setEnabled(true);
  assert.throws(() => h.models.animate(h.rig, advanceMotion(state, input, 0), state, input, 0), rejected);
  h.models.animate(h.rig, advanceMotion(state, input, 0), state, input, 0);
  assert.equal(fits, 2, 'a rejected contact fit must be retried, never reused as a completed surface');
});
