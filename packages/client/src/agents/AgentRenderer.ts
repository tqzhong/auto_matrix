import { poseReloadedCatchContact } from './ReloadedCatchPerformance.js';
import { crosscutPalm } from './CrosscutPerformance.js';
import { poseResurrectionPair } from './TheOnePerformance.js';
import { poseHammerPatient } from './HammerPatientPerformance.js';
import { poseHelProtection } from './HelCoatcheckPerformance.js';
import type { HelCoatcheckEncounter } from '@auto_matrix/shared';
import { AIR_RESCUE, HEL_DISARM, HEL_TRIO, OPENING_ESCAPE, OPENING_HOTEL, OPENING_ROOF_EXIT, WELLS_AFTERMATH, helDanceDoorDuration, helDanceDoorLocked, openingHotelAlleyGuard, openingHotelClimbed, openingHotelDiveMotion, type OpeningHotelEncounter, type OpeningPhoneEncounter } from '@auto_matrix/shared';
import { FILM_SCENES, FILM_SCENE_BY_ID, ZION_CAST, filmPosition, filmSetAt, lafayetteWelcomeRoot } from '@auto_matrix/shared';
import { contactMobilStrike } from './MobilRefusalPerformance.js';
import { contactMobilFamily } from './MobilFamilyPerformance.js';
import { poseFreewayTransferContact } from './FreewayPickupContact.js';
import { truckRoadRoot, freewayHandoffRoot, truckWeaponPairRoot, truckHoodRoot } from '@auto_matrix/shared';
import { freewayPickupRoot, freewayDriverRoot, freewayRideRoot } from '@auto_matrix/shared';
import { garageRiderPose, type GarageCarPose } from '@auto_matrix/shared';
import * as THREE from 'three';
import { hammerCrewRoot, hammerShipPose, logosCrewRoot, logosShipPose, logosFlightSet } from '@auto_matrix/shared';
import { CONNECTED_ROLES, OFFICE_AGENT_ROLES, BETRAYAL, AMBUSH_ESCAPE, AMBUSH_DOFF, MOUSE_ROOM_SHOTS, crosscutActive, type CrosscutGesture, FILM_SETS, groundHeight, mirrorGuidePose, ambushRouteRoot, ambushRetreatRoot, wetwallPose, sixthPose, bathroomFightRoot, basementDropPose, basementDropRoot, basementDropPlayback, CLUB, clubRoot, oracleCookieOwner, oracleReceptionRoot, officeClothing, type AmbushEscort, type AgentState, type CombatImpact, type FilmJourney, type WetwallPhase, type BasementDropPlayback, type ClubPhase } from '@auto_matrix/shared';
import { trackingContact } from './TrackingContact.js';
import { CharacterModels, weaponMuzzle, type CharacterRig } from './CharacterModel.js';
import { burlyStaffHeld, newMotion, type MotionInput } from './CharacterMotion.js';
import { poseBathroom } from './BathroomPerformance.js';
import { governmentPose, officeCustodyActive, smithFinaleLocked, truckRescuePose } from '@auto_matrix/shared';
import { OfficeCustodyPerformance } from './OfficeCustodyPerformance.js';
import { poseClub } from './ClubPerformance.js';
import { poseTruckRescue } from './TruckRescueContact.js';
import { poseSmithFinaleContact } from './SmithFinaleContact.js';
import { SmithEndingAppearance } from './SmithEndingAppearance.js';
import { poseUpperDigger } from './UpperDiggerPerformance.js';
import { poseDockDeparture, poseDockReunion, poseZionDepartureCharm, poseZionDepartureSpoon, type ZionDepartureGiftPose } from './DockReunionPerformance.js';
import { poseTempleDefense } from './TempleDefensePerformance.js';
import { ceasefireReunionPose, gardenPose, gardenGroundHeight, type CeasefireReunionRole, type TrilogyEpilogueGesture } from '@auto_matrix/shared';
import { poseCeasefireReunionPair } from './CeasefireReunionPerformance.js';
import { poseMobilReunionPair } from './MobilReunionPerformance.js';
import { contactOracleAbsorption } from './OracleAbsorptionPerformance.js';
import { OracleSmithAppearance } from './OracleSmithAppearance.js';
import { poseOracleExamination } from './OracleExaminationPerformance.js';
import { poseAmbushCallPair } from './AmbushCallPerformance.js';
import { prepareSkinnedMaterial } from './SkinnedPrecision.js';
import type { LightCulling } from '../engine/LightCulling.js';
import { cacheReadyProgramLocations } from '../engine/PrepareShaderProgram.js';
import { bitmapUploadImage, stageBitmapTexture } from '../engine/BitmapTextureRows.js';
import { prepareMeshBuffers } from '../engine/PrepareMeshBuffers.js';

export const FACTION_COLORS: Record<string, string> = {
  zion: '#90d7b1', civilians: '#d0c8a3', machines: '#ee8773', oracle: '#c6b1e7', merovingian: '#cda96c', exiles: '#88b5c5', smith_virus: '#f07565',
};
const openingScenes = ['m1_room303', 'm1_roofs', 'm1_phone_escape', 'm1_wake_up'];
const openingCast = new Set([
  ...openingScenes.flatMap(id => { const scene = FILM_SCENE_BY_ID[id]; return [scene.actor, ...scene.cast]; }),
  ...OPENING_HOTEL.officers.map(officer => officer.id), ...WELLS_AFTERMATH.roles,
]);
interface Entry {
  group: THREE.Group;
  body: THREE.Group;
  rig: CharacterRig;
  marker: THREE.Mesh;
  label: THREE.Sprite;
  state: AgentState;
  time: number;
  shadow: THREE.Mesh;
  hit?: number;
  impact?: number;
  shot?: number;
  speech?: { sprite: THREE.Sprite; age: number };
  mirrorGuide?: { from: number; to: number; progress: number; elapsed: number };
  oracleGuide?: { phase: 'approaching' | 'guiding' | 'returning'; from: number; to: number; progress: number; elapsed: number };
  ambushGuide?: { stairCat?: true; retreat?: true; role: AmbushEscort['role']; from: number; to: number; progress: number; elapsed: number };
  wetwallGuide?: { phase: WetwallPhase; from: number; to: number; progress: number; elapsed: number };
  clubGuide?: { phase: ClubPhase; from: number; to: number; progress: number; elapsed: number };
  openingRoofElapsed?: number;
  sixthElapsed?: number;
  bathroomElapsed?: number;
  hammerPilot?: boolean;
  logosPilot?: boolean;
  basementDropClock?: BasementDropPlayback;
  floorSupport?: { model: THREE.Object3D; pitch: number; roll: number; offset: number };
  combatBorrowed?: boolean;
}

export interface DojoOpponent {
  rig: CharacterRig;
  available(): boolean;
  animate(delta: number, input: MotionInput, distance: number): void;
  release(): void;
}

type OfficeCastStage = 'approach' | 'lift' | 'floor' | 'ledge' | 'arrest';
const ARREST_SKIN_MAPS = [['trinity', 'Anatomical_head_and_hands'], ['citizen_2', 'Red_dress_anatomy']] as const;
type OfficeColorProgram = NonNullable<THREE.WebGLRenderer['info']['programs']>[number] & { isReady(): boolean };

export class AgentRenderer {
  private agents = new Map<string, Entry>();
  private oracleSmith?: OracleSmithAppearance;
  private selected: string | null = null;
  private playerId: string | null = null;
  private firstPerson = false;
  private matrix = true;
  private playerMotion?: MotionInput;
  departureGift?: ZionDepartureGiftPose;
  private departureGiftClock?: { started: number; tick: number; fraction: number };
  private openingRoofAttempt?: number;
  private models = new CharacterModels();
  private preparedOpeningApartment = new WeakSet<THREE.Group>();
  private preparedLafayetteGuide = new WeakSet<THREE.Group>();
  private preparedLeVraiCast = new WeakSet<THREE.Group>();
  private lafayetteGuideTextures?: { gpu: THREE.WebGLRenderer['properties']; trinity: THREE.Group; steps?: Generator<void> };
  private hotelCastPreparation?: { gpu: THREE.WebGLRenderer['properties']; pursuit: boolean; heroes: THREE.Group[]; steps?: Generator<void> };
  private smithTexturePreparation?: { gpu: THREE.WebGLRenderer['properties']; smith: THREE.Group; steps?: Generator<void> };
  private wellsCastPreparation?: { gpu: THREE.WebGLRenderer['properties']; heroes: THREE.Group[]; meshes: THREE.Mesh[]; steps?: Generator<void> };
  private fallenFloorShapes = new WeakMap<THREE.Object3D, Float32Array>();
  private custody = new OfficeCustodyPerformance();
  private preparedOfficeActors?: WeakMap<THREE.Group, {
    gpu: THREE.WebGLRenderer['properties'];
    textures: THREE.Texture[];
    approachCompiled: boolean;
    floorPrograms?: OfficeColorProgram[];
  }>;
  private officeTextureUpload?: {
    gpu: THREE.WebGLRenderer['properties'];
    steps: Generator<void, boolean>;
  };
  private officeStreetShadows = {
    frustum: new THREE.Frustum(), projection: new THREE.Matrix4(), direction: new THREE.Vector3(), lightPosition: new THREE.Vector3(),
    bounds: new THREE.Sphere(new THREE.Vector3(), 9), hidden: [] as THREE.Mesh[],
  };
  private smithEnding?: SmithEndingAppearance;
  private meetingFrustum = new THREE.Frustum();
  private meetingProjection = new THREE.Matrix4();
  private meetingSkinBounds = new THREE.Sphere(new THREE.Vector3(), 7);
  private markerGeometry = new THREE.RingGeometry(2.1, 2.5, 32);
  private shadowGeometry = new THREE.PlaneGeometry(3, 3);
  private shadowTexture: THREE.CanvasTexture;
  private shadowMaterial: THREE.MeshBasicMaterial;

  constructor(private scene: THREE.Scene) {
    const canvas = document.createElement('canvas'); canvas.width = canvas.height = 64;
    const ctx = canvas.getContext('2d')!; const gradient = ctx.createRadialGradient(32, 32, 3, 32, 32, 32);
    gradient.addColorStop(0, '#00000090'); gradient.addColorStop(.45, '#00000045'); gradient.addColorStop(1, '#00000000');
    ctx.fillStyle = gradient; ctx.fillRect(0, 0, 64, 64);
    this.shadowTexture = new THREE.CanvasTexture(canvas);
    this.shadowMaterial = new THREE.MeshBasicMaterial({ map: this.shadowTexture, transparent: true, opacity: .55, depthWrite: false, toneMapped: false });
  }

  private bodyPresent(state: AgentState, journey?: FilmJourney): boolean {
    // The film set renders the collective as machinery, never as a second human below the platform.
    if (state.id === 'deus_ex_machina' && state.currentLocation === 'film_machine_core') return false;
    if (state.id === 'smith' && state.currentLocation === 'film_heart_hotel' && !state.controller
      && journey?.scene === 'm1_return' && !journey.visiting && (journey.theOne?.smithBurst || journey.step >= 2)) return false;
    if (state.status !== 'disconnected') return true;
    const epilogue = state.currentAction?.parameters.epilogue as MotionInput['epilogue'];
    return state.id === 'neo' && !state.isInMatrix && state.currentLocation === 'film_machine_core'
      && state.currentAction?.parameters.finaleComa === true && epilogue?.kind === 'neo_carried' && epilogue.role === 'neo';
  }

