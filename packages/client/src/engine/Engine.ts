import { diggersActive, diggersLocked } from '@auto_matrix/shared';
import { dockGateActive, dockLastStandActive, dockLastStandLocked } from '@auto_matrix/shared';
import { dockReloadActive, dockReloadLocked } from '@auto_matrix/shared';
import { basementLocked, tvExitLocked, BASEMENT_ROLES } from '@auto_matrix/shared';
import { mirrorTime } from '@auto_matrix/shared';
import { METACORTEX, metacortexLiftLocked } from '@auto_matrix/shared';
import { officeCustodyActive, officeCustodyLocked } from '@auto_matrix/shared';
import { arrestCarPose } from '@auto_matrix/shared';
import { spoonLessonBend } from '@auto_matrix/shared';
import { ORACLE_ABSORPTION } from '@auto_matrix/shared';
import { wetwallLocked, sixthLocked, SIXTH } from '@auto_matrix/shared';
import { reloadedLocked, zionTempleSpeechActive } from '@auto_matrix/shared';
import { trainmanChaseActive, trainmanChaseLocked, helGarageActive, helGarageLocked } from '@auto_matrix/shared';
import { morningLocked } from '@auto_matrix/shared';
import { crewMealAge } from '@auto_matrix/shared';
import { OPENING_HOTEL, openingHotelAlleyGuard, openingHotelHallTime, openingHotelTraceTime } from '@auto_matrix/shared';
import { PRIMARY_DEMOLITION } from '@auto_matrix/shared';
import * as THREE from 'three';
import type { ComputerInvestigation, OfficeWorkday } from '@auto_matrix/shared';
import type { AgentState, WorldEvent, SimulationState, SandboxState, CombatImpact, SkillCast, FilmJourney } from '@auto_matrix/shared';
import { insideLifeRoom, meetingLocked, meetingCarPose, interrogationLocked, pillLocked, lafayetteKnocking, lafayetteWelcomeLocked, awakeningLocked, mirrorSilver, oracleActing, phoneLocked, heldPhone, wakeCallLocked, sentinelLocked, interludeLocked, rescueLocked, lobbyLocked, governmentLocked, airRescueLocked, matrixEscapeLocked, theOneLocked, baneLocked, helElevatorLocked, helDanceDoorLocked, rescueLoadout, windowOpening, windowCrossing, OFFICE_CONTACT, LOBBY_ENTRY, GOVERNMENT_RESCUE, FILM_SETS, HEL_COATCHECK } from '@auto_matrix/shared';
import { FilmSetRenderer, openingVisitScene } from './FilmSetRenderer.js';
import { filmEntry, FILM_SCENE_BY_ID } from '@auto_matrix/shared';
import { LOBBY_POINT_SLOTS } from './LobbySetRenderer.js';
import { APARTMENT_POINT_SLOTS, closedApartmentFar } from './ApartmentSetRenderer.js';
import { CombatEffects } from './CombatEffects.js';
import { GameAudio } from './GameAudio.js';
import { updateOpeningAudio, type OpeningAudioState } from './OpeningAudio.js';
import { SandboxRenderer } from './SandboxRenderer.js';
import { VoxelRenderer } from './VoxelRenderer.js';
import { AgentRenderer } from '../agents/AgentRenderer.js';
import { CameraController } from './CameraController.js';
import { LightingSystem } from './LightingSystem.js';
import { createRenderEnvironment } from './RenderEnvironment.js';
import { ParticleSystem } from './ParticleSystem.js';
import { PostProcessing } from './PostProcessing.js';
import type { PlayerControls } from '../player/PlayerControls.js';
import { FrameRate } from './FrameRate.js';
import { LightCulling, POINT_SLOT_FLOOR } from './LightCulling.js';
import { garageCarPose, garageRiderPose } from '@auto_matrix/shared';
import { SUBWAY_POINT_SLOTS } from './MatrixEscapeRenderer.js';
import { OFFICE_POINT_SLOTS } from './OfficeSetRenderer.js';
import { PillReflection } from './PillReflection.js';
import { OpeningTraceRenderer } from './OpeningTraceRenderer.js';
import { graphicsPixelRatio, readGraphicsQuality, saveGraphicsQuality, type GraphicsQuality } from './GraphicsQuality.js';

export interface FrameProfile {
  at: number;
  sections: Record<string, number>;
  calls: number;
  triangles: number;
  scene: string;
}

export function usesHalfResolutionOcclusionForJourney(scene?: string): boolean {
  return scene === 'm1_commute' || scene === 'm1_boss' || scene === 'm1_pills' || scene === 'm1_cabin' || scene === 'm1_jump' || scene === 'm1_sentinels';
}

export function matrixJourneyForOcclusion(matrix: boolean, journey: FilmJourney | undefined, playerId: string | null | undefined): FilmJourney | undefined {
  if (!journey || !journey.visiting && journey.actor !== playerId) return undefined;
  if (!matrix && journey.scene !== 'm1_cabin' && journey.scene !== 'm1_sentinels') return undefined;
  return journey;
}

export function rideForPlayer(journey: FilmJourney | undefined, playerId: string | null | undefined) {
  if (!journey || !playerId || journey.actor !== playerId || journey.visiting) return undefined;
  if (journey.scene === 'm2_garage' && journey.garage?.phase === 'arrived') return journey.garage;
  if (journey.scene === 'm3_hammer_tunnels' && journey.hammer?.phase === 'arrived') return journey.hammer;
  if (journey.scene === 'm3_hammer_tunnels' && playerId === 'ghost' && journey.hammer?.gunnery) return undefined;
  if (journey.logos) return journey.logos;
  return journey.apu?.phase === 'riding' ? journey.apu
    : journey.hammer?.phase === 'riding' ? journey.hammer
      : journey.garage?.phase === 'riding' ? journey.garage
        : journey.ride?.phase === 'riding' ? journey.ride : undefined;
}