  updateAgent(id: string, state: AgentState, journey?: FilmJourney): void {
    let entry = this.agents.get(id);
    if (!entry) {
      const group = new THREE.Group();
      const opening = journey && !journey.visiting && openingScenes.includes(journey.scene);
      const stageShipBody = this.matrix && id.startsWith('body:');
      const rig = this.models.create(state, stageShipBody ? 'staged'
        : opening && id !== journey.actor ? (openingCast.has(id) ? 'staged' : 'deferred')
          : journey && !journey.visiting ? 'deferred' : 'eager');
      const body = rig.root;
      body.position.y = -1;
      const shadow = new THREE.Mesh(this.shadowGeometry, this.shadowMaterial);
      shadow.rotation.x = -Math.PI / 2; shadow.position.y = -.97;
      const color = FACTION_COLORS[state.faction] ?? '#91cfb0';
      const marker = new THREE.Mesh(this.markerGeometry, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.85, side: THREE.DoubleSide, depthTest: false, depthWrite: false }));
      marker.rotation.x = -Math.PI / 2;
      marker.position.y = 0.1;
      group.add(body, marker, shadow);
      const label = this.label(state.name, color, false);
      label.position.y = 7;
      group.add(label);
      group.position.set(state.position.x, state.position.y, state.position.z);
      this.scene.add(group);
      entry = { group, body, rig, marker, label, state, time: 0, shadow };
      this.agents.set(id, entry);
    }
    const progress = state.currentAction?.parameters.mirrorGuide;
    if (typeof progress === 'number') {
      const guide = entry.mirrorGuide;
      if (!guide || progress < guide.to || progress - guide.progress > 4) {
        entry.mirrorGuide = { from: progress, to: progress, progress, elapsed: .5 };
        const pose = mirrorGuidePose(progress), center = FILM_SETS.film_lafayette.center;
        entry.group.position.set(center.x + pose.x, state.position.y, center.z + pose.z);
      } else if (progress !== guide.to) entry.mirrorGuide = { from: guide.progress, to: progress, progress: guide.progress, elapsed: 0 };
    } else entry.mirrorGuide = undefined;
    const reception = state.currentAction?.parameters.oracleReception as MotionInput['oracleReception'];
    if (reception && (reception.phase === 'approaching' || reception.phase === 'guiding' || reception.phase === 'returning')) {
      const guide = entry.oracleGuide, progress = reception.progress;
      if (!guide || guide.phase !== reception.phase || progress < guide.to || progress - guide.progress > 4)
        entry.oracleGuide = { phase: reception.phase, from: progress, to: progress, progress, elapsed: .5 };
      else if (progress !== guide.to) entry.oracleGuide = { ...guide, from: guide.progress, to: progress, elapsed: 0 };
    } else entry.oracleGuide = undefined;
    const escort = state.currentAction?.parameters.ambushEscort as AmbushEscort | undefined;
    if (escort) {
      const guide = entry.ambushGuide, progress = escort.progress;
      if (!guide || guide.role !== escort.role || guide.stairCat !== escort.stairCat || guide.retreat !== escort.retreat || progress < guide.to || progress - guide.progress > 5)
        entry.ambushGuide = { stairCat: escort.stairCat, retreat: escort.retreat, role: escort.role, from: progress, to: progress, progress, elapsed: .5 };
      else if (progress !== guide.to) entry.ambushGuide = { ...guide, from: guide.progress, to: progress, elapsed: 0 };
    } else entry.ambushGuide = undefined;
    const wall = state.currentAction?.parameters.wetwall as MotionInput['wetwall'];
    if (wall) {
      const guide = entry.wetwallGuide, progress = wall.progress;
      if (!guide || guide.phase !== wall.phase || Math.abs(progress - guide.progress) > 5)
        entry.wetwallGuide = { phase: wall.phase, from: progress, to: progress, progress, elapsed: .5 };
      else if (progress !== guide.to) entry.wetwallGuide = { ...guide, from: guide.progress, to: progress, elapsed: 0 };
    } else entry.wetwallGuide = undefined;
    const club = state.currentAction?.parameters.club as MotionInput['club'];
    if (club) {
      const guide = entry.clubGuide, progress = club.elapsed;
      const end = guide?.phase === 'approaching' && ['ready', 'introduction'].includes(club.phase) ? CLUB.approach
        : guide?.phase === 'departing' && club.phase === 'done' ? CLUB.departure : undefined;
      if (guide && end !== undefined && end - guide.progress <= 1.5) {
        if (guide.to !== end) entry.clubGuide = { ...guide, from: guide.progress, to: end, elapsed: 0 };
      } else if (!guide || guide.phase !== club.phase || progress < guide.to || progress - guide.progress > 1.5)
        entry.clubGuide = { phase: club.phase, from: progress, to: progress, progress, elapsed: .5 };
      else if (progress !== guide.to) entry.clubGuide = { ...guide, from: guide.progress, to: progress, elapsed: 0 };
    } else entry.clubGuide = undefined;
    entry.sixthElapsed = (state.currentAction?.parameters.sixth as MotionInput['sixth'])?.elapsed;
    entry.bathroomElapsed = (state.currentAction?.parameters.bathroom as MotionInput['bathroom'])?.elapsed;
    entry.state = state;
    entry.group.visible = state.isInMatrix === this.matrix && this.bodyPresent(state, journey);
  }

  setSelected(id: string | null): void { this.selected = id; }
  setPlayer(id: string | null, firstPerson = false): void {
    const entry = id ? this.agents.get(id) : undefined;
    if (entry) {
      this.models.requestHero(entry.rig);
      if (id === 'morpheus' && id !== this.playerId && ['film_white_construct', 'film_real_desert'].includes(entry.state.currentLocation)) entry.rig.motion = newMotion();
    }
    this.playerId = id; this.firstPerson = firstPerson;
  }
  setPlayerMotion(motion: MotionInput): void { this.playerMotion = motion; }
  setWorld(matrix: boolean): void {
    this.matrix = matrix;
    for (const entry of this.agents.values()) entry.group.visible = entry.state.isInMatrix === matrix && this.bodyPresent(entry.state);
  }
  getAgent(id: string): THREE.Group | null { return this.agents.get(id)?.group ?? null; }
  getAgentBody(id: string): THREE.Group | undefined { return this.agents.get(id)?.body; }
  getAgentHero(id: string): THREE.Group | undefined { return this.agents.get(id)?.rig.hero?.root; }
  getAgentShadow(id: string): THREE.Mesh | undefined { return this.agents.get(id)?.shadow; }
  getAgentDetail(id: string): THREE.Group | undefined { return this.agents.get(id)?.rig.detail; }
  getAgentDistant(id: string): THREE.Mesh | undefined { return this.agents.get(id)?.rig.distant; }
  getShipEntryCast(id: string) {
    const entry = this.agents.get(id), hero = entry?.rig.hero;
    return { model: hero?.root ?? entry?.body, shadow: entry?.shadow, garments: hero && (() => this.models.prepareEarlyShipGarments(hero)) };
  }
  getDesertEntryCast(): THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial | THREE.MeshBasicMaterial>[] {
    const meshes = new Set<THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial | THREE.MeshBasicMaterial>>();
    const include = (object: THREE.Object3D) => {
      if (object instanceof THREE.Mesh && (object.material instanceof THREE.MeshStandardMaterial || object.material instanceof THREE.MeshBasicMaterial))
        meshes.add(object);
    };
    for (const id of ['neo', 'morpheus']) this.getAgentDetail(id)?.children.forEach(part => part.traverseVisible(include));
    // The first outdoor walking pose can reveal Neo's glasses and coat tails.
    const neo = this.agents.get('neo')?.rig.hero;
    neo?.glasses.traverse(include);
    neo?.panels.forEach(({ mesh }) => include(mesh));
    return [...meshes];
  }
  requestApartmentGuest(id: 'choi' | 'dujour'): THREE.Group | undefined {
    const guest = this.agents.get(id);
    if (!guest || guest.state.controller) return undefined;
    this.models.requestHero(guest.rig);
    return guest.rig.hero?.root;
  }
  prepareStoryCast(journey: FilmJourney): void {
    const index = FILM_SCENES.findIndex(scene => scene.id === (journey.visiting ?? journey.scene));
    if (index < 0) return;
    for (const scene of FILM_SCENES.slice(index, index + 2)) for (const id of [scene.actor, ...scene.cast, ...(scene.id === 'm2_freeway' ? ['agent_jackson'] : [])]) {
      const entry = this.agents.get(id);
      if (entry) this.models.requestHero(entry.rig);
    }
  }
  prepareOpeningHotelTextures(renderer: THREE.WebGLRenderer, hotel?: OpeningHotelEncounter): boolean {
    if (!hotel || hotel.phase === 'failed') { this.cancelOpeningHotelTextures(); return false; }
    const pursuit = !['trace', 'breach', 'combat'].includes(hotel.phase);
    const officers = OPENING_HOTEL.officers.map(({ id }) => this.getAgentHero(id));
    const cast = pursuit ? [this.getAgentHero('agent_brown'), ...officers, this.getAgentHero('smith')] : officers;
    const heroes = cast.filter((hero): hero is THREE.Group => hero !== undefined);
    if (!heroes.length) { this.cancelOpeningHotelTextures(); return false; }
    const gpu = renderer.properties;
    let prepared = this.hotelCastPreparation;
    if (!prepared || prepared.gpu !== gpu || prepared.pursuit !== pursuit || prepared.heroes.length !== heroes.length
      || prepared.heroes.some((hero, index) => hero !== heroes[index])) {
      this.cancelOpeningHotelTextures();
      const names = ['Anatomical_head_and_hands', 'Office_torso', 'short04', 'Tailored_coat_upper'];
      this.hotelCastPreparation = prepared = { gpu, pursuit, heroes, steps: this.prepareCastMaps(renderer, heroes, names, true) };
    }
    if (prepared.steps?.next().done) prepared.steps = undefined;
    return prepared.steps !== undefined;
  }
  private cancelOpeningHotelTextures(): void {
    this.hotelCastPreparation?.steps?.return(undefined);
    this.hotelCastPreparation = undefined;
  }
  prepareSmithTextures(renderer: THREE.WebGLRenderer, journey?: FilmJourney): void {
    const active = journey && !journey.visiting && (journey.scene === 'm1_city_chase' || journey.scene === 'm1_death');
    const smith = active ? this.getAgentHero('smith') : undefined;
    if (!smith) { this.cancelSmithTextures(); return; }
    let prepared = this.smithTexturePreparation;
    if (!prepared || prepared.smith !== smith || prepared.gpu !== renderer.properties) {
      this.cancelSmithTextures();
      const names = ['Anatomical_head_and_hands', 'short04', 'Tailored_coat_upper'];
      this.smithTexturePreparation = prepared = { gpu: renderer.properties, smith, steps: this.prepareCastMaps(renderer, [smith], names, true) };
    }
    if (prepared.steps?.next().done) prepared.steps = undefined;
  }
  private cancelSmithTextures(): void {
    this.smithTexturePreparation?.steps?.return(undefined);
    this.smithTexturePreparation = undefined;
  }
  get wellsCastMeshes(): readonly THREE.Mesh[] | undefined { return this.wellsCastPreparation?.meshes; }
  prepareWellsCast(renderer: THREE.WebGLRenderer, camera: THREE.Camera, phone?: OpeningPhoneEncounter): boolean {
    const beforeCast = phone?.phase === 'answering' || phone?.phase === 'connected' || phone?.phase === 'done' && !phone.aftermath;
    const heroes = beforeCast ? WELLS_AFTERMATH.roles.map(id => this.getAgentHero(id)).filter((hero): hero is THREE.Group => hero !== undefined) : [];
    if (!heroes.length) { this.cancelWellsCastPreparation(); return false; }
    const gpu = renderer.properties;
    let prepared = this.wellsCastPreparation;
    if (!prepared || prepared.gpu !== gpu || prepared.heroes.length !== heroes.length
      || prepared.heroes.some((hero, index) => hero !== heroes[index])) {
      this.cancelWellsCastPreparation();
      const cast = new Set<THREE.Mesh>();
      const collect = (object: THREE.Object3D) => { if (object instanceof THREE.Mesh) cast.add(object); };
      for (const hero of heroes) {
        for (const child of hero.children) child.traverseVisible(collect);
        // The closed mouth hides its teeth and tongue until the first line.
        hero.getObjectByName('smith-mouth')?.traverse(collect);
      }
      const meshes = [...cast];
      this.wellsCastPreparation = prepared = { gpu, heroes, meshes, steps: this.prepareWellsCastAssets(renderer, camera, heroes, meshes) };
    }
    if (prepared.steps?.next().done) prepared.steps = undefined;
    return prepared.steps !== undefined;
  }
  private *prepareWellsCastAssets(renderer: THREE.WebGLRenderer, camera: THREE.Camera, heroes: THREE.Group[], cast: THREE.Mesh[]): Generator<void> {
    yield* this.prepareCastMaps(renderer, heroes, ['Anatomical_head_and_hands', 'Tailored_coat_upper', 'short04']);
    // The eye color map also supplies the alpha mask for the first shadow draw.
    for (const { material } of cast) {
      if (!(material instanceof THREE.MeshStandardMaterial) || material.name !== 'Eyes' || !material.map?.version) continue;
      const texture = material.map;
      const uploaded = renderer.properties.get(texture) as { __webglTexture?: WebGLTexture };
      const image = !uploaded.__webglTexture && bitmapUploadImage(renderer, texture, 1024);
      if (image && (yield* stageBitmapTexture(renderer, texture, image))) yield;
    }
    const meshes: THREE.Mesh[] = [], geometries = new Set<THREE.BufferGeometry>();
    for (const object of cast) {
      if (geometries.has(object.geometry)) continue;
      meshes.push(object); geometries.add(object.geometry);
    }
    yield* prepareMeshBuffers(renderer, camera, meshes);
  }
  private *prepareCastMaps(renderer: THREE.WebGLRenderer, heroes: THREE.Group[], names: string[], normalMaps = false): Generator<void> {
    for (const hero of heroes) for (const name of names) {
      const mesh = hero.getObjectByName(name);
      if (!(mesh instanceof THREE.Mesh) || !(mesh.material instanceof THREE.MeshStandardMaterial)) continue;
      for (const texture of normalMaps ? [mesh.material.map, mesh.material.normalMap] : [mesh.material.map]) {
        if (!texture?.version) continue;
        const { __webglTexture } = renderer.properties.get(texture) as { __webglTexture?: WebGLTexture };
        const image = !__webglTexture && bitmapUploadImage(renderer, texture);
        if (image && (yield* stageBitmapTexture(renderer, texture, image))) yield;
      }
    }
  }
  private cancelWellsCastPreparation(): void {
    this.wellsCastPreparation?.steps?.return(undefined);
    this.wellsCastPreparation = undefined;
  }
  prepareLafayetteGuideTextures(renderer: THREE.WebGLRenderer, journey?: FilmJourney): void {
    const trinity = journey?.scene === 'm1_pills' && !journey.visiting && journey.step === 0 && !journey.hotel?.entered
      ? this.getAgentHero('trinity') : undefined;
    if (!trinity) { this.cancelLafayetteGuideTextures(); return; }
    let prepared = this.lafayetteGuideTextures;
    if (!prepared || prepared.trinity !== trinity || prepared.gpu !== renderer.properties) {
      this.cancelLafayetteGuideTextures();
      this.lafayetteGuideTextures = prepared = { gpu: renderer.properties, trinity,
        steps: this.prepareCastMaps(renderer, [trinity], ['Anatomical_head_and_hands']) };
    }
    if (prepared.steps?.next().done) prepared.steps = undefined;
  }
  private cancelLafayetteGuideTextures(): void {
    this.lafayetteGuideTextures?.steps?.return(undefined);
    this.lafayetteGuideTextures = undefined;
  }
  prepareOpeningApartmentActor(resumeDeparture = false): boolean {
    const neo = this.agents.get('neo'), hero = neo?.rig.hero;
    if (!neo || !hero || neo.rig.detail.visible || this.preparedOpeningApartment.has(hero.root)) return false;
    const state = neo.state;
    const call = state.currentAction?.parameters.wakeCall as MotionInput['wakeCall'];
    if (!state.isInMatrix || state.status !== 'alive' || state.controller
      || state.currentAction && !(resumeDeparture && call?.phase === 'leaving')
      || !['neo_apartment', 'film_anderson_flat'].includes(state.currentLocation)) return false;
    // Only prepare the loaded offstage rig. The distant representation and actor clock stay live.
    this.models.prepareHiddenHero(hero, { homeClothes: true });
    this.preparedOpeningApartment.add(hero.root);
    return true;
  }
  prepareLafayetteGuideActor(): boolean {
    const entry = this.agents.get('morpheus'), hero = entry?.rig.hero;
    if (!this.matrix || !entry || !hero || entry.group.visible || entry.state.isInMatrix
      || entry.state.status !== 'alive' || entry.state.controller || this.preparedLafayetteGuide.has(hero.root)) return false;
    const { group, body } = entry;
    const welcome = { role: 'morpheus', phase: 'approach', elapsed: 0 } as const;
    const at = lafayetteWelcomeRoot(welcome, welcome.role), position = filmPosition('film_lafayette', at.x, at.z);
    const previousPosition = group.position.clone(), previousBody = body.position.clone(), previousRotation = body.rotation.clone();
    try {
      // The coat fit uses world matrices. Prepare it at the actual greeting point on the hidden rig.
      group.position.copy(position); body.position.set(0, -1, 0); body.rotation.set(0, at.yaw, 0, 'XYZ');
      group.updateMatrixWorld(true);
      this.models.prepareHiddenHero(hero, { welcome });
      this.preparedLafayetteGuide.add(hero.root);
    } finally {
      group.position.copy(previousPosition); body.position.copy(previousBody); body.rotation.copy(previousRotation);
      group.updateMatrixWorld(true);
    }
    return true;
  }
  getNearbyOfficeActor(id: string, camera: THREE.Camera): THREE.Group | undefined {
    const group = this.getAgent(id);
    if (group?.visible && group.position.distanceToSquared(camera.position) <= 130 ** 2)
      return this.getAgentHero(id) ?? this.agents.get(id)?.rig.detail;
  }
  createThreatActor(state: AgentState) {
    const rig = this.models.create(state);
    return { rig, animate: (delta: number, input: MotionInput, distance: number) => this.models.animate(rig, delta, input, distance) };
  }
  takeDojoOpponent(): DojoOpponent | undefined {
    return this.takeFilmOpponent('morpheus');
  }
  takeTheOneOpponent(): DojoOpponent | undefined {
    return this.takeFilmOpponent('smith');
  }
  private takeFilmOpponent(id: 'morpheus' | 'smith'): DojoOpponent | undefined {
    const entry = this.agents.get(id), one = id === 'smith';
    if (!entry || entry.combatBorrowed) return;
    const available = () => this.agents.get(id) === entry && entry.state.currentLocation === (one ? 'film_heart_hotel' : 'film_kungfu_dojo')
      && entry.state.isInMatrix && entry.state.status === 'alive' && !entry.state.controller
      && (!one || entry.state.currentAction?.parameters.filmDuel === true);
    if (!available()) return;
    const { rig, group } = entry, { root, motion } = rig;
    const position = root.position.clone(), rotation = root.quaternion.clone(), visible = root.visible;
    entry.combatBorrowed = true; group.visible = false; root.visible = true;
    return { rig, available, animate: (delta, input, distance) => this.models.animate(rig, delta, input, distance), release: () => {
      entry.combatBorrowed = false;
      group.add(root); root.position.copy(position); root.quaternion.copy(rotation); root.visible = visible;
      rig.motion = motion;
      group.visible = entry.state.isInMatrix === this.matrix && this.bodyPresent(entry.state);
    } };
  }
  hideLafayetteStreetCast(): void {
    for (const id of ['apoc', 'switch']) {
      const entry = this.agents.get(id);
      if (entry?.state.currentLocation === 'film_extraction_car') entry.group.visible = false;
    }
  }
  cullOfficeStreetShadows(camera: THREE.Camera, sun: THREE.DirectionalLight, enclosedLiftFloor?: number): void {
    if (!sun.castShadow) return;
    const { frustum, projection, direction, lightPosition, bounds, hidden } = this.officeStreetShadows;
    if (enclosedLiftFloor === undefined) {
      camera.updateWorldMatrix(true, false);
      frustum.setFromProjectionMatrix(projection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    }
    sun.target.getWorldPosition(direction).sub(sun.getWorldPosition(lightPosition));
    if (enclosedLiftFloor !== undefined && direction.y >= 0) return;
    const otherViews: THREE.Frustum[] = [];
    let unboundedShadow = false;
    this.scene.traverseVisible(object => {
      if (!(object instanceof THREE.Light) || object === sun || !object.castShadow || !object.shadow) return;
      if (!object.shadow.autoUpdate && !object.shadow.needsUpdate) return;
      if (object instanceof THREE.SpotLight || object instanceof THREE.DirectionalLight) {
        object.updateWorldMatrix(true, false); object.target.updateWorldMatrix(true, false);
        object.shadow.updateMatrices(object);
        otherViews.push(object.shadow.getFrustum());
      } else unboundedShadow = true;
    });
    if (unboundedShadow) return;
    for (const { group, state } of this.agents.values()) {
      if (!group.visible || state.controller || group.position.y > 15) continue;
      if (!state.id.startsWith('citizen_') && !state.id.startsWith('agent_')
        && !['smith', 'courier', 'rhineheart'].includes(state.id)) continue;
      // Street-level pedestrians at the tower entrance can have the office location.
      if (state.currentLocation !== 'downtown' && state.currentLocation !== 'metacortex_office') continue;
      // Enclose the regular street cast, with room for the shadow filter at the edge of the view.
      group.getWorldPosition(bounds.center).y += 2;
      // Shadows travel away from the receivers above the car floor or inside the camera frustum.
      const missesView = enclosedLiftFloor === undefined
        ? frustum.planes.some(plane => plane.normal.dot(direction) <= 0 && plane.distanceToPoint(bounds.center) < -bounds.radius)
        : bounds.center.y + bounds.radius < enclosedLiftFloor;
      if (!missesView || otherViews.some(view => view.intersectsSphere(bounds))) continue;
      group.traverseVisible(object => {
        if (!(object instanceof THREE.Mesh) || !object.castShadow) return;
        hidden.push(object); object.castShadow = false;
      });
    }
  }
  restoreOfficeStreetShadows(): void {
    const { hidden } = this.officeStreetShadows;
    for (const mesh of hidden) mesh.castShadow = true;
    hidden.length = 0;
  }
  prepareOfficeCast(renderer: THREE.WebGLRenderer, camera: THREE.Camera, lighting: LightCulling, stage: OfficeCastStage): boolean {
    if (this.continueOfficeTexture(renderer)) return true;
    if (stage === 'arrest') {
      // The motorcycle shot and the sedan's turn reveal these existing skin maps.
      for (const [id, name] of ARREST_SKIN_MAPS) {
        const mesh = this.getNearbyOfficeActor(id, camera)?.getObjectByName(name);
        const map = mesh instanceof THREE.Mesh && mesh.material instanceof THREE.MeshStandardMaterial ? mesh.material.map : undefined;
        if (!map?.version || !bitmapUploadImage(renderer, map)) continue;
        const { __webglTexture } = renderer.properties.get(map) as { __webglTexture?: WebGLTexture };
        if (__webglTexture) continue;
        this.prepareOfficeTexture(renderer, map);
        return true;
      }
      return false;
    }
    if (stage === 'floor') {
      for (const id of ['rhineheart', 'citizen_1', 'citizen_2', ...OFFICE_AGENT_ROLES])
        if (this.prepareOfficeActor(renderer, camera, lighting, stage, id)) return true;
      return false;
    }
    if (stage === 'lift' && this.prepareOfficeActor(renderer, camera, lighting, stage)) return true;
    // The street approach prepares the pedestrian's color maps before the detailed model draws.
    const hero = this.getNearbyOfficeActor('citizen_2', camera), hair = hero?.getObjectByName('Red_dress_hair');
    const textures: (THREE.Texture | null)[] = [];
    if (stage !== 'lift') {
      const body = hero?.getObjectByName('Red_dress_anatomy');
      if (body instanceof THREE.SkinnedMesh && body.visible && body.material instanceof THREE.MeshStandardMaterial)
        textures.push(body.material.map);
    }
    if (hair instanceof THREE.SkinnedMesh && hair.visible && hair.material instanceof THREE.MeshStandardMaterial) {
      const { material } = hair;
      if (stage === 'approach' || (hair.castShadow && (material.alphaTest || material.alphaHash || material.alphaToCoverage)))
        textures.push(material.map, material.alphaMap);
    }
    for (const texture of textures) {
      const image = texture?.image as { complete?: boolean } | null | undefined;
      if (!texture?.version || !image || image.complete === false) continue;
      const uploaded = renderer.properties.get(texture) as { __version?: number; __webglTexture?: WebGLTexture };
      if (uploaded.__version === texture.version) continue;
      if (stage === 'approach' && (uploaded.__webglTexture || !bitmapUploadImage(renderer, texture))) continue;
      this.prepareOfficeTexture(renderer, texture);
      return true;
    }
    return stage === 'approach' && this.prepareOfficeActor(renderer, camera, lighting, stage);
  }
  private prepareOfficeActor(renderer: THREE.WebGLRenderer, camera: THREE.Camera, lighting: LightCulling, stage: Exclude<OfficeCastStage, 'ledge' | 'arrest'>, id = 'rhineheart'): boolean {
    const actor = this.getAgent(id), model = this.getAgentHero(id), hero = model ?? this.getAgentDetail(id);
    // Detailed actors start rendering at 100 units. Leave room for several uploads on the approach.
    if (!actor?.visible || !hero || model && !model.visible || actor.position.distanceToSquared(camera.position) > 130 ** 2) return false;
    const cache = this.preparedOfficeActors ??= new WeakMap();
    let prepared = cache.get(hero);
    if (!prepared || prepared.gpu !== renderer.properties) {
      const textures = new Set<THREE.Texture>();
      const visible = hero.visible; hero.visible = true;
      try {
        hero.traverseVisible(object => {
          if (!(object instanceof THREE.Mesh) || !(object.material instanceof THREE.MeshStandardMaterial)) return;
          const material = object.material;
          for (const map of [material.map, material.normalMap, material.bumpMap, material.alphaMap,
            material.roughnessMap, material.metalnessMap, material.emissiveMap, material.aoMap]) {
            if (map?.image && map.version > 0) textures.add(map);
          }
        });
      } finally { hero.visible = visible; }
      prepared = { gpu: renderer.properties, textures: [...textures], approachCompiled: false };
      cache.set(hero, prepared);
    }
    const programs = renderer.info.programs;
    if (stage === 'floor' && prepared.floorPrograms?.length) {
      // Finish one linked program per frame before the actor first enters the view.
      const ready = prepared.floorPrograms.findIndex(program => programs?.includes(program) && program.isReady());
      if (ready >= 0) {
        cacheReadyProgramLocations(renderer, prepared.floorPrograms.splice(ready, 1)[0]);
        return true;
      }
    }
    for (let texture = prepared.textures.shift(); texture; texture = prepared.textures.shift()) {
      const uploaded = renderer.properties.get(texture) as { __version?: number };
      if (uploaded.__version !== texture.version) {
        this.prepareOfficeTexture(renderer, texture);
        return true;
      }
    }
    const compiled = stage === 'floor' ? prepared.floorPrograms !== undefined : prepared.approachCompiled;
    if (stage === 'lift' || compiled || !renderer.extensions.has('KHR_parallel_shader_compile')) return false;
    const start = programs?.length ?? 0;
    const previous = renderer.getRenderTarget(), target = new THREE.WebGLRenderTarget(1, 1);
    const visible = hero.visible; hero.visible = true;
    try {
      renderer.setRenderTarget(target);
      hero.traverse(object => {
        if (object instanceof THREE.SkinnedMesh && !Array.isArray(object.material)) prepareSkinnedMaterial(object.material);
      });
      lighting.compileSubject(renderer, camera, hero);
      if (stage === 'floor') prepared.floorPrograms = (programs?.slice(start) ?? []) as OfficeColorProgram[];
      else prepared.approachCompiled = true;
    } finally {
      hero.visible = visible;
      renderer.setRenderTarget(previous);
      target.dispose();
    }
    return true;
  }
  private prepareOfficeTexture(renderer: THREE.WebGLRenderer, texture: THREE.Texture): void {
    const { __webglTexture } = renderer.properties.get(texture) as { __webglTexture?: WebGLTexture };
    const image = !__webglTexture && bitmapUploadImage(renderer, texture);
    if (!image) { renderer.initTexture(texture); return; }
    this.officeTextureUpload = { steps: stageBitmapTexture(renderer, texture, image), gpu: renderer.properties };
    if (!this.continueOfficeTexture(renderer)) renderer.initTexture(texture);
  }
  private continueOfficeTexture(renderer: THREE.WebGLRenderer): boolean {
    const upload = this.officeTextureUpload;
    if (!upload) return false;
    if (upload.gpu !== renderer.properties) { this.cancelOfficeCastTexture(); return false; }
    try {
      const step = upload.steps.next();
      if (!step.done) return true;
      if (step.value) this.officeTextureUpload = undefined;
      else this.cancelOfficeCastTexture();
      return step.value;
    } catch (error) {
      this.cancelOfficeCastTexture();
      throw error;
    }
  }
  cancelOfficeCastTexture(): void {
    const upload = this.officeTextureUpload;
    if (!upload) return;
    this.officeTextureUpload = undefined;
    upload.steps.return(false);
    this.preparedOfficeActors = undefined;
  }
  prepareSmithEntrance(renderer: THREE.WebGLRenderer, camera: THREE.Camera): void {
    this.smithEnding?.prepareEntrance(renderer, camera, this.scene);
  }
  prepareOracleReplacement(renderer: THREE.WebGLRenderer, camera: THREE.Camera, lighting: LightCulling): void {
    this.oracleSmith?.prepareReplacement(renderer, camera, lighting);
  }
  protectHelAttendant(attendant?: THREE.Object3D, state?: HelCoatcheckEncounter): void {
    const entry = this.agents.get('seraph'); if (!entry) return;
    poseHelProtection(entry.rig, entry.state.controller || entry.state.status !== 'alive' ? undefined : attendant, state);
  }
  getAgentState(id: string): AgentState | null { return this.agents.get(id)?.state ?? null; }
  getAgentIds(): string[] { return [...this.agents.keys()].filter(id => !id.startsWith('body:')); }
  getPhysicalBody(id: string): THREE.Group | undefined { return this.agents.get(`body:${id}`)?.body ?? this.getAgentBody(id); }
  muzzle(id: string, hand?: number): THREE.Vector3 | undefined { const entry = this.agents.get(id); return entry ? weaponMuzzle(entry.rig, hand) : undefined; }
  updateActionIndicator(_id: string, _type: string): void {}
  impact(hit: CombatImpact): void {
    const target = this.agents.get(hit.target); const source = this.agents.get(hit.source);
    if (target) target.hit = performance.now();
    if (source) source.impact = performance.now();
    if (source && hit.shot) source.shot = performance.now();
  }

  private supportFallenBody(entry: Entry): void {
    const model = entry.rig.detail.visible ? entry.rig.hero?.root ?? entry.rig.detail : entry.rig.distant;
    const pitch = entry.body.rotation.x, roll = entry.body.rotation.z;
    let support = entry.floorSupport;
    if (!support || support.model !== model || support.pitch !== pitch || support.roll !== roll) {
      let points = this.fallenFloorShapes.get(model);
      if (!points) {
        entry.group.updateWorldMatrix(true, false); entry.group.updateMatrixWorld(true);
        const point = new THREE.Vector3(), inverse = entry.body.matrixWorld.clone().invert(), posed: number[] = [];
        // The falling pose is fixed in body space as the root rotates.
        // Skin once per loaded model, retaining the actual indexed silhouette.
        model.traverseVisible(object => {
          if (!(object instanceof THREE.Mesh)) return;
          const index = object.geometry.index, count = index?.count ?? object.geometry.attributes.position.count;
          const vertices = index ? new Set<number>(index.array) : Array.from({ length: count }, (_, i) => i);
          for (const vertex of vertices) {
            object.getVertexPosition(vertex, point); object.localToWorld(point); point.applyMatrix4(inverse);
            posed.push(point.x, point.y, point.z);
          }
        });
        points = Float32Array.from(posed); this.fallenFloorShapes.set(model, points);
      }
      entry.body.updateWorldMatrix(true, false);
      const matrix = entry.body.matrixWorld.elements;
      let lowest = Infinity;
      for (let i = 0; i < points.length; i += 3)
        lowest = Math.min(lowest, matrix[1] * points[i] + matrix[5] * points[i + 1] + matrix[9] * points[i + 2]);
      support = { model, pitch, roll, offset: Number.isFinite(lowest) ? .005 - lowest : 0 };
      entry.floorSupport = support;
    }
    entry.body.position.y += support.offset;
  }

  update(delta: number, camera?: THREE.Camera, speed = 1, tick = 0, journey?: FilmJourney, garageCar?: GarageCarPose): boolean {
    const scene = journey?.visiting ?? journey?.scene;
    const departure = journey?.scene === 'm2_departure' && !journey.visiting && !this.matrix ? journey : undefined;
    const giver = departure?.step === 0 ? this.agents.get('zee') : departure?.step === 2 ? this.agents.get('kid') : undefined;
    const receiver = departure?.step === 0 ? this.agents.get('link') : departure?.step === 2 ? this.agents.get('neo') : undefined;
    const giftPresent = giver?.state.status === 'alive' && receiver?.state.status === 'alive' && !giver.state.controller
      && (!receiver.state.controller || departure?.step === 2 && this.playerId === 'neo')
      && giver.state.currentLocation === 'film_zion_hangar' && receiver.state.currentLocation === 'film_zion_hangar';
    const spoonHandoff = giftPresent && departure?.step === 2 && departure.started !== undefined;
    const prepareRequestCast = !journey?.visiting && (!this.playerId || this.playerId === journey?.actor);
    const prepareOracleRequest = prepareRequestCast && journey?.scene === 'm3_trainman' && journey.step >= 3;
    const prepareOracleLast = prepareRequestCast && journey?.scene === 'm3_mobil_release' && journey.step >= 1;
    const prepareDiscovery = prepareRequestCast && journey?.scene === 'm3_zion_prepare' && journey.step >= 3;
    const prepareTrainmanChase = prepareRequestCast && journey?.scene === 'm3_oracle_request' && journey.step >= 3;
    const opening = scene && scene !== 'm1_wake_up' && openingScenes.includes(scene) ? FILM_SCENE_BY_ID[scene] : undefined;
    const playerEntry = this.playerId ? this.agents.get(this.playerId) : undefined;
    const player = playerEntry?.state;
    const openingSet = this.matrix && opening && player?.isInMatrix && filmSetAt(player.position, true)?.id === opening.set ? opening.set : undefined;
    const adamsSet = this.matrix && player?.isInMatrix && this.playerId === journey?.actor
      && (scene === 'm1_bridge' || scene === 'm1_bug' || scene === 'm1_pills' || scene === 'm1_mirror')
      ? filmSetAt(player.position, true) : undefined;
    const adamsStreet = adamsSet?.architecture === 'bridge' || adamsSet?.architecture === 'car' || adamsSet?.architecture === 'lafayette';
    const playerSet = player && this.playerId === journey?.actor && player.isInMatrix === this.matrix
      && ((scene === 'm1_pod' || scene === 'm1_sentinels' || scene === 'm2_stop_sentinels') && !this.matrix
        || (scene === 'm1_interrogation' || scene === 'm1_construct' || scene === 'm1_truth_exit' || scene === 'm1_jump' || scene === 'm1_red_dress' || scene === 'm1_bullet_dodge'
          || scene === 'm2_meeting' && player.currentLocation === 'film_captains_meeting'
          || scene === 'm2_seraph' && player.currentLocation === 'film_seraph_teahouse'
          || scene === 'm2_backdoors' && player.currentLocation === 'film_backdoor_hall'
          || (scene === 'm2_bench' || scene === 'm2_burly') && player.currentLocation === 'film_oracle_courtyard'
          || (scene === 'm2_merovingian' || scene === 'm2_persephone') && player.currentLocation === 'film_le_vrai'
          || scene === 'm2_library' && player.currentLocation === 'film_keymaker_workshop'
          || scene === 'm2_garage' && player.currentLocation === 'film_chateau_garage'
          || scene === 'm2_plan' && player.currentLocation === 'film_operation_room'
          || (scene === 'm2_power' || scene === 'm2_blackout') && player.currentLocation === 'film_power_station'
          || scene === 'm2_backup' && player.currentLocation === 'film_backup_station'
          || scene === 'm2_architect' && player.currentLocation === 'film_architect_room'
          || (scene === 'm3_oracle_last' || scene === 'm3_oracle_absorbed') && player.currentLocation === 'film_oracle_home'
          || (scene === 'm3_hel_entry' || scene === 'm3_hel_bargain') && player.currentLocation === 'film_club_hel'
          || (scene === 'm2_freeway' || scene === 'm2_trucks') && ['film_freeway_101', 'film_freeway_trucks'].includes(player.currentLocation)) && this.matrix)
      ? filmSetAt(player.position, this.matrix)?.id : undefined;
    const zionSet = player && !player.isInMatrix && !this.matrix && this.playerId === journey?.actor && scene
      && ZION_CAST[scene] && FILM_SETS[FILM_SCENE_BY_ID[scene].set].world === 'real'
      ? filmSetAt(player.position, false)?.id : undefined;
    const isolatedSet = playerSet === 'film_power_plant_pods' || playerSet === 'film_white_construct' || playerSet === 'film_agent_interrogation'
      || playerSet === 'film_jump_roofs' || playerSet === 'film_red_dress_plaza' || playerSet === 'film_service_tunnels'
      || playerSet === 'film_government_roof' || playerSet === 'film_captains_meeting' || playerSet === 'film_seraph_teahouse'
      || playerSet === 'film_backdoor_hall' || playerSet === 'film_oracle_courtyard' || playerSet === 'film_le_vrai'
      || playerSet === 'film_keymaker_workshop' || playerSet === 'film_chateau_garage' || playerSet === 'film_operation_room'
      || playerSet === 'film_power_station' || playerSet === 'film_backup_station' || playerSet === 'film_architect_room'
      || playerSet === 'film_club_hel' || playerSet === 'film_oracle_home'
      || playerSet === 'film_freeway_101' || playerSet === 'film_freeway_trucks' ? playerSet : zionSet;
    const relayCast = this.playerId === journey?.actor && !this.matrix && !journey?.visiting
      && (scene === 'm1_cypher_console' || scene === 'm2_vigilant' || scene === 'm2_relay' || scene === 'm2_ship_lost' || scene === 'm3_bane_questions' || scene === 'm3_logos_plan' || scene === 'm3_zion_prepare' || scene === 'm3_maggie_discovery' || scene === 'm3_bane') ? FILM_SCENE_BY_ID[scene] : undefined;
    const roof = journey?.scene === 'm1_roofs' && !journey.visiting ? journey.openingRoof : undefined;
    const roofExit = player?.currentAction?.parameters.roofExit as MotionInput['roofExit'];
    const rooftopRun = openingSet === 'film_hotel_roofs' && roof?.phase === 'running' && !roofExit
      && player?.position.y === FILM_SETS.film_hotel_roofs.center.y && player.velocity.y === 0;
    const wellsRun = openingSet === 'film_wells_phone' && journey?.openingPhone?.phase === 'running';
    const escapeGait = openingSet === 'film_heart_hotel' && journey?.openingHotel?.phase === 'corridor' || rooftopRun || wellsRun;
    const footstepActor = escapeGait
      && !journey?.visiting && journey?.actor === this.playerId && player?.status === 'alive' && speed > 0
      && this.playerMotion?.grounded && this.playerMotion.speed > .1
      && Math.hypot(player.velocity.x, player.velocity.z) > .1 ? playerEntry : undefined;
    const previousStep = Math.floor((footstepActor?.rig.motion.phase ?? 0) * 2);
    const insideStairwell = roof && roofExit?.stairwell && roofExit.elapsed >= OPENING_ROOF_EXIT.land;
    const roofRestarted = roof?.phase === 'running' && roof.attempts > 0 && roof.attempts !== this.openingRoofAttempt;
    this.openingRoofAttempt = roof?.attempts;
    const meetingCamera = camera && !(camera instanceof THREE.ArrayCamera) && this.matrix && this.playerId === journey?.actor
      && journey.scene === 'm2_meeting' && !journey.visiting ? camera : undefined;
    if (meetingCamera) {
      meetingCamera.updateMatrixWorld();
      this.meetingFrustum.setFromProjectionMatrix(this.meetingProjection.multiplyMatrices(meetingCamera.projectionMatrix, meetingCamera.matrixWorldInverse));
    }
    const farewellFrames: { entry: Entry; gesture: NonNullable<MotionInput['farewell']> }[] = [];
    let upperSupport: { entry: Entry; gesture: NonNullable<MotionInput['upperDigger']> } | undefined;
    const savedEpilogue = journey?.scene === 'm3_ceasefire' && !journey.visiting ? journey.epilogue : undefined;
    const fastEpilogue = this.playerId === journey?.actor ? this.playerMotion?.epilogue : undefined;
    const reunionClock = savedEpilogue && fastEpilogue?.kind === savedEpilogue.kind
      && fastEpilogue.total >= savedEpilogue.total ? fastEpilogue : savedEpilogue;
    const savedGarden = journey?.scene === 'm3_dawn' && !journey.visiting ? journey.epilogue : undefined;
    const gardenClock = savedGarden && fastEpilogue?.kind === savedGarden.kind
      && fastEpilogue.parkArrivalVersion === savedGarden.parkArrivalVersion
      && fastEpilogue.total >= savedGarden.total ? fastEpilogue : savedGarden;
    const savedPickup = journey?.scene === 'm2_freeway' && journey.step === 0 && !journey.visiting ? journey.freewayPickup : undefined;
    const fastPickup = this.playerId === journey?.actor ? this.playerMotion?.freewayPickup : undefined;
    const pickupClock = savedPickup && fastPickup?.attempts === savedPickup.attempts && fastPickup.total >= savedPickup.total ? fastPickup : savedPickup;
    const savedHandoff = journey?.scene === 'm2_freeway' && journey.step === 2 && !journey.visiting ? journey.freewayHandoff : undefined;
    const fastHandoff = this.playerId === journey?.actor ? this.playerMotion?.freewayHandoff : undefined;
    const handoffClock = savedHandoff && fastHandoff?.attempt === savedHandoff.attempt && fastHandoff.total >= savedHandoff.total ? fastHandoff : savedHandoff;
    const savedRoad = journey?.scene === 'm2_trucks' && !journey.visiting ? journey.trucks?.road : undefined;
    const fastRoad = this.playerId === journey?.actor ? this.playerMotion?.truckRoad : undefined;
    const roadClock = savedRoad && fastRoad?.bridgeZ === savedRoad.bridgeZ && fastRoad.elapsed >= savedRoad.elapsed ? fastRoad : savedRoad;
    const savedWeapons = savedRoad && journey?.trucks?.phase === 'duel' ? journey.trucks.weapons : undefined;
    const fastWeapons = this.playerId === journey?.actor ? this.playerMotion?.truckWeapons : undefined;
    const weaponClock = savedWeapons && fastWeapons && fastWeapons.total >= savedWeapons.total ? fastWeapons : savedWeapons;
    const savedHood = savedRoad ? journey?.trucks?.hood : undefined;
    const fastHood = this.playerId === journey?.actor ? this.playerMotion?.truckHood : undefined;
    const hoodClock = savedHood && fastHood?.attempt === savedHood.attempt && fastHood.total >= savedHood.total ? fastHood : savedHood;
    const savedRide = journey?.scene === 'm2_freeway' && journey.step === 1 && !journey.visiting ? journey.ride : undefined;
    const fastRide = this.playerId === journey?.actor ? this.playerMotion?.freewayRide : undefined;
    const rideClock = savedRide && savedRide.startedAt !== undefined && fastRide?.startedAt === savedRide.startedAt
      && fastRide.elapsed >= savedRide.elapsed ? fastRide : savedRide;
    const savedDisarm = journey?.scene === 'm3_hel_bargain' && !journey.visiting && journey.helBargain?.phase === 'disarming' ? journey.helBargain.disarm : undefined;
    const fastDisarm = (this.playerId === journey?.actor ? this.playerMotion?.helDisarm
      : this.agents.get(journey?.actor ?? '')?.state.currentAction?.parameters.helDisarm) as MotionInput['helDisarm'];
    const disarmClock = savedDisarm && fastDisarm && fastDisarm.elapsed >= savedDisarm.elapsed ? fastDisarm : savedDisarm;
    const savedBreakout = journey?.scene === 'm3_hel_bargain' && !journey.visiting ? journey.helBargain : undefined;
    const fastBreakout = (this.playerId === journey?.actor ? this.playerMotion?.helBreakout
      : this.agents.get(journey?.actor ?? '')?.state.currentAction?.parameters.helBreakout) as MotionInput['helBreakout'];
    const breakoutClock = savedBreakout?.breakout && ['airborne', 'catching'].includes(savedBreakout.phase)
      ? fastBreakout?.phase === savedBreakout.phase && fastBreakout.elapsed >= savedBreakout.elapsed ? fastBreakout
        : { phase: savedBreakout.phase as 'airborne' | 'catching', elapsed: savedBreakout.elapsed, breakout: savedBreakout.breakout } : undefined;
    const cut = crosscutActive(journey) ? journey!.tvExit!.crosscut : undefined;
    const draining = journey?.scene === 'm1_basement' && !journey.visiting && this.playerId === journey.actor
      && player?.isInMatrix && player.currentLocation === 'film_ambush_house'
      && ['draining', 'tunnel', 'done'].includes(journey.basement?.phase ?? '');
    // Assemble the doubles during the drain. A cold shaft can wait until all four avatars are on the street.
    const prepareShipBodies = this.matrix && (draining || cut && journey?.tvExit?.phase !== 'emerging');
    if (prepareShipBodies || cut && !this.matrix) {
      let startedBody = false;
      for (const role of CONNECTED_ROLES) {
        const id = `body:${role}`, source = this.agents.get(role)?.state;
        if (!source) continue;
        const missing = !this.agents.has(id);
        if (!missing && !cut || missing && prepareShipBodies && startedBody) continue;
        const root = BETRAYAL.deckRoots[role], center = FILM_SETS.film_neb_deck.center;
        this.updateAgent(id, { ...source, isInMatrix: false, status: 'alive', controller: undefined,
          position: { x: center.x + root.x, y: center.y, z: center.z + root.z }, rotation: root.yaw, velocity: { x: 0, y: 0, z: 0 },
          currentAction: cut ? { type: 'idle', parameters: { seated: true, crosscut: { ...cut, role, body: true } }, startedAt: tick, duration: 1e9, progress: 0 } : null });
        startedBody ||= missing;
      }
    }
    for (const [id, entry] of this.agents) {
      if (entry.combatBorrowed) { entry.group.visible = false; continue; }
      let state = entry.state; const physical = id.startsWith('body:');
      const disarmRole = disarmClock && HEL_TRIO.includes(id as typeof HEL_TRIO[number]) && (!state.controller || id === this.playerId)
        && state.status === 'alive' && state.currentLocation === 'film_club_hel' ? id as typeof HEL_TRIO[number] : undefined;
      const disarmGesture = disarmRole && { ...disarmClock!, role: disarmRole };
      if (disarmGesture) {
        const start = disarmGesture.starts[disarmGesture.role], center = FILM_SETS.film_club_hel.center;
        state = { ...state, position: { x: center.x + start.x, y: center.y + start.y, z: center.z + start.z }, rotation: start.yaw,
          currentAction: { type: 'idle', parameters: { resolved: true, armed: disarmGesture.elapsed < HEL_DISARM.release, weaponStyle: 'hel_pistol', helDisarm: disarmGesture },
            startedAt: journey!.enteredAt, duration: HEL_DISARM.seconds, progress: disarmGesture.elapsed / HEL_DISARM.seconds } };
      }
      if (handoffClock && ['trinity', 'keymaker', 'morpheus'].includes(id) && (!state.controller || id === this.playerId) && state.status === 'alive') {
        const role = id as 'trinity' | 'keymaker' | 'morpheus', root = freewayHandoffRoot(handoffClock, role), center = FILM_SETS.film_freeway_101.center;
        const seated = role === 'trinity' || role === 'keymaker' && handoffClock.phase === 'approach';
        state = { ...state, position: { x: center.x + root.x, y: center.y + root.y, z: center.z + root.z }, rotation: root.yaw,
          currentAction: { type: 'idle', parameters: { resolved: true, seated, freewayHandoff: { ...handoffClock, role },
            ...(seated ? { freewayRide: { ...handoffClock.bike, role } } : {}) }, startedAt: handoffClock.startedAt ?? tick, duration: 1e9, progress: 0 } };
      }
      if (roadClock && ['keymaker', 'agent_johnson'].includes(id) && !state.controller && state.status === 'alive' && journey?.trucks?.phase === 'duel'
        && (id === 'keymaker' || roadClock.phase !== 'ready')) {
        const root = truckRoadRoot(roadClock, id as 'keymaker' | 'agent_johnson'), center = FILM_SETS.film_freeway_101.center;
        state = { ...state, position: { x: center.x + root.x, y: center.y + root.y, z: center.z + root.z }, rotation: root.yaw,
          currentAction: { type: 'idle', parameters: { resolved: true, truckRoad: { ...roadClock, role: id } }, startedAt: tick, duration: 1e9, progress: 0 } };
      }
      if (roadClock && weaponClock && weaponClock.phase !== 'unarmed' && id === 'agent_johnson' && !state.controller && state.status === 'alive') {
        const root = truckWeaponPairRoot(weaponClock, 'agent_johnson') ?? weaponClock.johnson, center = FILM_SETS.film_freeway_101.center;
        const actor = this.agents.get('morpheus')!.state, morpheus = fastWeapons?.bodies.morpheus ?? {
          x: actor.position.x - center.x - roadClock.truck.x, y: actor.position.y - center.y, z: actor.position.z - center.z - roadClock.truck.z, yaw: actor.rotation };
        state = { ...state, position: { x: center.x + roadClock.truck.x + root.x, y: center.y + root.y, z: center.z + roadClock.truck.z + root.z }, rotation: root.yaw,
          currentAction: { type: 'idle', parameters: { resolved: true, truckRoad: { ...roadClock, role: id }, truckWeapons: {
            ...weaponClock, role: id, truck: roadClock.truck, bodies: { morpheus, agent_johnson: root }
          } }, startedAt: tick, duration: 1e9, progress: 0 } };
      }
      if (roadClock && hoodClock && hoodClock.phase !== 'failed' && ['morpheus', 'agent_johnson', 'niobe', 'ghost'].includes(id) && (!state.controller || id === this.playerId) && state.status === 'alive'
        && (journey?.trucks?.phase === 'duel' || ['niobe', 'ghost'].includes(id))) {
        const role = id as import('@auto_matrix/shared').TruckHoodRole, root = truckHoodRoot(hoodClock, role), center = FILM_SETS.film_freeway_101.center;
        state = { ...state, position: { x: center.x + roadClock.truck.x + root.x, y: center.y + root.y, z: center.z + roadClock.truck.z + root.z }, rotation: root.yaw,
          currentAction: { type: 'idle', parameters: { ...state.currentAction?.parameters, resolved: true, seated: role === 'niobe' || role === 'ghost', truckRoad: { ...roadClock, role },
            truckHood: { ...hoodClock, truck: roadClock.truck, role } }, startedAt: tick, duration: 1e9, progress: 0 } };
      }
      if (rideClock && ['trinity', 'keymaker'].includes(id) && (!state.controller || id === this.playerId) && state.status === 'alive') {
        const role = id as 'trinity' | 'keymaker', root = freewayRideRoot(rideClock, role), center = FILM_SETS.film_freeway_101.center;
        state = { ...state, position: { x: center.x + root.x, y: center.y + root.y, z: center.z + root.z }, rotation: root.yaw,
          currentAction: { type: 'idle', parameters: { resolved: true, riding: true, seated: true, freewayRide: { ...rideClock, role } }, startedAt: rideClock.startedAt ?? tick, duration: 1e9, progress: 0 } };
      }
      if (pickupClock && id === 'keymaker' && !state.controller && state.status === 'alive') {
        const root = freewayPickupRoot(pickupClock, 'keymaker'), center = FILM_SETS.film_freeway_101.center;
        state = { ...state, position: { x: center.x + root.x, y: center.y + root.y, z: center.z + root.z }, rotation: root.yaw,
          currentAction: { type: 'idle', parameters: { resolved: true, freewayPickup: { ...pickupClock, role: 'keymaker' } }, startedAt: tick, duration: 1e9, progress: 0 } };
      }
      if (pickupClock?.chase && id === 'agent_jackson' && !state.controller && state.status === 'alive') {
        const root = freewayDriverRoot(pickupClock), center = FILM_SETS.film_freeway_101.center;
        state = { ...state, position: { x: center.x + root.x, y: center.y + root.y, z: center.z + root.z }, rotation: root.yaw,
          currentAction: { type: 'idle', parameters: { resolved: true, riding: true, seated: true, freewayDriver: pickupClock }, startedAt: tick, duration: 1e9, progress: 0 } };
      }
      const epilogue = state.currentAction?.parameters.epilogue as MotionInput['epilogue'];
      const reunionRole = epilogue?.kind === 'ceasefire' && ['morpheus', 'niobe', 'link', 'zee'].includes(id)
        && state.status === 'alive' && !state.controller ? id as CeasefireReunionRole : undefined;
      const reunionGesture = reunionRole && { ...(reunionClock ?? epilogue!), role: reunionRole };
      const gardenRole = gardenClock?.kind === 'dawn' && epilogue?.kind === 'dawn' && ['oracle', 'architect', 'sati', 'seraph'].includes(id)
        && state.status === 'alive' && !state.controller ? id as TrilogyEpilogueGesture['role'] : undefined;
      const gardenGesture = gardenRole && { ...gardenClock!, role: gardenRole };
      const smithLocked = smithFinaleLocked(state.currentAction?.parameters.smithFinale as MotionInput['smithFinale']);
      if (physical && (this.matrix || !cut || id === 'body:neo' && cut.neoOut || id === 'body:trinity' && cut.trinityOut)) { entry.group.visible = false; continue; }
      const wellsGesture = state.currentAction?.parameters.wellsAftermath as MotionInput['wellsAftermath'];
      const phoneExit = journey?.scene === 'm1_phone_escape' && !journey.visiting && journey.actor === id && ['connected', 'done'].includes(journey.openingPhone?.phase ?? '');
      const phoneFailed = journey?.scene === 'm1_phone_escape' && !journey.visiting && journey.actor === id && journey.openingPhone?.phase === 'failed' && Boolean(journey.openingPhone.answer || journey.openingPhone.hit);
      const rescueBystander = journey?.scene === 'm2_catch' && !journey.visiting && state.currentLocation === 'film_trinity_roof'
        && !['neo', 'trinity', 'agent_thompson'].includes(id) && !state.controller;
      const bodyPresent = this.bodyPresent(state, journey);
      // This street is rendered on its own. Keep the entire route and the adjacent hotel cast.
      const streetSet = adamsStreet && state.isInMatrix ? filmSetAt(state.position, true) : undefined;
      entry.group.visible = state.isInMatrix === this.matrix && bodyPresent && !phoneExit && !rescueBystander
        && (!insideStairwell || id === journey?.actor)
        && (!openingSet || filmSetAt(state.position, state.isInMatrix)?.id === openingSet)
        && (!adamsStreet || streetSet?.architecture === 'bridge' || streetSet?.architecture === 'car' || streetSet?.architecture === 'lafayette')
        && (!isolatedSet || filmSetAt(state.position, this.matrix)?.id === isolatedSet)
        && (!relayCast || id === relayCast.actor || relayCast.cast.includes(id))
        && (wellsGesture?.role !== 'smith' || wellsGesture.elapsed >= WELLS_AFTERMATH.firstFoot);
      const doorActor = journey?.scene === 'm3_hel_entry' && !journey.visiting && journey.actor === id && state.status === 'alive' && state.currentLocation === 'film_club_hel';
      const fastDoor = doorActor ? (id === this.playerId ? this.playerMotion?.helDoorPush : undefined)
        ?? state.currentAction?.parameters.helDoorPush as MotionInput['helDoorPush'] : undefined;
      const physicalDoor = fastDoor?.phase === 'opening' && fastDoor.physical ? fastDoor
        : doorActor && helDanceDoorLocked(journey) && journey!.helDanceDoor!.physical ? journey!.helDanceDoor : undefined;
      const door = physicalDoor ?? (doorActor && helDanceDoorLocked(journey) ? journey!.helDanceDoor : undefined);
      const doorPush = door ? door.elapsed / helDanceDoorDuration(door) : undefined;
      const pistolView = id === this.playerId && this.firstPerson && (disarmGesture || this.playerMotion?.hotel303?.phase === 'pickup'
        || this.playerMotion?.armed && this.playerMotion.weaponStyle === 'hel_pistol');
      const apuView = id === this.playerId && this.firstPerson && Boolean(this.playerMotion?.apuDriving || this.playerMotion?.dockReload || this.playerMotion?.dockLastStand || this.playerMotion?.dockGate);
      const spoonView = id === 'neo' && id === this.playerId && this.firstPerson && spoonHandoff;
      const recoveryView = id === this.playerId && this.firstPerson && (this.playerMotion?.performance === 'recover' || this.playerMotion?.cabin?.kind === 'wake');
      const constructView = id === this.playerId && this.firstPerson && (this.playerMotion?.construct?.role === 'neo' && this.playerMotion.construct.phase === 'image' || this.playerMotion?.reveal?.kind === 'construct' && this.playerMotion.reveal.role === 'neo');
      const truthView = id === this.playerId && this.firstPerson && this.playerMotion?.truth?.role === 'neo';
      const downloadView = id === this.playerId && this.firstPerson && (this.playerMotion?.cabin?.kind === 'core' && this.playerMotion.cabin.role === 'neo' || this.playerMotion?.training && ['download', 'jump_fall', 'jump_return', 'red_dress'].includes(this.playerMotion.training.kind) && this.playerMotion.training.role === 'neo');
      const interludeView = id === this.playerId && this.firstPerson && this.playerMotion?.interlude?.role === 'neo'
        && ['console', 'meal'].includes(this.playerMotion.interlude.kind);
      entry.body.visible = (id !== this.playerId || !this.firstPerson || this.playerMotion?.roofExit?.stairwell || phoneFailed || apuView || spoonView || pistolView || recoveryView || constructView || truthView || downloadView || interludeView || burlyStaffHeld(this.playerMotion?.burly) || this.playerMotion?.chateauWeapon !== undefined || this.playerMotion?.engineering !== undefined || this.playerMotion?.zionMessage !== undefined || doorPush !== undefined || (this.playerMotion?.primaryDemolition?.phase === 'mounting' || this.playerMotion?.primaryDemolition?.blast?.phase === 'countdown') || this.playerMotion?.signal !== undefined || this.playerMotion?.helGarage !== undefined || this.playerMotion?.helElevator !== undefined || this.playerMotion?.trainmanChase !== undefined || this.playerMotion?.baneInquiry !== undefined || this.playerMotion?.hammerBriefing !== undefined || this.playerMotion?.hammerPilot !== undefined || this.playerMotion?.logosPilot !== undefined || this.playerMotion?.zionDeployment !== undefined || this.playerMotion?.maggieDiscovery !== undefined || this.playerMotion?.logosBane !== undefined || this.playerMotion?.architect?.role === 'neo' || this.playerMotion?.catch?.role === 'neo' || this.playerMotion?.truckHood !== undefined || this.playerMotion?.truckWeapons !== undefined || this.playerMotion?.freewayPickup !== undefined || this.playerMotion?.freewayRide !== undefined || this.playerMotion?.dockEvacuation !== undefined || this.playerMotion?.shaftSeal !== undefined || this.playerMotion?.templeDefense?.phase === 'mounting' || this.playerMotion?.dockReunion !== undefined || this.playerMotion?.empOperator !== undefined || this.playerMotion?.upperDigger !== undefined || this.playerMotion?.diggers !== undefined || this.playerMotion?.smithFinale?.pitFight && smithLocked || this.playerMotion?.morning !== undefined || state.id === 'neo' && state.currentLocation === 'film_power_plant_pods' && this.playerMotion?.performance !== undefined && ['pod', 'fall', 'float', 'lift'].includes(this.playerMotion.performance) || Boolean(this.playerMotion?.workday?.role === 'neo' && this.playerMotion.workday.phase === 'signing') || this.playerMotion?.computerCheck !== undefined || this.playerMotion?.contact?.phase === 'opening' || Boolean(this.playerMotion?.contact?.propMotion === 'minidisc' && ['retrieving', 'disk', 'handover'].includes(this.playerMotion.contact.phase)) || this.playerMotion?.pills !== undefined || this.playerMotion?.wetwall?.hanging || this.playerMotion?.inspecting === true || this.playerMotion?.spoon !== undefined || this.playerMotion?.spoonLesson !== undefined || Boolean(this.playerMotion?.oracleVisit && oracleCookieOwner(this.playerMotion.oracleVisit) === 'neo') || this.playerMotion?.oracleDeparture?.role === 'neo') && bodyPresent && !state.currentAction?.parameters.filmDuel && !state.currentAction?.parameters.ghostPhase;
      const warning = state.currentAction?.type === 'attack' && state.currentAction.target === this.playerId && Number(state.currentAction.parameters.contactTick ?? 0) > tick;
      entry.marker.visible = !physical && !spoonView && (warning || !this.playerId || id === this.selected);
      (entry.marker.material as THREE.MeshBasicMaterial).color.set(warning ? '#f6b177' : FACTION_COLORS[state.faction] ?? '#91cfb0');
      entry.marker.position.y = this.playerId ? -.94 : .1;
      entry.time += delta * (id === this.playerId ? 1 : speed);
      let guideHeading: number | undefined, guideSpeed = 0;
      const club = state.currentAction?.parameters.club as MotionInput['club'], clubGuide = entry.clubGuide;
      if (club && clubGuide) {
        if (speed === 0) {
          clubGuide.phase = club.phase; clubGuide.progress = clubGuide.from = clubGuide.to = club.elapsed; clubGuide.elapsed = .5;
        }
        else {
          clubGuide.elapsed = Math.min(.5, clubGuide.elapsed + delta * speed);
          clubGuide.progress = THREE.MathUtils.lerp(clubGuide.from, clubGuide.to, clubGuide.elapsed / .5);
          if (clubGuide.phase !== club.phase && clubGuide.elapsed === .5) {
            clubGuide.phase = club.phase; clubGuide.progress = clubGuide.from = clubGuide.to = club.elapsed;
          }
        }
      }
      const clubGesture = club && { ...club, phase: clubGuide?.phase ?? club.phase, elapsed: clubGuide?.progress ?? club.elapsed };
      const sixth = state.currentAction?.parameters.sixth as MotionInput['sixth'];
      if (sixth && entry.sixthElapsed !== undefined && !sixth.paused && !['ready', 'failed', 'done', 'firing'].includes(sixth.phase))
        entry.sixthElapsed = Math.min(sixth.elapsed + .5, entry.sixthElapsed + delta * speed);
      const sixthGesture = sixth && { ...sixth, elapsed: entry.sixthElapsed ?? sixth.elapsed };
      const sixthRoot = sixthGesture && sixthPose(sixthGesture);
      const bathroom = state.currentAction?.parameters.bathroom as MotionInput['bathroom'];
      if (bathroom && entry.bathroomElapsed !== undefined && this.agents.get('morpheus')?.state.controller && !bathroom.paused && !['ready', 'failed', 'done', 'pinning', 'capture_ready'].includes(bathroom.phase))
        entry.bathroomElapsed = Math.min(bathroom.elapsed + .5, entry.bathroomElapsed + delta * speed);
      const bathroomGesture = bathroom && { ...bathroom, elapsed: entry.bathroomElapsed ?? bathroom.elapsed };
      let basement = state.currentAction?.parameters.basement as MotionInput['basement'];
      if (basement?.drop !== undefined && basement.start) {
        entry.basementDropClock = basementDropPlayback(entry.basementDropClock, basement.drop, delta * speed, speed > 0 && !basement.paused);
        basement = { ...basement, drop: entry.basementDropClock.age, landing: basementDropPose(entry.basementDropClock.age).landing };
      } else entry.basementDropClock = undefined;
      const dropRoot = basement?.drop !== undefined && basement.start ? basementDropRoot(basement.role, basement.start, basement.drop) : undefined;
      const roofPursuit = roof && id === 'agent_brown' && !state.controller && state.currentAction?.parameters.filmPursuit;
      const flight = roofPursuit ? state.currentAction?.parameters.openingRoofLeap as number | undefined : undefined;
      const roll = roofPursuit ? state.currentAction?.parameters.openingRoofRoll as number | undefined : undefined;
      const { pursuerLeapSeconds, pursuerRollSeconds } = OPENING_ESCAPE;
      const reported = roll !== undefined ? pursuerLeapSeconds + roll * pursuerRollSeconds
        : flight !== undefined ? flight * pursuerLeapSeconds : undefined;
      // Follow the latest player-frame snapshot with at most one interpolation interval of delay.
      entry.openingRoofElapsed = reported === undefined || speed === 0 ? reported
        : Math.min(reported, Math.max(reported - .075, (entry.openingRoofElapsed ?? reported) + delta));
      const roofElapsed = entry.openingRoofElapsed ?? 0;
      if (sixthRoot?.hidden) entry.body.visible = entry.marker.visible = entry.label.visible = false;
      let garageSeat = garageCar && (id === 'trinity' || id === 'morpheus' || id === 'keymaker')
        && state.currentLocation === 'film_chateau_garage' && state.status === 'alive' && (!state.controller || id === this.playerId)
        ? garageRiderPose(garageCar, id) : undefined;
      const garageCenter = FILM_SETS.film_chateau_garage.center;
      if (garageSeat && journey?.garage?.phase !== 'riding') {
        const position = id === this.playerId ? entry.group.position : state.position;
        if (Math.hypot(position.x - garageCenter.x - garageSeat.x, position.y - garageCenter.y, position.z - garageCenter.z - garageSeat.z) > .15)
          garageSeat = undefined;
      }
      if (garageSeat) {
        entry.group.position.set(garageCenter.x + garageSeat.x, garageCenter.y, garageCenter.z + garageSeat.z);
        entry.body.rotation.y = guideHeading = garageSeat.yaw;
      } else if (id !== this.playerId) {
        const previous = entry.group.position.clone();
        const target = new THREE.Vector3(state.position.x, state.position.y, state.position.z);
        const driver = this.playerId ? this.agents.get(this.playerId) : undefined;
        if (roofRestarted && !state.controller && state.currentLocation === 'film_hotel_roofs'
          && (id === 'agent_brown' || state.currentAction?.parameters.hotelPursuit)) {
          // The checkpoint is a cut. The next pursuit updates can interpolate from it.
          entry.group.position.copy(target); entry.body.rotation.y = guideHeading = state.rotation;
        } else if (roofPursuit) {
          if (!speed || previous.distanceTo(target) > 8) entry.group.position.copy(target);
          else entry.group.position.lerp(target, 1 - Math.exp(-16 * delta));
          if (flight === undefined || flight >= 1) entry.group.position.y = target.y;
        } else if (disarmGesture) { entry.group.position.copy(target); guideHeading = state.rotation; }
        else if (reunionGesture) {
          const root = ceasefireReunionPose(reunionGesture, reunionGesture.role), center = FILM_SETS.film_zion_temple.center;
          entry.group.position.set(center.x + root.x, state.position.y, center.z + root.z); guideHeading = root.yaw;
        } else if (gardenGesture) {
          const root = gardenPose(gardenGesture, gardenGesture.role), center = FILM_SETS.film_sunrise_garden.center;
          entry.group.position.set(center.x + root.x, center.y + gardenGroundHeight(root.x, root.z), center.z + root.z); guideHeading = root.yaw;
        } else if (clubGesture) {
          const root = clubRoot(clubGesture, clubGesture.role), center = FILM_SETS.film_white_rabbit_club.center;
          entry.group.position.set(center.x + root.x, state.position.y, center.z + root.z); guideHeading = root.yaw;
          if (delta * speed > 0) guideSpeed = entry.group.position.distanceTo(previous) / (delta * speed);
        } else if (dropRoot) {
          const center = FILM_SETS.film_ambush_house.center;
          entry.group.position.set(center.x + dropRoot.x, center.y + dropRoot.y, center.z + dropRoot.z); guideHeading = dropRoot.yaw; guideSpeed = dropRoot.speed;
        } else if (bathroomGesture) {
          const root = bathroomFightRoot(bathroomGesture, bathroomGesture.role), center = FILM_SETS.film_ambush_house.center;
          entry.group.position.set(center.x + root.x, state.position.y, center.z + root.z); guideHeading = root.yaw;
        } else if (sixthRoot) {
          const before = entry.group.position.clone(), center = FILM_SETS.film_ambush_house.center;
          entry.group.position.set(center.x + sixthRoot.x, center.y + sixthRoot.y, center.z + sixthRoot.z); guideHeading = sixthRoot.yaw;
          if (!sixthRoot.hanging && delta * speed > 0) guideSpeed = entry.group.position.distanceTo(before) / (delta * speed);
        } else if (entry.wetwallGuide && state.currentAction?.parameters.wetwall) {
          const wall = state.currentAction.parameters.wetwall as NonNullable<MotionInput['wetwall']>, guide = entry.wetwallGuide, before = guide.progress;
          guide.elapsed = Math.min(.5, guide.elapsed + delta * speed);
          guide.progress = THREE.MathUtils.lerp(guide.from, guide.to, guide.elapsed / .5);
          const pose = wetwallPose(wall.start, wall.role, guide.progress, wall.phase, wall.elapsed, wall.fallY, wall.continued), center = FILM_SETS.film_ambush_house.center;
          entry.group.position.set(center.x + pose.x, center.y + pose.y, center.z + pose.z); guideHeading = pose.yaw;
          if (speed > 0 && delta > 0 && !pose.hanging) guideSpeed = Math.abs(guide.progress - before) / (delta * speed);
        } else if (entry.mirrorGuide) {
          const guide = entry.mirrorGuide, before = guide.progress;
          guide.elapsed = Math.min(.5, guide.elapsed + delta * speed);
          guide.progress = THREE.MathUtils.lerp(guide.from, guide.to, guide.elapsed / .5);
          const pose = mirrorGuidePose(guide.progress), center = FILM_SETS.film_lafayette.center;
          entry.group.position.set(center.x + pose.x, state.position.y, center.z + pose.z);
          guideHeading = pose.yaw;
          if (speed > 0 && delta > 0) guideSpeed = Math.abs(guide.progress - before) / (delta * speed);
        } else if (entry.oracleGuide) {
          const guide = entry.oracleGuide, before = guide.progress;
          guide.elapsed = Math.min(.5, guide.elapsed + delta * speed); guide.progress = THREE.MathUtils.lerp(guide.from, guide.to, guide.elapsed / .5);
          const pose = oracleReceptionRoot({ phase: guide.phase, progress: guide.progress, elapsed: 0 }), center = FILM_SETS.film_oracle_home.center;
          entry.group.position.set(center.x + pose.x, state.position.y, center.z + pose.z); guideHeading = pose.yaw;
          if (speed > 0 && delta > 0) guideSpeed = Math.abs(guide.progress - before) / (delta * speed);
        } else if (entry.ambushGuide) {
          const guide = entry.ambushGuide;
          guide.elapsed = Math.min(.5, guide.elapsed + delta * speed); guide.progress = THREE.MathUtils.lerp(guide.from, guide.to, guide.elapsed / .5);
          const route = (progress: number) => guide.retreat ? ambushRetreatRoot(progress, guide.role) : ambushRouteRoot(progress, guide.role, guide.stairCat);
          const pose = route(guide.progress), behind = route(Math.max(0, guide.progress - .6)), ahead = route(guide.progress + .6), center = FILM_SETS.film_ambush_house.center;
          entry.group.position.set(center.x + pose.x, center.y + pose.y, center.z + pose.z);
          // Turn through a landing from route distance, not an accumulated RAF lerp.
          guideHeading = (state.currentAction?.parameters.ambushEscort as AmbushEscort).watching ? state.rotation
            : Math.hypot(ahead.x - behind.x, ahead.z - behind.z) > .001 ? Math.atan2(ahead.x - behind.x, ahead.z - behind.z) : pose.yaw;
          // Finish the visible interval before adopting a server-reported stop.
          guideSpeed = state.status !== 'alive' ? 0 : guide.elapsed < .5 ? Math.abs(guide.to - guide.from) / .5 : Math.hypot(state.velocity.x, state.velocity.z);
        } else if (state.currentAction?.parameters.metacortexLift || state.currentAction?.parameters.officeCustody && (delta * speed === 0 || (state.currentAction.parameters.officeCustody as MotionInput['officeCustody'])?.street?.phase !== undefined && (state.currentAction.parameters.officeCustody as MotionInput['officeCustody'])?.street?.phase !== 'approaching')) entry.group.position.copy(target);
        else if (state.currentAction?.parameters.openingAnswer || state.currentAction?.parameters.openingHit || state.currentAction?.parameters.bookDoor || state.currentAction?.parameters.seraphDoor || state.currentAction?.parameters.zionMessage || state.currentAction?.parameters.architect || state.currentAction?.parameters.sourcePortal || state.currentAction?.parameters.trinityTerminal || state.currentAction?.parameters.trinityRelay || state.currentAction?.parameters.oracleReception || state.currentAction?.parameters.oracleWaiting || state.currentAction?.parameters.oracleRequest || state.currentAction?.parameters.oracleLast || state.currentAction?.parameters.baneInquiry || state.currentAction?.parameters.hammerBriefing || state.currentAction?.parameters.zionDeployment || state.currentAction?.parameters.maggieDiscovery || state.currentAction?.parameters.logosBane || state.currentAction?.parameters.oracleAbsorption || state.currentAction?.parameters.trainmanChase || state.currentAction?.parameters.helGarage || state.currentAction?.parameters.helElevator || state.currentAction?.parameters.helProtection !== undefined
          || (state.currentAction?.parameters.oracleArrival as MotionInput['oracleArrival'])?.phase === 'opening'
          || ((state.currentAction?.parameters.oracleArrival as MotionInput['oracleArrival'])?.seating ?? 0) > 0) entry.group.position.copy(target);
        else if (state.currentAction?.parameters.freewayRide || wellsGesture || speed === 0 && state.currentAction?.parameters.hotelPursuit) entry.group.position.copy(target);
        else if (state.currentAction?.parameters.mobilReunion || state.currentAction?.parameters.mobilBoarding !== undefined) entry.group.position.copy(target);
        else if (state.currentAction?.parameters.passenger && driver?.state.currentAction?.parameters.riding) {
          target.sub(new THREE.Vector3(driver.state.position.x, driver.state.position.y, driver.state.position.z)).add(driver.group.position);
          entry.group.position.copy(target);
        } else if (state.currentAction?.parameters.truckRoad || state.currentAction?.parameters.freewayHandoff || state.currentAction?.parameters.freewayPickup || state.currentAction?.parameters.freewayDriver || smithLocked || state.currentAction?.parameters.oracleRestored || state.currentAction?.parameters.epilogue || state.currentAction?.parameters.upperDigger || state.currentAction?.parameters.diggers || state.currentAction?.parameters.dockReload || state.currentAction?.parameters.dockLastStand || state.currentAction?.parameters.dockGate || state.currentAction?.parameters.dockGateCover || state.currentAction?.parameters.dockReunion || state.currentAction?.parameters.dockDeparture || state.currentAction?.parameters.dockEvacuation || state.currentAction?.parameters.shaftSeal || state.currentAction?.parameters.templeDefense || state.currentAction?.parameters.dockBriefing || state.currentAction?.parameters.empOperator || state.currentAction?.parameters.openingRoofLeap !== undefined) entry.group.position.copy(target);
        else if (state.currentAction?.parameters.roofExit || state.currentAction?.parameters.truckPassenger || state.currentAction?.parameters.truckFlight || state.currentAction?.parameters.farewell || state.currentAction?.parameters.club || state.currentAction?.parameters.sentinel || state.currentAction?.parameters.interlude || state.currentAction?.parameters.oracleVisit || state.currentAction?.parameters.oracleDeparture || state.currentAction?.parameters.crosscut || state.currentAction?.parameters.betrayal || state.currentAction?.parameters.rescue || state.currentAction?.parameters.government || state.currentAction?.parameters.airRescue || state.currentAction?.parameters.matrixEscape || state.currentAction?.parameters.subwayExit || state.currentAction?.parameters.theOne || state.currentAction?.parameters.reloaded || state.currentAction?.parameters.catch || state.currentAction?.parameters.lobbyEntry || state.currentAction?.parameters.meeting || state.currentAction?.parameters.pills || state.currentAction?.parameters.interrogation || state.currentAction?.parameters.welcome || state.currentAction?.parameters.reveal || state.currentAction?.parameters.training || state.currentAction?.parameters.workday || state.currentAction?.parameters.recoveryCrew || state.currentAction?.parameters.mirrorEntry || entry.group.position.distanceTo(target) > 60) entry.group.position.copy(target);
        else entry.group.position.lerp(target, 1 - Math.exp(-8 * delta));
        if (basement && !dropRoot) {
          entry.body.rotation.y = guideHeading = state.rotation;
          if (delta * speed > 0) guideSpeed = entry.group.position.distanceTo(previous) / (delta * speed);
        }
      }
      const logosPilot = typeof state.currentAction?.parameters.logosPilot === 'object'
        ? state.currentAction.parameters.logosPilot as MotionInput['logosPilot'] : undefined;
      if (!logosPilot && entry.logosPilot) entry.body.rotation.z = 0;
      entry.logosPilot = Boolean(logosPilot);
      if (logosPilot) {
        const point = logosCrewRoot(logosPilot.flight, logosPilot.role), center = FILM_SETS[logosFlightSet(logosPilot.flight)].center;
        entry.group.position.set(center.x + point.x, center.y + point.y, center.z + point.z); guideHeading = point.yaw;
        entry.body.rotation.y = point.yaw;
      }
      const hammerPilot = state.currentAction?.parameters.hammerPilot as MotionInput['hammerPilot'];
      if (!hammerPilot && entry.hammerPilot) entry.body.rotation.z = 0;
      entry.hammerPilot = Boolean(hammerPilot);
      if (hammerPilot) {
        const point = hammerCrewRoot(hammerPilot.flight, hammerPilot.role, hammerPilot.handover), center = FILM_SETS.film_hammer_route.center;
        entry.group.position.set(center.x + point.x, center.y + point.y, center.z + point.z); guideHeading = point.yaw;
        entry.body.rotation.y = point.yaw;
        if (hammerPilot.role === 'ghost' && hammerPilot.handover?.phase === 'ready' && !hammerPilot.handover.station && !hammerPilot.flight.gunnery) entry.body.visible = false;
      }
      const moving = Math.hypot(state.velocity.x, state.velocity.z) > .1;
      const heading = guideHeading ?? (moving && !state.currentAction?.parameters.bookDoor && !state.currentAction?.parameters.seraphDoor && !state.currentAction?.parameters.zionMessage && state.currentAction?.parameters.helProtection === undefined && !state.currentAction?.parameters.helElevator && !state.currentAction?.parameters.helGarage && !state.currentAction?.parameters.trainmanChase && !state.currentAction?.parameters.truckRoad && !state.currentAction?.parameters.freewayHandoff && !state.currentAction?.parameters.freewayPickup && !state.currentAction?.parameters.freewayDriver && !smithLocked && !state.currentAction?.parameters.mirrorEntry && !state.currentAction?.parameters.officeCustody && !state.currentAction?.parameters.oracleLast && !state.currentAction?.parameters.baneInquiry && !state.currentAction?.parameters.hammerBriefing && !state.currentAction?.parameters.zionDeployment && !state.currentAction?.parameters.maggieDiscovery && !state.currentAction?.parameters.logosBane && !state.currentAction?.parameters.oracleAbsorption && !state.currentAction?.parameters.oracleArrival && !state.currentAction?.parameters.oracleReception && !state.currentAction?.parameters.oracleVisit && !state.currentAction?.parameters.oracleDeparture && !state.currentAction?.parameters.club && !state.currentAction?.parameters.upperDigger && !state.currentAction?.parameters.diggers && !state.currentAction?.parameters.dockReload && !state.currentAction?.parameters.dockLastStand && !state.currentAction?.parameters.catch && !state.currentAction?.parameters.truckRescue && !state.currentAction?.parameters.recoveryCrew && state.currentLocation !== 'film_government_lobby' ? Math.atan2(state.velocity.x, state.velocity.z) : state.rotation);
      let difference = heading - entry.body.rotation.y;
      difference = Math.atan2(Math.sin(difference), Math.cos(difference));
      const hotel = journey?.scene === 'm1_room303' && !journey.visiting && journey.actor === id ? journey.openingHotel : undefined;
      const hotelClimb = openingHotelClimbed(hotel, state);
      const hotelPursuit = id !== this.playerId ? state.currentAction?.parameters.hotelPursuit as MotionInput['hotelPursuit'] : undefined;
      if (id !== this.playerId && (state.currentAction?.parameters.welcome || state.currentAction?.parameters.roofExit || wellsGesture || hotelClimb !== undefined || hotelPursuit && speed === 0)) { entry.body.rotation.y = state.rotation; difference = 0; }
      if (id !== this.playerId && (state.currentAction?.parameters.helProtection !== undefined || state.currentAction?.parameters.helElevator || state.currentAction?.parameters.helGarage || state.currentAction?.parameters.trainmanChase || state.currentAction?.parameters.mobilReunion || state.currentAction?.parameters.mobilBoarding !== undefined || state.currentAction?.parameters.oracleRequest || state.currentAction?.parameters.oracleLast || state.currentAction?.parameters.baneInquiry || state.currentAction?.parameters.hammerBriefing || state.currentAction?.parameters.zionDeployment || state.currentAction?.parameters.maggieDiscovery || state.currentAction?.parameters.logosBane || state.currentAction?.parameters.oracleAbsorption || state.currentAction?.parameters.architect || state.currentAction?.parameters.sourcePortal || state.currentAction?.parameters.truckRoad || state.currentAction?.parameters.freewayHandoff || state.currentAction?.parameters.freewayPickup || state.currentAction?.parameters.freewayDriver || smithLocked || state.currentAction?.parameters.oracleRestored || state.currentAction?.parameters.epilogue || state.currentAction?.parameters.upperDigger || state.currentAction?.parameters.diggers || state.currentAction?.parameters.dockReload || state.currentAction?.parameters.dockLastStand || state.currentAction?.parameters.dockGate || state.currentAction?.parameters.dockGateCover || state.currentAction?.parameters.dockReunion || state.currentAction?.parameters.dockDeparture || state.currentAction?.parameters.dockEvacuation || state.currentAction?.parameters.shaftSeal || state.currentAction?.parameters.templeDefense || state.currentAction?.parameters.dockBriefing || state.currentAction?.parameters.empOperator || state.currentAction?.parameters.officeCustody && (delta * speed === 0 || (state.currentAction.parameters.officeCustody as MotionInput['officeCustody'])?.street))) { entry.body.rotation.y = heading; difference = 0; }
      const arrival = state.currentAction?.parameters.oracleArrival as MotionInput['oracleArrival'];
      if (id !== this.playerId && clubGesture) entry.body.rotation.y += delta * speed > 0 ? Math.sign(difference) * Math.min(Math.abs(difference), 2.4 * delta * speed) : difference;
      else if (id !== this.playerId) entry.body.rotation.y += difference * (dropRoot || entry.wetwallGuide || entry.ambushGuide || arrival?.phase === 'opening' || (arrival?.seating ?? 0) > 0 || state.currentAction?.parameters.farewell || state.currentAction?.parameters.sentinel || state.currentAction?.parameters.interlude || state.currentAction?.parameters.oracleVisit || state.currentAction?.parameters.oracleDeparture || state.currentAction?.parameters.crosscut || state.currentAction?.parameters.openingAnswer || state.currentAction?.parameters.openingHit || state.currentAction?.parameters.bookDoor || state.currentAction?.parameters.seraphDoor || state.currentAction?.parameters.zionMessage || state.currentAction?.parameters.betrayal || state.currentAction?.parameters.rescue || state.currentAction?.parameters.government || state.currentAction?.parameters.airRescue || state.currentAction?.parameters.matrixEscape || state.currentAction?.parameters.subwayExit || state.currentAction?.parameters.theOne || state.currentAction?.parameters.reloaded || state.currentAction?.parameters.catch || state.currentAction?.parameters.lobbyEntry || state.currentAction?.parameters.meeting || state.currentAction?.parameters.pills || state.currentAction?.parameters.interrogation || state.currentAction?.parameters.welcome || state.currentAction?.parameters.reveal || state.currentAction?.parameters.training || state.currentAction?.parameters.workday || state.currentAction?.parameters.recoveryCrew || state.currentAction?.parameters.mirrorEntry ? 1 : 1 - Math.exp(-10 * delta));
      const velocity = state.status === 'alive' ? Math.hypot(state.velocity.x, state.velocity.z) : 0;
      entry.body.rotation.z = THREE.MathUtils.lerp(entry.body.rotation.z, state.status === 'dead' && !state.currentAction?.parameters.sourcePortal && !state.currentAction?.parameters.crosscut && !state.currentAction?.parameters.farewell && !state.currentAction?.parameters.dockLastStand && !state.currentAction?.parameters.upperDigger && !state.currentAction?.parameters.logosBane ? Math.PI / 2 : 0, 1 - Math.exp(-7 * delta));
      const dist = camera ? entry.group.position.distanceTo(camera.position) : 0;
      if (camera && dist < 150 && entry.group.visible || prepareDiscovery && id === 'morpheus') this.models.requestHero(entry.rig);
      const floor = groundHeight(state.position, state.isInMatrix);
      const input: MotionInput = id === this.playerId && this.playerMotion ? this.playerMotion : {
        speed: clubGesture || state.currentAction?.parameters.basement || sixthRoot || entry.mirrorGuide || entry.oracleGuide || entry.ambushGuide || entry.wetwallGuide ? guideSpeed : velocity, grounded: state.currentAction?.parameters.truckRoad ? id !== 'niobe' && !(id === 'agent_johnson' && (state.currentAction.parameters.truckRoad as MotionInput['truckRoad'])?.phase === 'dropping') : dropRoot ? !basementDropPose(basement!.drop!).airborne : Boolean(state.currentAction?.parameters.riding || state.currentAction?.parameters.climbing || state.currentAction?.parameters.wetwall) || state.position.y <= floor + .12, verticalVelocity: dropRoot ? basementDropPose(basement!.drop!).verticalVelocity : state.velocity.y,
        turn: difference * 8, attack: state.currentAction?.type === 'attack' ? Number(state.currentAction.parameters.contactTick ?? state.currentAction.startedAt) : undefined,
        hit: entry.hit, impact: entry.impact, shot: entry.shot, windingUp: warning,
        armed: state.currentAction?.parameters.armed === true || !state.currentAction?.parameters.lobbyEntry && state.currentLocation === 'film_government_lobby' && ['neo', 'trinity'].includes(id),
        ambushEscort: entry.ambushGuide ? { ...(state.currentAction!.parameters.ambushEscort as AmbushEscort), progress: entry.ambushGuide.progress } : undefined,
        wetwall: state.currentAction?.parameters.wetwall as MotionInput['wetwall'],
        basement,
        tvExit: state.currentAction?.parameters.tvExit as MotionInput['tvExit'],
        openingAnswer: state.currentAction?.parameters.openingAnswer as MotionInput['openingAnswer'],
        openingHit: state.currentAction?.parameters.openingHit as MotionInput['openingHit'],
        wellsAftermath: wellsGesture,
        crosscut: state.currentAction?.parameters.crosscut as MotionInput['crosscut'],
        sixth: sixthGesture,
        crouching: state.currentAction?.parameters.crouching === true,
        seated: state.currentAction?.parameters.seated === true,
        mobilSeat: state.currentAction?.parameters.mobilSeat as number | undefined,
        mirrorRise: entry.mirrorGuide ? Number(state.currentAction?.parameters.mirrorRise ?? (state.currentAction?.parameters.seated ? 0 : 1)) : undefined,
        floorSeated: state.currentAction?.parameters.floorSeated === true,
        spoon: state.currentAction?.parameters.spoon as number | undefined,
        spoonLesson: state.currentAction?.parameters.spoonLesson as MotionInput['spoonLesson'],
        phone: state.currentAction?.parameters.phone as MotionInput['phone'],
        window: state.currentAction?.parameters.window as number | undefined,
        crossing: state.currentAction?.parameters.crossing as number | undefined,
        pills: state.currentAction?.parameters.pills as MotionInput['pills'],
        interrogation: state.currentAction?.parameters.interrogation as MotionInput['interrogation'],
        meeting: state.currentAction?.parameters.meeting as MotionInput['meeting'],
        welcome: state.currentAction?.parameters.welcome as MotionInput['welcome'],
        knock: state.currentAction?.parameters.knock as number | undefined,
        recovery: state.currentAction?.parameters.recovery as number | undefined,
        recoveryCrew: state.currentAction?.parameters.recoveryCrew as MotionInput['recoveryCrew'],
        medical: state.currentAction?.parameters.medical as number | undefined,
        cabin: state.currentAction?.parameters.cabin as MotionInput['cabin'],
        truth: state.currentAction?.parameters.truth as MotionInput['truth'],
        download: state.currentAction?.parameters.download as MotionInput['download'],
        construct: state.currentAction?.parameters.construct as MotionInput['construct'],
        performance: state.currentAction?.parameters.filmPose as MotionInput['performance'],
        mirrorBeat: state.currentAction?.parameters.mirrorBeat as number | undefined,
        mirrorEntry: state.currentAction?.parameters.mirrorEntry as MotionInput['mirrorEntry'],
        mirrorCrew: state.currentAction?.parameters.mirrorCrew as number | undefined,
        helDanceDoor: state.currentAction?.parameters.helDanceDoor as number | undefined,
        helDisarm: state.currentAction?.parameters.helDisarm as MotionInput['helDisarm'],
        helBreakout: state.currentAction?.parameters.helBreakout as MotionInput['helBreakout'],
        reveal: state.currentAction?.parameters.reveal as MotionInput['reveal'],
        training: state.currentAction?.parameters.training as MotionInput['training'],
        workday: state.currentAction?.parameters.workday as MotionInput['workday'],
        contact: state.currentAction?.parameters.contact as MotionInput['contact'],
        homeClothes: id === 'neo' && ['neo_apartment', 'film_anderson_flat'].includes(state.currentLocation),
        computerCheck: state.currentAction?.parameters.computerCheck as MotionInput['computerCheck'],
        wakeCall: state.currentAction?.parameters.wakeCall as MotionInput['wakeCall'],
        morning: state.currentAction?.parameters.morning as MotionInput['morning'],
        club: clubGesture,
        sentinel: state.currentAction?.parameters.sentinel as MotionInput['sentinel'],
        interlude: state.currentAction?.parameters.interlude as MotionInput['interlude'],
        oracleVisit: state.currentAction?.parameters.oracleVisit as MotionInput['oracleVisit'],
        oracleDeparture: state.currentAction?.parameters.oracleDeparture as MotionInput['oracleDeparture'],
        oracleArrival: state.currentAction?.parameters.oracleArrival as MotionInput['oracleArrival'],
        oracleReception: state.currentAction?.parameters.oracleReception as MotionInput['oracleReception'],
        oracleWaiting: state.currentAction?.parameters.oracleWaiting as MotionInput['oracleWaiting'],
        oracleRestored: state.currentAction?.parameters.oracleRestored as boolean | undefined,
        betrayal: state.currentAction?.parameters.betrayal as MotionInput['betrayal'],
        bathroom: bathroomGesture,
        rescue: state.currentAction?.parameters.rescue as MotionInput['rescue'],
        government: state.currentAction?.parameters.government as MotionInput['government'],
        airRescue: state.currentAction?.parameters.airRescue as MotionInput['airRescue'],
        matrixEscape: state.currentAction?.parameters.matrixEscape as MotionInput['matrixEscape'],
        theOne: state.currentAction?.parameters.theOne as MotionInput['theOne'],
        reloaded: state.currentAction?.parameters.reloaded as MotionInput['reloaded'],
        catch: state.currentAction?.parameters.catch as MotionInput['catch'],
        hotel303: state.currentAction?.parameters.hotel303 as MotionInput['hotel303'],
        roofExit: state.currentAction?.parameters.roofExit as MotionInput['roofExit'],
        openingRoofLeap: flight === undefined ? undefined : roofElapsed / pursuerLeapSeconds,
        openingRoofRoll: roll === undefined ? undefined : Math.max(0, (roofElapsed - pursuerLeapSeconds) / pursuerRollSeconds),
        burly: state.currentAction?.parameters.burly as MotionInput['burly'],
        chateauWeapon: state.currentAction?.parameters.chateauWeapon as MotionInput['chateauWeapon'],
        mountainFlight: state.currentAction?.parameters.mountainFlight as MotionInput['mountainFlight'],
        truckFlight: state.currentAction?.parameters.truckFlight as boolean | undefined,
        truckPassenger: state.currentAction?.parameters.truckPassenger as boolean | undefined,
        truckRescue: state.currentAction?.parameters.truckRescue as MotionInput['truckRescue'],
        persephone: state.currentAction?.parameters.persephone as MotionInput['persephone'],
        farewell: state.currentAction?.parameters.farewell as MotionInput['farewell'],
        deusPact: state.currentAction?.parameters.deusPact as MotionInput['deusPact'],
        smithFinale: state.currentAction?.parameters.smithFinale as MotionInput['smithFinale'],
        epilogue: gardenGesture || reunionGesture || epilogue,
        diggers: state.currentAction?.parameters.diggers as MotionInput['diggers'],
        upperDigger: state.currentAction?.parameters.upperDigger as MotionInput['upperDigger'],
        dockReload: state.currentAction?.parameters.dockReload as MotionInput['dockReload'],
        dockLastStand: state.currentAction?.parameters.dockLastStand as MotionInput['dockLastStand'],
        dockGate: state.currentAction?.parameters.dockGate as MotionInput['dockGate'],
        empOperator: state.currentAction?.parameters.empOperator as MotionInput['empOperator'],
        dockReunion: state.currentAction?.parameters.dockReunion as MotionInput['dockReunion'],
        dockDeparture: state.currentAction?.parameters.dockDeparture as MotionInput['dockDeparture'],
        dockBriefing: state.currentAction?.parameters.dockBriefing as MotionInput['dockBriefing'],
        sourceBriefing: state.currentAction?.parameters.sourceBriefing as MotionInput['sourceBriefing'],
        mobilFamily: state.currentAction?.parameters.mobilFamily as MotionInput['mobilFamily'],
        mobilReunion: state.currentAction?.parameters.mobilReunion as MotionInput['mobilReunion'],
        trinityRelay: state.currentAction?.parameters.trinityRelay as MotionInput['trinityRelay'],
        sourcePortal: state.currentAction?.parameters.sourcePortal as MotionInput['sourcePortal'],
        architect: state.currentAction?.parameters.architect as MotionInput['architect'],
        trinityTerminal: state.currentAction?.parameters.trinityTerminal as MotionInput['trinityTerminal'],
        primaryDemolition: state.currentAction?.parameters.primaryDemolition as MotionInput['primaryDemolition'],
        dockEvacuation: state.currentAction?.parameters.dockEvacuation as MotionInput['dockEvacuation'],
        shaftSeal: state.currentAction?.parameters.shaftSeal as MotionInput['shaftSeal'],
        templeDefense: state.currentAction?.parameters.templeDefense as MotionInput['templeDefense'],
        dockGunnery: state.currentAction?.parameters.dockGunnery as MotionInput['dockGunnery'],
        apuDriving: state.currentAction?.parameters.apuDriving === true,
        dockGateCover: state.currentAction?.parameters.dockGateCover as MotionInput['dockGateCover'],
        lobbyEntry: state.currentAction?.parameters.lobbyEntry as MotionInput['lobbyEntry'],
        weaponStyle: state.currentAction?.parameters.weaponStyle as MotionInput['weaponStyle'],
        vase: state.currentAction?.parameters.vase as number | undefined,
        riding: state.currentAction?.parameters.riding === true,
        freewayPickup: state.currentAction?.parameters.freewayPickup as MotionInput['freewayPickup'],
        freewayDriver: state.currentAction?.parameters.freewayDriver as MotionInput['freewayDriver'],
        freewayRide: state.currentAction?.parameters.freewayRide as MotionInput['freewayRide'],
        truckRoad: state.currentAction?.parameters.truckRoad as MotionInput['truckRoad'],
        truckWeapons: state.currentAction?.parameters.truckWeapons as MotionInput['truckWeapons'],
        truckHood: state.currentAction?.parameters.truckHood as MotionInput['truckHood'],
        freewayHandoff: state.currentAction?.parameters.freewayHandoff as MotionInput['freewayHandoff'],
        climbing: state.currentAction?.parameters.climbing ? Number(state.currentAction.parameters.climbDirection ?? 0) : undefined,
        hotelClimb,
        officeLadder: state.currentAction?.parameters.officeLadder as MotionInput['officeLadder'],
      };
      // The ruined city is still a loading program: actors keep their residual
      // self image even though the represented place is the real world.
      if (input.crosscut?.role === 'cypher' && input.crosscut.phase === 'call') {
        const role = input.crosscut.elapsed < 14 ? 'apoc' : 'switch', body = this.getPhysicalBody(role);
        const socket = body?.getObjectByName('cervical-interface') ?? body?.getObjectByName('head');
        socket?.updateWorldMatrix(true, false); const point = socket?.getWorldPosition(new THREE.Vector3());
        if (point) input.crosscut = { ...input.crosscut, contact: { x: point.x, y: point.y, z: point.z } };
      } else if (input.crosscut && input.armed) {
        const target = input.crosscut.role === 'tank' ? 'cypher' : input.crosscut.elapsed < 4 ? 'tank' : 'dozer';
        const entry = this.agents.get(target), point = entry?.rig.hero?.bones.get('chest')?.getWorldPosition(new THREE.Vector3());
        if (point) input.crosscut = { ...input.crosscut, contact: { x: point.x, y: point.y, z: point.z } };
      }
      if (input.upperDigger?.role === 'zee') {
        upperSupport = { entry, gesture: input.upperDigger };
      }
      if (doorPush !== undefined) input.helDanceDoor = doorPush;
      input.helDoorPush = physicalDoor;
      if (disarmGesture) { input.helDisarm = disarmGesture; input.weaponStyle = 'hel_pistol'; input.armed = disarmGesture.elapsed < HEL_DISARM.release; }
      if (breakoutClock && ['trinity', 'seraph'].includes(id) && state.status === 'alive'
        && state.currentLocation === 'film_club_hel' && (!state.controller || id === this.playerId)) {
        input.helBreakout = { ...breakoutClock, role: id as 'trinity' | 'seraph' }; input.weaponStyle = 'hel_pistol';
        input.armed = id === 'trinity' && breakoutClock.phase === 'catching';
      }
      input.realWorld = !state.isInMatrix && state.currentLocation !== 'film_real_desert';
      input.departureSpoon = spoonHandoff && id === 'neo';
      input.dojoOutfit = state.currentLocation === 'film_kungfu_dojo' && (id === 'neo' || id === 'morpheus') ? id : undefined;
      input.dojoSparring = input.dojoOutfit !== undefined && journey?.scene === 'm1_dojo' && journey.step === 0 && journey.fighting === true;
      input.constructSuit = id === 'morpheus' && ['film_white_construct', 'film_real_desert'].includes(state.currentLocation)
        && !state.currentAction?.parameters.rescue;
      input.ambushWardrobe = undefined;
      input.ambushDoff = undefined;
      if (id === 'morpheus' && state.isInMatrix && state.currentLocation === 'film_ambush_house') {
        const visiting = journey?.actor === id ? journey.visiting : undefined, scene = visiting ?? journey?.scene;
        const escape = visiting ? undefined : journey?.ambushEscape;
        input.ambushDoff = escape?.doff;
        const called = escape && (escape.doff && escape.doff.elapsed >= AMBUSH_DOFF.duration || ['call', 'forming', 'wetwall', 'done'].includes(escape.phase)
          || escape.phase === 'failed' && (escape.callStart || escape.traced || ['forming', 'wetwall'].includes(escape.checkpoint.phase)));
        const afterAmbush = ['m1_wetwall', 'm1_wall_exposed', 'm1_bathroom', 'm1_basement', 'm1_tv_exit', 'm1_unplugged', 'm1_rescue_decision', 'm1_guns', 'm1_lobby'].includes(scene ?? '')
          || !visiting && journey?.completed.includes('m1_dejavu');
        input.ambushWardrobe = called || afterAmbush ? 'shirt' : 'coat';
      }
      const shipScene = journey?.visiting ?? journey?.scene;
      input.nebCrewEarly = input.realWorld && (state.currentLocation === 'film_neb_deck'
        || state.currentLocation === 'film_service_tunnels' && shipScene === 'm1_sentinels') && shipScene?.startsWith('m1_') === true
        && shipScene !== 'm1_pod' && shipScene !== 'm1_recovery';
      const departureCrew = departure && id === 'neo' && state.currentLocation === 'film_zion_hangar';
      input.nebCrew = departureCrew ? 'neo' : input.realWorld && (input.nebCrewEarly || shipScene?.startsWith('m2_') || journey?.scene === 'm3_logos_plan')
        && ['film_neb_deck', 'film_service_tunnels', 'film_hammer_deck'].includes(state.currentLocation)
        && ['neo', 'morpheus', 'trinity', 'link'].includes(id) ? id as NonNullable<MotionInput['nebCrew']> : undefined;
      input.signal = id === 'neo' && input.realWorld && journey?.scene === 'm2_stop_sentinels' && !journey.visiting
        && journey.tunnel?.phase !== 'running' ? journey.tunnel : undefined;
      input.mobilRefusal = !journey?.visiting && journey?.scene === 'm3_trainman' && journey.mobil?.phase === 'refusing'
        && (id === 'neo' || id === 'trainman') ? { role: id, elapsed: journey.mobil.elapsed } : undefined;
      const luggage = !journey?.visiting && journey?.scene === 'm3_trainman' ? journey.mobil?.luggage : undefined;
      input.mobilLuggage = luggage && (id === 'neo' && ['lifting', 'carried'].includes(luggage.phase)
        || id === 'rama_kandra' && ['retrieving', 'returned'].includes(luggage.phase)) ? { role: id as 'neo' | 'rama_kandra', luggage } : undefined;
      input.oracleRevolutions = id === 'oracle' && (prepareOracleRequest || prepareOracleLast || state.currentLocation === 'film_oracle_home'
        && ['m3_oracle_request', 'm3_oracle_last', 'm3_oracle_absorbed'].includes(scene ?? ''));
      input.oracleKitchen = id === 'oracle' && state.currentLocation === 'film_oracle_home' && !input.oracleRevolutions;
      input.oracleBench = id === 'oracle' && scene === 'm2_bench' && state.currentLocation === 'film_oracle_courtyard' && input.seated;
      input.oracleRequest = state.currentAction?.parameters.oracleRequest as MotionInput['oracleRequest'];
      input.oracleLast = state.currentAction?.parameters.oracleLast as MotionInput['oracleLast'];
      input.baneInquiry = state.currentAction?.parameters.baneInquiry as MotionInput['baneInquiry'];
      input.hammerBriefing = state.currentAction?.parameters.hammerBriefing as MotionInput['hammerBriefing'];
      input.hammerPilot = hammerPilot; input.logosPilot = logosPilot;
      input.zionDeployment = state.currentAction?.parameters.zionDeployment as MotionInput['zionDeployment'];
      input.maggieDiscovery = state.currentAction?.parameters.maggieDiscovery as MotionInput['maggieDiscovery'];
      input.hotelPursuit = hotelPursuit;
      const { roofJumpForward, roofJumpVertical } = OPENING_ESCAPE;
      input.openingRoofJump = roof?.phase === 'running' && id === journey?.actor && state.status === 'alive'
        && (!input.grounded || state.velocity.y > 0) && state.velocity.z <= -roofJumpForward + .1
        ? (roofJumpVertical - input.verticalVelocity) / (2 * roofJumpVertical) : undefined;
      input.hotelLookPitch = undefined;
      if (hotel && openingHotelAlleyGuard(this.agents.get('smith')?.state)) {
        const look = hotel.phase === 'ladder_ready' ? 1 : hotel.phase === 'dive' && input.hotel303?.phase === 'dive' ? openingHotelDiveMotion(input.hotel303.elapsed).grab
          : hotel.phase === 'climbing' ? 1 - THREE.MathUtils.smoothstep(hotelClimb ?? 0, 0, .65) : 0;
        input.hotelLookPitch = look * .46;
      }
      input.logosBane = (id === this.playerId ? this.playerMotion?.logosBane : state.currentAction?.parameters.logosBane) as MotionInput['logosBane'];
      if (input.logosBane?.role === 'bane') {
        const other = this.agents.get(input.logosBane.encounter.phase === 'burning' ? 'neo' : 'trinity');
        const head = other?.rig.hero?.bones.get('head') ?? other?.rig.head;
        if (head) { head.updateWorldMatrix(true, false); const contact = head.localToWorld(new THREE.Vector3(0, input.logosBane.encounter.phase === 'burning' ? .01 : -.37, .18)); input.logosBane = { ...input.logosBane, contact }; }
      } else if (input.logosBane?.encounter.physical?.rescue === 'checking') {
        const trinity = input.logosBane.role === 'trinity', other = this.agents.get(trinity ? 'neo' : 'trinity');
        const head = other?.rig.hero?.bones.get('head') ?? other?.rig.head;
        if (head) {
          head.updateWorldMatrix(true, false);
          const handContacts = [0, 1].map(i => head.localToWorld(new THREE.Vector3((i ? -1 : 1) * (trinity ? .18 : .25), trinity ? -.2 : -.6, trinity ? .18 : -.12))) as [THREE.Vector3, THREE.Vector3];
          input.logosBane = { ...input.logosBane, handContacts };
        }
      }
      input.oracleAbsorption = state.currentAction?.parameters.oracleAbsorption as MotionInput['oracleAbsorption'];
      input.engineering = state.currentAction?.parameters.engineering as MotionInput['engineering'];
      input.zionMessage = state.currentAction?.parameters.zionMessage as MotionInput['zionMessage'];
      input.seraphDoor = state.currentAction?.parameters.seraphDoor as MotionInput['seraphDoor'];
      input.bookDoor = state.currentAction?.parameters.bookDoor as MotionInput['bookDoor'];
      input.smithProjection = id === 'bane' && state.isInMatrix && state.faction === 'machines';
      input.prepareDetailedCast = (prepareOracleRequest || prepareOracleLast) && (id === 'oracle' || id === 'seraph')
        || prepareOracleLast && id === 'sati' || prepareTrainmanChase && id === 'trainman'
        || prepareRequestCast && (id === 'roland' || id === 'maggie') && journey?.scene === 'm3_oracle_absorbed' && journey.step >= 3
        || prepareRequestCast && (id === 'niobe' || id === 'roland') && journey?.scene === 'm3_bane_questions' && journey.step >= 3
        || prepareRequestCast && (id === 'lock' || id === 'hamann' || id === 'west' || id === 'dillard') && journey?.scene === 'm3_logos_plan' && journey.step >= 3
        || prepareDiscovery && (id === 'roland' || id === 'maggie' || id === 'colt' || id === 'link')
        || prepareRequestCast && id === 'kid' && journey?.scene === 'm2_meeting' && journey.step >= 4
        || prepareRequestCast && (id === 'lock' || id === 'niobe') && journey?.scene === 'm2_dock' && journey.step >= 2
        || prepareRequestCast && (id === 'lock' || id === 'niobe' || id === 'hamann') && journey?.scene === 'm2_residents' && journey.step >= 3
        || !journey?.visiting && (this.playerId === journey?.actor
        && (id === 'hamann' && journey?.scene === 'm2_bane_copy' && (journey.step > 2 || journey.step === 2 && (journey.baneCopy?.progress ?? 0) >= .2)
          || id === 'seraph' && journey?.scene === 'm2_departure' && journey.step >= 4
          || id === 'oracle' && journey?.scene === 'm2_backdoors' && journey.step >= 1)
        || id === 'keymaker' && (journey?.scene === 'm2_persephone' && journey.step >= 3
          || journey?.scene === 'm2_mountain' && journey.step >= 2)
          && (!this.playerId || this.playerId === journey.actor)
        || (id === 'architect' && journey?.scene === 'm2_key_door' && journey.step >= 4
          || (id === 'maggie' || id === 'roland') && journey?.scene === 'm2_stop_sentinels' && journey.step >= 1
          || (id === 'niobe' || id === 'roland') && input.realWorld && journey?.scene === 'm3_bane' && journey.step >= 2)
          && (!this.playerId || this.playerId === journey.actor));
      input.trainmanChase = state.currentAction?.parameters.trainmanChase as MotionInput['trainmanChase'];
      input.helGarage = state.currentAction?.parameters.helGarage as MotionInput['helGarage'];
      input.helElevator = typeof state.currentAction?.parameters.helElevator === 'object' ? state.currentAction.parameters.helElevator as MotionInput['helElevator'] : undefined;
      input.parkOutfit = state.currentLocation === 'film_sunrise_garden';
      input.farewellOutfit = input.realWorld && (id === 'neo' || id === 'trinity')
        && (['film_logos_wreck', 'film_machine_defense', 'film_above_clouds'].includes(state.currentLocation) || id === 'neo' && state.currentLocation === 'film_machine_core') ? id : undefined;
      if (input.wetwall && !input.sixth && id !== this.playerId && entry.wetwallGuide) {
        const progress = entry.wetwallGuide.progress, wall = input.wetwall, pose = wetwallPose(wall.start, wall.role, progress, wall.phase, wall.elapsed, wall.fallY, wall.continued);
        input.wetwall = { ...wall, progress, hanging: pose.hanging }; input.climbing = pose.hanging ? 0 : undefined;
      }
      const podBeat = journey?.scene === 'm1_pod' && !journey.visiting ? journey.awakening : undefined;
      const podBody = state.id === 'neo' && state.currentLocation === 'film_power_plant_pods' && journey?.scene === 'm1_pod' && !journey.visiting;
      input.podWake = podBody && (input.performance === 'pod' || podBeat?.kind === 'disconnect')
        ? podBeat?.kind === 'emerge' ? 0 : podBeat?.kind === 'breather' ? podBeat.emerged ? 1.35 : Math.min(1.35, podBeat.elapsed)
          : podBeat?.kind === 'disconnect' ? Math.max(podBeat.breatherRemoved ? 1.35 : 0, podBeat.elapsed) : 0 : undefined;
      input.podBreather = podBody && podBeat?.kind === 'breather' ? podBeat.elapsed : undefined;
      input.podDisconnect = podBody && podBeat?.kind === 'disconnect' ? podBeat.elapsed : undefined;
      input.podEmergence = podBody && (!podBeat || podBeat.kind === 'emerge') ? podBeat?.elapsed ?? 0 : undefined;
      input.podRescue = journey?.scene === 'm1_pod' && !journey.visiting && input.performance === 'lift' && journey.awakening?.kind === 'rescue'
        ? journey.awakening.elapsed : undefined;
      input.officeShirt = officeClothing(state.id, state.currentLocation, journey);
      if (input.officeShirt) input.homeClothes = false;
      input.clubClothes = state.currentLocation === 'film_white_rabbit_club' || state.id === 'neo' && state.currentLocation === 'film_white_construct' && !state.currentAction?.parameters.rescue;
      input.mobilStation = state.currentLocation === 'film_mobil_station';
      input.glasses = !state.id.startsWith('oracle_') && !input.clubClothes
        && !(state.id === 'trinity' && ['film_heart_hotel', 'film_hotel_roofs', 'film_wells_phone'].includes(state.currentLocation))
        && (state.id !== 'neo' || state.isAwakened && !['film_oracle_home', 'film_mobil_station', 'film_ambush_house'].includes(state.currentLocation));
      input.ambushCall = state.currentAction?.parameters.ambushCall as MotionInput['ambushCall'];
      if (input.ambushCall) { input.phone = undefined; input.armed = false; }
      if (input.sixth?.role === 'smith' && input.sixth.phase === 'grapple') {
        const neo = this.agents.get('neo'), head = neo?.rig.hero?.bones.get('head');
        if (head) {
          neo!.group.updateWorldMatrix(true, true);
          const point = head.localToWorld(new THREE.Vector3(0, -.17, .04));
          input.sixth = { ...input.sixth, contact: { x: point.x, y: point.y, z: point.z } };
        }
      }
      if (input.oracleDeparture?.role === 'morpheus' && input.oracleDeparture.phase === 'talking') {
        const neo = this.agents.get('neo'), shoulder = neo?.rig.hero?.bones.get('shoulder_R') ?? neo?.rig.shoulders[0];
        if (neo && shoulder) {
          neo.group.updateWorldMatrix(true, true);
          const point = shoulder.localToWorld(new THREE.Vector3(0, -.12, .07));
          input.oracleDeparture = { ...input.oracleDeparture, target: { x: point.x, y: point.y, z: point.z } };
        }
      }
      if (input.oracleReception?.phase === 'inviting') {
        const neo = this.agents.get('neo'), shoulder = neo?.rig.hero?.bones.get('shoulder_R') ?? neo?.rig.shoulders[0];
        if (neo && shoulder) {
          neo.group.updateWorldMatrix(true, true);
          const point = shoulder.localToWorld(new THREE.Vector3(0, -.12, .07));
          input.oracleReception = { ...input.oracleReception, target: { x: point.x, y: point.y, z: point.z } };
        }
      }
      if (input.recoveryCrew) {
        const neo = this.agents.get('neo'); const shoulder = neo?.rig.hero?.bones.get(input.recoveryCrew.role === 'morpheus' ? 'shoulder_R' : 'shoulder_L');
        if (neo && shoulder) {
          neo.group.updateWorldMatrix(true, true);
          const target = shoulder.localToWorld(new THREE.Vector3(0, -.16, .06));
          input.recoveryCrew = { ...input.recoveryCrew, target: { x: target.x, y: target.y, z: target.z } };
        }
      }
      if (input.truth?.phase === 'unplug' && (input.truth.role === 'trinity' || input.truth.role === 'dozer')) {
        const neo = this.agents.get('neo');
        const targetObject = input.truth.role === 'trinity' ? neo?.body.getObjectByName('cervical-interface') : neo?.rig.hero?.bones.get('shoulder_R');
        if (neo && targetObject) {
          neo.group.updateWorldMatrix(true, true);
          const point = targetObject.getWorldPosition(new THREE.Vector3());
          if (input.truth.role === 'trinity') point.x += .49 + .7 * THREE.MathUtils.smoothstep(input.truth.elapsed, 1.5, 3.2);
          input.truth = { ...input.truth, target: { x: point.x, y: point.y, z: point.z } };
        }
      }
      if (input.download?.phase === 'connecting' && input.download.role === 'tank') {
        const neo = this.agents.get('neo'), socket = neo?.body.getObjectByName('cervical-interface');
        if (neo && socket) {
          neo.group.updateWorldMatrix(true, true);
          const point = socket.getWorldPosition(new THREE.Vector3());
          point.x += .49 + .7 * (1 - THREE.MathUtils.smoothstep(input.download.elapsed, 3, 4.6));
          input.download = { ...input.download, target: { x: point.x, y: point.y, z: point.z } };
        }
      }
      if (input.cabin?.kind === 'core' && input.cabin.role === 'morpheus') {
        const neo = this.agents.get('neo'); const socket = neo?.body.getObjectByName('cervical-interface');
        if (neo && socket) {
          neo.group.updateWorldMatrix(true, true);
          const target = socket.getWorldPosition(new THREE.Vector3());
          target.x += .49 + .7 * (1 - THREE.MathUtils.smoothstep(input.cabin.elapsed, 3, 4.6));
          input.cabin = { ...input.cabin, target: { x: target.x, y: target.y, z: target.z } };
        }
      }
      if (input.farewell) {
        farewellFrames.push({ entry, gesture: input.farewell });
        input.farewell = { ...input.farewell, target: undefined };
      }
      if (input.mirrorCrew !== undefined) {
        const neo = this.agents.get('neo');
        if (neo) input.mirrorContact = trackingContact(neo.body);
      }
      const mountainFlying = input.mountainFlight && ['takeoff', 'flying', 'arrived'].includes(input.mountainFlight.phase) || input.truckFlight;
      const catchFlying = input.catch && ['departing', 'flight', 'catching', 'ascent', 'landing'].includes(input.catch.phase);
      const coma = state.currentAction?.parameters.finaleComa === true && !input.theOne;
      const medicalPatient = coma && state.currentLocation === 'film_hammer_deck' && journey?.scene === 'm2_medical' && !journey.visiting
        && (id === 'neo' || id === 'bane') ? id : undefined;
      const epilogueCarried = input.epilogue?.kind === 'neo_carried' && input.epilogue.role === 'neo';
      const disconnect = journey?.scene === 'm1_pod' && journey.awakening?.kind === 'disconnect' ? journey.awakening.elapsed : 0;
      const pod = state.currentLocation === 'film_power_plant_pods' && (input.performance === 'pod' || disconnect > 0 && disconnect < 5.2);
      const podRecline = podBody && podBeat?.kind === 'disconnect' ? 1 - THREE.MathUtils.smoothstep(disconnect, 6.55, 8.6) : pod ? 1 : 0;
      entry.body.position.y = input.diggers || input.upperDigger ? 0 : epilogueCarried ? 1.3 : coma ? 2.62 : THREE.MathUtils.lerp(-1, .9, podRecline);
      const outlet = input.podDisconnect === undefined ? input.podRescue === undefined ? 0 : 1 : THREE.MathUtils.smoothstep(input.podDisconnect, 6.55, 8.6);
      entry.body.position.z = podRecline * 1.2 + 2.6 * outlet * (1 - (input.podRescue === undefined ? 0 : THREE.MathUtils.smoothstep(input.podRescue, 1.65, 5)));
      if (podRecline || podBody) entry.body.rotation.y = state.rotation * (1 - podRecline);
      const truckPose = input.truckRescue ? truckRescuePose(input.truckRescue, input.truckRescue.role)
        : input.truckFlight ? { yaw: state.rotation, airborne: 1, tumble: 0 } : undefined;
      entry.body.rotation.order = truckPose ? 'YXZ' : 'XYZ';
      if (!hammerPilot) entry.body.position.x = 0;
      if (truckPose) { entry.body.rotation.y = truckPose.yaw; entry.body.rotation.z = truckPose.tumble; }
      if (input.catch || input.farewell || epilogueCarried || input.oracleRestored || input.dockLastStand) entry.body.rotation.z = 0;
      entry.body.rotation.x = input.catch ? 0 : epilogueCarried ? Math.PI / 2 : truckPose ? Math.PI / 2 * truckPose.airborne : input.farewell?.role === 'trinity' ? -.48
        : mountainFlying ? THREE.MathUtils.lerp(entry.body.rotation.x, 1.05, 1 - Math.exp(-6 * delta))
        : coma || epilogueCarried ? THREE.MathUtils.lerp(entry.body.rotation.x, -Math.PI / 2, 1 - Math.exp(-6 * delta)) : -Math.PI / 2 * podRecline;
      if (hammerPilot) {
        const pose = hammerShipPose(hammerPilot.flight);
        const direction = hammerPilot.role === 'ghost' && hammerPilot.flight.gunnery ? 1 : -1;
        entry.body.rotation.set(direction * pose.pitch, hammerCrewRoot(hammerPilot.flight, hammerPilot.role, hammerPilot.handover).yaw, direction * pose.roll, 'YXZ');
        // The one-unit actor offset follows all three axes, including a ninety-degree bank.
        entry.body.position.set(0, -1, 0).applyQuaternion(new THREE.Quaternion().setFromEuler(new THREE.Euler(pose.pitch, pose.yaw, pose.roll, 'YXZ')));
      }
      if (logosPilot) {
        const pose = logosShipPose(logosPilot.flight);
        entry.body.rotation.set(-pose.pitch, pose.yaw + Math.PI, -pose.roll, 'YXZ');
        entry.body.position.set(0, -1, 0).applyQuaternion(new THREE.Quaternion().setFromEuler(new THREE.Euler(pose.pitch, pose.yaw, pose.roll, 'YXZ')));
      }
      const roofDrop = input.government ? governmentPose(input.government).drop ?? 0 : 0;
      if (roofDrop) {
        entry.body.rotation.set(Math.PI / 2 * roofDrop, state.rotation, 0, 'YXZ');
        entry.body.position.y = floor - entry.group.position.y - 1;
      }
      const mouseHotel = id === 'mouse' && state.isInMatrix && state.currentLocation === 'film_ambush_house';
      const mouseEscape = mouseHotel && journey?.scene === 'm1_dejavu' && !journey.visiting ? journey.ambushEscape : undefined;
      const mouseAlarm = mouseEscape?.phase === 'alarm' && state.status === 'alive' && !state.controller && id !== this.playerId;
      const mouseDead = mouseHotel && state.status === 'dead';
      if (!mouseDead && !roofDrop && entry.floorSupport) { entry.floorSupport = undefined; entry.body.rotation.z = 0; }
      if (mouseAlarm || mouseDead) {
        // Replay from the saved clock, including pause and late model arrival.
        // Match the authoritative room impacts rather than replaying local events.
        const elapsed = mouseEscape?.elapsed ?? AMBUSH_ESCAPE.mouse;
        input.mouseRoomTime = mouseAlarm ? elapsed : undefined;
        entry.rig.motion = newMotion(); entry.rig.motion.time = mouseDead ? AMBUSH_ESCAPE.mouse : elapsed;
        if (mouseAlarm) for (const beat of MOUSE_ROOM_SHOTS)
          if (elapsed >= beat) entry.rig.motion.shotAge = elapsed - beat;
        input.speed = 0; input.turn = 0; input.grounded = true; input.verticalVelocity = 0; input.armed = !mouseDead;
        const fall = mouseDead ? mouseEscape?.phase === 'alarm' && mouseEscape.mouseDead
          ? THREE.MathUtils.smoothstep(elapsed, AMBUSH_ESCAPE.mouse, AMBUSH_ESCAPE.mouse + .72) : 1 : 0;
        entry.body.rotation.set(0, state.rotation, fall * Math.PI / 2);
        if (mouseDead) entry.body.position.y = floor - entry.group.position.y - 1;
        else entry.floorSupport = undefined;
      }
      if (medicalPatient || podBody) { entry.rig.motion = newMotion(); input.speed = 0; input.turn = 0; }
      input.garageSeated = Boolean(garageSeat);
      if (garageSeat) { input.seated = true; input.riding = true; }
      // The hall has no mirrors. Skin normals cannot affect an offscreen shadow or the actor's pose.
      input.skipSkinContinuity = false;
      if (meetingCamera && id !== this.playerId && state.currentLocation === 'film_captains_meeting') {
        this.meetingSkinBounds.center.copy(entry.group.position).y += 1.5;
        input.skipSkinContinuity = !this.meetingFrustum.intersectsSphere(this.meetingSkinBounds);
      }
      if (phoneFailed) input.firstPerson = false;
      this.models.animate(entry.rig, medicalPatient || podBody || mouseAlarm || mouseDead ? 0 : delta * (id === this.playerId && speed > 0 ? 1 : speed), input, dist);
      if (mouseDead || roofDrop) this.supportFallenBody(entry);
      if (input.maggieDiscovery?.role !== 'maggie') poseHammerPatient(entry.rig, medicalPatient);
      const evacuationHead = entry.rig.hero?.bones.get('head') ?? entry.rig.head;
      if (input.dockEvacuation || input.shaftSeal || input.templeDefense?.phase === 'mounting' || evacuationHead.userData.evacuationHidden) {
        evacuationHead.userData.evacuationHidden = Boolean(id === this.playerId && this.firstPerson && (input.dockEvacuation || input.shaftSeal || input.templeDefense?.phase === 'mounting'));
        evacuationHead.visible = !evacuationHead.userData.evacuationHidden;
      }
      if (input.trainmanChase || input.helGarage || input.helElevator || input.helDanceDoor !== undefined || input.baneInquiry || input.hammerBriefing || input.hammerPilot || input.logosPilot || input.zionDeployment || input.maggieDiscovery || input.logosBane || input.apuDriving || input.dockReload || input.dockLastStand || input.dockGate || pistolView || evacuationHead.userData.trainmanHidden) {
        evacuationHead.userData.trainmanHidden = Boolean(id === this.playerId && this.firstPerson && (input.trainmanChase || input.helGarage || input.helElevator || input.helDanceDoor !== undefined || input.baneInquiry || input.hammerBriefing || input.hammerPilot || input.logosPilot || input.zionDeployment || input.maggieDiscovery || input.logosBane || input.apuDriving || input.dockReload || input.dockLastStand || input.dockGate || pistolView));
        evacuationHead.visible = !evacuationHead.userData.trainmanHidden;
      }
      if (constructView || truthView || downloadView || interludeView || evacuationHead.userData.constructHidden) {
        evacuationHead.userData.constructHidden = Boolean(constructView || truthView || downloadView || interludeView);
        evacuationHead.visible = !(evacuationHead.userData.constructHidden || evacuationHead.userData.evacuationHidden || evacuationHead.userData.trainmanHidden);
      }
      if (entry.rig.diggerProps) entry.rig.head.visible = !((input.diggers || input.upperDigger || input.templeDefense?.phase === 'mounting') && id === this.playerId && this.firstPerson);
      if (truckPose) {
        const head = entry.rig.hero?.bones.get('head') ?? entry.rig.head;
        head.rotation.x = -1.05 * truckPose.airborne;
      }
      // The floor-plane shadow has no receiver beyond the rescue ledges.
      const outsideRescueOffice = input.airRescue?.kind === 'office' && state.currentLocation === 'film_government_office'
        && entry.group.position.z < FILM_SETS.film_government_office.center.z - AIR_RESCUE.office.floorDepth / 2;
      const outsideRescueRoof = input.airRescue?.kind === 'roof' && state.currentLocation === 'film_government_roof'
        && entry.group.position.x < FILM_SETS.film_government_roof.center.x + AIR_RESCUE.roof.parapet.x - AIR_RESCUE.roof.parapet.width / 2;
      entry.shadow.position.y = floor - entry.group.position.y - .97;
      entry.shadow.visible = !input.oracleRestored && !sixthRoot?.hidden && state.status !== 'disconnected' && !state.currentAction?.parameters.filmDuel
        && !mountainFlying && !catchFlying && !coma && !pod && !epilogueCarried && !input.truckPassenger && !input.wetwall?.hanging
        && !outsideRescueOffice && !outsideRescueRoof;
      entry.shadow.scale.setScalar(1 + Math.max(0, entry.group.position.y - floor) * .04);
      const selected = id === this.selected;
      entry.label.visible = !physical && !sixthRoot?.hidden && id !== this.playerId && state.status === 'alive' && !state.currentAction?.parameters.filmDuel && (selected || (!this.playerId && dist < 90 && (['neo', 'trinity', 'smith', 'morpheus'].includes(id) || state.currentAction?.type === 'talk_to')));
      const labelWidth = this.playerId ? Math.min(7, Math.max(2.5, dist * 0.13)) : 17;
      entry.label.scale.set(labelWidth, labelWidth / 4, 1);
      entry.label.position.y = this.playerId ? 4.4 : 7;
      entry.label.material.depthTest = this.playerId !== null;
      entry.marker.scale.setScalar((selected ? 1.8 : 1) * Math.max(1, dist / 180));
      if (this.playerId) entry.marker.scale.setScalar(0.65);
      (entry.marker.material as THREE.MeshBasicMaterial).opacity = state.status === 'dead' ? 0.2 : selected ? 1 : 0.65;
      if (entry.speech) {
        entry.speech.age += delta;
        entry.speech.sprite.visible = !this.playerId && (dist < 240 || selected);
        if (entry.speech.age > 8) { this.disposeSprite(entry.speech.sprite); entry.speech = undefined; }
      }
    }
    if (upperSupport) {
      const belt = this.agents.get('charra')?.rig.diggerProps?.belt;
      if (belt) {
        const contacts = [-1, 1].map(side => belt.localToWorld(new THREE.Vector3(side * .23, 0, -.27)));
        poseUpperDigger(upperSupport.entry.rig, { ...upperSupport.gesture, contacts });
      }
    }
    const reunionLink = this.agents.get('link'), reunionZee = this.agents.get('zee');
    if (departure && giftPresent) {
      const started = departure.started, clock = this.departureGiftClock;
      const fraction = speed > 0 && started !== undefined && clock?.started === started && clock.tick === tick
        ? Math.min(.5, clock.fraction + delta * speed) : 0;
      this.departureGiftClock = started === undefined ? undefined : { started, tick, fraction };
      const age = started === undefined ? 0 : Math.max(0, (tick - started) / 2 + fraction);
      this.departureGift = departure.step === 0 ? { position: poseZionDepartureCharm(giver.rig, receiver.rig, age) }
        : poseZionDepartureSpoon(giver.rig, receiver.rig, age * 4 / 3, giver.state.rotation, receiver.state.rotation);
    } else {
      this.departureGift = undefined; this.departureGiftClock = undefined;
    }
    for (const roles of [['morpheus', 'niobe'], ['link', 'zee']] as const) {
      const a = this.agents.get(roles[0]), b = this.agents.get(roles[1]);
      const clock = reunionClock ?? a?.state.currentAction?.parameters.epilogue as MotionInput['epilogue'];
      if (clock?.kind === 'ceasefire' && a && b && !a.state.controller && !b.state.controller
        && a.state.status === 'alive' && b.state.status === 'alive'
        && a.state.currentAction?.parameters.epilogue && b.state.currentAction?.parameters.epilogue)
        poseCeasefireReunionPair(a.rig, b.rig, clock, roles);
    }
    const reunion = (this.playerId === 'link' ? this.playerMotion?.dockReunion : reunionLink?.state.currentAction?.parameters.dockReunion) as MotionInput['dockReunion'];
    const reunionNeo = this.agents.get('neo'), reunionTrinity = this.agents.get('trinity');
    if (reunionNeo && reunionTrinity && reunionNeo.state.currentAction?.parameters.theOne
      && reunionTrinity.state.currentAction?.parameters.theOne && !reunionTrinity.state.controller)
      poseResurrectionPair(reunionNeo.rig, reunionTrinity.rig, reunionNeo.state.currentAction.parameters.theOne as MotionInput['theOne']);
    const mobilReunion = (this.playerId === 'neo' ? this.playerMotion?.mobilReunion : reunionNeo?.state.currentAction?.parameters.mobilReunion) as MotionInput['mobilReunion'];
    if (reunionNeo && reunionTrinity && mobilReunion?.reunion.phase === 'embracing'
      && reunionNeo.state.status === 'alive' && reunionTrinity.state.status === 'alive' && !reunionTrinity.state.controller)
      poseMobilReunionPair(reunionNeo.rig, reunionTrinity.rig, mobilReunion);
    if (reunionLink && reunion) {
      const partner = reunionZee && !reunionZee.state.controller && reunionZee.state.status === 'alive'
        && reunionZee.state.currentAction?.parameters.dockReunion ? reunionZee.rig : undefined;
      poseDockReunion(reunionLink.rig, reunion, partner);
      if (partner) poseDockReunion(partner, { ...reunion, role: 'zee' }, reunionLink.rig);
    }
    const temple = reunionLink?.state.currentAction?.parameters.templeDefense as MotionInput['templeDefense'];
    if (temple && ['breach', 'waiting', 'done'].includes(temple.phase) && reunionLink && reunionZee && !reunionLink.state.controller && !reunionZee.state.controller
      && reunionLink.state.status === 'alive' && reunionZee.state.status === 'alive' && reunionZee.state.currentAction?.parameters.templeDefense) {
      poseTempleDefense(reunionLink.rig, temple, reunionZee.rig);
      poseTempleDefense(reunionZee.rig, { ...temple, role: 'zee' }, reunionLink.rig);
    }
    for (const role of ['colt', 'roland'] as const) {
      const entry = this.agents.get(role), other = this.agents.get(role === 'colt' ? 'roland' : 'colt');
      const gesture = entry?.state.currentAction?.parameters.dockDeparture as MotionInput['dockDeparture'];
      if (entry && gesture) poseDockDeparture(entry.rig, gesture,
        other?.state.status === 'alive' && !other.state.controller && other.state.currentAction?.parameters.dockDeparture ? other.rig : undefined);
    }
    // Both base poses must exist before either hand reads the other actor's bones.
    for (const { entry, gesture } of farewellFrames) {
      const other = this.agents.get(gesture.role === 'neo' ? 'trinity' : 'neo');
      const targetBone = other?.rig.hero?.bones.get(gesture.role === 'neo' ? 'wrist_R' : 'head');
      if (!other || !targetBone) continue;
      other.group.updateMatrixWorld(true);
      const offset = gesture.role === 'neo' ? new THREE.Vector3(0, -.08, .04) : new THREE.Vector3(0, .1, .08);
      const target = targetBone.localToWorld(offset);
      let normal: THREE.Vector3 | undefined;
      let up: THREE.Vector3 | undefined;
      if (gesture.role === 'trinity') {
        let cheek = targetBone.userData.farewellCheek as { point: THREE.Vector3; normal: THREE.Vector3 } | undefined;
        if (!cheek) {
          const ray = new THREE.Ray(new THREE.Vector3(-1.2, -.05, .17), new THREE.Vector3(1, 0, 0));
          let distance = Infinity;
          for (const part of other.rig.hero!.wardrobe) {
            if (!(part.mesh instanceof THREE.SkinnedMesh) || (part.mesh.material as THREE.Material).name !== 'Skin') continue;
            const mesh = part.mesh, index = mesh.geometry.index!, ids = mesh.geometry.attributes.skinIndex, weights = mesh.geometry.attributes.skinWeight;
            const bone = mesh.skeleton.bones.indexOf(targetBone as THREE.Bone), points = new Map<number, THREE.Vector3>();
            // Read the delivered cheek in bind space so its landmark is identical on every saved frame.
            for (let i = 0; i < ids.count; i++) {
              let weight = 0;
              for (let k = 0; k < 4; k++) if (ids.getComponent(i, k) === bone) weight += weights.getComponent(i, k);
              if (weight > .999) points.set(i, new THREE.Vector3().fromBufferAttribute(mesh.geometry.attributes.position, i)
                .applyMatrix4(mesh.bindMatrix).applyMatrix4(mesh.skeleton.boneInverses[bone]));
            }
            for (let i = 0; i < index.count; i += 3) {
              const a = points.get(index.getX(i)), b = points.get(index.getX(i + 1)), c = points.get(index.getX(i + 2));
              if (!a || !b || !c) continue;
              const hit = ray.intersectTriangle(a, b, c, false, new THREE.Vector3());
              if (hit && hit.distanceTo(ray.origin) < distance) {
                distance = hit.distanceTo(ray.origin); cheek = { point: hit, normal: THREE.Triangle.getNormal(a, b, c, new THREE.Vector3()) };
              }
            }
          }
          targetBone.userData.farewellCheek = cheek;
        }
        if (cheek) {
          target.copy(targetBone.localToWorld(cheek.point.clone()));
          normal = cheek.normal.clone().applyQuaternion(targetBone.getWorldQuaternion(new THREE.Quaternion()));
          up = new THREE.Vector3(0, 1, 0).applyQuaternion(targetBone.getWorldQuaternion(new THREE.Quaternion()));
        }
      }
      this.models.refreshFarewellContact(entry.rig, { ...gesture, target: { x: target.x, y: target.y, z: target.z } }, normal, up);
    }
    const morpheus = this.agents.get('morpheus'), smith = this.agents.get('smith');
    const ambushCall = morpheus?.state.currentAction?.parameters.ambushCall as MotionInput['ambushCall'];
    const callPartner = this.agents.get('trinity');
    if (morpheus && ambushCall) poseAmbushCallPair(morpheus.rig, callPartner?.state.currentAction?.parameters.ambushCall ? callPartner.rig : undefined, ambushCall);
    const neo = this.agents.get('neo'), keymaker = this.agents.get('keymaker');
    const oracle = this.agents.get('oracle'), absorption = oracle?.state.currentAction?.parameters.oracleAbsorption as MotionInput['oracleAbsorption'];
    const examination = oracle?.state.currentAction?.parameters.oracleVisit as MotionInput['oracleVisit'];
    if (examination && oracle && neo?.rig.hero && oracle.state.status === 'alive' && neo.state.status === 'alive'
      && !oracle.state.controller && neo.state.currentAction?.parameters.oracleVisit) poseOracleExamination(oracle.rig, neo.rig, examination);
    if (absorption && oracle && smith?.rig.hero) {
      contactOracleAbsorption(oracle.rig, smith.rig, absorption);
      this.oracleSmith ??= new OracleSmithAppearance(oracle.rig, smith.rig.hero, this.scene);
      this.oracleSmith.update(absorption, this.playerId === 'oracle' && this.firstPerson);
    } else if (this.oracleSmith) { this.oracleSmith.dispose(); this.oracleSmith = undefined; }
    const smithFinale = (this.playerId === 'neo' ? this.playerMotion?.smithFinale : neo?.state.currentAction?.parameters.smithFinale) as MotionInput['smithFinale'];
    const smithGesture = smith?.state.currentAction?.parameters.smithFinale as MotionInput['smithFinale'];
    if (smithGesture && neo?.rig.hero && smith?.rig.hero && neo.state.currentLocation === 'film_smith_avenue' && smith.state.currentLocation === 'film_smith_avenue') {
      const encounter = smithFinale ?? smithGesture;
      if (smithFinale) poseSmithFinaleContact(neo.rig.hero, smith.rig.hero, smithFinale);
      this.smithEnding ??= new SmithEndingAppearance(neo.rig.hero, smith.rig.hero);
      this.smithEnding.update(encounter, this.playerId === 'neo' && this.firstPerson);
      if (encounter.phase === 'done') { neo.shadow.visible = false; smith.shadow.visible = false; }
    } else if (this.smithEnding) {
      this.smithEnding.dispose(); this.smithEnding = undefined;
    }
    if (handoffClock && morpheus && keymaker && !morpheus.state.controller && !keymaker.state.controller) poseFreewayTransferContact(morpheus.rig, keymaker.rig, handoffClock);
    const truckRescue = morpheus?.state.currentAction?.parameters.truckRescue as MotionInput['truckRescue'];
    if (truckRescue && neo?.rig.hero && morpheus && keymaker
      && neo.state.currentAction?.parameters.truckRescue && keymaker.state.currentAction?.parameters.truckRescue) {
      poseTruckRescue(neo.rig.hero, morpheus.rig, keymaker.rig, truckRescue);
    }
    const rescued = this.agents.get('trinity'), catchGesture = (this.playerId === 'neo' ? this.playerMotion?.catch : neo?.state.currentAction?.parameters.catch) as MotionInput['catch'];
    if (neo && rescued && catchGesture && rescued.state.currentAction?.parameters.catch && !rescued.state.controller) poseReloadedCatchContact(neo.rig, rescued.rig, catchGesture);
    const airRescue = !journey?.visiting ? journey?.airRescue : undefined;
    if (airRescue?.kind === 'office' && (airRescue.phase === 'catching' || airRescue.phase === 'done')
      && neo?.rig.hero && morpheus?.rig.hero && morpheus.state.currentAction?.parameters.airRescue && !morpheus.state.controller) {
      const weight = airRescue.phase === 'done' ? 1 : THREE.MathUtils.smoothstep(airRescue.elapsed, .85, AIR_RESCUE.office.contact);
      if (weight > 0) {
        const neoBones = neo.rig.hero.bones, morpheusBones = morpheus.rig.hero.bones;
        const contact = neoBones.get('shoulder_R')!.getWorldPosition(new THREE.Vector3())
          .lerp(morpheusBones.get('shoulder_L')!.getWorldPosition(new THREE.Vector3()), .5);
        contact.y -= .34;
        const neoPalm = neoBones.get('wrist_R')!.localToWorld(new THREE.Vector3(0, -.19, .035));
        const morpheusPalm = morpheusBones.get('wrist_L')!.localToWorld(new THREE.Vector3(0, -.19, .035));
        crosscutPalm(neo.rig, 'R', neoPalm.lerp(contact, weight));
        contact.y -= .09;
        crosscutPalm(morpheus.rig, 'L', morpheusPalm.lerp(contact, weight));
      }
    }
    if (airRescue?.kind === 'roof' && neo?.rig.hero && neo.state.currentAction?.parameters.airRescue
      && ['impact', 'bracing', 'pulling', 'done'].includes(airRescue.phase)) {
      const center = FILM_SETS.film_government_roof.center, grip = AIR_RESCUE.roof.grip;
      crosscutPalm(neo.rig, 'R', new THREE.Vector3(center.x + grip.x, center.y - 1 + grip.y, center.z + grip.z));
    }
    const custody = officeCustodyActive(journey) ? journey!.office!.custody : undefined;
    const front = custody && Object.keys(custody.bodies).find(role => role !== custody.leader && role !== custody.catcher);
    const lookout = this.agents.get('trinity');
    const clubActor = lookout?.state.currentAction?.parameters.club ? lookout : this.agents.get('neo');
    const club = clubActor?.state.currentAction?.parameters.club as MotionInput['club'];
    poseClub(this.agents.get('neo')?.state.currentAction?.parameters.club ? this.agents.get('neo')?.rig.hero : undefined, club && !lookout?.state.controller ? lookout?.rig.hero : undefined,
      club && { ...club, phase: clubActor?.clubGuide?.phase ?? club.phase, elapsed: clubActor?.clubGuide?.progress ?? club.elapsed });
    this.custody.update(this.agents.get('neo')?.rig.hero, custody ? this.agents.get(custody.catcher)?.rig.hero : undefined, custody, custody ? this.agents.get(custody.leader)?.rig.hero : undefined,
      front ? this.agents.get(front)?.rig.hero : undefined, lookout?.state.status === 'alive' && !lookout.state.controller ? lookout.rig.hero : undefined);
    const mobil = journey?.scene === 'm3_trainman' && !journey.visiting ? journey.mobil : undefined;
    const mobilNeo = this.agents.get('neo'), trainman = this.agents.get('trainman');
    if (mobil?.phase === 'refusing' && mobilNeo && trainman) contactMobilStrike(trainman.rig, mobilNeo.rig, mobil.elapsed);
    if (journey?.scene === 'm3_family' && !journey.visiting) {
      const rama = this.agents.get('rama_kandra'), sati = this.agents.get('sati');
      if (rama?.state.status === 'alive' && sati?.state.status === 'alive' && !rama.state.controller && !sati.state.controller)
        contactMobilFamily(rama.rig, sati.rig);
    }
    if (morpheus?.rig.hero && smith?.rig.hero) {
      const bathroom = (this.playerId === 'morpheus' ? this.playerMotion?.bathroom : morpheus.state.currentAction?.parameters.bathroom) as MotionInput['bathroom'];
      const sixth = morpheus.state.currentAction?.parameters.sixth as MotionInput['sixth'];
      if (bathroom || sixth && ['breach', 'done'].includes(sixth.phase)) {
        smith.group.updateWorldMatrix(true, true);
        const neck = bathroom?.phase === 'counter' ? smith.rig.hero.bones.get('chest')!.localToWorld(new THREE.Vector3(0, .08, .23))
          : smith.rig.hero.bones.get('head')!.localToWorld(new THREE.Vector3(0, -.17, .04));
        poseBathroom(morpheus.rig, { ...(bathroom ?? { phase: 'ready', elapsed: 0, held: 0, grip: 1, counters: 0, evaded: false, headbutt: false, cooldown: 0 }),
          elapsed: this.playerId === 'morpheus' ? bathroom?.elapsed ?? 0 : morpheus.bathroomElapsed ?? bathroom?.elapsed ?? 0,
          role: 'morpheus', contact: { x: neck.x, y: neck.y, z: neck.z } }, sixth);
      }
    }
    if (this.matrix && journey?.scene === 'm2_burly' && !journey.visiting && journey.actor === this.playerId
      && journey.burly?.phase === 'flight') {
      // Split the first standing Matrix pose across the flight frames while the companions are offstage.
      for (const id of ['morpheus', 'trinity']) {
        const entry = this.agents.get(id), hero = entry?.rig.hero;
        if (!entry || !hero || entry.group.visible || entry.rig.detail.visible || entry.state.isInMatrix
          || entry.state.controller || entry.state.status !== 'alive' || this.preparedLeVraiCast.has(hero.root)) continue;
        this.models.prepareHiddenHero(hero, {});
        this.preparedLeVraiCast.add(hero.root);
        break;
      }
    }
    // The two feet plant half a gait cycle apart.
    return footstepActor !== undefined && Math.floor(footstepActor.rig.motion.phase * 2) > previousStep;
  }

  showSpeechBubble(id: string, _name: string, text: string): void {
    const entry = this.agents.get(id);
    if (!entry) return;
    if (entry.speech) this.disposeSprite(entry.speech.sprite);
    const sprite = this.label(text, '#d7eadb', true);
    sprite.position.y = 12;
    entry.group.add(sprite);
    entry.speech = { sprite, age: 0 };
  }

  private label(text: string, color: string, bubble: boolean): THREE.Sprite {
    const canvas = document.createElement('canvas');
    canvas.width = bubble ? 512 : 256; canvas.height = bubble ? 150 : 64;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = 'rgba(4, 15, 11, 0.86)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = bubble ? '#325244' : '#395e4b'; ctx.strokeRect(1, 1, canvas.width - 2, canvas.height - 2);
    ctx.fillStyle = color; ctx.font = bubble ? '22px sans-serif' : '22px monospace';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    if (bubble) {
      const characters = [...text.slice(0, 64)];
      for (let i = 0; i < 3; i++) ctx.fillText(characters.slice(i * 20, i * 20 + 20).join(''), 256, 30 + i * 40, 480);
    } else ctx.fillText(text, 128, 32, 240);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, depthTest: false, depthWrite: false, transparent: true }));
    sprite.scale.set(bubble ? 30 : 17, bubble ? 9 : 4.25, 1);
    return sprite;
  }
  private disposeSprite(sprite: THREE.Sprite): void {
    sprite.removeFromParent(); sprite.material.map?.dispose(); sprite.material.dispose();
  }
  removeAgent(id: string): void {
    const entry = this.agents.get(id);
    if (!entry) return;
    if (this.smithEnding && (id === 'neo' || id === 'smith')) {
      this.smithEnding.dispose(); this.smithEnding = undefined;
    }
    if (this.oracleSmith && (id === 'oracle' || id === 'smith')) { this.oracleSmith.dispose(); this.oracleSmith = undefined; }
    this.scene.remove(entry.group);
    this.disposeSprite(entry.label);
    if (entry.speech) this.disposeSprite(entry.speech.sprite);
    (entry.marker.material as THREE.Material).dispose();
    this.agents.delete(id);
  }
  dispose(): void {
    this.cancelLafayetteGuideTextures();
    this.cancelOpeningHotelTextures();
    this.cancelSmithTextures();
    this.cancelWellsCastPreparation();
    this.cancelOfficeCastTexture();
    this.preparedOfficeActors = undefined;
    this.smithEnding?.dispose(); this.smithEnding = undefined;
    this.oracleSmith?.dispose(); this.oracleSmith = undefined;
    this.custody.dispose();
    for (const id of this.agents.keys()) this.removeAgent(id);
    this.models.dispose(); this.markerGeometry.dispose(); this.shadowGeometry.dispose(); this.shadowMaterial.dispose(); this.shadowTexture.dispose();
  }
}