export class Engine {
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.5, 5000);
  readonly renderer: THREE.WebGLRenderer;
  readonly voxelRenderer: VoxelRenderer;
  readonly agentRenderer: AgentRenderer;
  readonly cameraController: CameraController;
  readonly lightingSystem: LightingSystem;
  readonly lightCulling: LightCulling;
  readonly particleSystem: ParticleSystem;
  readonly postProcessing: PostProcessing;
  readonly sandboxRenderer: SandboxRenderer;
  readonly combatEffects: CombatEffects;
  readonly filmSets: FilmSetRenderer;
  readonly audio: GameAudio;
  private clock = new THREE.Clock();
  private elapsed = 0;
  private animationId = 0;
  private simulationSpeed = 1;
  private rain: THREE.LineSegments;
  private rainPositions = new Float32Array(1000 * 6);
  private matrix = true;
  private eventRing: THREE.Mesh;
  private eventAge = 10;
  private frameRate = new FrameRate();
  get fps(): number { return this.frameRate.fps; }
  private quality = readGraphicsQuality();
  get graphicsQuality(): GraphicsQuality { return this.quality; }
  private lastTelevisionPreviewImage?: string;
  get televisionPreviewImage(): string | undefined { return this.lastTelevisionPreviewImage; }
  playerControls?: PlayerControls;
  private running = true;
  private tick = 0;
  private tickAge = 0;
  private timeOfDay = 7500;
  private weather: SandboxState['weather'] = 'clear';
  private sandbox?: SandboxState;
  private sandboxPlayer?: string | null;
  private stopOpeningVisit?: () => void;
  suspended = false;
  onRendered?: () => void;
  onProfile?: (frame: FrameProfile) => void;
  private environment: THREE.WebGLRenderTarget;
  private pillReflection = new PillReflection();
  private openingTrace = new OpeningTraceRenderer();

  constructor(container: HTMLElement) {
    this.scene.background = new THREE.Color(0x071410);
    this.scene.fog = new THREE.FogExp2(0x0b2018, 0.00125);
    // Scene depth lives in the compositor targets. The canvas only receives the final FXAA triangle.
    this.renderer = new THREE.WebGLRenderer({ antialias: false, depth: false, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(graphicsPixelRatio(this.quality, window.innerWidth, window.innerHeight, window.devicePixelRatio));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.environment = createRenderEnvironment(this.renderer);
    this.scene.environment = this.environment.texture;
    this.scene.environmentIntensity = 0.6;
    this.renderer.domElement.setAttribute('aria-label', 'Matrix 三维开放世界，接入角色后使用 WASD 移动、鼠标转动视角');
    container.appendChild(this.renderer.domElement);
    this.lightingSystem = new LightingSystem(this.scene);
    this.lightCulling = new LightCulling(this.scene);
    this.voxelRenderer = new VoxelRenderer(this.scene);
    this.voxelRenderer.init();
    this.filmSets = new FilmSetRenderer(this.scene, this.voxelRenderer.streetAsphalt, this.voxelRenderer.streetPavement);
    this.agentRenderer = new AgentRenderer(this.scene);
    this.sandboxRenderer = new SandboxRenderer(this.scene, this.agentRenderer);
    this.audio = new GameAudio();
    this.combatEffects = new CombatEffects(this.scene, this.audio);
    this.cameraController = new CameraController(this.camera, this.renderer.domElement);
    this.particleSystem = new ParticleSystem(this.scene);
    this.postProcessing = new PostProcessing(this.renderer, this.scene, this.camera);
    for (let i = 0; i < this.rainPositions.length; i += 6) {
      const x = 1120 + (Math.random() - 0.5) * 1300;
      const z = 920 + (Math.random() - 0.5) * 1300;
      const y = Math.random() * 400;
      this.rainPositions.set([x, y, z, x - 0.8, y - 6, z], i);
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(this.rainPositions, 3));
    this.rain = new THREE.LineSegments(geometry, new THREE.LineBasicMaterial({ color: 0x90b6a0, transparent: true, opacity: 0.18, depthWrite: false }));
    this.rain.frustumCulled = false;
    this.scene.add(this.rain);
    this.eventRing = new THREE.Mesh(new THREE.RingGeometry(10, 10.7, 64), new THREE.MeshBasicMaterial({ color: 0x9ff0b0, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }));
    this.eventRing.rotation.x = -Math.PI / 2;
    this.eventRing.visible = false;
    this.scene.add(this.eventRing);
    window.addEventListener('resize', this.resize);
  }

  setGraphicsQuality(quality: GraphicsQuality): boolean {
    this.quality = quality; this.resize();
    return saveGraphicsQuality(quality);
  }
  private resize = (): void => {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    const pixelRatio = graphicsPixelRatio(this.quality, window.innerWidth, window.innerHeight, window.devicePixelRatio);
    if (this.renderer.getPixelRatio() !== pixelRatio) this.renderer.setPixelRatio(pixelRatio);
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.postProcessing.resize(window.innerWidth, window.innerHeight, pixelRatio);
  };
  private animate = (): void => {
    this.animationId = requestAnimationFrame(this.animate);
    if (this.suspended) return;
    const sections: Record<string, number> | undefined = this.onProfile ? {} : undefined;
    let measuredAt = this.onProfile ? performance.now() : 0;
    const measure = this.onProfile ? (name: string) => { const now = performance.now(); sections![name] = now - measuredAt; measuredAt = now; } : undefined;
    if (measure) this.renderer.info.reset();
    const frameDelta = this.clock.getDelta();
    const delta = Math.min(frameDelta, 0.1);
    this.frameRate.update(frameDelta);
    this.elapsed += delta * this.simulationSpeed;
    this.tickAge += delta * this.simulationSpeed;
    const meeting = this.sandbox?.neoLife?.journey;
    this.cameraController.setEnabled(!this.playerControls?.id);
    if (!this.playerControls?.id) this.cameraController.update(delta);
    let openingTrace: number | undefined;
    if (this.playerControls?.id) {
      const state = this.agentRenderer.getAgentState(this.playerControls.id);
      const group = this.agentRenderer.getAgent(this.playerControls.id);
      if (state && group) {
        const phone = meeting?.scene === 'm1_phone_escape' && !meeting.visiting && meeting.actor === state.id ? meeting.openingPhone : undefined;
        this.playerControls.openingHotel = meeting?.scene === 'm1_room303' && !meeting.visiting && meeting.actor === state.id ? meeting.openingHotel : undefined;
        this.playerControls.templeSpeech = meeting?.actor === state.id && state.currentLocation === 'film_zion_temple' && zionTempleSpeechActive(meeting);
        openingTrace = openingHotelTraceTime(this.playerControls.openingHotel, state);
        const guard = this.playerControls.openingHotel ? this.agentRenderer.getAgentState('smith') : undefined;
        this.playerControls.hotelAlleyGuard = openingHotelAlleyGuard(guard) ? guard.position : undefined;
        const hotel = this.playerControls.openingHotel;
        this.playerControls.motion.hotelReload = state.status === 'alive' && hotel?.phase === 'combat' && hotel.reloadAt !== undefined
          ? THREE.MathUtils.clamp(1 - (hotel.reloadAt - this.tick - Math.min(.98, this.tickAge * 2)) / OPENING_HOTEL.reloadTicks, 0, 1)
          : undefined;
        this.playerControls.update(delta, state, group, this.running, phone?.phase === 'connected' || phone?.phase === 'done'
          || phone?.phase === 'failed' && Boolean(phone.answer || phone.hit), phone?.aftermath?.elapsed, phone?.curbside);
      }
      this.agentRenderer.setPlayer(this.playerControls.id, this.playerControls.firstPerson && openingTrace === undefined);
      this.agentRenderer.setPlayerMotion(this.playerControls.motion);
    }
    measure?.('controls');
    const garage = meeting?.scene === 'm2_garage' && !meeting.visiting ? meeting.garage : undefined;
    let garageCar = garage && garageCarPose(garage);
    if (garage?.phase === 'riding' && this.playerControls?.id === 'trinity') {
      const driver = this.agentRenderer.getAgentState('trinity');
      const position = this.agentRenderer.getAgent('trinity')?.position;
      if (position && driver?.currentLocation === 'film_chateau_garage' && driver.currentAction?.parameters.riding) {
        // Use the same interpolated root as the driving camera.
        const yaw = driver.rotation - Math.PI, seat = garageRiderPose({ x: 0, z: 0, yaw }, 'trinity');
        const { center } = FILM_SETS.film_chateau_garage;
        garageCar = { x: position.x - center.x - seat.x, z: position.z - center.z - seat.z, yaw };
      }
    }
    const escapeStep = this.agentRenderer.update(delta, this.camera, this.simulationSpeed, this.tick, meeting, garageCar);
    if (escapeStep && this.running) this.audio.governmentSound('trinity-step');
    if (this.playerControls?.id) {
      const group = this.agentRenderer.getAgent(this.playerControls.id);
      if (group) {
        this.playerControls.syncPrimaryDemolitionCamera(group);
        this.playerControls.syncEmpOperatorCamera(group);
        this.playerControls.syncDockReunionCamera(group);
        this.playerControls.syncTruckRescueCamera(group);
        this.playerControls.syncFreewayPickupCamera(group);
        this.playerControls.syncSentinelSignalCamera(group);
        this.playerControls.syncMobilRefusalCamera(group);
        this.playerControls.syncTrainmanChaseCamera(group, this.filmSets.root);
        this.playerControls.syncFarewellCamera(group);
        this.playerControls.syncTrackingCamera(group);
        this.playerControls.syncPodCamera(group, meeting);
        this.playerControls.syncRecoveryCamera(group);
        this.playerControls.syncLogosCamera(group);
        this.playerControls.syncReloadedCatchCamera(group, this.agentRenderer.getAgentBody('trinity'));
        this.playerControls.syncDockLastStandCamera(group);
        this.playerControls.syncDockReloadCamera(group);
        this.playerControls.syncDeusCamera(group);
        this.playerControls.syncSmithFinaleCamera(group);
        this.playerControls.syncNeoCarryCamera(group);
        this.playerControls.syncOpeningHotelPickupCamera(group);
      }
    }
    this.filmSets.setMirrorSubject(this.playerControls?.id ? this.agentRenderer.getAgentBody(this.playerControls.id) : undefined);
    this.filmSets.setRecoverySubject(this.agentRenderer.getAgentBody('neo'));
    this.filmSets.setArchitectState(this.agentRenderer.getAgentState('architect') ?? undefined);
    this.filmSets.setCrosscutSubjects(id => this.agentRenderer.getPhysicalBody(id), id => this.agentRenderer.getAgentBody(id));
    measure?.('agents');
    this.voxelRenderer.update(this.elapsed, this.playerControls?.id ? this.camera : undefined, this.sandbox?.traffic);
    const player = this.playerControls?.id ? this.agentRenderer.getAgentState(this.playerControls.id) : undefined;
    const avatarPosition = player ? this.agentRenderer.getAgent(player.id)?.position : undefined;
    const liveMatrixJourney = this.matrix && meeting && !meeting.visiting && player?.id === meeting.actor ? meeting : undefined;
    const occlusionJourney = matrixJourneyForOcclusion(this.matrix, meeting, player?.id);
    const contactAtNight = liveMatrixJourney?.scene === 'm1_wake_up';
    const lightingTime = contactAtNight ? 22000 : this.timeOfDay;
    const lift = this.sandbox?.neoLife?.lift;
    // The fast player snapshot can arrive before the lift clock in the world snapshot.
    const carHeight = avatarPosition && liveMatrixJourney?.scene === 'm1_commute' && lift?.phase === 'travel'
      && lift.passenger && player?.currentAction?.parameters.metacortexLift === true
      ? avatarPosition.y - METACORTEX.center.y : undefined;
    const reserveCommuteLights = liveMatrixJourney?.scene === 'm1_morning' || liveMatrixJourney?.scene === 'm1_commute';
    const custody = officeCustodyActive(liveMatrixJourney) ? liveMatrixJourney?.office?.custody : undefined;
    const reserveStreetLights = reserveCommuteLights || Boolean(custody);
    // Keep the prepared office lighting layout through the handoff and escape.
    const reserveLandingSlot = reserveCommuteLights || liveMatrixJourney?.scene === 'm1_boss'
      || liveMatrixJourney?.scene === 'm1_office_escape' || liveMatrixJourney?.scene === 'm1_ledge';
    const truck = liveMatrixJourney?.scene === 'm1_phone_escape' ? this.openingAudio?.truck : undefined;
    this.audio.carEngine(this.running && player?.id === meeting?.actor && !meeting?.visiting
      ? truck?.speed ?? (meeting?.meeting ? meetingCarPose(meeting.meeting).speed
        : meeting?.office?.custody?.street?.phase === 'departing' && !meeting.office.custody.paused ? arrestCarPose(meeting.office.custody.street).speed : undefined)
      : undefined, truck?.level);
    this.voxelRenderer.interiors.update(lightingTime, player?.position, this.sandbox?.neoLife, this.camera.position, this.agentRenderer.getAgentBody('neo'), this.agentRenderer.getAgentState('neo')?.currentAction?.parameters.computerCheck as ComputerInvestigation | undefined, reserveLandingSlot, carHeight);
    measure?.('city');
    const workday = this.agentRenderer.getAgentState('courier')?.currentAction?.parameters.workday as OfficeWorkday | undefined;
    const previousSet = this.filmSets.active;
    const filmSet = this.filmSets.update(player ?? undefined, this.sandbox, this.elapsed, avatarPosition, this.camera.position, workday, this.playerControls?.firstPerson ?? false, this.timeOfDay, this.camera, this.tick, garageCar, this.agentRenderer.departureGift);
    this.lightCulling.stablePointSlots = this.filmSets.stablePointSlots;
    if (this.filmSets.lafayetteStreetHidden) this.agentRenderer.hideLafayetteStreetCast();
    this.agentRenderer.protectHelAttendant(this.filmSets.helAttendant, meeting?.scene === 'm3_hel_entry' && !meeting.visiting ? meeting.helCoatcheck : undefined);
    const officeSet = filmSet?.id === 'film_metacortex_floor' || filmSet?.id === 'film_office_ledge';
    this.voxelRenderer.showOfficeInterior(officeSet || Boolean(this.sandbox?.neoLife?.lift?.passenger));
    const apartmentSet = filmSet?.id === 'film_anderson_flat';
    const cinematicSet = filmSet && !officeSet && !apartmentSet ? filmSet : undefined;
    const openingApartment = liveMatrixJourney?.scene === 'm1_wake_up' && (apartmentSet || liveMatrixJourney.contact?.chairMotion === 'seated');
    const morningApartment = liveMatrixJourney?.scene === 'm1_morning' && apartmentSet;
    const deferredContact = this.matrix && !meeting && player?.id === 'neo' && insideLifeRoom(player.position) === 'neo_apartment'
      && this.sandbox?.neoLife?.deferredContact?.contact?.phase === 'noticed';
    const apartmentView = openingApartment || morningApartment || deferredContact;
    this.lightCulling.minimumPointSlots = filmSet?.id === 'film_government_lobby' ? LOBBY_POINT_SLOTS
      : filmSet?.id === 'film_subway_platform' ? SUBWAY_POINT_SLOTS
      : officeSet ? OFFICE_POINT_SLOTS
      : apartmentView ? APARTMENT_POINT_SLOTS
      : this.filmSets.minimumPointSlots || (reserveStreetLights && !cinematicSet ? POINT_SLOT_FLOOR : 0);
    if (!cinematicSet && previousSet?.id !== filmSet?.id) this.updateAtmosphere();
    this.voxelRenderer.matrix.visible = this.matrix && !cinematicSet; this.voxelRenderer.real.visible = !this.matrix && !cinematicSet;
    measure?.('film');
    this.rain.visible = cinematicSet ? cinematicSet.light === 'storm' && cinematicSet.id !== 'film_smith_avenue' : this.matrix && this.weather !== 'clear' && !(player && insideLifeRoom(player.position));
    this.sandboxRenderer.update(delta, this.camera, this.matrix, this.tick, this.running, player);
    this.lightingSystem.setTime(cinematicSet ? ({ day: 12000, night: 22000, warm: 11000, cold: 10000, white: 12000, storm: 19000, sunrise: 7000 })[cinematicSet.light] : lightingTime);
    this.lightingSystem.update(this.elapsed, this.playerControls?.id ? this.camera : undefined,
      Boolean(filmSet?.id === 'film_smith_avenue' || filmSet?.id === 'film_neb_deck' && meeting && !meeting.visiting && ['m1_recovery', 'm1_cabin'].includes(meeting.scene)), this.filmSets.atmosphere(contactAtNight));
    const openingHotel = liveMatrixJourney?.scene === 'm1_room303' ? liveMatrixJourney.openingHotel : undefined;
    const pursuit = openingHotel?.phase === 'phone' || openingHotel?.phase === 'answering' || openingHotel?.phase === 'corridor';
    const hotelPreparation = pursuit ? 'pursuit' : openingHotel?.traceHall ? 'hall' : undefined;
    const hotelPolice = pursuit ? [this.agentRenderer.getAgentHero('agent_brown'), ...OPENING_HOTEL.officers.map(({ id }) => this.agentRenderer.getAgentHero(id))]
      .filter((group): group is THREE.Group => group !== undefined) : openingHotel ? this.sandboxRenderer.prepareOpeningHotelPolice() : undefined;
    const prepareHotelCord = openingHotel?.phase === 'trace' || openingHotel?.phase === 'breach' || openingHotel?.phase === 'combat';
    const preparingHotelTextures = this.agentRenderer.prepareOpeningHotelTextures(this.renderer, openingHotel);
    if (!preparingHotelTextures)
      this.filmSets.prepareOpeningHotelPolice(this.renderer, this.camera, this.lightCulling, hotelPolice, hotelPreparation, prepareHotelCord);
    this.filmSets.prepareOpeningHotelCues(this.renderer, this.camera, this.lightCulling, prepareHotelCord
      ? [...this.sandboxRenderer.openingHotelTelegraphs(), this.combatEffects.openingHotelImpactFlash()]
      : openingHotel?.phase === 'phone' ? [] : undefined);
    this.sandboxRenderer.showOpeningHotelHall(openingHotelHallTime(openingHotel, openingTrace));
    const onLanding = !this.playerControls?.id && !meeting?.visiting && document.body.classList.contains('landing');
    const resumeOnLanding = this.matrix && onLanding;
    this.agentRenderer.prepareLafayetteGuideTextures(this.renderer, liveMatrixJourney ?? (resumeOnLanding ? meeting : undefined));
    const lafayettePhase = meeting?.scene === 'm1_bug' ? meeting.meeting?.phase : undefined;
    if (resumeOnLanding && (lafayettePhase === 'parked' || lafayettePhase === 'exiting' || lafayettePhase === 'outside')
      || lafayettePhase === 'outside' && liveMatrixJourney === meeting && filmSet === previousSet)
      this.agentRenderer.prepareLafayetteGuideActor();
    const resumeRoof = resumeOnLanding && meeting?.scene === 'm1_roofs';
    this.filmSets.prepareOpening(this.renderer, this.camera, liveMatrixJourney ?? (resumeRoof ? meeting : undefined),
      id => this.agentRenderer.getAgentHero(id) ?? this.agentRenderer.getAgentDetail(id), this.agentRenderer.getAgentShadow('trinity'),
      this.lightCulling, this.agentRenderer.getAgentDistant('neo'), resumeRoof, frameDelta);
    if (meeting?.scene === 'm3_dock_briefing' && !meeting.visiting && player?.id === meeting.actor)
      this.filmSets.prepareDockBriefing(this.renderer, this.camera, this.lightCulling, this.agentRenderer.getAgentHero('morpheus'));
    this.filmSets.prepareDockEmp(this.renderer, this.camera, meeting);
    const openingPhone = liveMatrixJourney?.scene === 'm1_phone_escape' ? liveMatrixJourney.openingPhone : undefined;
    const openingHandoff = openingPhone?.phase === 'connected' || openingPhone?.phase === 'done';
    const resumeApartment = resumeOnLanding && meeting?.scene === 'm1_wake_up';
    const resumeBridge = resumeOnLanding && meeting?.scene === 'm1_wake_again';
    const resumeBridgeReturn = resumeOnLanding && meeting?.scene === 'm1_bridge';
    const savedWells = resumeOnLanding && meeting?.scene === 'm1_phone_escape' ? meeting.openingPhone : undefined;
    // Pose the offstage Neo after Wells first draws, or while the save is still on the landing screen.
    const apartmentPosePhone = filmSet?.id === 'film_wells_phone' && filmSet === previousSet ? openingPhone : savedWells;
    const savedNeo = resumeOnLanding ? this.agentRenderer.getAgentState('neo') : undefined;
    const prepareDeferredContact = deferredContact || !meeting && savedNeo?.isInMatrix
      && insideLifeRoom(savedNeo.position) === 'neo_apartment' && this.sandbox?.neoLife?.deferredContact?.contact?.phase === 'noticed';
    const resumeDeferredContact = resumeOnLanding && prepareDeferredContact;
    const apartmentCast = openingHandoff || resumeApartment || openingApartment;
    const clubReturn = liveMatrixJourney?.scene === 'm1_club';
    const resumeClubReturn = resumeOnLanding && meeting?.scene === 'm1_club';
    const interrogationReturn = liveMatrixJourney?.scene === 'm1_interrogation';
    const neoAtHome = player?.id === meeting?.actor || resumeApartment || resumeClubReturn || prepareDeferredContact
      ? this.agentRenderer.getAgentHero('neo') : undefined;
    const preparingWellsCast = this.agentRenderer.prepareWellsCast(this.renderer, this.camera, openingPhone);
    const wellsCast = this.agentRenderer.wellsCastMeshes;
    this.filmSets.prepareWellsCastPrograms(this.renderer, this.camera, this.lightCulling, openingPhone, wellsCast);
    const apartmentPhoneLabel = this.sandboxRenderer.apartmentPhoneLabel;
    const preparingApartment = preparingWellsCast
      || (openingHandoff || resumeApartment || apartmentPosePhone && apartmentPosePhone.phase !== 'failed') && this.agentRenderer.prepareOpeningApartmentActor()
      || resumeBridge && this.agentRenderer.prepareOpeningApartmentActor(true)
      || this.voxelRenderer.interiors.prepareApartmentReturn(this.renderer, this.camera, this.scene, this.sandbox?.neoLife, neoAtHome,
      apartmentCast ? [this.agentRenderer.getAgentHero('choi'), this.agentRenderer.getAgentHero('dujour'),
        this.filmSets.goalMarker, this.agentRenderer.getAgentShadow('neo'), this.agentRenderer.getAgentDistant('neo'), apartmentPhoneLabel]
        : prepareDeferredContact ? [this.agentRenderer.requestApartmentGuest('choi'), this.agentRenderer.requestApartmentGuest('dujour'),
          this.filmSets.goalMarker, this.agentRenderer.getAgentShadow('neo'), this.agentRenderer.getAgentDistant('neo'), apartmentPhoneLabel]
        : clubReturn || resumeClubReturn || interrogationReturn ? [this.filmSets.goalMarker, this.agentRenderer.getAgentShadow('neo'), apartmentPhoneLabel] : undefined,
      openingHandoff || resumeApartment || prepareDeferredContact || clubReturn || interrogationReturn ? this.lightCulling : undefined,
      prepareDeferredContact, resumeApartment || resumeClubReturn || resumeDeferredContact);
    this.filmSets.preparePodColors(this.renderer, this.camera, this.lightCulling, this.agentRenderer.getAgentHero('neo'), this.playerControls?.firstPerson ?? false, meeting);
    if (meeting?.scene === 'm1_recovery' && player?.id === meeting.actor)
      this.filmSets.prepareCabinArrival(this.renderer, this.camera, meeting, id => this.agentRenderer.getShipEntryCast(id));
    const resumeArmoury = resumeOnLanding && meeting?.scene === 'm1_guns';
    this.filmSets.prepareAwakeningHandoff(this.renderer, this.camera, player?.id === meeting?.actor || resumeArmoury ? meeting : undefined,
      id => this.agentRenderer.getAgentHero(id) ?? this.agentRenderer.getAgentDetail(id), this.lightingSystem.directionalLight, this.lightCulling,
      { resumeArmoury, armouryShadow: this.agentRenderer.getAgentShadow('trinity') });
    const resumeAmbush = onLanding && (meeting?.scene === 'm1_oracle' || meeting?.scene === 'm1_dejavu');
    this.filmSets.prepareAmbush(this.renderer, this.camera, player?.id === meeting?.actor || resumeAmbush ? meeting : undefined,
      id => this.agentRenderer.getAgentBody(id), id => this.agentRenderer.getAgentHero(id), this.lightCulling, resumeAmbush);
    this.filmSets.prepareBasement(this.renderer, this.camera, this.lightCulling, player?.id === meeting?.actor ? meeting : undefined,
      id => this.agentRenderer.getAgentBody(id), id => this.agentRenderer.getAgentHero(id), id => this.agentRenderer.getAgentShadow(id));
    this.filmSets.prepareTvExit(this.renderer, this.camera, player?.id === meeting?.actor ? meeting : undefined,
      id => this.agentRenderer.getAgentHero(id) ?? this.agentRenderer.getAgentBody(id), this.lightingSystem.directionalLight,
      this.lightCulling, id => this.agentRenderer.getAgentShadow(id));
    this.filmSets.prepareCrosscutDeck(this.renderer, this.camera, meeting,
      id => this.agentRenderer.getShipEntryCast(id), this.lightingSystem.directionalLight, this.lightCulling, onLanding);
    // Give the newly entered armoury its first frame before building the lobby.
    if (meeting?.scene !== 'm1_guns' || filmSet === previousSet)
      this.filmSets.prepareLobby(this.renderer, this.camera, player?.id === meeting?.actor ? meeting : undefined,
        id => this.agentRenderer.getAgentBody(id), id => this.agentRenderer.getAgentHero(id), this.lightingSystem.directionalLight,
        this.lightCulling, id => this.agentRenderer.getAgentShadow(id));
    this.filmSets.prepareInterrogation(this.renderer, this.camera, liveMatrixJourney,
      id => this.agentRenderer.getAgentHero(id) ?? this.agentRenderer.getAgentBody(id), this.lightingSystem.directionalLight);
    const bridgeJourney = liveMatrixJourney ?? (resumeBridge || resumeBridgeReturn ? meeting : undefined);
    const bridgeTail = bridgeJourney?.scene === 'm1_wake_again' || resumeBridgeReturn
      || bridgeJourney?.scene === 'm1_bridge' && bridgeJourney.bridgeTail?.phase === 'tracking'
      ? this.sandboxRenderer.prepareBridgeTail() : undefined;
    this.filmSets.prepareBridge(this.renderer, this.camera, bridgeJourney,
      id => this.agentRenderer.getAgentHero(id) ?? this.agentRenderer.getAgentDetail(id),
      this.lightingSystem.directionalLight, this.agentRenderer.getAgentShadow('neo'), this.lightCulling,
      bridgeTail, resumeBridge || resumeBridgeReturn);
    const resumeGovernment = resumeOnLanding && (meeting?.scene === 'm1_lobby' || meeting?.scene === 'm1_smith_question'
      || meeting?.scene === 'm1_bullet_dodge' || meeting?.scene === 'm1_helicopter');
    this.filmSets.prepareGovernment(this.renderer, this.camera, player?.id === meeting?.actor || resumeGovernment ? meeting : undefined,
      id => this.agentRenderer.getAgentBody(id), id => this.agentRenderer.getAgentHero(id), this.lightingSystem.directionalLight,
      this.lightCulling, id => this.agentRenderer.getAgentShadow(id));
    if (meeting && (resumeOnLanding || player?.id === meeting.actor)
      && (meeting.scene === 'm1_rooftop_rescue' || meeting.scene === 'm1_subway' || meeting.scene === 'm1_city_chase' || meeting.scene === 'm1_return'))
      this.filmSets.prepareMatrixEscape(this.renderer, this.camera, meeting, id => this.agentRenderer.getAgentBody(id),
        id => this.agentRenderer.getAgentHero(id), this.lightingSystem.directionalLight, this.lightCulling);
    this.agentRenderer.prepareSmithTextures(this.renderer, player?.id === meeting?.actor || onLanding ? meeting : undefined);
    const oneDeckNeo = player ?? savedNeo;
    if (oneDeckNeo?.isInMatrix && oneDeckNeo.id === meeting?.actor && (meeting.scene === 'm1_death' || meeting.scene === 'm1_return')) {
      const actor = (id: string) => this.agentRenderer.getAgentHero(id) ?? this.agentRenderer.getAgentBody(id);
      if (!this.filmSets.prepareOneHotel(this.renderer, this.camera, meeting, actor, oneDeckNeo.position, this.lightCulling))
        this.filmSets.prepareOneDeck(this.renderer, this.camera, meeting, actor, oneDeckNeo.position);
    }
    const resumeDream = resumeOnLanding && meeting?.scene === 'm1_final_call';
    this.filmSets.prepareDream(this.renderer, this.camera, player?.id === meeting?.actor || resumeDream ? meeting : undefined,
      id => ({ model: this.agentRenderer.getAgentHero(id) ?? this.agentRenderer.getAgentBody(id), shadow: this.agentRenderer.getAgentShadow(id) }),
      this.lightingSystem.directionalLight, this.lightCulling);
    const resumeMeetingWake = resumeOnLanding && meeting?.scene === 'm2_dream';
    this.filmSets.prepareMeetingWake(this.renderer, this.camera, player?.id === meeting?.actor || resumeMeetingWake ? meeting : undefined,
      id => this.agentRenderer.getShipEntryCast(id), this.lightingSystem.directionalLight, this.lightCulling);
    const resumeShipLoss = resumeOnLanding && meeting?.scene === 'm2_catch';
    this.filmSets.prepareShipLoss(this.renderer, this.camera, player?.id === meeting?.actor || resumeShipLoss ? meeting : undefined,
      id => this.agentRenderer.getShipEntryCast(id), this.lightingSystem.directionalLight, this.lightCulling);
    const resumeMeetingHall = resumeOnLanding && meeting?.scene === 'm2_meeting';
    if (meeting?.scene === 'm2_meeting' && (player?.id === meeting.actor || resumeMeetingHall))
      this.filmSets.prepareCaptainsMeeting(this.renderer, this.camera, meeting, id => this.agentRenderer.getAgentHero(id) ?? this.agentRenderer.getAgentBody(id),
        this.lightingSystem.directionalLight, this.lightCulling, resumeMeetingHall, this.agentRenderer.getAgentShadow('neo'));
    const resumeZionCut = onLanding && (meeting?.scene === 'm2_meeting' || meeting?.scene === 'm2_residents'
      || meeting?.scene === 'm2_temple' || meeting?.scene === 'm2_oracle_message' || meeting?.scene === 'm3_shaft_seal');
    this.filmSets.prepareZionHomecoming(this.renderer, this.camera, player?.id === meeting?.actor || resumeZionCut ? meeting : undefined,
      id => this.agentRenderer.getAgentDetail(id) ?? this.agentRenderer.getAgentHero(id), resumeZionCut, this.lightCulling,
      this.lightingSystem.directionalLight, this.agentRenderer.getAgentShadow('neo'), id => this.agentRenderer.getShipEntryCast(id));
    const resumeLogosDefense = onLanding && meeting?.scene === 'm3_temple_defense';
    this.filmSets.prepareLogosDefense(this.renderer, this.camera, player?.id === meeting?.actor || resumeLogosDefense ? meeting : undefined,
      id => this.agentRenderer.getShipEntryCast(id), this.lightCulling, resumeLogosDefense);
    this.filmSets.prepareTruthReturn(this.renderer, this.camera, player?.id === meeting?.actor ? meeting : undefined,
      id => this.agentRenderer.getAgentHero(id) ?? this.agentRenderer.getAgentBody(id));
    this.filmSets.prepareDownloadWalk(this.renderer, this.camera, this.lightCulling, player?.id === meeting?.actor ? meeting : undefined,
      id => this.agentRenderer.getAgentHero(id));
    const clubInvitation = prepareDeferredContact ? this.sandbox?.neoLife?.deferredContact : liveMatrixJourney ?? (resumeApartment ? meeting : undefined);
    const resumeClub = resumeOnLanding && (prepareDeferredContact || resumeApartment && meeting.contact?.phase === 'accepted');
    this.filmSets.prepareClub(this.renderer, this.camera, clubInvitation, id => this.agentRenderer.getAgentHero(id),
      [this.agentRenderer.getAgentShadow('neo'), this.agentRenderer.getAgentShadow('trinity')], resumeClub, this.lightCulling);
    this.filmSets.prepareDojo(this.renderer, this.camera, player?.id === meeting?.actor ? meeting : undefined,
      id => this.agentRenderer.getAgentHero(id));
    const resumeTraining = !this.playerControls?.id && (meeting?.scene === 'm1_dojo' || meeting?.scene === 'm1_jump_return')
      && !meeting.visiting && document.body.classList.contains('landing');
    const trainingJourney = player?.id === meeting?.actor || resumeTraining ? meeting : undefined;
    this.filmSets.prepareJump(this.renderer, this.camera, trainingJourney,
      id => ({ model: this.agentRenderer.getAgentHero(id), shadow: this.agentRenderer.getAgentShadow(id) }),
      this.lightingSystem.directionalLight, this.lightCulling, resumeTraining);
    this.filmSets.prepareJumpControls(this.renderer, this.camera, trainingJourney,
      this.agentRenderer.getAgentBody('neo'), this.lightCulling);
    this.filmSets.prepareRedDress(this.renderer, this.camera, trainingJourney,
      id => ({ model: this.agentRenderer.getAgentHero(id) ?? this.agentRenderer.getAgentBody(id), shadow: this.agentRenderer.getAgentShadow(id) }),
      this.lightCulling, resumeTraining);
    const resumeSentinel = resumeOnLanding && meeting?.scene === 'm1_red_dress'
      || onLanding && meeting?.scene === 'm1_sentinels';
    this.filmSets.prepareSentinel(this.renderer, this.camera, player?.id === meeting?.actor || resumeSentinel ? meeting : undefined,
      id => this.agentRenderer.getShipEntryCast(id), this.lightingSystem.directionalLight, this.lightCulling, resumeSentinel);
    const resumeConsole = onLanding && meeting?.scene === 'm1_sentinels';
    const preparingSentinelControls = this.filmSets.prepareSentinelControls(this.renderer, this.camera,
      player?.id === meeting?.actor ? meeting : undefined, id => this.agentRenderer.getAgentHero(id), this.lightCulling);
    if (!preparingSentinelControls)
      this.filmSets.prepareConsole(this.renderer, this.camera, player?.id === meeting?.actor || resumeConsole ? meeting : undefined,
        id => this.agentRenderer.getShipEntryCast(id), this.lightingSystem.directionalLight, this.lightCulling, resumeConsole);
    const resumeRestaurant = onLanding && meeting?.scene === 'm1_cypher_console';
    const restaurantJourney = player?.id === meeting?.actor || resumeRestaurant || meeting?.scene === 'm1_steak' ? meeting : undefined;
    this.filmSets.prepareRestaurant(this.renderer, this.camera, restaurantJourney,
      id => ({ model: this.agentRenderer.getAgentHero(id) ?? this.agentRenderer.getAgentBody(id), shadow: this.agentRenderer.getAgentShadow(id) }),
      this.lightingSystem.directionalLight, resumeRestaurant, this.lightCulling);
    const resumeMeal = onLanding && meeting?.scene === 'm1_steak';
    const mealJourney = player?.id === meeting?.actor || resumeMeal || meeting?.scene === 'm1_meal' ? meeting : undefined;
    this.filmSets.prepareMeal(this.renderer, this.camera, mealJourney,
      id => this.agentRenderer.getShipEntryCast(id), this.lightingSystem.directionalLight, this.lightCulling, resumeMeal);
    const fromMobilReunion = meeting?.scene === 'm3_mobil_release';
    const fromLastOracle = meeting?.scene === 'm3_oracle_last';
    const fromOracleAbsorption = meeting?.scene === 'm3_oracle_absorbed';
    const fromBaneInquiry = meeting?.scene === 'm3_bane_questions';
    const fromHammerBriefing = meeting?.scene === 'm3_logos_plan';
    const fromDeployment = meeting?.scene === 'm3_zion_prepare';
    const resumeSecondOracle = onLanding && (meeting?.scene === 'm1_meal' || meeting?.scene === 'm2_departure')
      || resumeOnLanding && (meeting?.scene === 'm2_burly' || meeting?.scene === 'm2_persephone' || meeting?.scene === 'm2_mountain'
      || meeting?.scene === 'm2_key_door' || meeting?.scene === 'm2_freeway' || meeting?.scene === 'm2_ship_lost' || meeting?.scene === 'm2_stop_sentinels' || meeting?.scene === 'm2_medical'
      || meeting?.scene === 'm2_trucks' && (meeting.trucks?.phase === 'rescue' || meeting.trucks?.phase === 'rescued')
      || meeting?.scene === 'm2_power' || meeting?.scene === 'm2_blackout'
      || meeting?.scene === 'm2_relay'
      || meeting?.scene === 'm3_trainman' || meeting?.scene === 'm3_oracle_request' || meeting?.scene === 'm3_trainman_chase'
      || meeting?.scene === 'm3_hel_garage' || meeting?.scene === 'm3_hel_bargain' || fromMobilReunion || fromLastOracle || fromOracleAbsorption || fromBaneInquiry || fromHammerBriefing || fromDeployment
      || meeting?.scene === 'm3_maggie_discovery' || meeting?.scene === 'm3_bane');
    this.filmSets.prepareSecondOracle(this.renderer, this.camera, player?.id === meeting?.actor || resumeSecondOracle ? meeting : undefined,
      id => fromDeployment && id === 'morpheus' ? this.agentRenderer.getAgentHero(id)
        : (id === 'seraph' && (meeting?.scene === 'm2_departure' || meeting?.scene === 'm3_trainman' || meeting?.scene === 'm3_oracle_request')
        || id === 'oracle' && (meeting?.scene === 'm2_backdoors' || meeting?.scene === 'm3_trainman')
        || (fromMobilReunion || fromLastOracle) && (id === 'oracle' || id === 'seraph' || id === 'sati')
        || fromOracleAbsorption && (id === 'roland' || id === 'maggie' || id === 'bane')
        || fromBaneInquiry && (id === 'niobe' || id === 'roland')
        || fromHammerBriefing && (id === 'lock' || id === 'hamann' || id === 'west' || id === 'dillard')
        || fromDeployment && (id === 'roland' || id === 'maggie' || id === 'colt' || id === 'link' || id === 'ak')
        || id === 'trainman' && meeting?.scene === 'm3_oracle_request'
        || id === 'sati' && meeting?.scene === 'm2_medical'
        || id === 'bane' && meeting?.scene === 'm3_maggie_discovery'
        || (id === 'niobe' || id === 'roland') && meeting?.scene === 'm3_bane'
        || id === 'link' && (meeting?.scene === 'm2_power' || meeting?.scene === 'm2_blackout'))
        ? this.agentRenderer.getAgentDetail(id)
        : this.agentRenderer.getAgentHero(id) ?? (meeting?.scene === 'm2_burly' || meeting?.scene === 'm2_persephone'
          || meeting?.scene === 'm2_mountain' || meeting?.scene === 'm2_trucks' || meeting?.scene === 'm2_relay' || meeting?.scene === 'm2_key_door' || meeting?.scene === 'm2_stop_sentinels'
          || meeting?.scene === 'm3_trainman_chase' || meeting?.scene === 'm3_hel_garage' ? this.agentRenderer.getAgentDetail(id) : this.agentRenderer.getAgentBody(id)),
      resumeSecondOracle, meeting?.scene === 'm3_trainman_chase' ? this.agentRenderer.getAgentState('trinity') ?? undefined : undefined,
      id => this.agentRenderer.getShipEntryCast(id), this.lightCulling, this.lightingSystem.directionalLight);
    this.filmSets.prepareChateauUpperColors(this.renderer, this.camera, this.lightCulling,
      filmSet?.id === 'film_chateau_hall' && player?.id === meeting?.actor ? this.sandboxRenderer.chateauUpperCast : undefined);
    if (filmSet?.id === 'film_oracle_courtyard' && player?.id === meeting?.actor) this.sandboxRenderer.prepareBurlyCopies();
    if (morningApartment && liveMatrixJourney.morning?.phase === 'ready')
      this.filmSets.prepareMorningStreet(this.renderer, this.camera, neoAtHome, this.voxelRenderer.matrix);
    this.filmSets.prepareCommuteOutfit(this.renderer, this.camera, this.lightCulling, liveMatrixJourney, neoAtHome);
    const preparingStreetPhone = liveMatrixJourney?.scene === 'm1_commute' && !filmSet && !lift?.passenger
      && this.filmSets.prepareOfficeStreetPhone(this.renderer, this.camera, this.lightCulling, this.sandboxRenderer.getPhoneColorMesh());
    const officeManager = this.agentRenderer.getAgentHero('rhineheart');
    const preparingOffice = preparingStreetPhone || this.filmSets.prepareOffice(this.renderer, this.camera, this.lightCulling, player ?? undefined, this.sandbox,
      this.agentRenderer.getAgentHero('neo'), this.voxelRenderer.matrix, this.agentRenderer.getAgentDistant('neo'),
      officeManager, this.agentRenderer.getAgentBody('citizen_1'), this.agentRenderer.getAgentShadow('neo'));
    if (meeting && player?.id === meeting.actor) {
      const neo = this.agentRenderer.getAgentHero('neo');
      this.filmSets.prepareLafayette(this.renderer, this.camera, this.lightCulling, meeting, neo,
        meeting.scene === 'm1_bug' ? this.agentRenderer.getAgentHero('morpheus') : undefined);
      if ((meeting.scene === 'm1_pills' || meeting.scene === 'm1_mirror') && avatarPosition) {
        const actors = [neo, this.agentRenderer.getAgentHero('trinity')] as const;
        if (meeting.scene === 'm1_pills') {
          this.filmSets.prepareLafayetteGround(this.renderer, this.camera, this.lightCulling, meeting, avatarPosition.y, actors);
          this.filmSets.prepareLafayetteLanding(this.renderer, this.camera, this.lightCulling, meeting, avatarPosition.y, actors);
        }
        const roomCast = meeting.scene === 'm1_mirror' || meeting.pills?.phase === 'taking' && meeting.pills.choice === 'red'
          ? ['apoc', 'switch', 'cypher'].map(id => this.agentRenderer.getAgentHero(id)) : [];
        this.filmSets.prepareLafayetteUpper(this.renderer, this.camera, this.lightCulling, meeting, avatarPosition.y, actors, roomCast);
      }
    }
    // The same floor lights and shared cast remain active through the window approach.
    if (!preparingOffice && filmSet?.id === 'film_metacortex_floor'
      && (liveMatrixJourney?.scene === 'm1_commute' || liveMatrixJourney?.scene === 'm1_boss' || liveMatrixJourney?.scene === 'm1_office_escape')) {
      if (!this.agentRenderer.prepareOfficeCast(this.renderer, this.camera, this.lightCulling, 'floor')) {
        if (liveMatrixJourney.scene === 'm1_boss') {
          this.filmSets.prepareOfficeConnection(this.renderer, this.camera, this.lightCulling, liveMatrixJourney,
            this.agentRenderer.getAgentHero('courier'), this.sandboxRenderer.getOfficeSmithHero());
          this.sandboxRenderer.prepareOfficePatrols(smith =>
            this.filmSets.prepareOfficePhone(this.renderer, this.camera, this.lightCulling, this.voxelRenderer.matrix, smith));
        } else if (liveMatrixJourney.scene === 'm1_office_escape')
          this.filmSets.prepareOfficeWindow(this.renderer, this.camera, this.lightCulling, liveMatrixJourney,
            this.voxelRenderer.matrix, this.agentRenderer.getAgentHero('courier'), this.sandboxRenderer.getOfficeSmithHero());
      }
    } else if (!preparingOffice && filmSet?.id === 'film_office_ledge'
      && (liveMatrixJourney?.scene === 'm1_office_escape' || liveMatrixJourney?.scene === 'm1_ledge')) {
      if (!this.agentRenderer.prepareOfficeCast(this.renderer, this.camera, this.lightCulling, 'ledge'))
        this.filmSets.prepareOfficeDescent(this.renderer, this.camera, this.lightCulling, this.voxelRenderer.matrix,
          id => this.agentRenderer.getNearbyOfficeActor(id, this.camera));
    } else if (!preparingOffice && reserveCommuteLights && meeting?.scene === 'm1_commute' && !filmSet
      && (!lift?.passenger || lift.target === 1 && lift.phase === 'travel')) {
      const preparingCast = this.agentRenderer.prepareOfficeCast(this.renderer, this.camera, this.lightCulling, lift?.passenger ? 'lift' : 'approach');
      if (!lift?.passenger && !preparingCast)
        this.filmSets.prepareOfficeStreetColors(this.renderer, this.camera, this.lightCulling,
          id => this.agentRenderer.getNearbyOfficeActor(id, this.camera));
    } else if (!preparingOffice && !filmSet && (custody?.phase === 'outside' || custody?.phase === 'street')) {
      this.agentRenderer.prepareOfficeCast(this.renderer, this.camera, this.lightCulling, 'arrest');
    } else if (!preparingOffice) this.agentRenderer.cancelOfficeCastTexture();
    this.filmSets.prepareSmithCrater(this.renderer, this.camera, meeting);
    if (filmSet?.id === 'film_smith_avenue' && meeting?.scene === 'm3_rain' && !meeting.visiting && meeting.smithFinale?.phase === 'approach')
      this.agentRenderer.prepareSmithEntrance(this.renderer, this.camera);
    if (filmSet?.id === 'film_oracle_home' && meeting?.scene === 'm3_oracle_absorbed' && !meeting.visiting && meeting.step === 3
      && (meeting.oracleAbsorption?.invasion ?? 0) >= ORACLE_ABSORPTION.approachSeconds)
      this.agentRenderer.prepareOracleReplacement(this.renderer, this.camera, this.lightCulling);
    const preparingLafayetteNormals = liveMatrixJourney?.scene === 'm1_bug' && filmSet?.id === 'film_extraction_car'
      && ['parked', 'exiting', 'outside'].includes(liveMatrixJourney.meeting?.phase ?? '');
    const hotelNormals = hotelPreparation && !preparingHotelTextures ? this.filmSets.openingHotelNormalMeshes : undefined;
    const openingNormals = this.filmSets.openingRoofRetryNormalMeshes ?? hotelNormals ?? wellsCast;
    const podNormals = this.filmSets.podEntryNormalMeshes;
    const sentinelNormals = this.filmSets.sentinelControlNormalMeshes;
    const deckNormals = this.filmSets.deckEntryNormalMeshes;
    const ambushNormals = this.filmSets.ambushEntryNormalMeshes;
    const governmentNormals = this.filmSets.governmentEntryNormalMeshes;
    const oneHotelNormals = this.filmSets.oneHotelNormalMeshes;
    const meetingNormals = this.filmSets.meetingEntryNormalMeshes;
    const zionNormals = this.filmSets.zionEntryNormalMeshes;
    const oracleNormals = this.filmSets.secondOracleEntryNormalMeshes;
    const setNormals = openingNormals ?? podNormals ?? sentinelNormals ?? deckNormals ?? ambushNormals ?? governmentNormals ?? oneHotelNormals ?? meetingNormals ?? zionNormals ?? oracleNormals;
    const apartmentNormals = openingNormals ? undefined : this.voxelRenderer.interiors.apartmentReturnNormalMeshes;
    const neoNormals = preparingLafayetteNormals || resumeApartment || resumeDeferredContact
      || openingHandoff && !preparingApartment || apartmentNormals ? neoAtHome : undefined;
    const officeNormals = liveMatrixJourney?.scene === 'm1_commute' && lift?.passenger && lift.target === 1 ? officeManager : undefined;
    this.postProcessing.prepareNormals(this.renderer, setNormals ? this.filmSets.root : neoNormals ?? officeNormals,
      setNormals ?? apartmentNormals, podNormals !== undefined || sentinelNormals !== undefined || deckNormals !== undefined || wellsCast !== undefined
      || ambushNormals !== undefined || governmentNormals !== undefined || oneHotelNormals !== undefined || meetingNormals !== undefined || zionNormals !== undefined || oracleNormals !== undefined
      || resumeApartment || resumeDeferredContact || apartmentNormals !== undefined || officeNormals !== undefined);
    this.particleSystem.update(delta);
    this.combatEffects.update(this.running ? delta * Math.min(1, this.simulationSpeed) : 0, openingHotel !== undefined);
    this.filmSets.renderTelevisionPreview(this.renderer, this.camera, () => this.agentRenderer.getDesertEntryCast(), this.lightingSystem.directionalLight);
    if (this.filmSets.televisionPreviewImage) this.lastTelevisionPreviewImage = this.filmSets.televisionPreviewImage;
    for (let i = 0; i < this.rainPositions.length; i += 6) {
      const drop = delta * 95;
      this.rainPositions[i + 1] -= drop;
      this.rainPositions[i + 4] -= drop;
      if (this.rainPositions[i + 1] < 0 || Math.abs(this.rainPositions[i] - this.camera.position.x) > 180 || Math.abs(this.rainPositions[i + 2] - this.camera.position.z) > 180) {
        const x = this.camera.position.x + (Math.random() - .5) * 300;
        const z = this.camera.position.z + (Math.random() - .5) * 300;
        const y = this.camera.position.y + 30 + Math.random() * 100;
        this.rainPositions.set([x, y, z, x - .3, y - 2.7, z], i);
      }
    }
    this.rain.geometry.attributes.position.needsUpdate = true;
    this.eventAge += delta;
    const ringOpacity = Math.max(0, 0.7 - this.eventAge * 0.15);
    this.eventRing.visible = ringOpacity > 0;
    if (this.eventRing.visible) this.eventRing.scale.setScalar(1 + this.eventAge * 3);
    (this.eventRing.material as THREE.MeshBasicMaterial).opacity = ringOpacity;
    measure?.('effects');
    this.pillReflection.update(meeting, this.agentRenderer.getAgentBody('morpheus'), this.agentRenderer.getAgentBody(meeting?.actor ?? 'neo'));
    const cameraFar = this.camera.far, roomFar = closedApartmentFar(this.camera, liveMatrixJourney);
    // The cabin has its own lighting; GTAO redraws its actors and seats for little visible gain.
    try {
      const enclosedLiftFloor = liveMatrixJourney?.scene === 'm1_commute'
        ? this.voxelRenderer.cullExteriorInClosedLift(this.renderer, this.camera, lift, carHeight) : undefined;
      // Once Neo grabs the ladder, let the street shadows draw before the camera descends.
      if (enclosedLiftFloor !== undefined || officeSet && (liveMatrixJourney?.scene === 'm1_boss' || liveMatrixJourney?.scene === 'm1_office_escape'
        || (liveMatrixJourney?.scene === 'm1_ledge' && liveMatrixJourney.office?.climbed === undefined)))
        this.agentRenderer.cullOfficeStreetShadows(this.camera, this.lightingSystem.directionalLight, enclosedLiftFloor);
      if (roomFar < cameraFar) { this.camera.far = roomFar; this.camera.updateProjectionMatrix(); }
      // The trace covers the frame. Resume all passes while it still covers the first hall view.
      const covered = openingTrace !== undefined && openingTrace < OPENING_HOTEL.trace.located;
      const halfOcclusion = apartmentView || filmSet?.id === 'film_white_rabbit_club';
      this.postProcessing.render(filmSet?.id !== 'film_extraction_car', covered,
        (halfOcclusion || usesHalfResolutionOcclusionForJourney(occlusionJourney?.scene)) ? .5 : 1);
      this.openingTrace.render(this.renderer, openingTrace);
    } finally {
      if (roomFar < cameraFar) { this.camera.far = cameraFar; this.camera.updateProjectionMatrix(); }
      this.voxelRenderer.restoreLiftExterior();
      this.agentRenderer.restoreOfficeStreetShadows();
      this.lightCulling.restore();
    }
    measure?.('render');
    this.onRendered?.();
    measure?.('capture');
    if (sections) this.onProfile?.({ at: performance.now(), sections, calls: this.renderer.info.render.calls, triangles: this.renderer.info.render.triangles, scene: player?.currentLocation ?? 'overview' });
  };
  setSimulation(state: SimulationState, time?: number): void {
    // A paused take renders at its saved tick, including after a cold start.
    if (state.tick !== this.tick || state.running !== this.running) this.tickAge = 0;
    this.running = state.running;
    this.tick = state.tick;
    this.simulationSpeed = state.running ? state.speed * (state.timeScale ?? 1) : 0;
    if (time !== undefined) { this.timeOfDay = time; this.lightingSystem.setTime(time); }
    this.updateAtmosphere();
  }
  private phoneRingAt = -10000;
  private openingAudio?: OpeningAudioState;
  setSandbox(state: SandboxState, agents: Record<string, AgentState>): void {
    const before = this.sandbox?.neoLife?.journey; const after = state.neoLife?.journey;
    this.openingAudio = updateOpeningAudio(this.audio, this.openingAudio, after,
      after && after.actor === this.playerControls?.id ? agents[after.actor] : undefined, this.running, this.tick);
    if (after?.scene === 'm1_tv_exit' && !after.visiting && after.actor === this.playerControls?.id && this.running && !after.tvExit?.paused) {
      const current = after.tvExit, previous = before?.scene === after.scene ? before.tvExit : undefined;
      if (current?.phase === 'pickup' && previous?.phase === 'pickup' && previous.elapsed < .8 && current.elapsed >= .8) this.audio.landlineSound('pickup');
      if (current?.phase === 'line_dead' && previous?.phase === 'pickup') this.audio.phoneSound(false);
      if (current?.phase === 'calling' && previous?.phase === 'line_dead') this.audio.governmentSound('phone');
      if (current?.phase === 'calling' && previous?.phase === 'calling' && previous.elapsed < 6.6 && current.elapsed >= 6.6) this.audio.landlineSound('hangup');
    }
    if (after?.tvExit?.crosscut && !after.visiting && this.running) {
      const cut = after.tvExit.crosscut, old = before?.tvExit?.crosscut;
      if (old && cut.phase === old.phase && (cut.phase === 'trinity_exit' && old.elapsed < 2.8 && cut.elapsed >= 2.8
        || cut.phase === 'neo_exit' && old.elapsed < .8 && cut.elapsed >= .8)) this.audio.landlineSound('pickup');
      if (old && cut.dozerDead !== old.dozerDead) this.audio.theOneSound('flatline');
      if (old && (cut.apocDead !== old.apocDead || cut.switchDead !== old.switchDead)) this.audio.theOneSound('flatline');
      if (old && (cut.trinityOut !== old.trinityOut || cut.neoOut !== old.neoOut)) this.audio.landlineSound('hangup');
    }
    if (after?.scene === 'm1_dejavu' && !after.visiting && after.actor === this.playerControls?.id && this.running && !after.ambushEscape?.paused) {
      const previous = before?.scene === after.scene ? before.ambushEscape : undefined, current = after.ambushEscape;
      if (current?.phase === 'alarm' && !previous) this.audio.governmentSound('rotor');
      if (current?.mouseDead && previous && !previous.mouseDead) this.audio.theOneSound('flatline');
      if (current?.phase === 'call' && previous?.phase === 'phone') { this.audio.governmentSound('phone'); this.audio.dialogue(); }
    }
    if (after?.scene === 'm1_construct' && before?.scene !== 'm1_construct') this.lastTelevisionPreviewImage = undefined;
    if (after?.scene === 'm1_wake_up' && !after.visiting && after.actor === this.playerControls?.id && before?.scene === after.scene && this.running) {
      const previous = before.contact; const current = after.contact;
      if (current?.phase === 'knocking' && previous?.phase === 'knocking') {
        const knocks = [1.05, 1.36, 1.68].filter(beat => previous.elapsed < beat && current.elapsed >= beat);
        for (const beat of knocks) this.audio.lafayetteSound('knock', beat - knocks[0]);
      }
      if (current?.phase === 'opening' && previous?.phase === 'door') this.audio.lafayetteSound('door');
    }
    if (after?.scene === 'm1_interrogation' && !after.visiting && after.actor === this.playerControls?.id && before?.scene === after.scene && this.running) {
      const previous = before.interrogation; const current = after.interrogation;
      if (current?.phase === 'file' && !previous) this.audio.interrogationSound('file');
      if (current?.phase === 'coercion' && previous?.phase === 'coercion') {
        for (const [time, sound] of [[2.4, 'seal'], [12.1, 'table'], [17.6, 'tracker']] as const) if (previous.elapsed < time && current.elapsed >= time) this.audio.interrogationSound(sound);
      }
    }
    if (after?.scene === 'm1_oracle' && !after.visiting && after.actor === this.playerControls?.id && before?.scene === after.scene) {
      if (before.oracle?.vase === undefined && after.oracle?.vase !== undefined) this.audio.dialogue();
      if (before.oracle?.vase !== undefined && before.oracle.vase < 2.02 && (after.oracle?.vase ?? 0) >= 2.02) this.audio.ceramicBreak();
    }
    if (after?.scene === 'm1_boss' && !after.visiting && after.actor === this.playerControls?.id && after.step === 1) {
      const phone = after.phone; const neo = agents[after.actor]; const center = FILM_SETS.film_metacortex_floor.center;
      const close = neo && Math.hypot(neo.position.x - center.x - OFFICE_CONTACT.x, neo.position.z - center.z - OFFICE_CONTACT.z) < 8;
      const delivered = !after.workday || after.workday.phase === 'delivered';
      const now = performance.now();
      if (this.running && close && delivered && (!phone || ['pickup', 'ready'].includes(phone.phase)) && now - this.phoneRingAt > 2400) {
        this.phoneRingAt = now; this.audio.phoneSound(false);
      }
      const previous = before?.scene === after.scene && !before.visiting ? before.phone?.phase : undefined;
      if (this.running && phone?.phase === 'answering' && (previous === 'ready' || previous === 'pickup')) {
        this.audio.phoneSound(true); this.audio.dialogue();
      }
    }
    if (after?.scene === 'm1_morning' && !after.visiting && after.actor === this.playerControls?.id && this.running) {
      if (after.morning?.phase === 'alarm' && performance.now() - this.phoneRingAt > 1000) {
        this.phoneRingAt = performance.now(); this.audio.alarmSound();
      }
    }
    if (after?.scene === 'm1_wake_again' && !after.visiting && after.actor === this.playerControls?.id) {
      const call = after.wakeCall; const previous = before?.scene === after.scene ? before.wakeCall : undefined;
      const ringing = call?.phase === 'ringing' || call?.phase === 'waking' && call.elapsed > 3.1;
      if (this.running && ringing && performance.now() - this.phoneRingAt > 3100) { this.phoneRingAt = performance.now(); this.audio.landlineSound('ring'); }
      if (call?.phase === 'pickup' && previous?.phase === 'ringing') { this.audio.landlineSound('pickup'); this.audio.dialogue(); }
      if (call?.phase === 'reply' && previous?.phase === 'decision') this.audio.dialogue();
      if (call?.phase === 'reply' && previous?.phase === 'reply' && previous.elapsed < 3.15 && call.elapsed >= 3.15) this.audio.landlineSound('hangup');
      if (call?.phase === 'leaving' && previous?.phase === 'done') this.audio.lafayetteSound('door');
      if (call?.phase === 'leaving' && previous?.phase === 'leaving' && previous.elapsed < 3.25 && call.elapsed >= 3.25) this.audio.lafayetteSound('door');
    }
    if (after?.scene === 'm1_sentinels' && !after.visiting && after.actor === this.playerControls?.id && this.running) {
      const previous = before?.scene === after.scene ? before.sentinel : undefined; const current = after.sentinel;
      if (current && current.phase !== previous?.phase) {
        if (current.phase === 'shutdown') this.audio.sentinelSound('alarm');
        else if (current.phase === 'sweep') this.audio.sentinelSound('powerDown');
        else if (current.phase === 'detected') this.audio.sentinelSound('detected');
        else if (current.phase === 'clear') this.audio.sentinelSound('clear');
        else if (current.phase === 'done') this.audio.sentinelSound('powerUp');
      } else if (current?.phase === 'sweep' && previous?.phase === 'sweep' && Math.floor(current.elapsed * 1.5) > Math.floor(previous.elapsed * 1.5)) this.audio.sentinelSound('scan');
    }
    if (after?.scene === 'm2_blackout' && !after.visiting && after.actor === this.playerControls?.id && this.running && before?.scene === after.scene) {
      const previous = before.primaryDemolition?.blast, current = after.primaryDemolition?.blast;
      if (previous?.phase === 'countdown' && current?.phase === 'blast') { this.audio.governmentSound('crash'); this.audio.sentinelSound('powerDown'); }
      else if (previous?.phase === 'countdown' && current?.phase === 'countdown' && Math.floor(current.elapsed) > Math.floor(previous.elapsed)) this.audio.interludeSound('keys');
      if (previous?.phase === 'blast' && current?.phase === 'blast' && previous.elapsed < PRIMARY_DEMOLITION.emergencyReturnSeconds && current.elapsed >= PRIMARY_DEMOLITION.emergencyReturnSeconds) this.audio.sentinelSound('powerUp');
    }
    if (after?.interlude && ['m1_cypher_console', 'm1_steak', 'm1_meal'].includes(after.scene) && !after.visiting && after.actor === this.playerControls?.id && this.running) {
      const previous = before?.scene === after.scene ? before.interlude : undefined; const current = after.interlude;
      if (current.phase !== previous?.phase && (current.phase === 'performing' || current.phase === 'responding')) {
        this.audio.dialogue();
        this.audio.interludeSound(current.kind === 'console' ? 'keys' : current.kind === 'steak' ? 'cutlery' : 'bowl');
      } else if (previous && current.kind === 'meal' && current.physicalMeal) {
        if (current.phase === 'accepting') {
          if (previous.phase !== 'accepting') this.audio.dialogue();
          const from = crewMealAge(previous), to = crewMealAge(current);
          for (const beat of [3.4, 8.2]) if (from < beat && to >= beat) this.audio.interludeSound('cutlery');
        }
      } else if (previous?.phase === current.phase && current.phase === 'performing') {
        const beat = current.kind === 'console' ? 4.6 : current.kind === 'steak' ? 3.2 : 8.5;
        if (previous.elapsed < beat && current.elapsed >= beat) this.audio.interludeSound(current.kind === 'console' ? 'glass' : 'cutlery');
      }
    }
    if (after?.rescue && ['m1_rescue_decision', 'm1_guns'].includes(after.scene) && !after.visiting && after.actor === this.playerControls?.id && this.running) {
      const previous = before?.scene === after.scene ? before.rescue : undefined; const current = after.rescue;
      if (current.phase !== previous?.phase) {
        if (current.phase === 'briefing') { this.audio.rescueSound('hologram'); this.audio.dialogue(); }
        else if (current.phase === 'racks_arriving') this.audio.rescueSound('racks');
        else if (current.phase === 'equipping') this.audio.rescueSound('equip');
      }
    }
    if (after?.scene === 'm1_lobby' && !after.visiting && after.actor === this.playerControls?.id && this.running && after.lobby?.phase === 'checkpoint') {
      const previous = before?.scene === after.scene && before.lobby?.phase === 'checkpoint' ? before.lobby.elapsed ?? 0 : 0;
      const current = after.lobby.elapsed ?? 0;
      if (previous < LOBBY_ENTRY.alarmAt && current >= LOBBY_ENTRY.alarmAt) this.audio.lobbySound('alarm');
      if (previous < LOBBY_ENTRY.drawAt && current >= LOBBY_ENTRY.drawAt) this.audio.lobbySound('draw');
    }
    if (after?.government && ['m1_smith_question', 'm1_bullet_dodge'].includes(after.scene) && !after.visiting && after.actor === this.playerControls?.id && this.running) {
      const previous = before?.scene === after.scene ? before.government : undefined; const current = after.government;
      if (current.phase !== previous?.phase) {
        if (current.phase === 'monologue') { this.audio.governmentSound('earpiece'); this.audio.dialogue(); }
        else if (current.phase === 'alarm') { this.audio.governmentSound('alarm'); this.audio.dialogue(); }
        else if (current.phase === 'opening') this.audio.governmentSound('gunfire');
        else if (current.phase === 'bullet_time') this.audio.governmentSound('bullet');
        else if (current.phase === 'trinity') this.audio.governmentSound('body');
        else if (current.phase === 'downloading') { this.audio.governmentSound('phone'); this.audio.dialogue(); }
      }
      if (previous?.phase === current.phase) {
        if (current.phase === 'monologue' && previous.elapsed < 8.2 && current.elapsed >= 8.2) this.audio.governmentSound('serum');
        if (current.phase === 'bullet_time') for (const beat of GOVERNMENT_RESCUE.rooftop.beats) {
          if (previous.elapsed < beat && current.elapsed >= beat) this.audio.governmentSound('bullet');
        }
        if (current.phase === 'trinity' && previous.elapsed < 1.35 && current.elapsed >= 1.35) this.audio.governmentSound('gunfire');
        if (current.phase === 'downloading' && previous.elapsed < 1.6 && current.elapsed >= 1.6) this.audio.governmentSound('upload');
        if (current.phase === 'downloading' && previous.elapsed < 3.8 && current.elapsed >= 3.8) this.audio.governmentSound('rotor');
      }
    }
    if (after?.airRescue && ['m1_helicopter', 'm1_rooftop_rescue'].includes(after.scene) && !after.visiting && after.actor === this.playerControls?.id && this.running) {
      const previous = before?.scene === after.scene ? before.airRescue : undefined; const current = after.airRescue;
      if (current.phase !== previous?.phase) {
        if (current.phase === 'approach' || current.phase === 'impact') this.audio.governmentSound('rotor');
        else if (current.phase === 'firing') this.audio.governmentSound('minigun');
        else if (current.phase === 'leap_window') this.audio.governmentSound('glass');
        else if (current.phase === 'catching' || current.phase === 'bracing') this.audio.governmentSound('rope');
        else if (current.phase === 'pulling') this.audio.governmentSound('cut');
      }
      if (previous?.phase === current.phase) {
        if ((current.bursts ?? 0) > (previous.bursts ?? 0)) { this.audio.governmentSound('minigun'); this.audio.governmentSound('glass'); }
        if ((current.braces ?? 0) > (previous.braces ?? 0) || (current.misses ?? 0) > (previous.misses ?? 0)) this.audio.governmentSound('rope');
        if (!previous.ropeCut && current.ropeCut) this.audio.governmentSound('cut');
        if (!previous.crash && current.crash) this.audio.governmentSound('crash');
      }
    }
    if (after?.matrixEscape && ['m1_subway', 'm1_city_chase'].includes(after.scene) && !after.visiting && after.actor === this.playerControls?.id && this.running) {
      const previous = before?.scene === after.scene ? before.matrixEscape : undefined; const current = after.matrixEscape;
      if (current.phase !== previous?.phase) {
        if (current.phase === 'phone_shot') this.audio.matrixEscapeSound('phone-shot');
        else if (current.phase === 'stance') this.audio.matrixEscapeSound('stance');
        else if (current.phase === 'wall_break') this.audio.matrixEscapeSound('wall');
        else if (current.phase === 'tracks') this.audio.matrixEscapeSound('tracks');
        else if (current.phase === 'train_window') this.audio.matrixEscapeSound('train');
        else if (current.phase === 'train_escape') this.audio.matrixEscapeSound('escape');
        else if (current.phase === 'body_swap' || current.phase === 'possession') this.audio.matrixEscapeSound('code');
        else if (current.phase === 'briefing') { this.audio.matrixEscapeSound('earpiece'); this.audio.dialogue(); }
        else if (current.phase === 'phone_failure') this.audio.matrixEscapeSound('phone-shot');
        else if (current.phase === 'truck_warning' || current.phase === 'truck_window') this.audio.matrixEscapeSound('truck');
        else if (current.phase === 'door') this.audio.matrixEscapeSound('door');
      }
      if (previous?.phase === current.phase) {
        if (!previous.phoneBroken && current.phoneBroken) this.audio.matrixEscapeSound('phone-shot');
        if (!previous.wallBroken && current.wallBroken) this.audio.matrixEscapeSound('wall');
        if (!previous.trainHit && current.trainHit) this.audio.matrixEscapeSound('train-impact');
        if (!previous.truckHit && current.truckHit) this.audio.matrixEscapeSound('truck-impact');
      }
    }
    if (after?.reloaded && !after.visiting && after.actor === this.playerControls?.id && this.running) {
      const previous = before?.scene === after.scene ? before.reloaded : undefined; const current = after.reloaded;
      if (previous?.phase !== current.phase) {
        if (current.phase === 'breaking') this.audio.matrixEscapeSound('truck-impact');
        else if (current.phase === 'dream_hit') this.audio.theOneSound('gunshots');
        else if (current.phase === 'report' || current.phase === 'talking') this.audio.dialogue();
        else if (current.phase === 'breach') this.audio.theOneSound('door');
        else if (current.phase === 'departing') this.audio.theOneSound('wind');
      }
    }
    if (after?.theOne && ['m1_death', 'm1_return', 'm1_final_call'].includes(after.scene) && !after.visiting && after.actor === this.playerControls?.id && this.running) {
      const previous = before?.scene === after.scene ? before.theOne : undefined; const current = after.theOne;
      if (current.phase !== previous?.phase) {
        if (current.phase === 'ambush') this.audio.theOneSound('door');
        else if (current.phase === 'gunfire') this.audio.theOneSound('gunshots');
        else if (current.phase === 'flatline') this.audio.theOneSound('flatline');
        else if (current.phase === 'listening') this.audio.dialogue();
        else if (current.phase === 'kiss') this.audio.theOneSound('kiss');
        else if (current.phase === 'revive') this.audio.theOneSound('heartbeat');
        else if (current.phase === 'code_reveal' || current.phase === 'dive') this.audio.theOneSound('code');
        else if (current.phase === 'bullet_window' || current.phase === 'bullet_stop') this.audio.theOneSound('bullets');
        else if (current.phase === 'burst') this.audio.theOneSound('burst');
        else if (current.phase === 'exit_run') this.audio.theOneSound('alarm');
        else if (current.phase === 'exit_phone') this.audio.theOneSound('call');
        else if (current.phase === 'call') { this.audio.theOneSound('call'); this.audio.dialogue(); }
        else if (current.phase === 'takeoff') this.audio.theOneSound('wind');
      }
      if (previous?.phase === current.phase && !previous.empFired && current.empFired) this.audio.theOneSound('emp');
    }
    if (after?.scene === 'm3_emp' && before?.scene === after.scene && before.emp?.firedAt === undefined
      && after.emp?.firedAt !== undefined && after.actor === this.playerControls?.id && this.running) this.audio.theOneSound('emp');
    if (after?.scene === 'm3_emp' && before?.scene === after.scene && !after.visiting && after.actor === this.playerControls?.id && this.running
      && before.emp?.elapsed !== undefined && after.emp?.elapsed !== undefined) {
      for (const at of [1.6, 2.5, 3.25]) if (before.emp.elapsed < at && after.emp.elapsed >= at)
        this.audio.governmentSound(at === 1.6 ? 'crash' : 'body');
    }
    if (after?.scene === 'm3_dock_battle' && before?.scene === after.scene && after.actor === this.playerControls?.id && this.running
      && (after.dockGunnery?.shots ?? 0) > (before.dockGunnery?.shots ?? 0)) this.audio.governmentSound('minigun');
    if (after?.scene === 'm3_hammer_tunnels' && before?.scene === after.scene && after.actor === this.playerControls?.id && this.running
      && (after.hammer?.gunnery?.shots ?? 0) > (before.hammer?.gunnery?.shots ?? 0)) this.audio.governmentSound('minigun');
    if (after?.scene === 'm2_freeway' && before?.scene === after.scene && !after.visiting && after.actor === this.playerControls?.id && this.running) {
      const previous = before.freewayPickup, current = after.freewayPickup;
      if (current && previous && current.attempts === previous.attempts) {
        if (current.phase === 'key' && previous.phase !== 'key') this.audio.landlineSound('pickup');
        if (current.phase === 'keyhandoff' && previous.phase === 'key') this.audio.phoneSound(false);
        if (current.key && !previous.key) this.audio.interludeSound('keys');
        if (current.shotAt !== undefined && current.shotAt !== previous.shotAt) { this.audio.governmentSound('gunfire'); this.audio.governmentSound('cut'); }
      }
    }
    if (after?.scene === 'm3_gate' && before?.scene === after.scene && !after.visiting && after.actor === this.playerControls?.id && this.running) {
      if ((after.dockGate?.shots ?? 0) > (before.dockGate?.shots ?? 0)) this.audio.governmentSound('minigun');
      const previous = before.dockGate, current = after.dockGate;
      if (current?.phase === 'falling' && previous?.phase === 'falling' && previous.elapsed < 2.65 && current.elapsed >= 2.65) this.audio.governmentSound('crash');
      if (current?.phase === 'rescue' && previous?.phase === 'rescue') for (const at of [.75, 1.55])
        if (previous.elapsed < at && current.elapsed >= at) this.audio.governmentSound('bullet');
      if (after.dockGate?.phase === 'opening' && before.dockGate?.phase === 'aiming') this.audio.governmentSound('cut');
      if (after.dockGate?.phase === 'entering' && before.dockGate?.phase === 'opening') this.audio.governmentSound('crash');
    }
    if (after?.scene === 'm1_office_escape' && !after.visiting && after.actor === this.playerControls?.id && before?.scene === after.scene && !after.office?.outcome && this.running) {
      const previous = before.office?.window ?? 0; const current = after.office?.window ?? 0;
      if (previous < .7 && current >= .7) this.audio.windowSound(false);
      if (previous < 1.2 && current >= 1.2) this.audio.windowSound(true);
    }
    if (after?.scene === 'm1_office_escape' && !after.visiting && after.actor === this.playerControls?.id && this.running) {
      const previous = before?.office?.custody?.street, current = after.office?.custody?.street;
      if (current?.phase === 'departing' && previous?.phase === 'done') this.audio.meetingSound('approach');
      if (current?.phase === 'departing' && previous?.phase === 'departing' && !previous.blocked && current.blocked) this.audio.meetingSound('brake');
    }
    if (after && ['m1_bridge', 'm1_bug'].includes(after.scene) && !after.visiting && after.actor === this.playerControls?.id && this.running) {
      if (after.scene === 'm1_bridge' && after.bridgeArrival?.phase === 'approaching' && before?.scene !== after.scene) this.audio.meetingSound('approach');
      if (after.scene === 'm1_bridge' && before?.bridgeArrival?.phase === 'approaching' && after.bridgeArrival?.phase === 'parked') this.audio.meetingSound('brake');
      const previous = before?.meeting; const current = after.meeting;
      if (current?.phase === 'choice' && previous?.phase === 'rolling') this.audio.meetingSound('brake');
      if (current?.phase === 'hesitating' && previous?.phase === 'choice') this.audio.meetingSound('door');
      if (current && previous && current.phase === previous.phase) {
        if (current.phase === 'reconsidering' && previous.elapsed < 1.8 && current.elapsed >= 1.8) this.audio.meetingSound('door');
        if (['boarding', 'leaving', 'exiting'].includes(current.phase) && previous.elapsed < 7.7 && current.elapsed >= 7.7) this.audio.meetingSound('door');
        if (current.phase === 'removing' && Math.floor(current.elapsed) > Math.floor(previous.elapsed)) this.audio.meetingSound('pump');
        if (current.phase === 'discarding' && previous.elapsed < 3.2 && current.elapsed >= 3.2) this.audio.meetingSound('release');
        if (meetingCarPose(current).speed > .5 && Math.floor(current.roadTime ?? current.elapsed) > Math.floor(previous.roadTime ?? previous.elapsed)) this.audio.meetingSound('wiper');
      }
    }
    if (after?.scene === 'm1_pills' && !after.visiting && after.actor === this.playerControls?.id && this.running) {
      const previous = before?.hotel?.welcome; const current = after.hotel?.welcome;
      const oldKnock = before?.hotel?.knock; const knock = after.hotel?.knock;
      if (knock !== undefined) for (const beat of [.855, 1.156, 1.457]) if ((oldKnock ?? 0) < beat && knock >= beat) this.audio.lafayetteSound('knock');
      if (current && !previous) { this.audio.lafayetteSound('thunder'); this.audio.dialogue(); }
      if (current?.phase === 'handshake' && previous?.phase === 'ready') { this.audio.lafayetteSound('handshake'); this.audio.dialogue(); }
      if (current?.phase === 'departing' && previous?.phase === 'handshake') this.audio.dialogue();
      if (current?.phase === 'departing' && previous?.phase === 'departing' && previous.elapsed < .25 && current.elapsed >= .25) this.audio.lafayetteSound('door');
    }
    if (before?.scene === 'm3_diggers' && after?.scene === 'm3_diggers' && !after.visiting && after.actor === this.playerControls?.id && this.running) {
      if (after.diggers?.phase === 'rocket' && before.diggers?.phase !== 'rocket') this.audio.governmentSound('rocket');
      if ((after.diggers?.damage ?? 0) > (before.diggers?.damage ?? 0)) this.audio.governmentSound('crash');
      if (after.diggers?.phase === 'aiming' && before.diggers?.phase === 'loading') this.audio.governmentSound('cut');
    }
    if (before?.scene === 'm3_upper_digger' && after?.scene === before.scene && !after.visiting && after.actor === this.playerControls?.id && this.running) {
      const previous = before.upperDigger, current = after.upperDigger;
      if (current?.phase === 'shot') {
        const elapsed = previous?.phase === 'shot' ? previous.elapsed : 0;
        for (const beat of [.5, .62]) if (elapsed < beat && current.elapsed >= beat) this.audio.governmentSound('rocket');
        for (const beat of [1.35, 1.47]) if (elapsed < beat && current.elapsed >= beat) this.audio.governmentSound('crash');
      }
      if (current?.charraDead && !previous?.charraDead) this.audio.governmentSound('body');
    }
    if (this.playerControls) {
      const journey = state.neoLife?.journey;
      const loadout = rescueLoadout(journey);
      this.playerControls.dojoCounter = journey?.actor === this.playerControls.id && !journey.visiting && journey.scene === 'm1_dojo'
        && journey.step === 0 && journey.fighting && journey.dojo?.dodged && !journey.dojo.complete ? journey.dojo.combo : undefined;
      this.playerControls.redDressTraining = journey?.scene === 'm1_red_dress' && !journey.visiting ? journey.training : undefined;
      this.playerControls.spoon = journey?.actor === this.playerControls.id && !journey.visiting && journey.scene === 'm1_spoon'
        ? journey.oracle?.spoonLesson ? spoonLessonBend(journey.oracle.spoonLesson, 'neo', journey.oracle.spoon ?? 0) : journey.oracle?.spoon : undefined;
      this.playerControls.phone = journey?.actor === this.playerControls.id ? heldPhone(journey) : undefined;
      this.playerControls.ambushObservation = journey?.actor === this.playerControls.id && !journey.visiting && journey.scene === 'm1_dejavu'
        && journey.step === 0 && journey.ambushApproach?.stairCat ? journey.ambush?.elapsed : undefined;
      this.playerControls.ambushDoorway = this.playerControls.ambushObservation !== undefined && Boolean(journey?.ambushApproach?.doorwayCat);
      this.playerControls.ambushAlarm = this.playerControls.id === 'neo' && journey?.actor === 'neo' && !journey.visiting && journey.scene === 'm1_dejavu'
        && journey.ambushEscape?.phase === 'alarm' ? journey.ambushEscape.elapsed : undefined;
      const caller = agents.morpheus, giver = agents.trinity;
      this.playerControls.ambushCallTarget = journey?.actor === this.playerControls.id && !journey.visiting && journey.scene === 'm1_dejavu'
        && journey.ambushEscape?.phase === 'call' && journey.ambushEscape.callPerformance && caller && giver
        ? { x: (caller.position.x + giver.position.x) / 2, y: caller.position.y + 2.8, z: (caller.position.z + giver.position.z) / 2 } : undefined;
      this.playerControls.ambushCompany = journey?.actor === this.playerControls.id && !journey.visiting && journey.scene === 'm1_dejavu' && journey.ambushEscape
        ? Object.values(agents).filter(actor => actor.status === 'alive' && Boolean((actor.currentAction?.parameters.ambushEscort as { retreat?: boolean } | undefined)?.retreat)).map(actor => actor.position) : journey?.actor === this.playerControls.id && !journey.visiting && journey.scene === 'm1_basement' ? BASEMENT_ROLES.filter(role => role !== this.playerControls!.id).map(role => agents[role].position) : [];
      this.playerControls.truckRescue = Boolean(journey?.actor === this.playerControls.id && journey.scene === 'm2_trucks' && !journey.visiting && ['rescue', 'rescued'].includes(journey.trucks?.phase ?? ''));
      const architect = agents.architect;
      this.playerControls.architectDialogue = journey?.actor === this.playerControls.id && journey.scene === 'm2_architect'
        && !journey.visiting && journey.step === 1 && journey.started !== undefined
        && architect?.currentLocation === 'film_architect_room' && architect.status === 'alive' && !architect.controller;
      this.playerControls.hammerPreparation = journey?.actor === this.playerControls.id && journey.scene === 'm3_hammer_tunnels' && !journey.visiting && !journey.hammer
        ? journey.hammerHandover : undefined;
      const gunner = journey?.actor === this.playerControls.id && !journey.visiting && (journey.scene === 'm3_hammer_tunnels' && journey.actor === 'ghost' && Boolean(journey.hammer?.gunnery) && journey.hammer?.phase === 'riding' || diggersActive(journey) && diggersLocked(journey.diggers) || dockGateActive(journey) || journey.scene === 'm3_dock_battle' && journey.dockGunnery?.phase === 'firing');
      this.playerControls.gunner = gunner;
      this.playerControls.custodyBodies = journey?.actor === this.playerControls.id && !journey.visiting && journey.scene === 'm1_office_escape'
        ? officeCustodyActive(journey) ? [...Object.values(journey.office!.custody!.bodies).map(body => body.position), ...(journey.office!.custody!.courier ? [journey.office!.custody!.courier!.position] : [])] : state.threats.filter(threat => threat.patrol).map(threat => threat.position) : undefined;
      this.playerControls.performing = Boolean(this.playerControls.id === 'neo' && metacortexLiftLocked(state.neoLife?.lift)) || Boolean(journey?.actor === this.playerControls.id && (helGarageActive(journey) && helGarageLocked(journey.helGarage) || trainmanChaseActive(journey) && trainmanChaseLocked(journey?.helChase?.performance) || dockLastStandActive(journey) && dockLastStandLocked(journey.dockLastStand) || dockReloadActive(journey) && (journey.actor === 'mifune' || dockReloadLocked(journey.dockReload)) || officeCustodyLocked(journey) || basementLocked(journey) || tvExitLocked(journey) || sixthLocked(journey) || wetwallLocked(journey) || gunner || journey.scene === 'm1_room303' && !journey.visiting && (journey.openingHotel?.pickup || ['breach', 'answering', 'dive', 'ladder_ready', 'done'].includes(journey.openingHotel?.phase ?? '')) || journey.trucks?.phase === 'rescue' || helElevatorLocked(journey) || helDanceDoorLocked(journey) || baneLocked(journey) || meetingLocked(journey) || awakeningLocked(journey) || oracleActing(journey) || phoneLocked(journey) || wakeCallLocked(journey) || morningLocked(journey) || sentinelLocked(journey) || interludeLocked(journey) || rescueLocked(journey) || lobbyLocked(journey) || governmentLocked(journey) || airRescueLocked(journey) || matrixEscapeLocked(journey) || theOneLocked(journey) || reloadedLocked(journey) || windowOpening(journey) || windowCrossing(journey) || pillLocked(journey) || interrogationLocked(journey) || lafayetteKnocking(journey) || lafayetteWelcomeLocked(journey)));
      this.playerControls.mirror = journey?.actor === this.playerControls.id && !journey.visiting && journey.scene === 'm1_mirror' ? mirrorSilver(mirrorTime(journey.awakening)) : 0;
      this.playerControls.climbing = Boolean(journey?.actor === this.playerControls.id && !journey.visiting && (journey.scene === 'm1_basement' && ['ready', 'descending', 'landing'].includes(journey.basement?.phase ?? '') || journey.scene === 'm1_wetwall' && ['climbing', 'jammed', 'rescuing', 'done'].includes(journey.wetwall?.phase ?? '') || journey.scene === 'm1_ledge' && journey.step === 1 && journey.office?.climbed !== undefined || journey.scene === 'm1_room303' && journey.openingHotel?.phase === 'climbing'));
      this.playerControls.ride = rideForPlayer(journey, this.playerControls.id);
      const coatcheck = journey?.scene === 'm3_hel_entry' && journey.step === 1 && Boolean(journey.fighting) && journey.helCoatcheck?.phase === 'combat';
      const hotel = journey?.scene === 'm1_room303' && journey.step === 1 && journey.openingHotel?.phase === 'combat' && journey.openingHotel.disarmed;
      const sixth = journey?.scene === 'm1_wall_exposed' && journey.wallExposure?.phase === 'firing';
      const truckGun = journey?.scene === 'm2_trucks' && journey.trucks?.weapons?.phase === 'gun';
      this.playerControls.firearm = Boolean(journey && !journey.visiting && journey.actor === this.playerControls.id && (truckGun || sixth || gunner || journey.scene === 'm1_lobby' && !lobbyLocked(journey) && agents[journey.actor]?.currentLocation === 'film_government_lobby' || coatcheck && agents[journey.actor]?.currentLocation === 'film_club_hel' || hotel && agents[journey.actor]?.currentLocation === 'film_heart_hotel'));
      this.playerControls.weaponStyle = gunner ? undefined : this.playerControls.firearm ? sixth || coatcheck || hotel ? 'hel_pistol' : loadout.id : undefined;
      this.playerControls.fireInterval = truckGun ? .22 : sixth ? SIXTH.fireInterval : gunner ? .11 : coatcheck || hotel ? HEL_COATCHECK.fireInterval : loadout.fireInterval;
    }
    if (state !== this.sandbox || this.sandboxPlayer !== this.playerControls?.id) {
      this.sandboxPlayer = this.playerControls?.id;
      const neo = (this.sandboxPlayer === 'neo' || this.sandboxPlayer === state.neoLife?.journey?.actor) && state.neoLife;
      const view = neo ? { ...state, missions: neo.missions, nodes: agents.neo?.isAwakened ? state.nodes : state.nodes.filter(n => n.kind === 'phone' || n.kind === 'mission' && neo.missions[n.id.slice(8)]?.status !== 'locked'), incidents: [] } : state;
      this.sandboxRenderer.sync(view, agents); this.sandbox = state;
    }
    this.weather = state.weather; this.updateAtmosphere();
  }
  showImpact(impact: CombatImpact): void {
    const source = impact.shot?.from ?? impact.position;
    if (impact.matrix !== this.matrix || Math.min(this.camera.position.distanceTo(new THREE.Vector3(impact.position.x, impact.position.y, impact.position.z)), this.camera.position.distanceTo(new THREE.Vector3(source.x, source.y, source.z))) > 80) return;
    const journey = this.sandbox?.neoLife?.journey;
    if (impact.shot && journey?.scene === 'm1_dejavu' && !journey.visiting
      && (impact.source === 'mouse' || impact.source.startsWith('film:ambush:room:'))) {
      // The matching socket snapshot precedes this event, but RAF may not have
      // applied its pose yet. Sample that saved pose before taking the muzzle.
      this.agentRenderer.update(0, this.camera, 0, this.tick, journey);
      this.sandboxRenderer.update(0, this.camera, this.matrix, this.tick, false);
    }
    const muzzle = impact.shot ? this.agentRenderer.muzzle(impact.source, impact.shot.hand) ?? this.sandboxRenderer.muzzle(impact.source) : undefined;
    this.combatEffects.impact(impact, impact.target === this.playerControls?.id, muzzle);
    if (this.playerControls?.id && [impact.source, impact.target].includes(this.playerControls.id)) this.audio.impact();
    this.playerControls?.impact(impact);
    this.agentRenderer.impact(impact);
    this.sandboxRenderer.impact(impact);
    this.filmSets.impact(impact);
  }
  showSkill(cast: SkillCast): void {
    if (cast.matrix !== this.matrix || this.camera.position.distanceTo(new THREE.Vector3(cast.position.x, cast.position.y, cast.position.z)) > 80) return;
    this.combatEffects.skill(cast); this.playerControls?.skill(cast);
  }
  private updateAtmosphere(): void {
    this.voxelRenderer.setWeather(this.weather !== 'clear');
    this.rain.visible = this.matrix && this.weather !== 'clear';
    if (!this.matrix) return;
    const daylight = Math.max(0, Math.sin((this.timeOfDay / 24000 - .25) * Math.PI * 2));
    this.scene.environmentIntensity = .2 + daylight * .85;
    const cloudy = this.weather !== 'clear';
    const color = new THREE.Color(this.weather === 'code_storm' ? 0x113529 : 0x172435).lerp(new THREE.Color(cloudy ? 0xa7b0b6 : 0xb9d7ee), Math.min(1, daylight * 1.7));
    if (!cloudy && this.timeOfDay > 17000 && this.timeOfDay < 19500) color.lerp(new THREE.Color(0xbb9383), .45);
    (this.scene.background as THREE.Color).copy(color);
    (this.scene.fog as THREE.FogExp2).color.copy(color);
    (this.scene.fog as THREE.FogExp2).density = this.weather === 'code_storm' ? .0026 : this.weather === 'rain' ? .0016 : .00075;
    (this.rain.material as THREE.LineBasicMaterial).color.setHex(this.weather === 'code_storm' ? 0x91ff9d : 0xb5c6d3);
  }
  setWorld(matrix: boolean, moveCamera = true): void {
    this.matrix = matrix;
    this.voxelRenderer.setWorld(matrix);
    this.agentRenderer.setWorld(matrix);
    this.rain.visible = matrix;
    this.scene.background = new THREE.Color(matrix ? 0x071410 : 0x171a15);
    this.scene.fog = new THREE.FogExp2(matrix ? 0x0b2018 : 0x262519, matrix ? 0.00125 : 0.001);
    this.updateAtmosphere();
    if (moveCamera) this.cameraController.overview(matrix);
  }
  showEvent(event: WorldEvent): void {
    if (!event.position) return;
    if ((event.position.y >= 0) !== this.matrix) return;
    this.eventRing.position.set(event.position.x, event.position.y + 0.2, event.position.z);
    this.eventAge = 0;
    (this.eventRing.material as THREE.MeshBasicMaterial).color.setHex(['death', 'gunfight'].includes(event.type) ? 0xec7964 : 0xa5f3b3);
  }
  updateAgents(agents: Record<string, AgentState>, journey?: FilmJourney): void {
    for (const [id, state] of Object.entries(agents)) this.agentRenderer.updateAgent(id, state, journey);
    for (const id of this.agentRenderer.getAgentIds()) if (!agents[id]) this.agentRenderer.removeAgent(id);
    const previous = this.sandbox?.neoLife?.journey;
    if (journey && (journey.scene !== previous?.scene || journey.visiting !== previous?.visiting)) this.agentRenderer.prepareStoryCast(journey);
  }
  getAgentRenderer(): AgentRenderer { return this.agentRenderer; }
  getCameraController(): CameraController { return this.cameraController; }
  getParticleSystem(): ParticleSystem { return this.particleSystem; }
  prepareOpeningVisit(scene: string, signal: AbortSignal): Promise<boolean> | undefined {
    const origin = this.sandbox?.neoLife?.journey, actor = this.playerControls?.id;
    if (!openingVisitScene(scene) || !this.running || !origin || !actor || origin.actor !== actor
      || origin.visiting === scene || !origin.completed.includes(scene)) return;
    this.stopOpeningVisit?.();
    const entry = filmEntry(FILM_SCENE_BY_ID[scene]);
    const cast: THREE.Object3D[] = [];
    for (const id of this.agentRenderer.getAgentIds()) {
      const member = this.agentRenderer.getAgentState(id);
      if (!member || id !== actor && (!member.isInMatrix || member.status === 'disconnected')) continue;
      const distance = Math.hypot(entry.x - member.position.x, entry.y - member.position.y, entry.z - member.position.z);
      const model = id === actor || distance < 115 ? this.agentRenderer.getAgentHero(id) ?? this.agentRenderer.getAgentDetail(id)
        : distance < 200 ? this.agentRenderer.getAgentDistant(id) : undefined;
      if (model) cast.push(model);
    }
    const shadow = this.agentRenderer.getAgentShadow(actor);
    if (shadow) cast.push(shadow);
    const visit = this.filmSets.beginOpeningVisit(this.renderer, this.camera, scene, actor, cast, this.lightCulling, this.lightingSystem.directionalLight);
    return new Promise(resolve => {
      let frame = 0;
      const finish = (ready: boolean) => {
        cancelAnimationFrame(frame);
        signal.removeEventListener('abort', abort);
        this.stopOpeningVisit = undefined;
        if (!ready) visit.cancel();
        resolve(ready);
      };
      const abort = () => finish(false);
      const advance = () => {
        const current = this.sandbox?.neoLife?.journey;
        if (this.suspended || !this.running || !current || this.playerControls?.id !== actor || current.actor !== actor
          || current.scene !== origin.scene || current.step !== origin.step || current.enteredAt !== origin.enteredAt
          || current.visiting !== origin.visiting || this.agentRenderer.getAgentState(actor)?.status !== 'alive') { abort(); return; }
        try {
          const ready = visit.step();
          if (ready === undefined) abort();
          else if (ready) finish(true);
          else frame = requestAnimationFrame(advance);
        } catch (error) {
          console.warn('Opening visit preparation failed.', error);
          visit.cancel(); finish(true);
        }
      };
      if (signal.aborted) { abort(); return; }
      this.stopOpeningVisit = abort;
      signal.addEventListener('abort', abort, { once: true });
      frame = requestAnimationFrame(advance);
    });
  }
  start(): void { this.animate(); }
  dispose(): void {
    cancelAnimationFrame(this.animationId);
    this.stopOpeningVisit?.();
    window.removeEventListener('resize', this.resize);
    this.pillReflection.dispose();
    this.openingTrace.dispose();
    this.filmSets.dispose(); this.voxelRenderer.dispose(); this.sandboxRenderer.dispose();
    this.agentRenderer.dispose(); this.cameraController.dispose();
    this.combatEffects.dispose();
    this.audio.dispose();
    this.lightCulling.dispose(); this.lightingSystem.dispose(); this.particleSystem.dispose(); this.postProcessing.dispose();
    this.rain.geometry.dispose(); (this.rain.material as THREE.Material).dispose();
    this.eventRing.geometry.dispose(); (this.eventRing.material as THREE.Material).dispose();
    this.environment.dispose();
    this.renderer.dispose();
    this.renderer.forceContextLoss();
  }
}
