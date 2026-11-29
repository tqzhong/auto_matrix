import { jumpImpactPose } from '@auto_matrix/shared';
import { logosBaneBeat, logosBaneLocked, logosBaneRoot } from '@auto_matrix/shared';
import { downloadRoot, DOWNLOAD_SETUP_SECONDS } from '@auto_matrix/shared';
import { redDressCrowdStep, type TrainingPerformance } from '@auto_matrix/shared';
import { logosShipPose, logosShipPoint, logosFlightSet } from '@auto_matrix/shared';
import { LOGOS_WRECK, LOGOS_COCKPIT } from '@auto_matrix/shared';
import { MAGGIE_DISCOVERY, HAMMER_MEDICAL, maggieDiscoveryLocked, maggieDiscoveryRoot } from '@auto_matrix/shared';
import { sourcePortalLocked } from '@auto_matrix/shared';
import { ARCHITECT_ROOM } from '@auto_matrix/shared';
import { ORACLE_LAST, oracleLastLocked } from '@auto_matrix/shared';
import { baneInquiryLocked } from '@auto_matrix/shared';
import { HAMMER_BRIEFING, hammerBriefingLocked } from '@auto_matrix/shared';
import { HAMMER_BEAMS, hammerRouteFrame, hammerShipPose, hammerShipPoint, hammerProjectPoint, hammerRoutePoint, hammerTunnelSection, hammerCenter, hammerHeight, hammerHalfWidth } from '@auto_matrix/shared';
import { ZION_DEPLOYMENT, zionDeploymentLocked } from '@auto_matrix/shared';
import { SENTINEL_SIGNAL } from '@auto_matrix/shared';
import { mobilRefusalPose } from '@auto_matrix/shared';
import { clubCloseness, clubRoot } from '@auto_matrix/shared';
import { trainmanChaseLocked, helGarageLocked } from '@auto_matrix/shared';
import { HEL_ELEVATOR, helElevatorFloor, helElevatorHandle } from '@auto_matrix/shared';
import { HEL_DOOR_PUSH, helDanceDoorContact } from '@auto_matrix/shared';
import { TEMPLE_DEFENSE, templeDefenseGestureLocked } from '@auto_matrix/shared';
import { primaryLocked, primaryMountPoint, primaryCameraBlocked, primaryWatchAmount } from '@auto_matrix/shared';
import { trinityRelayRoot, trinityRelaySeat, TRINITY_TERMINAL } from '@auto_matrix/shared';
import { upperDiggerLocked, upperDiggerRoot, upperDiggerShot, upperDiggerHatch } from '@auto_matrix/shared';
import { DIGGERS, diggerEye, diggerDirection, diggersLocked } from '@auto_matrix/shared';
import { dockReloadHeight, dockReloadLocked } from '@auto_matrix/shared';
import { APU_RIG, DOCK_GATE, dockGateEye, dockGateAim, dockGateShip, dockLastStandLocked, dockLastStandPose, dockGunneryView, dockGunneryAngles } from '@auto_matrix/shared';
import { hammerGunneryAngles, hammerCrewRoot, newHammerFlight, type HammerHandover } from '@auto_matrix/shared';
import { empCrankPoint } from '@auto_matrix/shared';
import { freewayPickupBike, freewayPickupRoot } from '@auto_matrix/shared';
import { truckHoodRoot, truckHoodBack } from '@auto_matrix/shared';
import { crosscutView } from '@auto_matrix/shared';
import { truthRest, truthKneel, truthSeat } from '@auto_matrix/shared';
import { METACORTEX } from '@auto_matrix/shared';
import { OFFICE_CUSTODY, officeCustodyStep } from '@auto_matrix/shared';
import { ARREST_BIKE, arrestCarPoint, arrestBikePoint, arrestMirrorShot } from '@auto_matrix/shared';
import { CATCH, catchLocked, DEUS_PACT, deusPactLocked, deusPactPose, reloadedPhaseLocked, SMITH_FINALE, smithFinaleBeat, smithFinaleLocked, smithFinalePose, smithCraterAmount, smithCraterFloor, smithOracleRestored, trilogyEpilogueLocked, neoCarryPose } from '@auto_matrix/shared';
import { reloadedCamera } from './ReloadedCamera.js';
import { pillConversationCamera } from './PillConversationCamera.js';
import * as THREE from 'three';
import { interludeAge } from '@auto_matrix/shared';
import { dockArrivalPoint, dockReunionLocked, dockReunionRoot } from '@auto_matrix/shared';
import { dockBriefingLocked } from '@auto_matrix/shared';
import { dockEvacuationLocked, shaftSealLocked, shaftSealLever, DOCK_EVACUATION, SHAFT_SEAL } from '@auto_matrix/shared';
import { spoonLessonSeat, oracleDepartureLocked, pillPose } from '@auto_matrix/shared';
import { FILM_SETS, OFFICE_CONTACT, LOBBY_ENTRY, LOBBY_FIRE_INTERVAL, RESCUE, PILL_ROOM, PILL_TIMING, MIRROR_SEAT, MIRROR_TIMING, groundHeight, playerBlocked, stepPlayer, MELEE_COMBO, COMBO_WINDOW, DOJO_COMBO_WINDOW, COMBAT_SKILLS, combatDisplace, PLAYER_WALK_SPEED, meleeReach, trainingRoot, MATRIX_ESCAPE, matrixEscapePhaseLocked, matrixEscapePose, matrixEscapeRoot, subwayCrewRoot, THE_ONE, theOnePhaseLocked, theOnePose, theOneRoot, sentinelMachinePose, type OfficePhone, type AwakeningPose, type FilmJourney, type FreewayRide, type AgentState, type PlayerInput, type Vector3, type WorldStructure, type CombatImpact, type SkillCast, type RescueLoadout } from '@auto_matrix/shared';
import { lafayetteWelcomeCamera } from './LafayetteWelcomeCamera.js';
import { ceasefireCamera, ceasefireWitnessTarget } from './CeasefireCamera.js';
import { gardenCamera } from './GardenCamera.js';
import { podThirdPersonCamera } from './PodCamera.js';
import type { MotionInput } from '../agents/CharacterMotion.js';
import { openingHotelPistolLowering, openingHotelPistolRest } from '../agents/HelPistolModel.js';
import { ZION_ENGINEERING, subwayCameraBlocked } from '@auto_matrix/shared';
import { zionMessageDisk, zionMessageHandle } from '@auto_matrix/shared';
import { BOOK_DOOR, bookDoorPalm } from '@auto_matrix/shared';
import { upperDiggerEye, upperDiggerLookBack } from '../agents/UpperDiggerPerformance.js';
import { ambushCompanyStep } from '@auto_matrix/shared';
import { AIR_RESCUE, governmentPose, airRescuePose, airRescueRoot, interrogationPose, meetingPose, meetingCarPose, meetingCarPoint, MEETING_TIMING } from '@auto_matrix/shared';
import { officeClothing } from '@auto_matrix/shared';
import { officeClipboardPoint } from '@auto_matrix/shared';
import { APARTMENT, APARTMENT_BOOK, APARTMENT_NETWORK, APARTMENT_ROOM, apartmentAtComputer, apartmentContactLocked, apartmentComputerPose, apartmentBookCrouch, CABIN, cabinSeat, computerCheckLocked, computerNetworkPull, MORNING, POD_RESCUE, podRescuePose, podBreatherPose, recoveryBodyPose, recoveryCrewPose } from '@auto_matrix/shared';
import { mirrorEntryPose } from '@auto_matrix/shared';
import { ambushCat } from '@auto_matrix/shared';
import { OPENING_HOTEL, WELLS_AFTERMATH, WELLS_CURB, openingHotelClimbed, openingHotelClimbPose, openingHotelDiveMotion, openingHotelHallTime, openingHotelPickupPose, openingHotelTraceTime, openingHotelTraceTiming, wellsAftermathDialogue, wellsAftermathPose, type OpeningHotelEncounter } from '@auto_matrix/shared';
import { OPENING_ESCAPE, OPENING_ROOF_EXIT } from '@auto_matrix/shared';
import { wetwallPose, sixthPose, bathroomFightRoot, WETWALL, WETWALL_SHAFT, type WetwallPhase } from '@auto_matrix/shared';
import { BASEMENT, TV_EXIT, basementBlocked, basementDropPose, basementDropRoot, basementDropPlayback, tvExitEmergeRoot, tvExitEmergingRole, type BasementDropPlayback } from '@auto_matrix/shared';

const HELD_INPUT_KEYS = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyZ', 'KeyG', 'ShiftLeft', 'ShiftRight',
  'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight']);
const FREEWAY_DRIVE_KEYS = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight']);

export class PlayerControls {
  id: string | null = null;
  firstPerson = false;
  dojoCounter?: number;
  redDressTraining?: TrainingPerformance;
  custodyBodies?: Vector3[];
  private inOfficeLift = false;
  private recoveryYaw: number | undefined;
  private recoveryLook?: THREE.Quaternion;
  private recoveryRoll = 0;
  private truthYaw: number | undefined;
  private keys = new Set<string>();
  private consumedOfficeClimbKeys = new Set<string>();
  private yaw = 0;
  private movementYaw = 0;
  private dockEvacuationAttempts = 0;
  private movementForward = 0;
  private movementRight = 0;
  private lastLook = -1000;
  private pitch = 0.24;
  private cableAim = false;
  private bookAim = false;
  private morningAim = false;
  private signingAim = false;
  private catchAim = false;
  private elevatorAim = false;
  private elevatorViewAction?: 'press' | 'pull';
  private doorAim = false;
  private hammerAim = false;
  private hammerPilotYaw?: number;
  private logosPilotYaw?: number;
  private deploymentAim = false;
  private discoveryAim = false;
  private logosAim = false;
  private disarmAim = false;
  private breakoutAim = false;
  private doorViewOpening = false;
  private lastStandAim = false;
  private reloadAim = false;
  private empAim = false;
  private primaryAim = false;
  private primaryViewPhase?: string;
  private podView?: { kind: string; automatic: boolean; yaw: number; pitch: number };
  private sealAim = false;
  private templeAim = false;
  private ceasefireAim = false;
  private gardenLook = { yaw: 0, pitch: 0 };
  private cablePitch?: number;
  private position: Vector3 = { x: 0, y: 1, z: 0 };
  private vy = 0;
  private planar = { x: 0, z: 0 };
  private sequence = 0;
  private lastSent = 0;
  private localJump = false;
  private networkJump = false;
  private dragging = false;
  private dragPoint?: { x: number; y: number };
  private authoritative?: AgentState;
  private enabled = true;
  private running = true;
  private facing = 0;
  private lastAttack = -1000;
  private attackCombo = 0;
  private attackYaw = 0;
  private attackQueuedUntil = 0;
  private impactAge = 10;
  private impactStrength = 0;
  private impulse?: { direction: Vector3; remaining: number; speed: number };
  private cameraReady = false;
  private cameraTarget = new THREE.Vector3();
  private cameraStep = 0;
  private welcomeShot?: ReturnType<typeof lafayetteWelcomeCamera>['name'];
  private podInterior = false;
  private bridgeCaught?: { x: number; z: number };
  readonly motion: MotionInput = { speed: 0, verticalVelocity: 0, grounded: true, turn: 0 };
  onViewChange?: (firstPerson: boolean) => void;
  onMenu?: () => void;
  onPanel?: (panel: 'inventory' | 'journal' | 'map') => void;
  onClosePanel?: () => boolean;
  onHUD?: () => void;
  structures: WorldStructure[] = [];
  targets: Vector3[] = [];
  ambushCompany: Vector3[] = [];
  firearm = false;
  weaponStyle?: RescueLoadout | 'hel_pistol';
  fireInterval = LOBBY_FIRE_INTERVAL;
  ride?: Pick<FreewayRide, 'speed'> & { mode?: 'defense' | 'sun' };
  gunner = false;
  hammerPreparation?: HammerHandover;
  openingHotel?: OpeningHotelEncounter;
  templeSpeech = false;
  architectDialogue = false;
  private openingTracePlaying = false;
  hotelAlleyGuard?: Vector3;
  climbing = false;
  performing = false;
  private phoneExit = false;
  truckRescue = false;
  private wasPerforming = false;
  private meetingYaw?: number;
  private arrestYaw?: number;
  private chairYaw?: number;
  private mirrorYaw?: number;
  mirror = 0;
  spoon?: number;
  ambushObservation?: number;
  ambushDoorway = false;
  private watchingAmbush = false;
  private ambushDoorwayCancelled = false;
  ambushAlarm?: number;
  private ambushAlarmView = false;
  private ambushAlarmCancelled = false;
  ambushCallTarget?: Vector3;
  private watchingAmbushCall = false;
  private ambushCallCancelled = false;
  private wetwallGuide?: { phase: WetwallPhase; from: number; to: number; progress: number; elapsed: number };
  private hangingWetwall = false;
  private basementDropClock?: BasementDropPlayback;
  private sixthGuide?: { source: NonNullable<MotionInput['sixth']>; elapsed: number };
  private bathroomGuide?: { source: NonNullable<MotionInput['bathroom']>; elapsed: number };
  phone?: OfficePhone;
  private firing = false;
  private lastShot = -1000;
  private readonly defaultNear: number;
  private readonly trainmanViewRay = new THREE.Raycaster();

  constructor(private canvas: HTMLCanvasElement, private camera: THREE.PerspectiveCamera,
    private send: (input: PlayerInput) => void, private action: (kind: string) => void) {
    this.defaultNear = camera.near;
    window.addEventListener('keydown', this.keyDown);
    window.addEventListener('keyup', this.keyUp);
    window.addEventListener('blur', this.blur);
    document.addEventListener('visibilitychange', this.visibility);
    document.addEventListener('mousemove', this.mouseMove);
    canvas.addEventListener('mousedown', this.mouseDown);
    window.addEventListener('mouseup', this.mouseUp);
    canvas.addEventListener('click', this.click);
  }

  private restoreMomentum(state: AgentState): void {
    const airborne = state.status === 'alive' && (state.velocity.y > 0 || state.position.y > groundHeight(state.position, state.isInMatrix, this.structures) + .1);
    this.vy = airborne ? state.velocity.y : 0;
    this.planar = airborne ? { x: state.velocity.x, z: state.velocity.z } : { x: 0, z: 0 };
  }
  possess(state: AgentState): void {
    const changedActor = this.id !== state.id;
    this.recoveryLook = undefined; this.recoveryRoll = 0;
    this.custodyBodies = undefined; this.motion.officeCustody = undefined;
    this.redDressTraining = undefined;
    this.meetingYaw = undefined; this.arrestYaw = undefined; this.welcomeShot = undefined; this.performing = false; this.phoneExit = false;
    this.openingTracePlaying = false;
    this.chairYaw = undefined;
    this.mirrorYaw = undefined; this.motion.mirrorEntry = undefined;
    this.bridgeCaught = undefined;
    this.watchingAmbush = false;
    this.ambushDoorwayCancelled = false;
    this.watchingAmbushCall = this.ambushCallCancelled = false;
    this.ambushAlarm = undefined; this.ambushAlarmView = this.ambushAlarmCancelled = false;
    this.wetwallGuide = undefined; this.hangingWetwall = false; this.sixthGuide = undefined; this.motion.sixth = undefined;
    this.bathroomGuide = undefined; this.motion.bathroom = undefined;
    this.basementDropClock = undefined;
    this.id = state.id; this.position = { ...state.position }; this.yaw = state.rotation;
    this.recoveryYaw = typeof state.currentAction?.parameters.recovery === 'number'
      ? state.currentAction.parameters.download ? state.rotation : recoveryBodyPose(state.currentAction.parameters.recovery).yaw : undefined;
    this.truthYaw = state.currentAction?.parameters.truth ? state.rotation : undefined;
    this.movementYaw = this.yaw; this.movementForward = 0; this.movementRight = 0;
    this.lastLook = -1000; this.dragging = false; this.dragPoint = undefined;
    this.facing = state.rotation; this.cameraReady = false; this.motion.attack = undefined;
    this.motion.computerCheck = undefined;
    this.cableAim = this.bookAim = this.morningAim = this.signingAim = this.catchAim = this.reloadAim = false;
    this.podView = undefined;
    if (changedActor) {
      this.pitch = .24;
      this.motion.openingAnswer = this.motion.openingHit = undefined;
    }
    else if (this.cablePitch !== undefined) this.pitch = this.cablePitch;
    this.cablePitch = undefined;
    this.lastAttack = -1000; this.attackQueuedUntil = 0; this.attackCombo = 0;
    this.dojoCounter = undefined;
    this.motion.hit = this.motion.impact = undefined; this.impactAge = 10;
    this.motion.cast = undefined; this.motion.skill = undefined; this.impulse = undefined;
    this.motion.shot = undefined;
    this.motion.diggers = undefined; this.motion.upperDigger = undefined;
    this.motion.dockGate = undefined; this.motion.dockGunnery = undefined;
    this.motion.dockReunion = undefined; this.motion.mobilReunion = undefined; this.motion.empOperator = undefined; this.motion.dockEmp = undefined; this.empAim = false;
    this.motion.dockBriefing = undefined; this.motion.freewayPickup = undefined; this.motion.freewayRide = undefined; this.motion.freewayHandoff = undefined; this.motion.truckRoad = undefined;
    this.motion.truckWeapons = undefined; this.motion.truckHood = undefined;
    this.motion.trainmanChase = undefined; this.motion.helGarage = undefined; this.motion.helElevator = undefined; this.motion.helDoorPush = undefined; this.motion.helDisarm = undefined; this.motion.helBreakout = undefined;
    this.motion.baneInquiry = undefined; this.motion.oracleLast = undefined; this.motion.oracleAbsorption = undefined;
    this.motion.hammerBriefing = undefined; this.motion.zionDeployment = undefined; this.deploymentAim = false;
    this.motion.maggieDiscovery = undefined; this.discoveryAim = false;
    this.motion.logosBane = undefined; this.logosAim = false;
    this.hammerAim = false; this.hammerPilotYaw = undefined; this.motion.hammerPilot = undefined; this.hammerPreparation = undefined;
    this.logosPilotYaw = undefined; this.motion.logosPilot = undefined;
    this.elevatorAim = false; this.elevatorViewAction = undefined; this.doorAim = false; this.doorViewOpening = false;
    this.motion.dockEvacuation = undefined; this.motion.shaftSeal = undefined; this.dockEvacuationAttempts = 0;
    this.sealAim = false; this.templeAim = false; this.ceasefireAim = false; this.primaryAim = false; this.primaryViewPhase = undefined; this.motion.primaryDemolition = undefined; this.motion.trinityRelay = undefined; this.motion.trinityTerminal = undefined; this.motion.engineering = undefined; this.motion.zionMessage = undefined; this.motion.seraphDoor = undefined; this.motion.bookDoor = undefined; this.motion.sourcePortal = undefined; this.motion.architect = undefined; this.motion.templeDefense = undefined;
    this.gardenLook = { yaw: 0, pitch: 0 };
    this.restoreMomentum(state); this.authoritative = state; this.firstPerson = false; this.enabled = true;
    // A retry can accept input before its acknowledgement reaches this client.
    if (changedActor) { this.keys.clear(); this.consumedOfficeClimbKeys.clear(); this.motion.officeLadder = undefined; }
    else for (const key of this.keys) if (!HELD_INPUT_KEYS.has(key)) this.keys.delete(key);
    this.lastSent = 0;
    this.firing = false; this.lastShot = -1000;
    this.camera.near = this.defaultNear; this.camera.fov = 57; this.camera.updateProjectionMatrix();
    this.onViewChange?.(false);
  }
  release(): void {
    this.recoveryLook = undefined; this.recoveryRoll = 0;
    this.hammerPreparation = undefined;
    this.motion.maggieDiscovery = undefined; this.discoveryAim = false;
    this.motion.logosBane = undefined; this.logosAim = false;
    this.custodyBodies = undefined; this.motion.officeCustody = undefined;
    this.redDressTraining = undefined;
    this.motion.truckWeapons = undefined; this.motion.truckHood = undefined;
    this.motion.trainmanChase = undefined; this.motion.helGarage = undefined; this.motion.helElevator = undefined; this.motion.helDoorPush = undefined; this.motion.helDisarm = undefined; this.motion.helBreakout = undefined;
    this.elevatorAim = false; this.elevatorViewAction = undefined; this.doorAim = false; this.doorViewOpening = false;
    this.id = null; this.keys.clear(); this.enabled = true; this.firing = false; this.firearm = false; this.weaponStyle = undefined; this.fireInterval = LOBBY_FIRE_INTERVAL; this.ride = undefined; this.gunner = false; this.climbing = false; this.performing = false; this.phoneExit = false; this.mirror = 0; this.spoon = undefined; this.phone = undefined; this.welcomeShot = undefined;
    this.bridgeCaught = undefined;
    this.ambushObservation = undefined; this.watchingAmbush = false;
    this.ambushDoorway = this.ambushDoorwayCancelled = false;
    this.ambushCallTarget = undefined; this.watchingAmbushCall = this.ambushCallCancelled = false;
    this.ambushAlarm = undefined; this.ambushAlarmView = this.ambushAlarmCancelled = false;
    this.wetwallGuide = undefined; this.hangingWetwall = false; this.sixthGuide = undefined; this.motion.sixth = undefined;
    this.bathroomGuide = undefined; this.motion.bathroom = undefined;
    this.basementDropClock = undefined;
    this.camera.near = this.defaultNear; this.camera.fov = 48; this.camera.updateProjectionMatrix();
    if (document.pointerLockElement === this.canvas) document.exitPointerLock();
  }
  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
    if (!enabled) { this.planar = { x: 0, z: 0 }; this.blur(); }
  }
  lockPointer(): void {
    if (!this.id) return;
    const request = this.canvas.requestPointerLock?.();
    if (request && typeof request.catch === 'function') void request.catch(() => {});
  }
  private keyDown = (event: KeyboardEvent): void => {
    if (!this.id || (event.target as HTMLElement).matches('input, textarea')) return;
    if (event.code === 'Escape' || event.code === 'Tab') {
      event.preventDefault(); this.blur();
      const closed = this.onClosePanel?.();
      if (!closed || event.code === 'Tab') this.onMenu?.();
      return;
    }
    if (!event.repeat && ['KeyB', 'KeyJ', 'KeyM'].includes(event.code)) {
      event.preventDefault(); this.onPanel?.(event.code === 'KeyB' ? 'inventory' : event.code === 'KeyJ' ? 'journal' : 'map'); return;
    }
    if (!this.enabled) return;
    if (this.ride && this.motion.hammerPilot?.flight.maneuver && ['Space', 'KeyC', 'KeyQ', 'KeyE'].includes(event.code)) {
      event.preventDefault(); this.keys.add(event.code); return;
    }
    if (HELD_INPUT_KEYS.has(event.code) || event.code === 'Space') {
      event.preventDefault();
      const held = this.keys.has(event.code);
      if (!event.repeat) this.consumedOfficeClimbKeys.delete(event.code);
      if (!this.consumedOfficeClimbKeys.has(event.code)) this.keys.add(event.code);
      if (!held && this.keys.has(event.code) && FREEWAY_DRIVE_KEYS.has(event.code)) this.movementYaw = this.yaw;
      if (!held && this.keys.has(event.code)) { this.sendFreewayDriveInput(event.code); this.sendAmbushWalkInput(event.code); }
    }
    if (!event.repeat) {
      if (event.code === 'Space') {
        this.localJump = this.motion.theOne?.phase !== 'takeoff_ready';
        this.networkJump = true;
        // A slow frame can carry Trinity past the roof edge before the next movement packet.
        if (this.running && !this.performing && this.motion.grounded && this.authoritative?.currentLocation === 'film_hotel_roofs' && this.authoritative.status === 'alive') {
          this.send(this.input(true)); this.networkJump = false; this.lastSent = performance.now();
        }
      }
      if (event.code === 'KeyE') this.action('talk');
      if (event.code === 'KeyF') this.triggerCombat('attack');
      if (event.code === 'KeyH') this.onHUD?.();
      if (event.code === 'KeyX') this.triggerCombat('dodge');
      // Like old-building walking, a skill may follow resume before its snapshot.
      // The server rejects action requests while the world is actually paused.
      if (['KeyQ', 'KeyC'].includes(event.code) && !this.motion.officeCustody
        && (this.running || this.authoritative?.currentLocation === 'film_ambush_house') && this.authoritative?.status === 'alive') {
        this.send(this.input(false)); this.action(event.code === 'KeyQ' ? 'ability' : event.code === 'KeyC' ? 'ability2' : 'dodge');
      }
      if (event.code === 'KeyT' && this.firearm) { this.firing = true; this.requestShot(); }
      if (event.code === 'KeyR') this.action(this.firearm ? 'reload' : 'travel');
      if (event.code === 'KeyG') {
        if (this.authoritative?.status === 'alive' && this.authoritative.currentAction?.parameters.airRescue) {
          this.send(this.input(false)); this.lastSent = performance.now();
        }
        this.action('interact');
      }
      if (event.code === 'Digit1') this.action('medkit');
      if (event.code === 'Digit2') this.action('emp');
      if (event.code === 'Digit3') this.action('beacon');
      if (event.code === 'Digit4') this.action('barricade');
      if (event.code === 'KeyV') {
        this.firstPerson = !this.firstPerson;
        if (this.motion.zionMessage) { this.pitch = this.firstPerson ? .5 : .18; this.cameraReady = false; }
        this.recoveryLook = undefined;
        this.podView = undefined;
        if (this.ambushCallTarget && !this.ambushCallCancelled) { this.watchingAmbushCall = false; this.cameraReady = false; }
        if (this.motion.freewayPickup) {
          const phase = this.motion.freewayPickup.phase;
          this.pitch = this.firstPerson ? ['key', 'keyhandoff'].includes(phase) ? .65 : phase === 'shooting' ? .55 : .03 : .55;
          if (this.firstPerson && phase === 'shooting') this.yaw = freewayPickupRoot(this.motion.freewayPickup, 'trinity').yaw - .8;
        }
        this.catchAim = this.firstPerson && Boolean(this.motion.catch && (['extract_ready', 'extracting', 'pulse', 'reviving', 'done'].includes(this.motion.catch.phase) || this.motion.catch.phase === 'failed' && this.motion.catch.checkpoint === 'pulse'));
        this.elevatorAim = this.firstPerson && Boolean(this.elevatorViewAction);
        this.doorAim = this.firstPerson && this.doorViewOpening;
        this.disarmAim = this.firstPerson && Boolean(this.motion.helDisarm);
        this.breakoutAim = this.firstPerson && this.motion.helBreakout?.phase === 'catching';
        this.hammerAim = this.firstPerson && Boolean(this.motion.hammerBriefing && ['planning', 'confirmation'].includes(this.motion.hammerBriefing.phase));
        this.deploymentAim = this.firstPerson && this.motion.zionDeployment?.phase === 'allocating';
        this.discoveryAim = this.firstPerson && Boolean(this.motion.maggieDiscovery);
        this.logosAim = this.firstPerson && Boolean(this.motion.logosBane);
        this.morningAim = this.firstPerson && Boolean(this.motion.morning);
        this.signingAim = this.firstPerson && this.motion.workday?.role === 'neo' && this.motion.workday.phase === 'signing';
        this.lastStandAim = this.firstPerson && dockLastStandLocked(this.motion.dockLastStand);
        this.reloadAim = this.firstPerson && dockReloadLocked(this.motion.dockReload);
        if (this.bridgeCaught) this.cameraReady = false;
        if (this.firstPerson && this.motion.mirrorBeat !== undefined) {
          if (this.motion.mirrorEntry && this.motion.mirrorBeat < MIRROR_TIMING.sit) { this.yaw = this.movementYaw = this.facing; this.pitch = .08; }
          else this.aimAtMirror();
        }
        if (this.firstPerson && this.motion.computerCheck) this.cableAim = true;
        this.empAim = this.firstPerson && Boolean(this.motion.empOperator);
        this.primaryAim = this.firstPerson && this.motion.primaryDemolition?.phase === 'mounting';
        this.primaryViewPhase = undefined;
        this.sealAim = this.firstPerson && this.motion.shaftSeal?.role === 'citizen_15';
        this.templeAim = this.firstPerson && templeDefenseGestureLocked(this.motion.templeDefense);
        this.ceasefireAim = this.firstPerson && this.motion.epilogue?.kind === 'ceasefire' && this.motion.epilogue.phase === 'retreat';
        if (this.firstPerson && this.motion.contact?.phase === 'retrieving' && this.motion.contact.propMotion === 'minidisc') this.bookAim = true;
        else if (this.firstPerson && this.authoritative?.currentLocation === 'neo_apartment'
          && Math.hypot(this.position.x - APARTMENT_ROOM.center.x - APARTMENT_NETWORK.screenApproach.x, this.position.z - APARTMENT_ROOM.center.z - APARTMENT_NETWORK.screenApproach.z) < .75) {
          const x = APARTMENT_ROOM.center.x + APARTMENT_NETWORK.screen.x - this.position.x;
          const z = APARTMENT_ROOM.center.z + APARTMENT_NETWORK.screen.z - this.position.z;
          this.yaw = this.movementYaw = Math.atan2(x, z);
          this.pitch = Math.atan2(this.position.y + 2.99 - APARTMENT_NETWORK.screen.y, Math.hypot(x, z));
        }
        if (this.firstPerson && this.motion.meeting && ['scanning', 'located', 'removing', 'discarding'].includes(this.motion.meeting.phase)) this.aimAtMeetingScanner();
        if (this.firstPerson && this.motion.crosscut && (this.motion.crosscut.phase === 'phone' || this.motion.crosscut.phase === 'neo_exit')) this.aimAtHardline();
        if (this.firstPerson && this.motion.officeCustody?.street) { this.yaw = this.movementYaw = this.facing; this.pitch = .12; }
        if (this.firstPerson && this.climbing && this.authoritative?.currentLocation === 'film_office_ledge') {
          this.yaw = -.55; this.pitch = .55;
        }
        this.onViewChange?.(this.firstPerson);
      }
    }
  };
  private sendFreewayDriveInput(code: string): void {
    if (!FREEWAY_DRIVE_KEYS.has(code) || !this.id || !this.enabled || !this.running
      || !this.motion.freewayRide && this.motion.freewayPickup?.phase !== 'merging') return;
    this.send(this.input(false)); this.lastSent = performance.now();
  }
  private sendAmbushWalkInput(code: string): void {
    if (!HELD_INPUT_KEYS.has(code) || code === 'KeyG' || !this.id || !this.enabled
      || this.authoritative?.currentLocation !== 'film_ambush_house' || this.performing || this.ride || this.climbing) return;
    // A resumed server can accept walking before its running snapshot is rendered.
    this.send(this.input(false)); this.lastSent = performance.now();
  }
  private keyUp = (event: KeyboardEvent): void => {
    const released = this.keys.delete(event.code);
    this.consumedOfficeClimbKeys.delete(event.code);
    if (event.code === 'KeyT') this.firing = false;
    if (released) { this.sendFreewayDriveInput(event.code); this.sendAmbushWalkInput(event.code); }
    // A held interaction must stop even when the next render frame takes a long time.
    if (event.code === 'KeyG' && released && this.id && this.enabled && (this.running || this.authoritative?.currentAction?.parameters.airRescue)) this.send(this.input(false));
  };
  private blur = (): void => { this.keys.clear(); this.firing = false; this.dragging = false; this.dragPoint = undefined; this.localJump = false; this.networkJump = false; this.attackQueuedUntil = 0; if (this.id) this.send(this.input(false)); };
  private visibility = (): void => { if (document.hidden) this.blur(); };
  private mouseDown = (event: MouseEvent): void => {
    if (!this.id || !this.enabled) return;
    if (event.button === 2) { this.dragging = true; this.dragPoint = undefined; }
    if (event.button === 0 && document.pointerLockElement !== this.canvas) {
      this.dragging = true; this.dragPoint = { x: event.clientX, y: event.clientY };
    }
    if (event.button === 0 && document.pointerLockElement === this.canvas) {
      if (this.firearm) { this.firing = true; this.requestShot(); } else this.requestAttack();
    }
  };
  private mouseUp = (): void => {
    this.firing = false;
    if (this.dragging) this.lastLook = performance.now();
    this.dragging = false; this.dragPoint = undefined;
  };
  private mouseMove = (event: MouseEvent): void => {
    if (!this.id || !this.enabled || (document.pointerLockElement !== this.canvas && !this.dragging)) return;
    const movementX = this.dragPoint ? event.clientX - this.dragPoint.x : event.movementX;
    const movementY = this.dragPoint ? event.clientY - this.dragPoint.y : event.movementY;
    if ((movementX || movementY) && this.podView) this.podView.automatic = false;
    if ((movementX || movementY) && this.watchingAmbush && this.ambushDoorway) this.ambushDoorwayCancelled = true;
    if (movementX || movementY) this.leaveAmbushCallView();
    if (!this.firstPerson && this.motion.epilogue?.kind === 'dawn' && trilogyEpilogueLocked(this.motion.epilogue)) {
      this.gardenLook.yaw = THREE.MathUtils.clamp(this.gardenLook.yaw - movementX * .0028, -.72, .72);
      this.gardenLook.pitch = THREE.MathUtils.clamp(this.gardenLook.pitch + movementY * .002, -.12, .4);
      if (this.dragPoint) this.dragPoint = { x: event.clientX, y: event.clientY };
      this.lastLook = performance.now(); return;
    }
    const turn = -movementX * 0.0028;
    this.yaw += turn;
    if (!this.dragging || this.dragPoint) this.movementYaw += turn;
    if (this.dragPoint) this.dragPoint = { x: event.clientX, y: event.clientY };
    const recline = this.firstPerson && this.motion.truth && truthRest(this.motion.truth) ? Math.PI / 2
      : this.firstPerson && this.motion.recovery !== undefined && !this.motion.download ? Math.PI / 2 * (1 - recoveryBodyPose(this.motion.recovery).sit)
      : this.firstPerson && this.motion.deusPact ? DEUS_PACT.reclineAngle * .82 * deusPactPose(this.motion.deusPact).seated : 0;
    const podEye = this.firstPerson && (this.motion.performance === 'float' || this.motion.performance === 'lift');
    const podHead = this.firstPerson && this.motion.performance === 'pod' && this.authoritative?.currentLocation === 'film_power_plant_pods';
    const medicalHead = this.firstPerson && this.id === 'neo' && this.authoritative?.currentLocation === 'film_neb_deck'
      && (this.motion.performance === 'recover' || this.motion.cabin?.kind === 'wake');
    const supportedHead = podHead || medicalHead;
    const podElevation = podEye ? 1.42 * (1 - podRescuePose(this.motion.podRescue ?? 0).board) : 0;
    const hammerGunner = this.motion.hammerPilot?.role === 'ghost' && this.motion.hammerPilot.flight.gunnery;
    this.pitch = THREE.MathUtils.clamp(this.pitch + movementY * 0.002, supportedHead ? -1.45 : podEye ? podElevation - 1.48 : hammerGunner ? -.65 : this.motion.epilogue?.kind === 'ceasefire' && this.motion.epilogue.phase === 'retreat' ? -1.3 : this.motion.dockGunnery ? -.85 : this.motion.diggers ? -.65 : this.motion.dockGate ? -1.35 : this.motion.mirrorBeat !== undefined ? -.9 : -.4, medicalHead ? 1.85 : podHead ? 1.45 : podEye ? podElevation + 1.1 : this.firstPerson && this.motion.performance === 'fall' ? 2.6 : this.motion.dockGunnery ? .4 : this.motion.diggers ? .5 : this.motion.dockGate ? 1.35 : this.motion.catch ? 1.55 : this.motion.computerCheck || this.motion.primaryDemolition?.phase === 'mounting' ? 1.5 : 1.1 + recline);
    this.ceasefireAim = this.reloadAim = false;
    if (this.motion.dockGunnery) Object.assign(this, dockGunneryAngles(this.yaw, this.pitch));
    if (hammerGunner) Object.assign(this, hammerGunneryAngles(this.yaw, this.pitch));
    this.lastLook = performance.now();
  };
  private click = (): void => { if (this.id && this.enabled && document.pointerLockElement !== this.canvas) this.lockPointer(); };

  private leaveAmbushCallView(): void {
    if (!this.ambushCallTarget || this.ambushCallCancelled) return;
    if (this.watchingAmbushCall) {
      const forward = this.camera.getWorldDirection(new THREE.Vector3());
      this.yaw = this.movementYaw = Math.atan2(forward.x, forward.z);
      this.pitch = Math.asin(THREE.MathUtils.clamp(-forward.y, -1, 1));
    }
    this.ambushCallCancelled = true;
  }

  private aimAtMirror(): void {
    const center = FILM_SETS.film_lafayette.center;
    const x = center.x + PILL_ROOM.mirror.x + .5 - this.position.x;
    const z = center.z + PILL_ROOM.mirror.z - this.position.z;
    const eye = this.position.y + 2.99 - THREE.MathUtils.smoothstep(this.motion.mirrorBeat ?? 0, .65, MIRROR_TIMING.sit) * .9;
    this.yaw = this.movementYaw = Math.atan2(x, z);
    this.pitch = -Math.atan2(center.y + (this.motion.mirrorEntry ? 2.5 : 2.1) - eye, Math.hypot(x, z));
  }

  private aimAtHardline(): void {
    const center = FILM_SETS.film_tv_repair.center;
    const x = center.x + TV_EXIT.phone.x + .26 - this.position.x, z = center.z + TV_EXIT.phone.z + .28 - this.position.z;
    this.yaw = this.movementYaw = Math.atan2(x, z);
    this.pitch = THREE.MathUtils.clamp(Math.atan2(this.position.y + 2.99 - (center.y - 1 + TV_EXIT.phone.y + .2), Math.hypot(x, z)), -.4, 1.1);
  }

  private aimAtMeetingScanner(): void {
    const car = meetingCarPose(this.motion.meeting); const pose = meetingPose(this.motion.meeting!);
    const center = FILM_SETS.film_adams_bridge.center;
    const tool = new THREE.Vector3(-.6, 1.82, 1.05).lerp(new THREE.Vector3(1.02, 2.15, 1.38), pose.probe)
      .lerp(new THREE.Vector3(-2.45, 3, .3), pose.discard);
    const target = meetingCarPoint(car, tool.x, tool.z);
    const eye = this.meetingEye(this.motion.meeting!);
    const x = center.x + target.x - eye.x; const z = center.z + target.z - eye.z;
    this.yaw = this.movementYaw = Math.atan2(x, z);
    this.pitch = THREE.MathUtils.clamp(-Math.atan2(center.y - 1 + tool.y + .75 - eye.y, Math.hypot(x, z)), -.4, 1.1);
  }

  private meetingEye(gesture: NonNullable<MotionInput['meeting']>): THREE.Vector3 {
    const pose = meetingPose(gesture);
    const blend = gesture.phase === 'scanning' && !gesture.bugged
      ? THREE.MathUtils.smoothstep(gesture.elapsed, MEETING_TIMING.scanning - 2, MEETING_TIMING.scanning)
      : gesture.phase === 'discarding' ? pose.discard
        : ['scanning', 'located', 'removing'].includes(gesture.phase) ? 0 : 1;
    return new THREE.Vector3(-1.05 * blend, 2.74 - pose.duck * .43, .4 - 1.2 * blend)
      .applyEuler(new THREE.Euler(0, meetingCarPose(gesture).yaw, 0))
      .add(new THREE.Vector3(this.position.x, this.position.y, this.position.z));
  }

  triggerCombat(kind: 'attack' | 'dodge', guided = false, guidedCombo?: number): boolean {
    if (this.motion.officeCustody) return false;
    if (kind === 'attack') return this.requestAttack(guided, guidedCombo);
    if (!this.running || !this.enabled || this.authoritative?.status !== 'alive') return false;
    this.send(this.input(false)); this.action('dodge');
    return true;
  }

  private requestAttack(guided = false, guidedCombo?: number): boolean {
    if (this.motion.officeCustody) return false;
    guidedCombo ??= this.dojoCounter; guided ||= this.dojoCounter !== undefined;
    const chainShot = this.motion.freewayPickup?.phase === 'mounted' && this.motion.freewayPickup.chain;
    const garage = this.motion.helGarage;
    const garageCounter = garage && !garage.paused && !garage.unavailable && (garage.phase === 'counter' || garage.phase === 'combo');
    const smithCounter = this.motion.smithFinale?.role === 'neo' && this.motion.smithFinale.phase.endsWith('_counter');
    if (chainShot || garageCounter || smithCounter || this.motion.truckHood || this.motion.bathroom || this.motion.sourcePortal?.phase === 'cover'
      || this.motion.reloaded?.phase === 'falling' || this.motion.catch?.phase === 'pulse' || this.motion.dockReload?.phase === 'jammed') {
      if (!this.running || !this.enabled || this.authoritative?.status !== 'alive') return false;
      this.send(this.input(false)); this.action('attack'); return true;
    }
    if (this.ride || this.climbing || !guided && (this.performing || this.spoon !== undefined)) return false;
    if (!this.running || !this.enabled || this.authoritative?.status !== 'alive' || !guided && (this.impulse || performance.now() - (this.motion.hit ?? -1000) < 220)) return false;
    const now = performance.now(); const elapsed = (now - this.lastAttack) / 1000;
    if (elapsed < MELEE_COMBO[this.attackCombo].duration) {
      if (MELEE_COMBO[this.attackCombo].duration - elapsed < .18) this.attackQueuedUntil = now + 200;
      return false;
    }
    this.attackCombo = guidedCombo === undefined ? elapsed < (guided ? DOJO_COMBO_WINDOW : COMBO_WINDOW) ? (this.attackCombo + 1) % 3 : 0
      : Math.max(0, Math.min(2, Math.floor(guidedCombo)));
    const target = !this.firstPerson && this.authoritative ? this.targets.filter(position => meleeReach(this.position,
      guided ? Math.atan2(position.x - this.position.x, position.z - this.position.z) : this.yaw,
      position, MELEE_COMBO[this.attackCombo].reach, this.authoritative!.isInMatrix, this.structures))
      .sort((a, b) => Math.hypot(a.x - this.position.x, a.z - this.position.z) - Math.hypot(b.x - this.position.x, b.z - this.position.z))[0] : undefined;
    this.attackYaw = target ? Math.atan2(target.x - this.position.x, target.z - this.position.z) : this.yaw;
    this.lastAttack = now; this.attackQueuedUntil = 0; this.motion.attack = now; this.motion.combo = this.attackCombo;
    this.send(this.input(false)); this.action('attack');
    return true;
  }

  private requestShot(): void {
    if (this.motion.officeCustody || !this.firearm || !this.enabled || !this.running || this.authoritative?.status !== 'alive' || performance.now() - this.lastShot < this.fireInterval * 1000) return;
    this.lastShot = performance.now(); this.send(this.input(false)); this.action('shoot');
  }

  impact(hit: CombatImpact): void {
    if (hit.source !== this.id && hit.target !== this.id) return;
    this.impactAge = 0; this.impactStrength = hit.combo === 2 ? .10 : .055;
    if (hit.target === this.id) { this.motion.hit = performance.now(); this.attackQueuedUntil = 0; this.impulse = undefined; }
    else this.motion.impact = performance.now();
    if (hit.shot && hit.source === this.id) this.motion.shot = performance.now();
  }

  skill(cast: SkillCast): void {
    if (cast.source !== this.id) return;
    this.motion.cast = performance.now(); this.motion.skill = cast.skill; this.attackQueuedUntil = 0;
    if (cast.skill === 'dodge' || cast.skill === 'scorpion_dash') {
      this.planar = { x: 0, z: 0 };
      this.impulse = { direction: cast.direction, remaining: COMBAT_SKILLS[cast.skill].duration, speed: cast.skill === 'dodge' ? 16 : 20 };
    }
    if (['scorpion_dash', 'crushing_palm', 'viral_overwrite'].includes(cast.skill)) {
      this.attackYaw = Math.atan2(cast.direction.x, cast.direction.z);
      this.motion.attack = performance.now(); this.motion.combo = cast.skill === 'scorpion_dash' ? 2 : 1;
    }
  }

  private input(jump: boolean): PlayerInput {
    const forward = Number(this.keys.has('KeyW') || this.keys.has('ArrowUp')) - Number(this.keys.has('KeyS') || this.keys.has('ArrowDown'));
    const right = Number(this.keys.has('KeyD') || this.keys.has('ArrowRight')) - Number(this.keys.has('KeyA') || this.keys.has('ArrowLeft'));
    // Keep a held direction stable in world space while either camera follows a turn.
    // A new direction uses the current view; mouse steering still turns both.
    if (forward !== this.movementForward || right !== this.movementRight) this.movementYaw = this.yaw;
    this.movementForward = forward; this.movementRight = right;
    const officeClimb = this.authoritative?.currentLocation === 'film_office_ledge' && (this.climbing || this.motion.officeLadder !== undefined);
    // Both mountain cameras look south, including after a side-facing saved flight or retry.
    const mountainFlight = ['takeoff', 'flying', 'arrived'].includes(this.motion.mountainFlight?.phase ?? '');
    let x = officeClimb ? 0 : mountainFlight ? right : Math.sin(this.movementYaw) * forward - Math.cos(this.movementYaw) * right;
    let z = officeClimb ? 0 : mountainFlight ? -forward : Math.cos(this.movementYaw) * forward + Math.sin(this.movementYaw) * right;
    const length = Math.hypot(x, z);
    if (length > 1) { x /= length; z /= length; }
    const attacking = (performance.now() - this.lastAttack) / 1000 < MELEE_COMBO[this.attackCombo].duration;
    const carrying = this.motion.dockEvacuation?.phase === 'carrying';
    return { x, z, yaw: attacking ? this.attackYaw : this.yaw, location: this.authoritative?.currentLocation, pitch: this.pitch, sprint: !carrying && !this.motion.officeCustody && (this.keys.has('ShiftLeft') || this.keys.has('ShiftRight')), crouch: !carrying && !this.motion.officeCustody && this.keys.has('KeyZ'), jump: !officeClimb && !carrying && !this.motion.officeCustody && jump,
      firstPerson: this.firstPerson,
      drive: this.ride || this.motion.truckHood || this.motion.freewayHandoff || this.motion.freewayPickup && ['mounted', 'launching', 'merging'].includes(this.motion.freewayPickup.phase) ? { throttle: this.enabled ? Math.max(0, forward) : 0, steer: this.enabled ? right : 0, brake: forward < 0 || !this.enabled,
        ...(this.motion.hammerPilot?.flight.maneuver ? { lift: this.enabled ? Number(this.keys.has('Space')) - Number(this.keys.has('KeyC')) : 0,
          roll: this.enabled ? Number(this.keys.has('KeyQ')) - Number(this.keys.has('KeyE')) : 0 } : {}) } : undefined,
      climb: (this.climbing || upperDiggerLocked(this.motion.upperDigger) || dockReloadLocked(this.motion.dockReload) || this.motion.tvExit?.phase === 'emerging') && this.enabled ? forward : 0, focus: this.enabled && (this.running || Boolean(this.authoritative?.status === 'alive' && this.authoritative.currentAction?.parameters.airRescue)) && this.keys.has('KeyG'), sequence: ++this.sequence };
  }

  update(delta: number, state: AgentState, group: THREE.Group, running: boolean, phoneExit = false, wellsElapsed?: number, wellsCurbside?: true): void {
    if (!this.id) return;
    const sixth = state.currentAction?.parameters.sixth as MotionInput['sixth'];
    if (this.motion.sixth && !sixth) this.performing = false;
    if (sixth && !this.motion.sixth) { this.yaw = this.movementYaw = sixth.role === 'neo' ? 0 : state.rotation; this.pitch = .08; this.cameraReady = false; }
    if (sixth) {
      this.performing = true;
      if (this.sixthGuide?.source !== sixth) this.sixthGuide = { source: sixth, elapsed: sixth.elapsed };
      const guide = this.sixthGuide!;
      if (running && !sixth.paused && !['ready', 'failed', 'done', 'firing'].includes(sixth.phase)) guide.elapsed = Math.min(sixth.elapsed + .5, guide.elapsed + delta);
      this.motion.sixth = { ...sixth, elapsed: guide.elapsed };
    } else { this.motion.sixth = undefined; this.sixthGuide = undefined; }
    const mirrorStarting = this.motion.mirrorBeat === undefined && state.currentAction?.parameters.mirrorBeat !== undefined;
    const mirrorSitting = state.currentAction?.parameters.mirrorEntry && (state.currentAction.parameters.mirrorBeat as number) >= MIRROR_TIMING.sit && (this.motion.mirrorBeat ?? 0) < MIRROR_TIMING.sit;
    const redPillEnded = this.motion.pills?.choice === 'red' && !state.currentAction?.parameters.pills && state.currentLocation === 'film_lafayette';
    if (this.phoneExit && !phoneExit) this.performing = false;
    this.phoneExit = phoneExit;
    this.running = running;
    const escapeGesture = state.currentAction?.parameters.matrixEscape as MotionInput['matrixEscape'];
    const escapeCinematic = matrixEscapePhaseLocked(escapeGesture);
    const reloadedGesture = state.currentAction?.parameters.reloaded as MotionInput['reloaded'];
    const reloadedCinematic = reloadedPhaseLocked(reloadedGesture);
    const catchGesture = state.currentAction?.parameters.catch as MotionInput['catch'];
    const catchCinematic = catchLocked(catchGesture);
    const signalGesture = state.currentAction?.parameters.signal as MotionInput['signal'];
    if (this.motion.signal && !signalGesture) this.performing = false;
    this.motion.signal = signalGesture;
    const mobilRefusal = state.currentAction?.parameters.mobilRefusal as MotionInput['mobilRefusal'];
    if (this.motion.mobilRefusal && !mobilRefusal) this.performing = false;
    if (mobilRefusal) this.performing = true;
    this.motion.mobilRefusal = mobilRefusal;
    const mobilReunion = state.currentAction?.parameters.mobilReunion as MotionInput['mobilReunion'];
    if (this.motion.mobilReunion?.reunion.phase === 'embracing' && mobilReunion?.reunion.phase !== 'embracing') { this.performing = false; this.cameraReady = false; }
    if (mobilReunion?.reunion.phase === 'embracing') {
      if (this.motion.mobilReunion?.reunion.phase !== 'embracing') { this.yaw = this.movementYaw = state.rotation; this.pitch = .12; this.cameraReady = false; }
      this.performing = true;
    }
    this.motion.mobilReunion = mobilReunion;
    const inquiry = state.currentAction?.parameters.baneInquiry as MotionInput['baneInquiry'];
    if (this.motion.baneInquiry && !inquiry) { this.performing = false; this.cameraReady = false; }
    if (inquiry) {
      if (!this.motion.baneInquiry) { this.yaw = this.movementYaw = state.rotation; this.pitch = .10; this.cameraReady = false; }
      this.performing = true; this.localJump = this.networkJump = false; this.impulse = undefined;
      this.motion.attack = undefined; this.attackQueuedUntil = 0;
    }
    this.motion.baneInquiry = inquiry;
    const hammerGesture = state.currentAction?.parameters.hammerBriefing as MotionInput['hammerBriefing'];
    if (this.motion.hammerBriefing && !hammerGesture) { this.performing = false; this.cameraReady = false; }
    if (hammerGesture) {
      if (!this.motion.hammerBriefing) {
        this.yaw = this.movementYaw = state.rotation; this.pitch = .10; this.cameraReady = false;
        this.hammerAim = this.firstPerson && ['planning', 'confirmation'].includes(hammerGesture.phase);
      }
      this.performing = true; this.localJump = this.networkJump = false; this.impulse = undefined;
      this.motion.attack = undefined; this.attackQueuedUntil = 0;
    }
    this.motion.hammerBriefing = hammerGesture;
    const logosGesture = state.currentAction?.parameters.logosBane as MotionInput['logosBane'];
    if (this.motion.logosBane && !logosGesture) { this.performing = false; this.cameraReady = false; }
    if (logosGesture) {
      if (!this.motion.logosBane || logosBaneBeat(this.motion.logosBane.encounter) !== logosBaneBeat(logosGesture.encounter)) {
        this.yaw = this.movementYaw = state.rotation; this.pitch = .1; this.cameraReady = false; this.logosAim = this.firstPerson;
      }
      this.performing = logosBaneLocked(logosGesture.encounter);
      this.localJump = this.networkJump = false; this.impulse = undefined; this.motion.attack = undefined; this.attackQueuedUntil = 0;
    }
    this.motion.logosBane = logosGesture;
    const discoveryGesture = state.currentAction?.parameters.maggieDiscovery as MotionInput['maggieDiscovery'];
    if (this.motion.maggieDiscovery && !discoveryGesture) { this.performing = false; this.cameraReady = false; }
    if (discoveryGesture) {
      if (!this.motion.maggieDiscovery || this.motion.maggieDiscovery.phase !== discoveryGesture.phase) {
        this.yaw = this.movementYaw = state.rotation; this.pitch = ['covering', 'checking'].includes(discoveryGesture.phase) ? .55 : .1; this.cameraReady = false;
        this.discoveryAim = this.firstPerson;
      }
      this.performing = true; this.localJump = this.networkJump = false; this.impulse = undefined;
      this.motion.attack = undefined; this.attackQueuedUntil = 0;
    }
    this.motion.maggieDiscovery = discoveryGesture;
    const deploymentGesture = state.currentAction?.parameters.zionDeployment as MotionInput['zionDeployment'];
    if (this.motion.zionDeployment && !deploymentGesture) { this.performing = false; this.cameraReady = false; }
    if (deploymentGesture) {
      if (!this.motion.zionDeployment) {
        this.yaw = this.movementYaw = state.rotation; this.pitch = .1; this.cameraReady = false;
        this.deploymentAim = this.firstPerson && deploymentGesture.phase === 'allocating';
      }
      this.performing = true; this.localJump = this.networkJump = false; this.impulse = undefined;
      this.motion.attack = undefined; this.attackQueuedUntil = 0;
    }
    this.motion.zionDeployment = deploymentGesture;
    const oracleLast = state.currentAction?.parameters.oracleLast as MotionInput['oracleLast'];
    if (oracleLastLocked(this.motion.oracleLast) && !oracleLastLocked(oracleLast)) { this.performing = false; this.cameraReady = false; }
    if (oracleLastLocked(oracleLast)) {
      if (!oracleLastLocked(this.motion.oracleLast)) { this.yaw = this.movementYaw = state.rotation; this.pitch = .12; this.cameraReady = false; }
      this.performing = true; this.motion.attack = undefined; this.attackQueuedUntil = 0;
      this.localJump = this.networkJump = false; this.impulse = undefined;
    }
    this.motion.oracleLast = oracleLast;
    const absorption = state.currentAction?.parameters.oracleAbsorption as MotionInput['oracleAbsorption'];
    if (this.motion.oracleAbsorption && !absorption) { this.performing = false; this.cameraReady = false; }
    if (absorption) {
      if (!this.motion.oracleAbsorption) { this.yaw = this.movementYaw = state.rotation; this.pitch = .10; this.cameraReady = false; }
      this.performing = true; this.localJump = this.networkJump = false; this.impulse = undefined;
      this.motion.attack = undefined; this.attackQueuedUntil = 0;
    }
    this.motion.oracleAbsorption = absorption;
    const oneGesture = state.currentAction?.parameters.theOne as MotionInput['theOne'];
    const oneCinematic = theOnePhaseLocked(oneGesture) || Boolean(oneGesture?.kind === 'flight' && oneGesture.phase === 'done');
    if (this.motion.crossing !== undefined && state.currentLocation === 'film_office_ledge' && state.currentAction?.parameters.crossing === undefined) this.performing = false;
    if (this.motion.pills && !state.currentAction?.parameters.pills) this.performing = false;
    if (state.currentAction?.parameters.pills) this.performing = true;
    if (this.motion.interrogation && !state.currentAction?.parameters.interrogation) this.performing = false;
    if (state.currentAction?.parameters.interrogation) this.performing = true;
    if (this.motion.meeting && !state.currentAction?.parameters.meeting) this.performing = false;
    if (state.currentAction?.parameters.meeting) this.performing = true;
    if (this.motion.welcome && !state.currentAction?.parameters.welcome) this.performing = false;
    if (state.currentAction?.parameters.welcome) this.performing = true;
    if (this.motion.knock !== undefined && state.currentAction?.parameters.knock === undefined) this.performing = false;
    if (state.currentAction?.parameters.knock !== undefined) this.performing = true;
    if (this.motion.truth && !state.currentAction?.parameters.truth) this.performing = false;
    if (state.currentAction?.parameters.truth) this.performing = true;
    if (this.motion.construct && !state.currentAction?.parameters.construct) this.performing = false;
    if (state.currentAction?.parameters.construct) this.performing = (state.currentAction.parameters.construct as MotionInput['construct'])?.phase !== 'approach';
    if (this.motion.reveal && !state.currentAction?.parameters.reveal) this.performing = false;
    if (state.currentAction?.parameters.reveal) this.performing = true;
    if (this.motion.training && !state.currentAction?.parameters.training) this.performing = false;
    if (this.motion.download && !state.currentAction?.parameters.download) this.performing = false;
    if (state.currentAction?.parameters.download) this.performing = true;
    if (state.currentAction?.parameters.training) this.performing = true;
    if (this.motion.workday && !state.currentAction?.parameters.workday) this.performing = false;
    if (state.currentAction?.parameters.workday) this.performing = true;
    if (this.motion.officeCustody && !state.currentAction?.parameters.officeCustody) this.performing = false;
    const custody = state.currentAction?.parameters.officeCustody as MotionInput['officeCustody'];
    if (custody) this.performing = custody.locked ?? (custody.phase === 'securing' || Boolean(custody.paused));
    if (this.motion.contact && !state.currentAction?.parameters.contact) this.performing = false;
    if (state.currentAction?.parameters.contact) this.performing = apartmentContactLocked(state.currentAction.parameters.contact as MotionInput['contact']);
    const computerCheck = state.currentAction?.parameters.computerCheck as MotionInput['computerCheck'];
    const computerStarting = Boolean(computerCheck && !this.motion.computerCheck);
    if (this.motion.computerCheck && !computerCheckLocked(computerCheck)) {
      this.performing = false;
      if (this.cablePitch !== undefined) this.pitch = this.cablePitch;
      this.cablePitch = undefined;
    }
    if (computerCheckLocked(computerCheck)) {
      this.performing = true; this.motion.attack = undefined; this.attackQueuedUntil = 0;
      this.localJump = this.networkJump = false; this.impulse = undefined;
    }
    if (this.motion.wakeCall && !state.currentAction?.parameters.wakeCall) this.performing = false;
    if (state.currentAction?.parameters.wakeCall) this.performing = true;
    if (this.motion.club && !state.currentAction?.parameters.club) this.performing = false;
    if (state.currentAction?.parameters.club) this.performing = true;
    if (this.motion.sentinel && !state.currentAction?.parameters.sentinel) this.performing = false;
    if (state.currentAction?.parameters.sentinel) this.performing = true;
    if (this.motion.interlude && !state.currentAction?.parameters.interlude) this.performing = false;
    if (state.currentAction?.parameters.interlude) this.performing = true;
    if (this.motion.oracleVisit && !state.currentAction?.parameters.oracleVisit) this.performing = false;
    if (state.currentAction?.parameters.oracleVisit) this.performing = true;
    const departure = state.currentAction?.parameters.oracleDeparture as MotionInput['oracleDeparture'];
    const departureCinematic = oracleDepartureLocked(departure);
    if (this.motion.oracleDeparture && !departureCinematic) this.performing = false;
    if (departureCinematic) this.performing = true;
    if (this.motion.spoonLesson && !state.currentAction?.parameters.spoonLesson) this.performing = false;
    if (state.currentAction?.parameters.spoonLesson) this.performing = true;
    if (this.motion.betrayal && !state.currentAction?.parameters.betrayal) this.performing = false;
    if (this.motion.wetwall && !state.currentAction?.parameters.wetwall) this.performing = false;
    if (state.currentAction?.parameters.wetwall) this.performing = (state.currentAction.parameters.wetwall as NonNullable<MotionInput['wetwall']>).phase !== 'sealed';
    if (state.currentAction?.parameters.betrayal) this.performing = true;
    if (this.motion.rescue && !state.currentAction?.parameters.rescue) this.performing = false;
    if (state.currentAction?.parameters.rescue) this.performing = true;
    if (this.motion.government && !state.currentAction?.parameters.government) this.performing = false;
    if (state.currentAction?.parameters.government) this.performing = true;
    if (this.motion.airRescue && !state.currentAction?.parameters.airRescue) this.performing = false;
    if (state.currentAction?.parameters.airRescue) this.performing = true;
    if (this.motion.matrixEscape && !escapeCinematic) this.performing = false;
    if (escapeCinematic) this.performing = true;
    if (this.motion.theOne && !oneCinematic) this.performing = false;
    if (oneCinematic) this.performing = true;
    if (this.motion.reloaded && !reloadedCinematic) this.performing = false;
    if (reloadedCinematic) this.performing = true;
    if (this.motion.catch && !catchCinematic) this.performing = false;
    if (catchCinematic) this.performing = true;
    if (signalGesture) this.performing = true;
    if (this.motion.burly && !state.currentAction?.parameters.burly) this.performing = false;
    if (['approaching', 'grapple', 'flight'].includes((state.currentAction?.parameters.burly as MotionInput['burly'] | undefined)?.phase ?? '')) this.performing = true;
    if (this.motion.mountainFlight && !state.currentAction?.parameters.mountainFlight) this.performing = false;
    if (['takeoff', 'flying', 'arrived'].includes((state.currentAction?.parameters.mountainFlight as MotionInput['mountainFlight'] | undefined)?.phase ?? '')) this.performing = true;
    if (this.motion.truckPassenger && !state.currentAction?.parameters.truckPassenger) this.performing = false;
    if (state.currentAction?.parameters.truckPassenger) this.performing = true;
    if (this.motion.persephone && !state.currentAction?.parameters.persephone) this.performing = false;
    if (state.currentAction?.parameters.persephone) this.performing = true;
    const farewell = state.currentAction?.parameters.farewell as MotionInput['farewell'];
    const relay = state.currentAction?.parameters.trinityRelay as MotionInput['trinityRelay'];
    if (this.motion.trinityRelay && !relay) this.performing = false;
    if (relay) this.performing = true;
    this.motion.trinityRelay = relay;
    const portal = state.currentAction?.parameters.sourcePortal as MotionInput['sourcePortal'];
    if (this.motion.sourcePortal && !portal) this.performing = false;
    if (portal && portal.phase !== this.motion.sourcePortal?.phase) { this.yaw = this.movementYaw = state.rotation; this.pitch = ['listening', 'offering', 'key_ready', 'taking'].includes(portal.phase) ? .75 : .16; this.cameraReady = false; }
    this.motion.sourcePortal = portal;
    const architect = state.currentAction?.parameters.architect as MotionInput['architect'];
    if (this.motion.architect && !architect) this.performing = false;
    if (architect && !this.motion.architect) { this.yaw = this.movementYaw = state.rotation; this.pitch = .14; this.cameraReady = false; }
    this.motion.architect = architect;
    if (architect) { this.performing = true; this.motion.attack = undefined; this.attackQueuedUntil = 0; }
    if (portal) { this.performing = sourcePortalLocked(portal); this.motion.attack = undefined; this.attackQueuedUntil = 0; }
    const terminal = state.currentAction?.parameters.trinityTerminal as MotionInput['trinityTerminal'];
    if (this.motion.trinityTerminal && !terminal) this.performing = false;
    if (terminal && !this.motion.trinityTerminal) { this.yaw = this.movementYaw = state.rotation; this.pitch = .38; this.cameraReady = false; }
    this.motion.trinityTerminal = terminal;
    if (terminal) { this.performing = true; this.motion.attack = undefined; this.attackQueuedUntil = 0; }
    const primary = state.currentAction?.parameters.primaryDemolition as MotionInput['primaryDemolition'];
    if (this.motion.primaryDemolition && !primaryLocked(primary)) this.performing = false;
    if (primaryLocked(primary) && !primaryLocked(this.motion.primaryDemolition)) {
      this.yaw = this.movementYaw = state.rotation; this.pitch = .12; this.cameraReady = false;
      this.primaryAim = this.firstPerson && primary?.phase === 'mounting';
    }
    this.motion.primaryDemolition = primary;
    if (primaryLocked(primary)) { this.performing = true; this.motion.attack = undefined; this.attackQueuedUntil = 0; }
    if (this.motion.farewell && (!farewell || farewell.phase === 'ready')) this.performing = false;
    if (farewell && farewell.phase !== 'ready') this.performing = true;
    const deusPact = state.currentAction?.parameters.deusPact as MotionInput['deusPact'];
    if (this.motion.deusPact && !deusPactLocked(deusPact)) this.performing = false;
    if (deusPactLocked(deusPact) && !deusPactLocked(this.motion.deusPact)) {
      this.yaw = this.movementYaw = state.rotation; this.pitch = .24; this.cameraReady = false;
    }
    if (deusPactLocked(deusPact)) this.performing = true;
    const smithFinale = state.currentAction?.parameters.smithFinale as MotionInput['smithFinale'];
    if (this.motion.smithFinale && !smithFinaleLocked(smithFinale)) this.performing = false;
    if (smithFinaleLocked(smithFinale) && !smithFinaleLocked(this.motion.smithFinale)) {
      this.yaw = this.movementYaw = state.rotation; this.pitch = .24; this.cameraReady = false;
    }
    if (smithFinaleLocked(smithFinale)) this.performing = true;
    const upperDigger = state.currentAction?.parameters.upperDigger as MotionInput['upperDigger'];
    const dockGunnery = state.currentAction?.parameters.dockGunnery as MotionInput['dockGunnery'];
    if (dockGunnery && !this.motion.dockGunnery) {
      this.yaw = this.movementYaw = dockGunnery.yaw; this.pitch = dockGunnery.pitch; this.cameraReady = false;
    }
    this.motion.dockGunnery = dockGunnery;
    this.motion.apuDriving = state.currentAction?.parameters.apuDriving === true;
    if (this.motion.upperDigger && !upperDiggerLocked(upperDigger)) this.performing = false;
    if (upperDiggerLocked(upperDigger)) {
      this.performing = true;
      if (upperDigger?.phase !== this.motion.upperDigger?.phase) { this.yaw = this.movementYaw = state.rotation; this.pitch = .2; this.cameraReady = false; }
      else if (this.motion.upperDigger) {
        const turn = state.rotation - upperDiggerRoot(this.motion.upperDigger, 'zee').yaw;
        const rotation = Math.atan2(Math.sin(turn), Math.cos(turn)); this.yaw += rotation; this.movementYaw += rotation;
      }
    }
    this.motion.upperDigger = upperDigger;
    const diggers = state.currentAction?.parameters.diggers as MotionInput['diggers'];
    if (diggers && diggersLocked(diggers) && (!diggersLocked(this.motion.diggers) || diggers.station !== this.motion.diggers?.station || diggers.phase === 'aiming' && this.motion.diggers?.phase !== 'aiming')) { this.yaw = this.movementYaw = diggers.yaw; this.pitch = diggers.pitch; this.cameraReady = false; }
    if (this.motion.diggers && !diggersLocked(diggers)) this.performing = false;
    if (diggersLocked(diggers)) this.performing = true;
    this.motion.diggers = diggers;
    const dockReload = state.currentAction?.parameters.dockReload as MotionInput['dockReload'];
    const gate = state.currentAction?.parameters.dockGate as MotionInput['dockGate'];
    if (gate && (!this.motion.dockGate || ['ready', 'braced'].includes(gate.phase) && this.motion.dockGate.phase !== gate.phase || gate.phase === 'aiming' && this.motion.dockGate.phase === 'braced')) { this.yaw = this.movementYaw = gate.yaw; this.pitch = gate.pitch; this.cameraReady = false; }
    this.motion.dockGate = gate;
    const emp = state.currentAction?.parameters.dockEmp as number | undefined;
    if (this.motion.dockEmp !== undefined && emp === undefined) { this.performing = false; this.cameraReady = false; }
    if (emp !== undefined) {
      if (this.motion.dockEmp === undefined) { this.yaw = this.movementYaw = state.rotation; this.pitch = .24; this.cameraReady = false; }
      this.performing = true;
    }
    this.motion.dockEmp = emp;
    const operator = state.currentAction?.parameters.empOperator as MotionInput['empOperator'];
    if (this.motion.empOperator && !operator) { this.performing = false; this.cameraReady = false; }
    if (operator) {
      if (!this.motion.empOperator || this.motion.empOperator.phase !== operator.phase) this.cameraReady = false;
      if (!this.motion.empOperator) { this.yaw = this.movementYaw = state.rotation; this.pitch = .24; }
      this.performing = true;
    }
    this.motion.empOperator = operator;
    const reunion = state.currentAction?.parameters.dockReunion as MotionInput['dockReunion'];
    if (this.motion.dockReunion && !dockReunionLocked(reunion)) {
      this.performing = false;
      if (dockReunionLocked(this.motion.dockReunion) || !reunion) this.cameraReady = false;
    }
    if (dockReunionLocked(reunion)) {
      if (!this.motion.dockReunion) { this.yaw = this.movementYaw = state.rotation; this.pitch = .18; }
      if (this.motion.dockReunion?.phase !== reunion!.phase) this.cameraReady = false;
      this.performing = true;
    }
    this.motion.dockReunion = reunion;
    const evacuation = state.currentAction?.parameters.dockEvacuation as MotionInput['dockEvacuation'];
    const seal = state.currentAction?.parameters.shaftSeal as MotionInput['shaftSeal'];
    if (this.motion.dockEvacuation && !dockEvacuationLocked(evacuation) || this.motion.shaftSeal && !shaftSealLocked(seal)) this.performing = false;
    if (evacuation && evacuation.attempts > this.dockEvacuationAttempts) { this.yaw = this.movementYaw = Math.PI; this.pitch = .1; this.cameraReady = false; }
    this.dockEvacuationAttempts = evacuation?.attempts ?? 0;
    if (dockEvacuationLocked(evacuation) || shaftSealLocked(seal)) {
      if (!dockEvacuationLocked(this.motion.dockEvacuation) && !shaftSealLocked(this.motion.shaftSeal)) { this.yaw = this.movementYaw = state.rotation; this.pitch = .1; this.cameraReady = false; this.sealAim = this.firstPerson && seal?.role === 'citizen_15'; }
      if (this.motion.dockEvacuation?.phase !== evacuation?.phase || this.motion.shaftSeal?.phase !== seal?.phase) this.cameraReady = false;
      this.performing = true;
    }
    this.motion.dockEvacuation = evacuation; this.motion.shaftSeal = seal;
    const briefing = state.currentAction?.parameters.dockBriefing as MotionInput['dockBriefing'];
    if (this.motion.dockBriefing && !dockBriefingLocked(briefing)) {
      this.performing = false;
      if (dockBriefingLocked(this.motion.dockBriefing) || !briefing) this.cameraReady = false;
    }
    if (dockBriefingLocked(briefing)) {
      if (!this.motion.dockBriefing) { this.yaw = this.movementYaw = state.rotation; this.pitch = .1; }
      if (this.motion.dockBriefing?.phase !== briefing!.phase) this.cameraReady = false;
      this.performing = true;
    }
    this.motion.dockBriefing = briefing;
    const temple = state.currentAction?.parameters.templeDefense as MotionInput['templeDefense'];
    if (this.motion.templeDefense && !templeDefenseGestureLocked(temple)) this.performing = false;
    if (templeDefenseGestureLocked(temple)) {
      if (!templeDefenseGestureLocked(this.motion.templeDefense)) { this.yaw = this.movementYaw = state.rotation; this.pitch = .15; }
      if (this.motion.templeDefense?.phase !== temple!.phase || this.motion.templeDefense?.mount !== temple!.mount) { this.cameraReady = false; this.templeAim = this.firstPerson; }
      this.performing = true;
    }
    this.motion.templeDefense = temple;
    const lastStand = state.currentAction?.parameters.dockLastStand as MotionInput['dockLastStand'];
    if (this.motion.dockLastStand && !dockLastStandLocked(lastStand)) this.performing = false;
    if (dockLastStandLocked(lastStand)) {
      if (!dockLastStandLocked(this.motion.dockLastStand) || this.motion.dockLastStand?.phase !== lastStand?.phase && lastStand?.phase === 'kneeling') {
        this.yaw = this.movementYaw = state.rotation; this.pitch = lastStand?.phase === 'attack' ? -.3 : .55; this.cameraReady = false;
        this.lastStandAim = true;
      }
      this.performing = true;
    }
    if (this.motion.dockReload && !dockReloadLocked(dockReload)) this.performing = false;
    if (dockReloadLocked(dockReload)) {
      if (!dockReloadLocked(this.motion.dockReload)) { this.yaw = this.movementYaw = state.rotation; this.pitch = .26; this.cameraReady = false; this.reloadAim = true; }
      this.performing = true;
    }
    const epilogue = state.currentAction?.parameters.epilogue as MotionInput['epilogue'];
    if (this.motion.epilogue && !trilogyEpilogueLocked(epilogue)) this.performing = false;
    if (trilogyEpilogueLocked(epilogue) && (!trilogyEpilogueLocked(this.motion.epilogue)
      || epilogue?.kind === 'dawn' && epilogue.phase === 'architect' && this.motion.epilogue?.phase === 'sitting')) {
      this.yaw = this.movementYaw = state.rotation; this.pitch = .06; this.cameraReady = false;
      this.ceasefireAim = this.firstPerson && epilogue?.kind === 'ceasefire' && epilogue.phase === 'retreat';
    }
    if (trilogyEpilogueLocked(epilogue)) this.performing = true;
    if (this.motion.lobbyEntry && !state.currentAction?.parameters.lobbyEntry) this.performing = false;
    if ((state.currentAction?.parameters.lobbyEntry as MotionInput['lobbyEntry'])?.phase === 'checkpoint') this.performing = true;
    if (phoneExit) this.performing = true;
    const bridgeCaught = state.currentAction?.parameters.bridgeCaught as { x: number; z: number } | undefined;
    const bridgeCaptureStarting = Boolean(bridgeCaught && !this.bridgeCaught);
    const bridgeCaptureReleased = Boolean(this.bridgeCaught && !bridgeCaught);
    if (bridgeCaptureStarting) { this.keys.clear(); this.movementForward = this.movementRight = 0; }
    if (bridgeCaptureReleased) this.performing = false;
    if (bridgeCaught) this.performing = true;
    this.bridgeCaught = bridgeCaught;
    const inOfficeLift = Boolean(state.currentAction?.parameters.metacortexLift);
    if (this.inOfficeLift && !inOfficeLift) this.performing = false;
    if (inOfficeLift) this.performing = true;
    this.inOfficeLift = inOfficeLift;
    let basement = state.currentAction?.parameters.basement as MotionInput['basement'];
    if (basement?.drop !== undefined && basement.start) {
      this.basementDropClock = basementDropPlayback(this.basementDropClock, basement.drop, delta, running && !basement.paused);
      basement = { ...basement, drop: this.basementDropClock.age, landing: basementDropPose(this.basementDropClock.age).landing };
    } else this.basementDropClock = undefined;
    const dropRoot = basement?.drop !== undefined && basement.start ? basementDropRoot(basement.role, basement.start, basement.drop) : undefined;
    const tvExit = state.currentAction?.parameters.tvExit as MotionInput['tvExit'];
    const hardlineStarting = Boolean(state.currentAction?.parameters.crosscut && tvExit?.phase === 'pickup' && this.motion.tvExit?.phase !== 'pickup');
    if (this.motion.basement && !basement || this.motion.tvExit && !tvExit) this.performing = false;
    if (basement) this.performing = Boolean(basement.paused || ['ready', 'descending', 'landing', 'draining', 'tunnel', 'done', 'failed'].includes(basement.phase));
    if (tvExit) this.performing = Boolean('paused' in tvExit && tvExit.paused || ['emerging', 'pickup', 'line_dead', 'calling'].includes(tvExit.phase));
    if (Boolean(this.motion.basement?.crawling) !== Boolean(basement?.crawling)) this.cameraReady = false;
    this.motion.basement = basement; this.motion.tvExit = tvExit;
    this.motion.crosscut = state.currentAction?.parameters.crosscut as MotionInput['crosscut'];
    if (this.motion.crosscut) this.performing = !['phone', 'trinity_ready', 'neo_ready'].includes(this.motion.crosscut.phase) || this.motion.crosscut.phase === 'phone' && Boolean(tvExit);
    const pickup = state.currentAction?.parameters.freewayPickup as MotionInput['freewayPickup'];
    if (this.motion.freewayPickup && !pickup) { this.performing = false; this.cameraReady = false; }
    if (pickup) {
      if (!this.motion.freewayPickup || this.motion.freewayPickup.attempts !== pickup.attempts) { this.yaw = this.movementYaw = state.rotation; this.pitch = this.firstPerson ? .03 : .55; this.cameraReady = false; }
      else if (this.motion.freewayPickup.attempts === pickup.attempts) {
        const turn = freewayPickupRoot(pickup, 'trinity').yaw - freewayPickupRoot(this.motion.freewayPickup, 'trinity').yaw;
        const change = Math.atan2(Math.sin(turn), Math.cos(turn)); this.yaw += change; this.movementYaw += change;
      }
      this.performing = true;
    }
    this.motion.freewayPickup = pickup;
    const handoff = state.currentAction?.parameters.freewayHandoff as MotionInput['freewayHandoff'];
    if (handoff) {
      if (!this.motion.freewayHandoff) { this.yaw = this.movementYaw = state.rotation; this.cameraReady = false; }
      else if (handoff.attempt === this.motion.freewayHandoff.attempt) {
        const before = this.motion.freewayHandoff.bike, after = handoff.bike;
        const previous = Math.PI - Math.atan2(before.lateral, Math.max(1, before.speed));
        const current = Math.PI - Math.atan2(after.lateral, Math.max(1, after.speed));
        const turn = Math.atan2(Math.sin(current - previous), Math.cos(current - previous)); this.yaw += turn; this.movementYaw += turn;
      }
      this.performing = true;
    }
    else if (this.motion.freewayHandoff) { this.performing = false; this.cameraReady = false; }
    this.motion.freewayHandoff = handoff;
    const truckRoad = state.currentAction?.parameters.truckRoad as MotionInput['truckRoad'];
    if (this.motion.truckRoad && !truckRoad) { this.performing = Boolean(state.currentAction?.parameters.truckPassenger); this.cameraReady = false; }
    if (truckRoad && !this.motion.truckRoad) { this.yaw = this.movementYaw = state.rotation; this.cameraReady = false; }
    this.motion.truckRoad = truckRoad;
    this.motion.truckWeapons = state.currentAction?.parameters.truckWeapons as MotionInput['truckWeapons'];
    const hood = state.currentAction?.parameters.truckHood as MotionInput['truckHood'];
    if (hood && !this.motion.truckHood) { this.yaw = this.movementYaw = state.rotation; this.cameraReady = false; }
    else if (hood && this.motion.truckHood && hood.attempt === this.motion.truckHood.attempt) {
      const turn = truckHoodRoot(hood, hood.role).yaw - truckHoodRoot(this.motion.truckHood, this.motion.truckHood.role).yaw;
      const change = Math.atan2(Math.sin(turn), Math.cos(turn)); this.yaw += change; this.movementYaw += change;
    }
    this.motion.truckHood = hood;
    if (truckRoad) this.performing = truckRoad.phase !== 'ready' || Boolean(truckRoad.paused || truckRoad.unavailable || state.currentAction?.parameters.truckPassenger)
      || Boolean(this.motion.truckHood && this.motion.truckHood.phase !== 'done') || Boolean(this.motion.truckWeapons && !['gun', 'blade', 'unarmed'].includes(this.motion.truckWeapons.phase));
    this.motion.freewayRide = state.currentAction?.parameters.freewayRide as MotionInput['freewayRide'];
    const trainman = state.currentAction?.parameters.trainmanChase as MotionInput['trainmanChase'];
    if (this.motion.trainmanChase && !trainman) this.performing = false;
    if (trainman) {
      if (trainman.phase === 'vaulting' && this.motion.trainmanChase?.phase !== 'vaulting') {
        this.yaw = this.movementYaw = this.facing = state.rotation; this.cameraReady = false;
      }
      this.performing = trainmanChaseLocked(trainman);
    }
    this.motion.trainmanChase = trainman;
    const garage = state.currentAction?.parameters.helGarage as MotionInput['helGarage'];
    if (this.motion.helGarage && !garage) this.performing = false;
    if (garage) this.performing = helGarageLocked(garage);
    this.motion.helGarage = garage;
    const elevator = state.currentAction?.parameters.helElevator;
    if (this.motion.helElevator && !elevator) this.performing = false;
    this.motion.helElevator = typeof elevator === 'object' ? elevator as MotionInput['helElevator'] : undefined;
    const elevatorGesture = this.motion.helElevator;
    const elevatorAction = elevatorGesture?.role !== 'trinity' ? undefined
      : elevatorGesture.phase === 'descending' && elevatorGesture.elapsed < HEL_ELEVATOR.press ? 'press'
        : elevatorGesture.phase === 'opening' && elevatorGesture.gateElapsed < .58 ? 'pull' : undefined;
    if (elevatorAction !== this.elevatorViewAction) { this.elevatorAim = this.firstPerson && Boolean(elevatorAction); this.elevatorViewAction = elevatorAction; }
    if (elevator !== undefined) this.performing = true;
    const door = state.currentAction?.parameters.helDoorPush as MotionInput['helDoorPush'];
    if (this.motion.helDoorPush && !door) this.performing = false;
    this.motion.helDoorPush = door;
    const doorContact = Boolean(door && door.elapsed >= HEL_DOOR_PUSH.approach && door.elapsed < HEL_DOOR_PUSH.approach + HEL_DOOR_PUSH.reach + HEL_DOOR_PUSH.push + HEL_DOOR_PUSH.release);
    if (doorContact !== this.doorViewOpening) { this.doorAim = this.firstPerson && doorContact; this.doorViewOpening = doorContact; }
    if (door) this.performing = true;
    const disarm = state.currentAction?.parameters.helDisarm as MotionInput['helDisarm'];
    if (!this.motion.helDisarm && disarm && this.firstPerson) this.disarmAim = true;
    if (!disarm) this.disarmAim = false;
    if (this.motion.helDisarm && !disarm) this.performing = false;
    this.motion.helDisarm = disarm;
    if (disarm) this.performing = true;
    const breakout = state.currentAction?.parameters.helBreakout as MotionInput['helBreakout'];
    if (breakout?.phase === 'catching' && this.motion.helBreakout?.phase !== 'catching' && this.firstPerson) this.breakoutAim = true;
    if (!breakout) this.breakoutAim = false;
    if (this.motion.helBreakout && !breakout) this.performing = false;
    this.motion.helBreakout = breakout;
    if (breakout) this.performing = breakout.phase === 'catching' || breakout.elapsed < .95;
    const logosPilot = typeof state.currentAction?.parameters.logosPilot === 'object'
      ? state.currentAction.parameters.logosPilot as MotionInput['logosPilot'] : undefined;
    if (logosPilot) this.performing = true;
    const engineering = state.currentAction?.parameters.engineering as MotionInput['engineering'];
    if (this.motion.engineering && !engineering) { this.performing = false; this.cameraReady = false; }
    if (engineering) {
      if (!this.motion.engineering) { this.pitch = .36; this.cameraReady = false; }
      this.performing = true;
      if (engineering.elapsed < ZION_ENGINEERING.approachSeconds) this.yaw = this.movementYaw = state.rotation;
    }
    this.motion.engineering = engineering;
    const zionMessage = state.currentAction?.parameters.zionMessage as MotionInput['zionMessage'];
    if (this.motion.zionMessage && !zionMessage) { this.performing = false; this.cameraReady = false; }
    if (zionMessage) {
      if (this.motion.zionMessage?.phase !== zionMessage.phase) { this.pitch = this.firstPerson ? .5 : .18; this.cameraReady = false; this.yaw = this.movementYaw = state.rotation; }
      this.performing = true;
      if (zionMessage.phase === 'approaching' || zionMessage.phase === 'receiveApproach') this.yaw = this.movementYaw = state.rotation;
    }
    this.motion.zionMessage = zionMessage;
    const bookDoor = state.currentAction?.parameters.bookDoor as MotionInput['bookDoor'];
    if (this.motion.bookDoor && !bookDoor) { this.performing = false; this.cameraReady = false; }
    if (bookDoor) {
      if (!this.motion.bookDoor) { this.yaw = this.movementYaw = state.rotation; this.pitch = .18; this.cameraReady = false; }
      this.performing = true; if (bookDoor.phase === 'approaching') this.yaw = this.movementYaw = state.rotation;
    }
    this.motion.bookDoor = bookDoor;
    const seraphDoor = state.currentAction?.parameters.seraphDoor as MotionInput['seraphDoor'];
    if (this.motion.seraphDoor && !seraphDoor) { this.performing = false; this.cameraReady = false; }
    if (seraphDoor) {
      if (this.motion.seraphDoor?.phase !== seraphDoor.phase) { this.pitch = this.firstPerson ? .16 : .18; this.cameraReady = false; this.yaw = this.movementYaw = state.rotation; }
      this.performing = true;
      if (seraphDoor.phase === 'approaching') this.yaw = this.movementYaw = state.rotation;
    }
    this.motion.seraphDoor = seraphDoor;
    if (this.wasPerforming && !this.performing && !(this.firstPerson && this.motion.download?.role === 'neo' && ['greeting', 'waking'].includes(this.motion.download.phase))) this.yaw = this.movementYaw = this.facing;
    if (redPillEnded) this.yaw = this.movementYaw = this.facing = state.rotation;
    if (bridgeCaptureStarting) this.yaw = this.movementYaw = Math.atan2(bridgeCaught!.x - state.position.x, bridgeCaught!.z - state.position.z);
    this.wasPerforming = this.performing;
    this.motion.armed = !gate && (this.firearm || state.currentAction?.parameters.armed === true);
    this.motion.seated = state.currentAction?.parameters.seated === true;
    this.motion.floorSeated = state.currentAction?.parameters.floorSeated === true;
    this.motion.weaponStyle = state.currentAction?.parameters.weaponStyle as MotionInput['weaponStyle'] ?? (this.firearm ? this.weaponStyle : undefined);
    const pausedEscape = !running && escapeGesture && state.currentAction?.type === 'idle';
    const pausedPlayerAction = !running && state.currentAction?.parameters.player === true
      && state.currentAction.parameters.resolved === true && ['idle', 'move_to'].includes(state.currentAction.type);
    this.motion.crouching = farewell?.role === 'neo' || !custody && (pausedEscape || pausedPlayerAction
      ? state.currentAction?.parameters.crouching === true : this.enabled && !this.performing && this.keys.has('KeyZ'));
    this.motion.riding = Boolean(this.ride || this.gunner);
    if (logosPilot && this.logosPilotYaw === undefined) { this.yaw = this.movementYaw = state.rotation; this.pitch = .08; this.cameraReady = false; }
    if (logosPilot && this.logosPilotYaw !== undefined) {
      const turn = Math.atan2(Math.sin(state.rotation - this.logosPilotYaw), Math.cos(state.rotation - this.logosPilotYaw));
      this.yaw += turn; this.movementYaw += turn;
    }
    if (logosPilot) { this.motion.armed = false; this.performing = true; }
    else if (this.motion.logosPilot) { this.performing = false; this.cameraReady = false; }
    this.motion.logosPilot = logosPilot; this.logosPilotYaw = logosPilot ? state.rotation : undefined;
    const hammerPilot = state.currentAction?.parameters.hammerPilot as MotionInput['hammerPilot'];
    const hammerGunner = hammerPilot?.role === 'ghost' ? hammerPilot.flight.gunnery : undefined;
    if (hammerGunner) {
      if (this.motion.hammerPilot?.role !== 'ghost' || !this.motion.hammerPilot.flight.gunnery) {
        this.yaw = this.movementYaw = hammerGunner.yaw; this.pitch = hammerGunner.pitch; this.cameraReady = false;
      }
      this.motion.armed = false;
    }
    if (hammerPilot && !hammerGunner && this.hammerPilotYaw === undefined) { this.yaw = this.movementYaw = state.rotation; this.pitch = .08; this.cameraReady = false; }
    if (hammerPilot && !hammerGunner && this.hammerPilotYaw !== undefined) {
      const turn = Math.atan2(Math.sin(state.rotation - this.hammerPilotYaw), Math.cos(state.rotation - this.hammerPilotYaw));
      this.yaw += turn; this.movementYaw += turn;
    }
    this.motion.hammerPilot = hammerPilot; this.hammerPilotYaw = hammerPilot ? state.rotation : undefined;
    this.motion.performance = this.performing ? state.currentAction?.parameters.filmPose as AwakeningPose : undefined;
    this.motion.mirrorBeat = state.currentAction?.parameters.mirrorBeat as number | undefined;
    this.motion.mirrorEntry = state.currentAction?.parameters.mirrorEntry as MotionInput['mirrorEntry'];
    const mirrorYaw = this.motion.mirrorEntry ? state.rotation : undefined;
    if (mirrorYaw !== undefined && this.mirrorYaw !== undefined && this.firstPerson) {
      const turn = Math.atan2(Math.sin(mirrorYaw - this.mirrorYaw), Math.cos(mirrorYaw - this.mirrorYaw));
      this.yaw += turn; this.movementYaw += turn;
    }
    this.mirrorYaw = mirrorYaw;
    this.motion.helDanceDoor = state.currentAction?.parameters.helDanceDoor as number | undefined;
    if (this.motion.download?.role === 'neo' && ['greeting', 'waking'].includes(this.motion.download.phase)
      && !state.currentAction?.parameters.download && this.recoveryYaw !== undefined) {
      const yaw = downloadRoot({ phase: 'waking', elapsed: DOWNLOAD_SETUP_SECONDS.waking, progress: 0 }, 'neo').yaw;
      const turn = Math.atan2(Math.sin(yaw - this.recoveryYaw), Math.cos(yaw - this.recoveryYaw));
      this.yaw += turn; this.movementYaw += turn; this.facing = yaw; this.cameraReady = false;
    }
    const download = state.currentAction?.parameters.download as MotionInput['download'];
    if (this.firstPerson && this.truthYaw !== undefined && this.motion.truth?.role === 'neo' && truthRest(this.motion.truth)
      && download?.role === 'neo' && ['greeting', 'waking'].includes(download.phase)) {
      // The bedside uses world angles; waking uses the posed head's frame.
      // Retain the rendered gaze until that new frame is available below.
      this.recoveryLook = this.camera.quaternion.clone();
    }
    this.motion.recovery = state.currentAction?.parameters.recovery as number | undefined;
    this.motion.cabin = state.currentAction?.parameters.cabin as MotionInput['cabin'];
    this.motion.download = download;
    if (this.motion.recovery !== undefined) {
      const yaw = this.motion.download ? state.rotation : recoveryBodyPose(this.motion.recovery).yaw;
      if (this.recoveryYaw !== undefined) { this.yaw += yaw - this.recoveryYaw; this.movementYaw += yaw - this.recoveryYaw; }
      this.recoveryYaw = yaw;
    } else this.recoveryYaw = undefined;
    this.motion.reveal = state.currentAction?.parameters.reveal as MotionInput['reveal'];
    this.motion.truth = state.currentAction?.parameters.truth as MotionInput['truth'];
    if (this.motion.truth) {
      if (this.truthYaw !== undefined) {
        const turn = Math.atan2(Math.sin(state.rotation - this.truthYaw), Math.cos(state.rotation - this.truthYaw));
        this.yaw += turn; this.movementYaw += turn;
      }
      this.truthYaw = state.rotation;
    } else this.truthYaw = undefined;
    this.motion.construct = state.currentAction?.parameters.construct as MotionInput['construct'];
    this.motion.training = state.currentAction?.parameters.training as MotionInput['training'];
    const signingStarting = this.motion.workday?.phase !== 'signing';
    this.motion.workday = state.currentAction?.parameters.workday as MotionInput['workday'];
    if (signingStarting && this.firstPerson && this.motion.workday?.role === 'neo' && this.motion.workday.phase === 'signing') this.signingAim = true;
    const floorBookStarting = this.motion.contact?.phase !== 'retrieving' && (state.currentAction?.parameters.contact as MotionInput['contact'])?.phase === 'retrieving';
    this.motion.contact = state.currentAction?.parameters.contact as MotionInput['contact'];
    if (floorBookStarting && this.firstPerson && this.motion.contact?.propMotion === 'minidisc') this.bookAim = true;
    const chairYaw = this.motion.contact?.chairMotion && apartmentAtComputer(this.motion.contact.phase) ? state.rotation : undefined;
    if (chairYaw !== undefined && this.chairYaw !== undefined && this.firstPerson) {
      const turn = Math.atan2(Math.sin(chairYaw - this.chairYaw), Math.cos(chairYaw - this.chairYaw));
      this.yaw += turn; this.movementYaw += turn;
    }
    this.chairYaw = chairYaw;
    this.motion.computerCheck = computerCheck;
    this.motion.wakeCall = state.currentAction?.parameters.wakeCall as MotionInput['wakeCall'];
    this.motion.morning = state.currentAction?.parameters.morning as MotionInput['morning'];
    this.motion.club = state.currentAction?.parameters.club as MotionInput['club'];
    this.motion.sentinel = state.currentAction?.parameters.sentinel as MotionInput['sentinel'];
    this.motion.interlude = state.currentAction?.parameters.interlude as MotionInput['interlude'];
    this.motion.oracleVisit = state.currentAction?.parameters.oracleVisit as MotionInput['oracleVisit'];
    this.motion.oracleDeparture = departure;
    this.motion.spoonLesson = state.currentAction?.parameters.spoonLesson as MotionInput['spoonLesson'];
    const wall = state.currentAction?.parameters.wetwall as MotionInput['wetwall'];
    if (wall) {
      const guide = this.wetwallGuide;
      if (!guide || guide.phase !== wall.phase || Math.abs(wall.progress - guide.progress) > 5)
        this.wetwallGuide = { phase: wall.phase, from: wall.progress, to: wall.progress, progress: wall.progress, elapsed: .5 };
      else if (guide.to !== wall.progress) this.wetwallGuide = { ...guide, from: guide.progress, to: wall.progress, elapsed: 0 };
      const track = this.wetwallGuide!;
      if (running) track.elapsed = Math.min(.5, track.elapsed + delta);
      track.progress = THREE.MathUtils.lerp(track.from, track.to, track.elapsed / .5);
      const pose = wetwallPose(wall.start, wall.role, track.progress, wall.phase, wall.elapsed, wall.fallY, wall.continued);
      this.motion.wetwall = { ...wall, progress: track.progress, hanging: pose.hanging };
    } else { this.motion.wetwall = undefined; this.wetwallGuide = undefined; }
    this.motion.betrayal = state.currentAction?.parameters.betrayal as MotionInput['betrayal'];
    const bathroom = state.currentAction?.parameters.bathroom as MotionInput['bathroom'];
    if (bathroom) {
      if (!this.motion.bathroom) { this.yaw = this.movementYaw = state.rotation; this.pitch = ['ready', 'pinning', 'failed'].includes(bathroom.phase) || bathroom.phase === 'breakout' && bathroom.elapsed < 1.4 ? .65 : .12; this.cameraReady = false; }
      if (this.bathroomGuide?.source !== bathroom) this.bathroomGuide = { source: bathroom, elapsed: bathroom.elapsed };
      if (running && !bathroom.paused && !['ready', 'failed', 'done', 'pinning', 'capture_ready'].includes(bathroom.phase))
        this.bathroomGuide.elapsed = Math.min(bathroom.elapsed + .5, this.bathroomGuide.elapsed + delta);
      if (bathroom.phase === 'faceoff' && this.motion.bathroom?.phase === 'breakout') { this.yaw = this.movementYaw = state.rotation; this.pitch = .12; }
      this.motion.bathroom = { ...bathroom, elapsed: this.bathroomGuide.elapsed };
    } else { this.motion.bathroom = undefined; this.bathroomGuide = undefined; }
    this.motion.rescue = state.currentAction?.parameters.rescue as MotionInput['rescue'];
    this.motion.government = state.currentAction?.parameters.government as MotionInput['government'];
    this.motion.airRescue = state.currentAction?.parameters.airRescue as MotionInput['airRescue'];
    this.motion.matrixEscape = escapeGesture;
    this.motion.theOne = oneGesture;
    this.motion.reloaded = reloadedGesture;
    this.motion.catch = catchGesture;
    const openingTrace = openingHotelTraceTime(this.openingHotel, state);
    const wasHotelBreach = this.motion.hotel303?.phase === 'surrender';
    this.motion.hotel303 = state.currentAction?.parameters.hotel303 as MotionInput['hotel303'];
    const hotelBreach = this.motion.hotel303?.phase === 'surrender';
    if (wasHotelBreach && !hotelBreach && !this.firstPerson && this.openingHotel?.phase === 'combat') {
      this.yaw = this.movementYaw = state.rotation; this.pitch = .1; this.cameraReady = false;
    }
    const hotelPickup = this.motion.hotel303?.phase === 'pickup' ? openingHotelPickupPose(this.motion.hotel303) : undefined;
    if (hotelPickup) {
      this.yaw = this.movementYaw = state.rotation;
      this.localJump = this.networkJump = false; this.impulse = undefined;
    }
    const hotelCall = this.motion.hotel303?.phase === 'answer';
    const hotelDive = this.openingHotel?.phase === 'dive' && this.motion.hotel303?.phase === 'dive' ? openingHotelDiveMotion(this.motion.hotel303.elapsed) : undefined;
    const hotelClimb = state.currentLocation === 'film_heart_hotel' ? openingHotelClimbed(this.openingHotel, state) : undefined;
    this.motion.hotelClimb = hotelClimb;
    const roofExit = state.currentAction?.parameters.roofExit as MotionInput['roofExit'];
    const stairwellExit = roofExit?.stairwell ? roofExit : undefined;
    if (this.motion.roofExit && !roofExit) this.performing = false;
    this.motion.roofExit = roofExit;
    if (roofExit) this.performing = true;
    const openingAnswer = state.currentAction?.parameters.openingAnswer as MotionInput['openingAnswer'];
    const openingHit = state.currentAction?.parameters.openingHit as MotionInput['openingHit'];
    if ((this.motion.openingAnswer || this.motion.openingHit) && !(openingAnswer || openingHit)) this.performing = false;
    this.motion.openingAnswer = openingAnswer;
    this.motion.openingHit = openingHit;
    if (openingAnswer || openingHit) this.performing = true;
    this.motion.burly = state.currentAction?.parameters.burly as MotionInput['burly'];
    this.motion.chateauWeapon = state.currentAction?.parameters.chateauWeapon as MotionInput['chateauWeapon'];
    this.motion.mountainFlight = state.currentAction?.parameters.mountainFlight as MotionInput['mountainFlight'];
    this.motion.truckPassenger = state.currentAction?.parameters.truckPassenger as boolean | undefined;
    this.motion.truckFlight = state.currentAction?.parameters.truckFlight as boolean | undefined;
    this.motion.truckRescue = state.currentAction?.parameters.truckRescue as MotionInput['truckRescue'];
    this.motion.persephone = state.currentAction?.parameters.persephone as MotionInput['persephone'];
    this.motion.farewell = farewell;
    this.motion.deusPact = deusPact;
    this.motion.smithFinale = smithFinale;
    this.motion.epilogue = epilogue;
    this.motion.dockReload = dockReload;
    this.motion.dockLastStand = lastStand;
    this.motion.lobbyEntry = state.currentAction?.parameters.lobbyEntry as MotionInput['lobbyEntry'];
    this.motion.aimPitch = this.firearm || hotelPickup || state.currentAction?.parameters.armed === true ? this.pitch : undefined;
    this.motion.mirror = this.mirror;
    this.motion.podRescue = state.currentAction?.parameters.podRescue as number | undefined;
    this.motion.spoon = this.spoon;
    this.motion.phone = this.phone;
    this.motion.officeCustody = custody;
    const arrestYaw = custody?.street && custody.street.phase !== 'approaching' ? state.rotation : undefined;
    if (arrestYaw !== undefined && this.arrestYaw !== undefined && this.firstPerson) {
      const turn = Math.atan2(Math.sin(arrestYaw - this.arrestYaw), Math.cos(arrestYaw - this.arrestYaw));
      this.yaw += turn; this.movementYaw += turn;
    }
    this.arrestYaw = arrestYaw;
    this.motion.window = this.performing ? state.currentAction?.parameters.window as number | undefined : undefined;
    this.motion.crossing = this.performing ? state.currentAction?.parameters.crossing as number | undefined : undefined;
    if (this.motion.crossing !== undefined && !this.firstPerson) this.yaw = this.movementYaw = state.rotation;
    this.motion.pills = state.currentAction?.parameters.pills as MotionInput['pills'];
    this.motion.interrogation = state.currentAction?.parameters.interrogation as MotionInput['interrogation'];
    this.motion.meeting = state.currentAction?.parameters.meeting as MotionInput['meeting'];
    this.motion.welcome = state.currentAction?.parameters.welcome as MotionInput['welcome'];
    this.motion.knock = state.currentAction?.parameters.knock as number | undefined;
    const vehicleYaw = this.motion.meeting && meetingCarPose(this.motion.meeting).yaw;
    if (vehicleYaw !== undefined && this.meetingYaw !== undefined && this.firstPerson) {
      const turn = Math.atan2(Math.sin(vehicleYaw - this.meetingYaw), Math.cos(vehicleYaw - this.meetingYaw));
      this.yaw += turn; this.movementYaw += turn;
    }
    this.meetingYaw = vehicleYaw;
    if (this.motion.meeting && !this.firstPerson) this.yaw = this.movementYaw = state.rotation;
    if (this.motion.welcome && !this.firstPerson) this.yaw = this.movementYaw = state.rotation;
    if (this.motion.knock !== undefined && !this.firstPerson) this.yaw = this.movementYaw = state.rotation;
    if (this.motion.reveal && !this.firstPerson) this.yaw = this.movementYaw = state.rotation;
    if (this.motion.training && this.motion.training.kind !== 'red_dress' && !this.firstPerson) this.yaw = this.movementYaw = state.rotation;
    if (this.motion.workday && !this.firstPerson) this.yaw = this.movementYaw = state.rotation;
    if (this.motion.contact && this.performing && !this.firstPerson) this.yaw = this.movementYaw = state.rotation;
    if (this.motion.wakeCall && !this.firstPerson) this.yaw = this.movementYaw = state.rotation;
    if (this.motion.club && !this.firstPerson) this.yaw = this.movementYaw = state.rotation;
    if (this.motion.sentinel && !this.firstPerson) this.yaw = this.movementYaw = state.rotation;
    if (this.motion.interlude && !this.firstPerson) this.yaw = this.movementYaw = state.rotation;
    if (this.motion.oracleVisit && !this.firstPerson) this.yaw = this.movementYaw = state.rotation;
    if (this.motion.spoonLesson) {
      this.facing = state.rotation;
      if (!this.firstPerson) this.yaw = this.movementYaw = state.rotation;
    }
    if (this.motion.betrayal && !this.firstPerson) this.yaw = this.movementYaw = state.rotation;
    if (this.motion.rescue && !this.firstPerson) this.yaw = this.movementYaw = state.rotation;
    if (this.motion.government && !this.firstPerson) this.yaw = this.movementYaw = state.rotation;
    if (this.motion.airRescue && !this.firstPerson) this.yaw = this.movementYaw = state.rotation;
    if (escapeCinematic && !this.firstPerson) this.yaw = this.movementYaw = state.rotation;
    if (oneCinematic && !this.firstPerson) this.yaw = this.movementYaw = state.rotation;
    if (smithFinaleLocked(this.motion.smithFinale) && !this.firstPerson) this.yaw = this.movementYaw = state.rotation;
    if (trilogyEpilogueLocked(this.motion.epilogue) && !this.firstPerson) this.yaw = this.movementYaw = state.rotation;
    if (this.motion.lobbyEntry && !this.firstPerson) this.yaw = this.movementYaw = state.rotation;
    this.motion.officeShirt = officeClothing(state.id, state.currentLocation);
    this.motion.homeClothes = state.id === 'neo' && ['neo_apartment', 'film_anderson_flat'].includes(state.currentLocation);
    if (this.motion.interrogation && !this.firstPerson) this.yaw = this.movementYaw = state.rotation;
    if (this.motion.pills && (!this.firstPerson || this.motion.pills.phase === 'seating' || this.motion.pills.phase === 'offering' || this.motion.pills.phase === 'taking' && this.motion.pills.elapsed > 9.6)) this.yaw = this.movementYaw = state.rotation;
    this.motion.vase = state.currentAction?.parameters.vase as number | undefined;
    this.motion.realWorld = !state.isInMatrix && state.currentLocation !== 'film_real_desert';
    this.motion.clubClothes = state.currentLocation === 'film_white_rabbit_club' || state.id === 'neo' && state.currentLocation === 'film_white_construct' && !state.currentAction?.parameters.rescue;
    this.motion.mobilStation = state.currentLocation === 'film_mobil_station';
    this.motion.glasses = !this.motion.clubClothes
      && !(state.id === 'trinity' && ['film_heart_hotel', 'film_hotel_roofs', 'film_wells_phone'].includes(state.currentLocation))
      && (state.id !== 'neo' || state.isAwakened && !['film_oracle_home', 'film_mobil_station', 'film_ambush_house'].includes(state.currentLocation));
    const shaftRole = this.motion.tvExit?.phase === 'emerging' ? tvExitEmergingRole(this.motion.tvExit) : undefined;
    const officeLadder = state.currentAction?.parameters.officeLadder as MotionInput['officeLadder'];
    if (this.motion.officeLadder && !officeLadder && state.currentLocation === 'film_office_ledge') {
      // A direction held on the ladder requires a fresh press on the ground.
      for (const key of ['KeyW', 'KeyS', 'ArrowUp', 'ArrowDown']) if (this.keys.delete(key)) this.consumedOfficeClimbKeys.add(key);
    }
    this.motion.officeLadder = officeLadder;
    this.motion.climbing = dropRoot ? undefined : this.motion.wetwall?.hanging ? Number(this.keys.has('KeyW') || this.keys.has('ArrowUp')) - Number(this.keys.has('KeyS') || this.keys.has('ArrowDown')) : shaftRole !== undefined && shaftRole === this.motion.tvExit?.role ? Number(this.keys.has('KeyW') || this.keys.has('ArrowUp')) - Number(this.keys.has('KeyS') || this.keys.has('ArrowDown')) : this.climbing && !wall ? Number(this.keys.has('KeyW') || this.keys.has('ArrowUp')) - Number(this.keys.has('KeyS') || this.keys.has('ArrowDown')) : undefined;
    if (openingTrace !== undefined) this.performing = true;
    else if (this.openingTracePlaying) { this.performing = false; this.cameraReady = false; }
    this.openingTracePlaying = openingTrace !== undefined;
    if (this.firing) this.requestShot();
    const now = performance.now();
    if (!running || !this.enabled || state.status !== 'alive') { this.attackQueuedUntil = 0; this.localJump = false; this.networkJump = false; this.impulse = undefined; }
    else if (this.attackQueuedUntil > now && (now - this.lastAttack) / 1000 >= MELEE_COMBO[this.attackCombo].duration) this.requestAttack();
    if (state !== this.authoritative) {
      const respawned = this.authoritative?.status === 'dead' && state.status === 'alive';
      const difference = Math.hypot(state.position.x - this.position.x, state.position.z - this.position.z);
      if (difference > 12 || state.isInMatrix !== this.authoritative?.isInMatrix || state.status === 'dead' || respawned || bridgeCaptureReleased) {
        this.position = { ...state.position }; this.restoreMomentum(state); this.cameraReady = false;
        if ((state.currentLocation !== this.authoritative?.currentLocation || respawned || bridgeCaptureReleased) && (FILM_SETS[state.currentLocation] || FILM_SETS[this.authoritative?.currentLocation ?? ''])) {
          this.yaw = this.facing = this.movementYaw = state.rotation;
          if (state.currentLocation === 'film_agent_interrogation') this.pitch = .12;
          if (!bridgeCaptureReleased) this.keys.clear();
          this.movementForward = this.movementRight = 0; this.lastLook = -1000;
          this.lastAttack = -1000; this.attackQueuedUntil = 0; this.localJump = this.networkJump = false; this.impulse = undefined;
        }
      } else {
        this.position.x += (state.position.x - this.position.x) * 0.16;
        this.position.z += (state.position.z - this.position.z) * 0.16;
        if (Math.abs(state.position.y - this.position.y) > 3) { this.position.y = state.position.y; this.vy = state.velocity.y; }
      }
      this.authoritative = state;
    }
    const previous = { ...this.position };
    const watchingAmbush = this.ambushObservation !== undefined && state.currentLocation === 'film_ambush_house';
    if (watchingAmbush && !this.watchingAmbush) {
      // Frame the whole doorway once; subsequent cat motion never overrides free look.
      const cat = ambushCat(this.ambushDoorway ? 3.3 : Math.max(.8, this.ambushObservation!), true, this.ambushDoorway), center = FILM_SETS.film_ambush_house.center;
      const x = center.x + cat.x - this.position.x, z = center.z + cat.z - this.position.z;
      const eye = this.position.y + (this.firstPerson ? 2.99 : 2.05);
      this.yaw = this.movementYaw = this.facing = Math.atan2(x, z);
      this.pitch = THREE.MathUtils.clamp(-Math.atan2(center.y - 1 + cat.y + .9 - eye, Math.hypot(x, z)), -.4, 1.1);
      this.cameraReady = false; this.lastLook = now;
    }
    this.watchingAmbush = watchingAmbush;
    if (!watchingAmbush) this.ambushDoorwayCancelled = false;
    if (!this.ambushCallTarget) this.ambushCallCancelled = false;
    // Cover the four-unit interaction radius plus the initial pair's half-span; a remote cold save keeps free view.
    if (this.ambushCallTarget && !this.watchingAmbushCall && Math.hypot(this.ambushCallTarget.x - this.position.x, this.ambushCallTarget.y - 2.8 - this.position.y, this.ambushCallTarget.z - this.position.z) > 6.25) this.leaveAmbushCallView();
    if (this.ambushCallTarget && (this.motion.speed > .1 || Math.abs(this.vy) > .1 || ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].some(key => this.keys.has(key)))) this.leaveAmbushCallView();
    if (this.ambushCallTarget && !this.watchingAmbushCall && !this.ambushCallCancelled) {
      const target = this.ambushCallTarget, x = target.x - this.position.x, z = target.z - this.position.z;
      this.yaw = this.movementYaw = this.facing = Math.atan2(x, z);
      this.pitch = THREE.MathUtils.clamp(-Math.atan2(target.y - this.position.y - (this.firstPerson ? 2.99 : 2.05), Math.hypot(x, z)), -.4, 1.1);
      this.cameraReady = false; this.lastLook = now;
    }
    this.watchingAmbushCall = Boolean(this.ambushCallTarget);
    if (this.motion.bathroom) {
      const root = bathroomFightRoot(this.motion.bathroom, this.motion.bathroom.role), center = FILM_SETS.film_ambush_house.center;
      this.position = { x: center.x + root.x, y: state.position.y, z: center.z + root.z };
    } else if (this.motion.sixth) {
      const pose = sixthPose(this.motion.sixth), center = FILM_SETS.film_ambush_house.center;
      this.position = { x: center.x + pose.x, y: center.y + pose.y, z: center.z + pose.z };
      this.facing = pose.yaw; this.vy = 0; this.planar = { x: 0, z: 0 }; this.localJump = false;
    } else if (wall && wall.phase !== 'sealed' && !['falling', 'failed'].includes(wall.phase)) {
      const track = this.wetwallGuide!, pose = wetwallPose(wall.start, wall.role, track.progress, wall.phase, wall.elapsed, wall.fallY, wall.continued), center = FILM_SETS.film_ambush_house.center;
      this.position = { x: center.x + pose.x, y: center.y + pose.y, z: center.z + pose.z };
      this.facing = pose.yaw; this.vy = 0; this.planar = { x: 0, z: 0 }; this.localJump = false;
    } else if (dropRoot) {
      const center = FILM_SETS.film_ambush_house.center;
      this.position = { x: center.x + dropRoot.x, y: center.y + dropRoot.y, z: center.z + dropRoot.z };
      this.vy = basementDropPose(basement!.drop!).verticalVelocity; this.planar = { x: 0, z: 0 }; this.localJump = false;
    } else if (this.motion.hammerPilot || this.motion.logosPilot) {
      this.position = { ...state.position }; this.facing = state.rotation;
      this.vy = 0; this.planar = { x: 0, z: 0 }; this.localJump = false;
    } else if (this.ride || this.climbing || this.performing || this.motion.dockGunnery || this.motion.truckRoad) {
      const blend = hotelBreach || hotelCall || hotelPickup || this.motion.openingAnswer || this.motion.openingHit || this.motion.bookDoor || this.motion.seraphDoor || this.motion.zionMessage || this.motion.engineering || this.motion.roofExit || this.motion.mobilReunion?.reunion.phase === 'embracing' || this.motion.helDisarm || this.motion.helBreakout?.phase === 'catching' || this.motion.helDoorPush || this.motion.helElevator || helGarageLocked(this.motion.helGarage) || trainmanChaseLocked(this.motion.trainmanChase) || this.motion.architect || this.motion.sourcePortal || this.motion.trinityTerminal || this.motion.trinityRelay || primaryLocked(this.motion.primaryDemolition) || this.motion.truckRoad || this.motion.freewayPickup || this.motion.freewayRide || templeDefenseGestureLocked(this.motion.templeDefense) || dockEvacuationLocked(this.motion.dockEvacuation) || shaftSealLocked(this.motion.shaftSeal) || dockBriefingLocked(this.motion.dockBriefing) || dockReunionLocked(this.motion.dockReunion) || this.motion.empOperator || this.motion.dockGunnery || upperDiggerLocked(this.motion.upperDigger) || diggersLocked(this.motion.diggers) || this.motion.dockGate || dockLastStandLocked(this.motion.dockLastStand) || dockReloadLocked(this.motion.dockReload) || computerCheckLocked(computerCheck) || this.motion.contact || inOfficeLift || this.motion.officeCustody?.street || this.motion.truckPassenger || this.motion.farewell || this.motion.pills || this.motion.interrogation || this.motion.meeting || this.motion.training || this.motion.workday || this.motion.interlude || this.motion.oracleVisit || departureCinematic || this.motion.betrayal || this.motion.rescue || this.motion.government || this.motion.airRescue || escapeCinematic || oneCinematic || catchCinematic || deusPactLocked(this.motion.deusPact) || smithFinaleLocked(this.motion.smithFinale) || trilogyEpilogueLocked(this.motion.epilogue) || this.motion.mirrorEntry || this.motion.lobbyEntry ? 1 : 1 - Math.exp(-20 * delta);
      this.position.x += (state.position.x - this.position.x) * blend; this.position.y += (state.position.y - this.position.y) * blend; this.position.z += (state.position.z - this.position.z) * blend;
      this.vy = 0; this.planar = { x: 0, z: 0 }; this.localJump = false;
    } else if (running && this.enabled && state.status === 'alive') {
      const boost = this.motion.dockEvacuation?.phase === 'carrying' ? .5 : this.motion.officeCustody ? OFFICE_CUSTODY.speed / PLAYER_WALK_SPEED : state.activeEffects.some(effect => ['speed_blur', 'agent_dodge', 'phase_shift'].includes(effect.visualEffect)) ? 1.8 : 1;
      const input = this.input(this.localJump);
      const attackScale = this.impulse || now - (this.motion.hit ?? -1000) < 220 ? 0 : (now - this.lastAttack) / 1000 < MELEE_COMBO[this.attackCombo].duration ? .4 : 1;
      const previous = this.position;
      const result = stepPlayer(this.position, this.vy, { ...input, x: input.x * attackScale, z: input.z * attackScale }, Math.min(delta, 0.05), state.isInMatrix, this.structures, this.planar, boost);
      this.position = result.position; this.vy = result.verticalVelocity; this.planar = result.horizontalVelocity; this.localJump = false;
      if (this.impulse) {
        this.position = combatDisplace(this.position, this.impulse.direction, Math.min(delta, this.impulse.remaining) * this.impulse.speed, state.isInMatrix, this.structures);
        this.impulse.remaining -= delta;
        if (this.impulse.remaining <= 0) this.impulse = undefined;
      }
      const separated = ambushCompanyStep(previous, this.position, this.ambushCompany);
      if (separated !== this.position) { this.position = playerBlocked(separated, state.isInMatrix, 1.1, this.structures) ? previous : separated; this.planar = { x: 0, z: 0 }; this.vy = 0; }
      if (this.custodyBodies) {
        const restrained = officeCustodyStep(previous, this.position, this.custodyBodies);
        if (restrained !== this.position) { this.position = restrained; this.planar = { x: 0, z: 0 }; this.vy = 0; }
      }
      if (state.currentLocation === 'film_red_dress_plaza') {
        const restrained = redDressCrowdStep(previous, this.position, FILM_SETS.film_red_dress_plaza.center, this.redDressTraining);
        if (restrained !== this.position) { this.position = restrained; this.planar = { x: 0, z: 0 }; }
      }
    }
    if (performance.now() - this.lastSent >= 50) {
      this.send(this.input(this.networkJump && running && this.enabled));
      this.networkJump = false; this.lastSent = performance.now();
    }
    group.position.set(this.position.x, this.position.y, this.position.z);
    if (computerStarting && this.firstPerson) this.cableAim = true;
    const hanging = Boolean(this.motion.wetwall?.hanging);
    if (hanging && !this.hangingWetwall && !this.motion.sixth) { this.yaw = this.movementYaw = Math.PI; this.pitch = .65; this.cameraReady = false; }
    this.hangingWetwall = hanging;
    if ((mirrorStarting && !this.motion.mirrorEntry || mirrorSitting) && this.firstPerson && now - this.lastLook > 900) this.aimAtMirror();
    if (hardlineStarting && this.firstPerson) this.aimAtHardline();
    const dx = this.position.x - previous.x; const dz = this.position.z - previous.z;
    this.motion.speed = this.motion.bookDoor || this.motion.seraphDoor || this.motion.zionMessage || this.motion.engineering ? (running ? Math.hypot(state.velocity.x, state.velocity.z) : 0) : this.motion.truckRoad ? running && this.enabled && state.status === 'alive' ? Math.hypot(state.velocity.x, state.velocity.z) : 0 : dropRoot ? dropRoot.speed : basement?.crawling || wall && !hanging ? Math.hypot(dx, dz) / Math.max(delta, .001) : this.ride || this.climbing || this.performing ? 0 : Math.hypot(dx, dz) / Math.max(delta, .001);
    if (this.motion.spoonLesson?.phase === 'sitting' && this.motion.spoonLesson.elapsed < 1.1) this.motion.speed = Math.hypot(state.velocity.x, state.velocity.z);
    if (this.motion.roofExit) this.motion.speed = this.motion.hotel303 ? 0 : Math.hypot(state.velocity.x, state.velocity.z);
    if (this.motion.wakeCall?.phase === 'waking' && this.motion.wakeCall.elapsed > 2.7 && this.motion.morning?.phase !== 'lying') this.motion.speed = 1.45;
    if (this.motion.wakeCall?.phase === 'leaving' && this.motion.wakeCall.elapsed > 1.15 && this.motion.wakeCall.elapsed < 3.05) this.motion.speed = 1.35;
    this.motion.firstPerson = this.firstPerson && !stairwellExit;
    this.motion.grounded = hotelDive ? !hotelDive.airborne : dropRoot ? !basementDropPose(basement!.drop!).airborne : wall?.role === 'neo' && wall.phase === 'falling' ? false : Boolean(this.ride || this.gunner) || this.climbing || this.performing || this.position.y <= groundHeight(this.position, state.isInMatrix, this.structures) + .12;
    this.motion.verticalVelocity = wall?.role === 'neo' && wall.phase === 'falling' ? state.velocity.y : this.vy;
    this.motion.inspecting = Boolean((this.motion.pills || this.motion.interrogation || this.motion.welcome || this.motion.knock !== undefined || this.motion.recovery !== undefined || this.motion.cabin || this.motion.reveal || this.motion.training || this.motion.workday || this.motion.wakeCall || this.motion.sentinel || this.motion.interlude || this.motion.oracleVisit || departureCinematic || this.motion.betrayal || this.motion.rescue || this.motion.government || this.motion.airRescue || escapeCinematic || oneCinematic || this.motion.lobbyEntry) && !this.firstPerson) || Boolean(this.phone && this.performing && this.motion.window === undefined && this.motion.crossing === undefined) || !this.firstPerson && this.spoon !== undefined && this.enabled && this.motion.speed < .25 && this.motion.grounded;
    const attacking = (now - this.lastAttack) / 1000 < MELEE_COMBO[this.attackCombo].duration;
    // A wall can remove one velocity component without steering the player.
    // Keep the requested heading, including while the released movement coasts.
    const walkingHeading = this.movementForward || this.movementRight ? this.movementYaw + Math.atan2(-this.movementRight, this.movementForward) : this.facing;
    const heading = dropRoot ? dropRoot.yaw : this.motion.bathroom ? bathroomFightRoot(this.motion.bathroom, this.motion.bathroom.role).yaw : this.motion.sixth ? sixthPose(this.motion.sixth).yaw : this.motion.wetwall && this.wetwallGuide ? wetwallPose(this.motion.wetwall.start, this.motion.wetwall.role, this.wetwallGuide.progress, this.motion.wetwall.phase, this.motion.wetwall.elapsed, this.motion.wetwall.fallY, this.motion.wetwall.continued).yaw
      : this.motion.dockGunnery ? Math.PI : this.ride || this.climbing || this.performing || this.templeSpeech ? state.rotation : attacking ? this.attackYaw : this.firearm ? this.yaw : this.motion.speed > .1 ? walkingHeading : this.facing;
    const turn = Math.atan2(Math.sin(heading - this.facing), Math.cos(heading - this.facing));
    this.facing += turn * (this.templeSpeech || hotelBreach || hotelCall || hotelPickup || this.motion.openingAnswer || this.motion.openingHit || this.motion.roofExit || this.motion.freewayPickup || this.motion.freewayRide || dockEvacuationLocked(this.motion.dockEvacuation) || shaftSealLocked(this.motion.shaftSeal) || dockBriefingLocked(this.motion.dockBriefing) || dockReunionLocked(this.motion.dockReunion) || this.motion.empOperator || upperDiggerLocked(this.motion.upperDigger) || diggersLocked(this.motion.diggers) || this.motion.dockGate || dockLastStandLocked(this.motion.dockLastStand) || dockReloadLocked(this.motion.dockReload) || smithFinaleLocked(this.motion.smithFinale) || trilogyEpilogueLocked(this.motion.epilogue) || deusPactLocked(this.motion.deusPact) || this.motion.farewell || mirrorYaw !== undefined || chairYaw !== undefined || computerCheckLocked(computerCheck) || dropRoot || this.motion.officeCustody?.street || this.motion.pills || this.motion.interrogation || this.motion.meeting || this.motion.welcome || this.motion.knock !== undefined || this.motion.training || this.motion.workday || this.motion.wakeCall || this.motion.sentinel || this.motion.interlude || this.motion.oracleVisit || departureCinematic || this.motion.betrayal || this.motion.rescue || this.motion.government || this.motion.airRescue || escapeCinematic || oneCinematic || this.motion.lobbyEntry ? 1 : 1 - Math.exp(-14 * delta)); this.motion.turn = turn * 8;
    if (running && this.enabled && !this.motion.wetwall && (this.motion.speed > .1 || this.ride || this.climbing) && !(this.firstPerson && this.climbing && (state.currentLocation === 'film_office_ledge' || hotelClimb !== undefined)) && !this.dragging && performance.now() - this.lastLook > 900) {
      const cameraTurn = Math.atan2(Math.sin(this.facing - this.yaw), Math.cos(this.facing - this.yaw));
      this.yaw += cameraTurn * (1 - Math.exp(-5 * delta));
    }
    const body = group.children[0];
    if (body && !(state.currentLocation === 'film_power_plant_pods' && this.motion.performance !== undefined && ['pod', 'fall', 'float', 'lift'].includes(this.motion.performance))) body.rotation.y = this.motion.dockGunnery || this.motion.apuDriving ? Math.PI : this.firstPerson && !this.performing && !this.templeSpeech && hotelClimb === undefined ? this.yaw : this.facing;
    const sprint = this.motion.speed > PLAYER_WALK_SPEED * 1.6 || Boolean(this.ride && this.ride.speed > 20);
    const interviewWide = !this.firstPerson && this.motion.interrogation && (this.motion.interrogation.phase === 'file' || this.motion.interrogation.phase === 'coercion' && this.motion.interrogation.elapsed > 5.3 && this.motion.interrogation.elapsed < 14);
    const interviewApproach = !this.firstPerson && state.currentLocation === 'film_agent_interrogation' && !this.motion.interrogation;
    const welcomeWide = !this.firstPerson && this.motion.welcome && ['approach', 'departing'].includes(this.motion.welcome.phase);
    const revealWide = !this.firstPerson && Boolean(this.motion.truth || this.motion.construct || this.motion.reveal && (this.motion.reveal.kind === 'desert' ? this.motion.reveal.elapsed < 10.2 : this.motion.reveal.elapsed < 7.8));
    const trainingWide = !this.firstPerson && Boolean(this.motion.download?.phase === 'connecting' || this.motion.training);
    const officeWide = !this.firstPerson && this.motion.workday && this.motion.workday.phase !== 'signing';
    const wakeWide = !this.firstPerson && Boolean(this.motion.wakeCall && ['waking', 'leaving'].includes(this.motion.wakeCall.phase));
    const sentinelWide = !this.firstPerson && Boolean(this.motion.sentinel && ['shutdown', 'detected', 'clear'].includes(this.motion.sentinel.phase));
    const interludeWide = !this.firstPerson && Boolean(this.motion.interlude);
    const oracleWide = !this.firstPerson && Boolean(this.motion.spoonLesson || this.motion.oracleVisit?.phase === 'examining' || departureCinematic);
    const betrayalWide = !this.firstPerson && Boolean(this.motion.betrayal);
    const rescueWide = !this.firstPerson && Boolean(this.motion.rescue);
    const governmentWide = !this.firstPerson && Boolean(this.motion.government);
    const airRescueWide = !this.firstPerson && Boolean(this.motion.airRescue);
    const escapeWide = !this.firstPerson && escapeCinematic;
    const oneWide = !this.firstPerson && oneCinematic;
    const catchWide = !this.firstPerson && catchCinematic;
    const smithFinaleWide = !this.firstPerson && smithFinaleLocked(this.motion.smithFinale);
    const epilogueWide = !this.firstPerson && trilogyEpilogueLocked(this.motion.epilogue);
    const lobbyWide = !this.firstPerson && Boolean(this.motion.lobbyEntry);
    const ladderWide = this.climbing && state.currentLocation === 'film_office_ledge' && !this.firstPerson;
    const pillDepartureWide = !this.firstPerson && this.motion.pills?.phase === 'taking' && this.motion.pills.elapsed >= 10;
    const podWide = !this.firstPerson && this.motion.performance === 'pod';
    const drainWide = !this.firstPerson && this.motion.performance === 'fall' && state.currentLocation === 'film_power_plant_pods';
    const cabinWide = !this.firstPerson && Boolean(this.motion.cabin);
    const bathroomWide = !this.firstPerson && Boolean(this.motion.bathroom);
    const basementWide = !this.firstPerson && Boolean(dropRoot);
    const streetShaftWide = !this.firstPerson && tvExit?.phase === 'emerging';
    this.camera.fov = THREE.MathUtils.lerp(this.camera.fov, inOfficeLift && !this.firstPerson ? 80 : basementWide ? this.camera.aspect < .85 ? 82 : 78 : bathroomWide ? this.camera.aspect < .85 ? 78 : 58 : streetShaftWide ? this.camera.aspect < .85 ? 68 : 60 : podWide ? 65 : this.motion.truth && !this.firstPerson && this.camera.aspect < .85 ? 68 : cabinWide ? this.camera.aspect < .85 ? 68 : 58 : smithFinaleWide || epilogueWide ? 64 : ladderWide ? 62 : interviewApproach ? 70 : interviewWide || welcomeWide || revealWide || trainingWide || officeWide || wakeWide || sentinelWide || interludeWide || oracleWide || betrayalWide || rescueWide || governmentWide || airRescueWide || escapeWide || oneWide || catchWide || lobbyWide || pillDepartureWide ? 58 : this.motion.inspecting && !this.firstPerson ? 42 : this.firstPerson ? this.motion.mirrorBeat !== undefined || this.motion.performance === 'pod' && state.currentLocation === 'film_power_plant_pods' ? 78 : sprint ? 74 : 68 : sprint ? 64 : 57, 1 - Math.exp(-4 * delta));
    if (drainWide) this.camera.fov = this.camera.aspect < .85 ? 80 : 70;
    if (this.motion.training?.kind === 'red_dress' && !this.firstPerson)
      this.camera.fov = Math.max(58, THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(21)) / this.camera.aspect)));
    const apartmentHandsView = this.motion.contact?.phase === 'opening'
      || this.motion.contact?.propMotion === 'minidisc' && ['retrieving', 'disk', 'handover'].includes(this.motion.contact.phase);
    this.camera.near = basement?.crawling || Boolean(dropRoot) || this.firstPerson && (this.motion.performance !== undefined && ['pod', 'fall', 'float', 'lift'].includes(this.motion.performance) && state.currentLocation === 'film_power_plant_pods' || this.motion.morning || this.motion.workday?.role === 'neo' && this.motion.workday.phase === 'signing' || this.motion.computerCheck || apartmentHandsView || this.motion.pills || this.motion.farewell || this.motion.mobilReunion?.reunion.phase === 'embracing' || this.motion.catch || dockEvacuationLocked(this.motion.dockEvacuation) || shaftSealLocked(this.motion.shaftSeal) || dockBriefingLocked(this.motion.dockBriefing) || dockReunionLocked(this.motion.dockReunion) || this.motion.empOperator || this.motion.dockGate || this.motion.dockLastStand || deusPactLocked(this.motion.deusPact) || smithFinaleLocked(this.motion.smithFinale) || this.motion.burly?.phase === 'grapple' || this.motion.bathroom || this.motion.sixth || this.motion.wetwall?.hanging || tvExit?.phase === 'emerging') ? .06 : this.firstPerson && this.motion.club ? .08 : this.defaultNear;
    const arrest = this.motion.officeCustody?.street;
    if (this.motion.epilogue?.kind === 'neo_carried') this.camera.fov = this.firstPerson ? 68 : 58;
    if (deusPactLocked(this.motion.deusPact)) this.camera.fov = this.firstPerson ? 68 : 57;
    if (smithFinaleLocked(this.motion.smithFinale)) {
      const beat = smithFinaleBeat(this.motion.smithFinale!);
      const room = beat.phase.startsWith('interior_') || beat.phase === 'building' && beat.roomFight;
      const roomFov = this.camera.aspect < .85 ? 88 : 78;
      this.camera.fov = this.firstPerson && !smithOracleRestored(beat) ? 68 : beat.phase === 'relaunch'
        ? THREE.MathUtils.lerp(roomFov, 64, THREE.MathUtils.smoothstep(beat.elapsed / SMITH_FINALE.relaunch, .25, 1)) : room ? roomFov : 64;
    }
    if (arrest && arrest.phase !== 'approaching') {
      this.camera.fov = this.firstPerson ? 68 : arrestMirrorShot(arrest) ? this.camera.aspect < .85 ? 60 : 38 : this.camera.aspect < .85 ? 64 : 54;
      this.camera.near = .06;
    }
    if (this.motion.sourcePortal) { this.camera.fov = this.firstPerson ? 66 : 58; this.camera.near = .06; }
    if (this.motion.trinityTerminal) { this.camera.fov = this.firstPerson ? 64 : 56; this.camera.near = .06; }
    if (this.motion.trinityRelay) { this.camera.fov = this.firstPerson ? 68 : 64; this.camera.near = .06; }
    if (this.firstPerson && this.motion.zionDeployment?.phase === 'allocating') this.camera.fov = this.camera.aspect < .85 ? 88 : 68;
    if (this.firstPerson && this.motion.hammerBriefing && ['planning', 'confirmation'].includes(this.motion.hammerBriefing.phase))
      this.camera.fov = this.camera.aspect < .85 ? 88 : 68;
    if (this.firstPerson && (this.motion.helDoorPush || this.motion.helDisarm || this.motion.helBreakout)) this.camera.fov = Math.max(68,
      THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(43)) / this.camera.aspect)));
    if (this.motion.hammerPilot) { this.camera.near = .06; this.camera.fov = this.firstPerson ? 72 : 64; }
    if (this.motion.logosPilot) { this.camera.near = .04; this.camera.fov = this.firstPerson ? 76 : 64; }
    this.camera.up.set(0, 1, 0);
    if (this.firstPerson && this.motion.mirrorBeat !== undefined) this.camera.near = .06;
    this.camera.updateProjectionMatrix();
    this.cameraStep += this.motion.speed * delta;
    const target = new THREE.Vector3(this.position.x, this.position.y + (this.firstPerson ? 2.99 : 2.05) - (this.motion.pills ? .9 : 0) - (this.motion.mirrorBeat !== undefined ? THREE.MathUtils.smoothstep(this.motion.mirrorBeat, .65, MIRROR_TIMING.sit) * .9 : 0) - (this.motion.reveal?.kind === 'construct' ? .62 : 0) - (this.motion.crouching ? 1.1 : 0), this.position.z);
    if (hotelPickup && !this.firstPerson) target.y -= .9 * hotelPickup.bent;
    if (!this.firstPerson && this.motion.signal) {
      const signal = this.motion.signal, elapsed = signal.phase === 'collapsed' ? SENTINEL_SIGNAL.collapseSeconds : signal.phase === 'collapsing' ? signal.elapsed ?? 0 : 0;
      const down = THREE.MathUtils.smoothstep(elapsed, .65, 2.7);
      target.y -= 2.35 * down; target.x += Math.sin(this.facing) * 1.5 * down; target.z += Math.cos(this.facing) * 1.5 * down;
    }
    if (!this.firstPerson && this.motion.mobilRefusal) target.y -= mobilRefusalPose(this.motion.mobilRefusal.elapsed).down * 1.8;
    if (this.motion.diggers) target.y += 1;
    if (this.motion.contact && apartmentAtComputer(this.motion.contact.phase)) target.y -= .65 * apartmentComputerPose(this.motion.contact).seated;
    if (this.firstPerson && this.motion.contact?.propMotion === 'minidisc') target.y -= 2.6 * apartmentBookCrouch(this.motion.contact);
    if (this.motion.wakeCall?.phase === 'waking') target.y -= (1 - THREE.MathUtils.smoothstep(this.motion.wakeCall.elapsed, 1.3, 3.1)) * 1.35;
    if (this.firstPerson && this.motion.morning && this.motion.wakeCall) {
      const reclining = 1 - THREE.MathUtils.smoothstep(this.motion.wakeCall.elapsed, 1.3, 3.1);
      target.y = this.position.y + 2.99 - 2.07 * reclining;
      target.x -= Math.sin(this.facing) * 1.9 * reclining; target.z -= Math.cos(this.facing) * 1.9 * reclining;
    }
    const meeting = this.motion.meeting && meetingPose(this.motion.meeting);
    if (meeting) { target.y -= meeting.seat * .87; target.x += Math.sin(vehicleYaw!) * meeting.recline * .52; target.z += Math.cos(vehicleYaw!) * meeting.recline * .52; }
    const interview = this.motion.interrogation && interrogationPose(this.motion.interrogation);
    if (interview) {
      target.y -= interview.seated * .79;
      if (this.firstPerson && interview.pinned) {
        const center = FILM_SETS.film_agent_interrogation.center;
        target.lerp(new THREE.Vector3(center.x + .6, center.y + 1.78, center.z), interview.pinned);
      }
    }
    const alarm = this.ambushAlarm !== undefined && state.id === 'neo' && state.currentLocation === 'film_ambush_house' && state.status === 'alive';
    if (!alarm) this.ambushAlarmCancelled = false;
    if (alarm && (this.motion.speed > .1 || Math.abs(this.vy) > .1 || ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'Space'].some(key => this.keys.has(key)))) this.ambushAlarmCancelled = true;
    const alarmView = alarm && this.ambushAlarm! >= .8 && this.ambushAlarm! < 5.5 && !this.firstPerson && !this.ambushAlarmCancelled;
    if (alarmView !== this.ambushAlarmView) {
      this.cameraReady = false;
      if (this.ambushAlarmView) { this.camera.fov = this.firstPerson ? 68 : sprint ? 64 : 57; this.camera.updateProjectionMatrix(); }
    }
    this.ambushAlarmView = alarmView;
    if (watchingAmbush && this.ambushDoorway && (this.motion.speed > .1 || Math.abs(this.vy) > .1 || ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'Space'].some(key => this.keys.has(key)))) this.ambushDoorwayCancelled = true;
    const doorwayView = watchingAmbush && this.ambushDoorway && !this.ambushDoorwayCancelled;
    const callView = this.ambushCallTarget && !this.ambushCallCancelled;
    if (callView) {
      // Keep the horizontal view of both actors on a narrow display; never move Neo's eyes.
      this.camera.fov = this.firstPerson ? Math.max(68, THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(36)) / this.camera.aspect))) : this.camera.aspect < .85 ? 72 : 57;
      this.camera.updateProjectionMatrix();
    }
    const resetCamera = !this.cameraReady;
    if (!this.motion.welcome) this.welcomeShot = undefined;
    if (!this.cameraReady) { this.cameraTarget.copy(target); this.cameraReady = true; }
    const verticalTarget = THREE.MathUtils.lerp(this.cameraTarget.y, target.y, 1 - Math.exp(-8 * delta));
    this.cameraTarget.lerp(target, 1 - Math.exp(-22 * delta)); this.cameraTarget.y = verticalTarget;
    const spoon = this.motion.inspecting && group.getObjectByName('held-spoon');
    const hotel = FILM_SETS.film_heart_hotel;
    const hotelOutside = this.openingHotel?.phase === 'dive' && this.position.z < hotel.center.z + OPENING_HOTEL.window.paneZ - .3;
    const hall = openingHotelHallTime(this.openingHotel, openingTrace), timing = openingHotelTraceTiming(this.openingHotel);
    if (hall !== undefined) {
      const { center } = hotel, portrait = this.camera.aspect < .85;
      if (hall >= 2.75) {
        const push = THREE.MathUtils.smoothstep(hall, 2.75, OPENING_HOTEL.trace.hallSeconds);
        this.camera.position.set(center.x + 1.65 - push * .55, center.y + 5.62, center.z - 5.75 + push * .85);
        this.camera.lookAt(center.x, center.y + 5.2, center.z + OPENING_HOTEL.doorZ - .2);
        this.camera.fov = portrait ? 58 : 42;
      } else {
        const push = THREE.MathUtils.smoothstep(hall, 0, 2.75);
        this.camera.position.set(center.x - 4.8 + push * 2.05 + (portrait ? 1.65 : 0),
          center.y + 3.05 + push * .55, center.z - 21.7 + push * 8.4 - (portrait ? 2.9 : .8));
        this.camera.lookAt(center.x + .6, center.y + 2.45 + push * .7, center.z - 7.3 + push * 7.8);
        this.camera.fov = portrait ? 76 : 56;
      }
      this.camera.near = .12; this.camera.updateProjectionMatrix();
    } else if (openingTrace !== undefined && (this.openingHotel?.traceHall || openingTrace >= timing.room - .45)) {
      const { center } = hotel;
      const push = THREE.MathUtils.smoothstep(openingTrace, timing.room, timing.end);
      this.camera.position.set(center.x - 2.5 - push * 1.1, center.y + 4.7 - push * .4, center.z + 25 - push * 2.2);
      this.camera.lookAt(center.x - 4.35, center.y + 2.55, center.z + 8.5);
      this.camera.fov = this.camera.aspect < .85 ? 76 : 50;
      this.camera.near = .12; this.camera.updateProjectionMatrix();
    } else if (!this.firstPerson && hotelBreach) {
      const { center } = hotel;
      const portrait = this.camera.aspect < .85;
      const x = this.position.x - center.x - OPENING_HOTEL.computer.x;
      const z = this.position.z - center.z - OPENING_HOTEL.computer.z;
      this.camera.position.set(center.x + (portrait ? 6.8 : 4.8) + x * .28, center.y + (portrait ? 4.7 : 3.9), center.z + (portrait ? 22.8 : 17.3) + z * .28);
      this.camera.lookAt(center.x - (portrait ? 2.7 : 3.35) + x * .55, center.y + 1.95, center.z + (portrait ? 7.4 : 6.25) + z * .35);
      this.camera.fov = portrait ? 80 : 55;
      this.camera.near = .12; this.camera.updateProjectionMatrix();
    } else if (!this.firstPerson && hotelCall) {
      const { center } = hotel;
      this.camera.position.set(center.x - 13.45, center.y + 3.3, center.z + 22.3);
      this.camera.lookAt(this.position.x - .55, this.position.y + 2, this.position.z);
      this.camera.fov = this.camera.aspect < .85 ? 72 : 57;
      this.camera.near = .12; this.camera.updateProjectionMatrix();
    } else if (!this.firstPerson && this.openingHotel?.phase === 'ladder_ready' && this.hotelAlleyGuard) {
      const { center } = hotel, guard = this.hotelAlleyGuard, mix = THREE.MathUtils.lerp;
      this.camera.position.set(center.x + 10.9, center.y + 9, center.z - 33.1);
      this.camera.lookAt(mix(this.position.x, guard.x, .45), mix(this.position.y, guard.y, .45) + 1.25, mix(this.position.z, guard.z, .45));
      this.camera.fov = this.camera.aspect < .85 ? 72 : 58;
      this.camera.near = .12; this.camera.updateProjectionMatrix();
    } else if (!this.firstPerson && (hotelClimb !== undefined || hotelOutside)) {
      const { center, depth } = hotel;
      const { transfer } = openingHotelClimbPose(hotelClimb ?? 0);
      const cover = hotelDive?.cover ?? 0, brace = hotelDive?.brace ?? 0;
      // Keep the lens outside the window and on Trinity's side of the ladder.
      this.camera.position.set(center.x + 4.15, this.position.y + 1.7, center.z - depth / 2 - 1.25);
      this.camera.lookAt(this.position.x, this.position.y + THREE.MathUtils.lerp(1.52, 1.15, transfer) - .5 * cover - .22 * brace, this.position.z);
      this.camera.fov = this.camera.aspect < .85 ? 66 + 7 * cover : 62 + 3 * cover;
      this.camera.near = .12;
      this.camera.updateProjectionMatrix();
    } else if (stairwellExit) {
      const { center } = FILM_SETS.film_hotel_roofs, t = stairwellExit.elapsed;
      const inside = t >= OPENING_ROOF_EXIT.land, descending = t >= OPENING_ROOF_EXIT.walk;
      const portrait = this.camera.aspect < .85;
      const x = inside ? (portrait ? 1.9 : 2.85) : (portrait ? 1.55 : 2.75);
      const lead = inside && !descending ? (portrait ? -4.65 : -3.7) : descending ? (portrait ? 5.3 : 4.25) : (portrait ? 8.8 : 7.4);
      this.camera.position.set(this.position.x + x, this.position.y + (inside ? 3.05 : 3.85), this.position.z + lead);
      this.camera.lookAt(center.x, this.position.y + (inside && !descending ? .88 : 1.75), this.position.z - (descending ? .6 : 0));
      this.camera.fov = portrait ? 76 : 60;
      this.camera.near = .12; this.camera.updateProjectionMatrix();
    } else if (phoneExit && state.currentLocation === 'film_wells_phone') {
      const { center, width, depth } = FILM_SETS.film_wells_phone;
      this.camera.fov = Math.max(57, THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(35)) / this.camera.aspect)));
      this.camera.near = .1; this.camera.updateProjectionMatrix();
      const hit = !openingAnswer && openingHit;
      const rise = wellsCurbside ? WELLS_CURB.height : 0;
      if (wellsElapsed !== undefined && wellsElapsed >= WELLS_AFTERMATH.bootShot) {
        this.wellsAftermathCamera(wellsElapsed, wellsCurbside);
      } else if (hit) {
        const { origin, direction } = hit, side = origin.x * direction.z >= 0 ? 1 : -1;
        const x = origin.x + direction.x * 13 - direction.z * 9 * side, z = origin.z + direction.z * 13 + direction.x * 9 * side;
        const nearWall = wellsCurbside ? WELLS_CURB.wallZ + .65 : 1 - depth / 2;
        this.camera.position.set(center.x + THREE.MathUtils.clamp(x, 1 - width / 2, width / 2 - 1), center.y + 8 + rise,
          center.z + THREE.MathUtils.clamp(z, nearWall, depth / 2 - 1));
        this.camera.lookAt(center.x + origin.x + direction.x * 2.8, center.y + 2.5 + rise, center.z + origin.z + direction.z * 2.8);
      } else if (wellsCurbside) {
        // Frame the pavement and the wall the booth is pushed against from the open street.
        this.camera.fov = Math.max(54, THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(42)) / this.camera.aspect)));
        this.camera.updateProjectionMatrix();
        this.camera.position.set(center.x - 17.5, center.y + 4.5 + rise, center.z + WELLS_CURB.wallZ + 9.5);
        this.camera.lookAt(center.x + 1.8, center.y + 2.6 + rise, center.z - 28.2);
      } else {
        this.camera.position.set(center.x - 17, center.y + 7, center.z - 45);
        this.camera.lookAt(center.x + 3, center.y + 2.5 + rise, center.z - 26.5);
      }
    } else if (alarmView) {
      // A separate room view; Neo retains his position, movement and first-person look.
      const center = FILM_SETS.film_ambush_house.center, portrait = this.camera.aspect < .85;
      this.camera.fov = portrait ? 78 : 64; this.camera.updateProjectionMatrix();
      this.camera.position.set(center.x - 20.5, center.y + 4.7, center.z - 10);
      this.camera.lookAt(center.x - 15.6, center.y + 1.1, center.z - 15);
    } else if (state.id === 'niobe' && state.currentLocation === 'film_hammer_route' && !this.motion.hammerPilot
      && this.hammerPreparation?.station && this.hammerPreparation.elapsed >= 11.4 && !this.firstPerson
      && this.motion.speed < .1 && !['KeyW', 'KeyA', 'KeyS', 'KeyD'].some(key => this.keys.has(key))) {
      const flight = newHammerFlight(), center = FILM_SETS.film_hammer_route.center;
      const point = hammerCrewRoot(flight, 'ghost', this.hammerPreparation), eye = hammerShipPoint(flight, { x: -2.18, y: 1.25, z: 10.04 });
      this.camera.near = .06; this.camera.fov = this.camera.aspect < .85 ? 88 : 78; this.camera.updateProjectionMatrix();
      this.camera.position.set(center.x + eye.x, center.y + eye.y, center.z + eye.z);
      this.camera.lookAt(center.x + point.x, center.y + point.y + 1.3, center.z + point.z + .15);
    } else if (this.motion.logosPilot) {
      this.syncLogosCamera(group);
    } else if (this.motion.hammerPilot) {
      const flight = this.motion.hammerPilot.flight, center = FILM_SETS.film_hammer_route.center, ship = hammerShipPose(flight);
      if (this.motion.hammerPilot.role === 'ghost' && flight.gunnery) {
        const rotation = new THREE.Quaternion().setFromEuler(new THREE.Euler(ship.pitch, ship.yaw, ship.roll, 'YXZ'));
        const focus = hammerShipPoint(flight, { x: 0, y: .52, z: 14.15 });
        this.camera.up.set(0, 1, 0).applyQuaternion(rotation);
        if (this.firstPerson) {
          const head = group.getObjectByName(`${state.id}-head`) ?? group.getObjectByName('head'); group.updateWorldMatrix(true, true);
          const eye = head ? head.localToWorld((head.userData.cameraEye as THREE.Vector3 | undefined)?.clone() ?? new THREE.Vector3(0, .1, .32)) : target;
          this.camera.position.copy(eye);
        } else {
          const eye = hammerShipPoint(flight, { x: -1.55, y: 1.32, z: 10.25 });
          this.camera.position.set(center.x + eye.x, center.y + eye.y, center.z + eye.z);
        }
        this.camera.lookAt(center.x + focus.x, center.y + focus.y, center.z + focus.z);
      } else if (this.firstPerson) {
        const head = group.getObjectByName(`${state.id}-head`) ?? group.getObjectByName('head'); group.updateWorldMatrix(true, true);
        const eye = head ? head.localToWorld((head.userData.cameraEye as THREE.Vector3 | undefined)?.clone() ?? new THREE.Vector3(0, .1, .32)) : target;
        const relative = this.yaw - ship.yaw - Math.PI;
        const rotation = new THREE.Quaternion().setFromEuler(new THREE.Euler(ship.pitch, ship.yaw, ship.roll, 'YXZ'));
        const forward = flight.maneuver
          ? new THREE.Vector3(-Math.sin(relative) * Math.cos(this.pitch), -Math.sin(this.pitch), -Math.cos(relative) * Math.cos(this.pitch)).applyQuaternion(rotation)
          : new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
        this.camera.up.set(0, 1, 0).applyQuaternion(rotation);
        this.camera.position.copy(eye); this.camera.lookAt(eye.clone().add(forward));
      } else {
        const relative = this.yaw - ship.yaw - Math.PI;
        const offset = new THREE.Vector3(0, 5.3 + Math.sin(this.pitch) * 5, this.camera.aspect < .85 ? 31 : 26).applyAxisAngle(new THREE.Vector3(0, 1, 0), relative);
        const eye = hammerShipPoint(flight, offset), focus = hammerShipPoint(flight, { x: 0, y: -.6, z: -7 });
        if (flight.maneuver) {
          const station = hammerProjectPoint(eye, 175 - flight.z), section = hammerTunnelSection(station.distance);
          const shrink = Math.min(1, .9 / Math.max(.01, Math.hypot(station.x / section.width, station.y / section.height)));
          Object.assign(eye, hammerRoutePoint(Math.max(-23, Math.min(373, station.distance)), { x: station.x * shrink, y: station.y * shrink, z: 0 }));
          for (const beam of HAMMER_BEAMS) {
            const frame = hammerRouteFrame(beam.distance), inverse = new THREE.Quaternion().setFromEuler(new THREE.Euler(frame.pitch, frame.yaw, 0, 'YXZ')).invert();
            const origin = new THREE.Vector3(focus.x - frame.x, focus.y - frame.y, focus.z - frame.z).applyQuaternion(inverse);
            const offset = new THREE.Vector3(eye.x - focus.x, eye.y - focus.y, eye.z - focus.z), length = offset.length();
            const box = new THREE.Box3(new THREE.Vector3(-beam.width / 2, beam.y - beam.height / 2, -beam.depth / 2), new THREE.Vector3(beam.width / 2, beam.y + beam.height / 2, beam.depth / 2)).expandByScalar(.8);
            const hit = new THREE.Ray(origin, offset.clone().applyQuaternion(inverse).normalize()).intersectBox(box, new THREE.Vector3());
            if (hit && hit.distanceTo(origin) < length) {
              offset.multiplyScalar(Math.max(0, hit.distanceTo(origin) - .15) / length);
              Object.assign(eye, { x: focus.x + offset.x, y: focus.y + offset.y, z: focus.z + offset.z });
            }
          }
        } else {
          eye.z = Math.min(189, eye.z);
          const tunnel = hammerCenter(eye.z), height = hammerHeight(eye.z), radius = hammerHalfWidth(eye.z) - .8;
          const x = eye.x - tunnel, y = (eye.y - height) / .9, shrink = Math.min(1, radius / Math.max(.01, Math.hypot(x, y)));
          eye.x = tunnel + x * shrink; eye.y = height + y * .9 * shrink;
        }
        this.camera.position.set(center.x + eye.x, center.y + eye.y, center.z + eye.z);
        this.camera.lookAt(center.x + focus.x, center.y + focus.y, center.z + focus.z);
      }
    } else if (state.id === 'niobe' && state.currentLocation === 'film_hammer_route' && !this.firstPerson) {
      const center = FILM_SETS.film_hammer_route.center;
      this.camera.near = .08; this.camera.updateProjectionMatrix();
      const offset = new THREE.Vector3(2.2, 3.3, 6.6).applyAxisAngle(new THREE.Vector3(0, 1, 0), this.yaw + Math.PI);
      this.camera.position.copy(this.position).add(offset);
      this.camera.position.x = THREE.MathUtils.clamp(this.camera.position.x, center.x - 3.4, center.x + 3.4);
      this.camera.position.z = Math.max(center.z + 167, this.camera.position.z);
      this.camera.position.z = Math.min(center.z + 189, this.camera.position.z);
      if (this.camera.position.z > center.z + 184.9) {
        const t = (center.z + 184.9 - this.position.z) / (this.camera.position.z - this.position.z);
        const crossing = THREE.MathUtils.lerp(this.position.x, this.camera.position.x, t) - center.x;
        if (Math.abs(crossing) > 1.9) this.camera.position.z = center.z + 184.2;
      }
      const x = (this.camera.position.x - center.x) / 4.08;
      const ceiling = center.y + hammerHeight(175) + 1.1 + 1.4 * Math.sqrt(1 - x * x) - .3;
      this.camera.position.y = Math.min(ceiling, this.camera.position.y);
      this.camera.lookAt(this.position.x, this.position.y + 1.45, this.position.z);
    } else if (this.motion.sourcePortal) {
      const portal = this.motion.sourcePortal, center = FILM_SETS.film_source_corridor.center;
      group.updateWorldMatrix(true, true);
      if (this.firstPerson) {
        const head = group.getObjectByName('head'), localEye = head?.userData.cameraEye as THREE.Vector3 | undefined;
        const eye = head ? head.localToWorld(localEye?.clone() ?? new THREE.Vector3(0, .1, .23)) : target;
        const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
        this.camera.position.copy(eye); this.camera.lookAt(eye.clone().add(forward));
      } else {
        const handoff = ['listening', 'offering', 'key_ready', 'taking'].includes(portal.phase);
        const focus = handoff ? new THREE.Vector3(center.x + .8, center.y + .45, center.z - 44.2) : target.clone().add(new THREE.Vector3(0, 1.1, 0));
        const offset = handoff ? new THREE.Vector3(3.8, 3.7, 2.8).multiplyScalar(Math.min(1.25, Math.max(1, .9 / this.camera.aspect))) : new THREE.Vector3(3.2, 3.3, 6);
        if (!handoff) offset.applyAxisAngle(new THREE.Vector3(0, 1, 0), this.yaw + Math.PI);
        this.camera.position.copy(focus).add(offset);
        if (this.camera.position.z > center.z - 39) this.camera.position.x = THREE.MathUtils.clamp(this.camera.position.x, center.x - 3.7, center.x + 3.7);
        this.camera.lookAt(focus);
      }
    } else if (this.motion.trinityTerminal) {
      group.updateWorldMatrix(true, true);
      if (this.firstPerson) {
        const head = group.getObjectByName('head'), localEye = head?.userData.cameraEye as THREE.Vector3 | undefined;
        const eye = head ? head.localToWorld(localEye?.clone() ?? new THREE.Vector3(0, .1, .23)) : target;
        const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
        this.camera.position.copy(eye); this.camera.lookAt(eye.clone().add(forward));
      } else {
        const center = FILM_SETS.film_backup_station.center, p = TRINITY_TERMINAL.screen;
        const focus = new THREE.Vector3(center.x + p.x, center.y + 1.35, center.z + p.z + 1.1);
        const offset = new THREE.Vector3(4.6, 2.8, 5.5).multiplyScalar(Math.max(1, .9 / this.camera.aspect));
        offset.applyAxisAngle(new THREE.Vector3(0, 1, 0), THREE.MathUtils.clamp(this.yaw - state.rotation, -.35, .35));
        this.camera.position.copy(focus).add(offset); this.camera.lookAt(focus);
      }
    } else if (this.motion.trinityRelay) {
      const relay = this.motion.trinityRelay, center = FILM_SETS.film_neb_deck.center;
      if (this.firstPerson) {
        group.updateWorldMatrix(true, true);
        const head = group.getObjectByName('head'), localEye = head?.userData.cameraEye as THREE.Vector3 | undefined;
        const eye = head ? head.localToWorld(localEye?.clone() ?? new THREE.Vector3(0, .1, .23))
          : new THREE.Vector3(this.position.x, this.position.y + 2.99 - trinityRelaySeat(relay) * .8, this.position.z);
        const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
        this.camera.position.copy(eye); this.camera.lookAt(eye.clone().add(forward));
      } else {
        const link = trinityRelayRoot({ ...relay, role: 'link' });
        const focus = new THREE.Vector3((this.position.x + center.x + link.x) / 2, center.y + 1.4,
          (this.position.z + center.z + link.z) / 2);
        const separation = Math.hypot(this.position.x - center.x - link.x, this.position.z - center.z - link.z);
        const offset = new THREE.Vector3(5.5, 3.4, 8.5).multiplyScalar(Math.max(1, 1 / this.camera.aspect) * (1 + separation / 17));
        offset.applyAxisAngle(new THREE.Vector3(0, 1, 0), THREE.MathUtils.clamp(this.yaw - state.rotation, -.55, .55));
        this.camera.position.copy(focus).add(offset); this.camera.lookAt(focus);
      }
    } else if (arrest && arrest.phase !== 'approaching') {
      const head = group.getObjectByName('head'); group.updateWorldMatrix(true, true);
      const eye = head ? head.localToWorld(new THREE.Vector3(0, .1, .32)) : new THREE.Vector3(this.position.x, this.position.y + 2.2, this.position.z);
      if (this.firstPerson) {
        const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
        this.camera.position.copy(eye); this.camera.lookAt(eye.clone().add(forward));
      } else if (arrestMirrorShot(arrest) && arrest.observed) {
        const mirror = arrestBikePoint(ARREST_BIKE.mirror.x, ARREST_BIKE.mirror.z); mirror.y = ARREST_BIKE.mirror.y;
        const view = arrestBikePoint(ARREST_BIKE.view.x, ARREST_BIKE.view.z);
        this.camera.position.set(view.x, ARREST_BIKE.view.y, view.z); this.camera.lookAt(mirror.x, mirror.y, mirror.z);
      } else {
        const point = arrestCarPoint(this.camera.aspect < .85 ? -11 : -9, 4.5, arrest);
        this.camera.position.set(point.x, 3.7, point.z); this.camera.lookAt(eye);
      }
    } else if (this.bridgeCaught) {
      const pursuer = new THREE.Vector3(this.bridgeCaught.x, this.position.y, this.bridgeCaught.z);
      if (this.firstPerson) {
        const eye = new THREE.Vector3(this.position.x, this.position.y + 2.99, this.position.z);
        const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
        this.camera.position.copy(eye); this.camera.lookAt(eye.clone().add(forward));
      } else {
        const neo = new THREE.Vector3(this.position.x, this.position.y, this.position.z);
        const towardPursuer = pursuer.clone().sub(neo).normalize();
        const focus = neo.clone().add(pursuer).multiplyScalar(.5); focus.y += 2.65;
        const ideal = focus.clone().add(new THREE.Vector3(towardPursuer.z, 0, -towardPursuer.x).multiplyScalar(this.camera.aspect < .8 ? 9 : 7));
        ideal.y += 1.8;
        if (resetCamera || bridgeCaptureStarting) this.camera.position.copy(ideal);
        else this.camera.position.lerp(ideal, 1 - Math.exp(-8 * delta));
        this.camera.lookAt(focus);
      }
    } else if (!this.firstPerson && this.motion.templeDefense?.role === 'lock' && ['orders', 'breach', 'waiting'].includes(this.motion.templeDefense.phase)) {
      const gesture = this.motion.templeDefense, center = FILM_SETS.film_zion_temple.center;
      const waiting = gesture.phase === 'waiting', breach = gesture.phase === 'breach';
      const lift = breach ? THREE.MathUtils.smoothstep(gesture.elapsed, 0, 2.1) : 0;
      const ideal = new THREE.Vector3(center.x + (waiting ? 3 : breach ? 0 : 7), center.y + (waiting ? 4.5 : breach ? 2.8 : 6.5), center.z + (waiting ? -12 : breach ? -48 : -31));
      const focus = new THREE.Vector3(center.x + (waiting ? -1.9 : 0), center.y + (waiting ? 1.8 : 2.5 + 20 * lift), center.z + (waiting ? -18 : breach ? -60 - 45 * lift : -46));
      if (resetCamera) this.camera.position.copy(ideal); else this.camera.position.lerp(ideal, 1 - Math.exp(-8 * delta));
      this.camera.lookAt(focus);
    } else if (this.motion.government) {
      const gesture = this.motion.government; const center = FILM_SETS[state.currentLocation].center;
      if (this.firstPerson) {
        const pose = governmentPose(gesture); const eyeHeight = gesture.kind === 'questioning' ? 2.18 : 2.99 - pose.bend * 1.38 - pose.fall * 1.25;
        const eye = new THREE.Vector3(this.position.x, this.position.y + eyeHeight, this.position.z);
        const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
        this.camera.position.copy(eye); this.camera.lookAt(eye.clone().add(forward));
      } else {
        const origin = new THREE.Vector3(center.x, center.y - 1, center.z); let ideal: THREE.Vector3; let focus: THREE.Vector3;
        if (gesture.kind === 'questioning') {
          const alarm = gesture.phase === 'alarm'; const close = gesture.phase === 'monologue' ? THREE.MathUtils.smoothstep(gesture.elapsed, 2.4, 8.5) : 0;
          const portrait = this.camera.aspect < .85;
          ideal = alarm ? new THREE.Vector3(portrait ? -13.8 : -11.2, 5.6, 1.5)
            : new THREE.Vector3(portrait ? -12.5 : -9.6, 4.9, 2.3).lerp(new THREE.Vector3(portrait ? -10.5 : -7.4, 4.25, -.2), close);
          focus = alarm ? new THREE.Vector3(.5, 3.25, -5.8) : new THREE.Vector3(0, 2.8, -4.1);
        } else if (gesture.phase === 'opening') {
          const reverse = THREE.MathUtils.smoothstep(gesture.elapsed, 1.6, 3.2);
          ideal = new THREE.Vector3(-11.5, 5.2, 7.5).lerp(new THREE.Vector3(10.8, 4.8, 5.2), reverse);
          focus = new THREE.Vector3(0, 3, -3.1);
        } else if (gesture.phase === 'bullet_time') {
          const swing = Math.sin(gesture.elapsed * .48) * 2.1;
          ideal = new THREE.Vector3(this.camera.aspect < .85 ? 21.8 : 12.2, this.camera.aspect < .85 ? 5 : 4.2 + Math.sin(gesture.elapsed * .7) * .35, (this.camera.aspect < .85 ? 3.5 : 5.2) + swing);
          focus = new THREE.Vector3(0, 2.55, -3.1);
        } else if (gesture.phase === 'trinity') {
          const reverse = THREE.MathUtils.smoothstep(gesture.elapsed, 2.1, 3.6);
          const portrait = this.camera.aspect < .85;
          const orbit = reverse * Math.PI;
          ideal = portrait
            ? new THREE.Vector3(-29 * Math.cos(orbit), THREE.MathUtils.lerp(7.4, 6.2, reverse), .8 + Math.sin(orbit) * 26 + reverse * 6.2)
            : new THREE.Vector3(-15 * Math.cos(orbit), THREE.MathUtils.lerp(5.2, 4.7, reverse), -2 + Math.sin(orbit) * 13 + reverse * 7);
          focus = (portrait ? new THREE.Vector3(-1.4, 2.7, -1.6) : new THREE.Vector3(-.8, 2.55, -5.5))
            .lerp(portrait ? new THREE.Vector3(-1.6, 2.55, .4) : new THREE.Vector3(-1.8, 2.45, 2.8), reverse);
        } else {
          const boarding = THREE.MathUtils.smoothstep(gesture.elapsed, 1.2, 4.4); const portrait = this.camera.aspect < .85;
          ideal = (portrait ? new THREE.Vector3(48, 13.5, 16) : new THREE.Vector3(35, 10, 8))
            .lerp(portrait ? new THREE.Vector3(42, 11, 9) : new THREE.Vector3(31, 8.5, 4), boarding);
          focus = new THREE.Vector3(7, 4, -20).lerp(new THREE.Vector3(6, 4, -20), boarding);
        }
        ideal.add(origin); focus.add(origin);
        if (resetCamera || gesture.elapsed < .12) this.camera.position.copy(ideal); else this.camera.position.lerp(ideal, 1 - Math.exp(-8 * delta));
        this.camera.lookAt(focus);
      }
    } else if (this.motion.airRescue) {
      const gesture = this.motion.airRescue; const center = FILM_SETS[state.currentLocation].center;
      if (this.firstPerson) {
        const pose = airRescuePose(gesture); const eyeHeight = 2.82 - pose.strain * .72 - pose.fall * .38;
        const eye = new THREE.Vector3(this.position.x, this.position.y + eyeHeight, this.position.z);
        if (gesture.kind === 'office' && ['ready', 'approach', 'firing'].includes(gesture.phase)) {
          eye.set(this.position.x - .8, this.position.y + 2.95, this.position.z + .95);
        }
        if (gesture.kind === 'roof') { eye.x = center.x - 31.45; eye.y = Math.max(eye.y, center.y + 3.15); }
        const partner = gesture.kind === 'office' && ['leap_window', 'catching', 'done'].includes(gesture.phase) ? 'morpheus'
          : gesture.kind === 'roof' && ['impact', 'bracing', 'pulling', 'done'].includes(gesture.phase) ? 'trinity' : undefined;
        this.camera.position.copy(eye);
        if (partner) {
          const root = airRescueRoot(gesture, partner); this.camera.lookAt(center.x + root.x, center.y + root.y + 2.2, center.z + root.z);
        } else {
          const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
          this.camera.lookAt(eye.clone().add(forward));
        }
      } else {
        const origin = new THREE.Vector3(center.x, center.y - 1, center.z); const portrait = this.camera.aspect < .85;
        let ideal: THREE.Vector3; let focus: THREE.Vector3;
        if (gesture.kind === 'office') {
          const catching = gesture.phase === 'leap_window' || gesture.phase === 'catching' || gesture.phase === 'done';
          const catchProgress = gesture.phase === 'catching' || gesture.phase === 'done'
            ? THREE.MathUtils.smoothstep(gesture.elapsed, 0, 3.8) : 0;
          ideal = catching
            ? (portrait ? new THREE.Vector3(-36, 12, -49) : new THREE.Vector3(-26, 10, -47)).lerp(portrait ? new THREE.Vector3(-28, 9, -39) : new THREE.Vector3(-22, 8, -39), catchProgress)
            : (portrait ? new THREE.Vector3(-42, 14, -51) : new THREE.Vector3(-28, 11, -49));
          focus = catching ? new THREE.Vector3(1.5, 4, -30).lerp(new THREE.Vector3(2.5, 4.5, -30.5), catchProgress)
            : new THREE.Vector3(0, 4.6, -31);
        } else if (gesture.phase === 'impact') {
          ideal = portrait ? new THREE.Vector3(44, 17, 10) : new THREE.Vector3(34, 13, 5);
          focus = new THREE.Vector3(-1.5, 2.4, -28);
        } else if (gesture.phase === 'bracing') {
          const sway = Math.sin(gesture.elapsed * .7) * 1.6;
          ideal = new THREE.Vector3(portrait ? -48 : -43, portrait ? 5 : 4.5, -17 + sway);
          focus = new THREE.Vector3(-31.5, -3.8, -27);
        } else {
          const crash = THREE.MathUtils.smoothstep(gesture.elapsed, 1.8, 3.1);
          const recovery = THREE.MathUtils.smoothstep(gesture.elapsed, 4.2, AIR_RESCUE.roof.pulling);
          ideal = (portrait ? new THREE.Vector3(-46, 8, -12) : new THREE.Vector3(-42, 8, -8))
            .lerp(portrait ? new THREE.Vector3(-42, 11, -10) : new THREE.Vector3(-38, 10, -8), crash)
            .lerp(portrait ? new THREE.Vector3(-38, 9, -8) : new THREE.Vector3(-35, 8, -6), recovery);
          focus = new THREE.Vector3(-31, -3, -29).lerp(new THREE.Vector3(-24, 0, -34), crash)
            .lerp(new THREE.Vector3(-29, 3, -23), recovery);
        }
        ideal.add(origin); focus.add(origin);
        if (resetCamera || gesture.elapsed < .12) this.camera.position.copy(ideal); else this.camera.position.lerp(ideal, 1 - Math.exp(-8 * delta));
        this.camera.lookAt(focus);
      }
    } else if (this.motion.matrixEscape && escapeCinematic) {
      const gesture = this.motion.matrixEscape; const center = FILM_SETS[state.currentLocation].center;
      const origin = new THREE.Vector3(center.x, center.y - 1, center.z); const pose = matrixEscapePose(gesture);
      const citySwap = gesture.kind === 'city' && gesture.phase === 'possession' && gesture.elapsed >= MATRIX_ESCAPE.city.truckDodge;
      if (this.firstPerson) {
        const eyeHeight = 2.99 - pose.grapple * .82 - pose.brace * .52;
        const eye = new THREE.Vector3(this.position.x, this.position.y + eyeHeight, this.position.z);
        let look: THREE.Vector3 | undefined;
        const focusRole = gesture.kind === 'subway'
          ? gesture.phase === 'body_swap' ? 'citizen_13' : 'smith'
          : gesture.phase === 'phone_failure' ? 'citizen_13' : citySwap ? 'citizen_14' : undefined;
        if (gesture.phase === 'crew_exit' && gesture.crewExit) {
          const exit = gesture.crewExit, root = subwayCrewRoot(exit.roles[exit.index], exit.elapsed);
          look = new THREE.Vector3(center.x + root.x, center.y + root.y + 2.25, center.z + root.z);
        } else if (focusRole) {
          const root = matrixEscapeRoot(gesture, focusRole); look = new THREE.Vector3(center.x + root.x, center.y + root.y + 2.25, center.z + root.z);
        }
        this.camera.position.copy(eye);
        if (look) this.camera.lookAt(look);
        else {
          const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
          this.camera.lookAt(eye.clone().add(forward));
        }
      } else {
        const portrait = this.camera.aspect < .85; let ideal: THREE.Vector3; let focus: THREE.Vector3;
        if (gesture.kind === 'subway') {
          if (gesture.phase === 'crew_exit') {
            ideal = new THREE.Vector3(portrait ? -18 : -13, portrait ? 7.2 : 5.4, 24);
            focus = new THREE.Vector3(-3, 2.7, 33);
          } else if (gesture.phase === 'phone_shot' || gesture.phase === 'stance') {
            const turn = gesture.phase === 'stance' ? THREE.MathUtils.smoothstep(gesture.elapsed, 0, 1.8) : 0;
            ideal = new THREE.Vector3(portrait ? 18 : 13, 5.4, 26).lerp(new THREE.Vector3(portrait ? 15 : 11, 4.7, 13), turn);
            focus = new THREE.Vector3(-2, 2.7, 18).lerp(new THREE.Vector3(0, 2.65, 6), turn);
          } else if (gesture.phase === 'wall_break') {
            const crash = THREE.MathUtils.smoothstep(gesture.elapsed, .35, 2.2);
            ideal = new THREE.Vector3(4, 5.8, 12).lerp(new THREE.Vector3(-8, 4.8, 11), crash);
            focus = new THREE.Vector3(-7, 2.7, 1).lerp(new THREE.Vector3(-17, 2.5, 1), crash);
          } else if (gesture.phase === 'body_swap') {
            const transform = THREE.MathUtils.smoothstep(gesture.elapsed, .45, 2.1);
            ideal = new THREE.Vector3(portrait ? 5 : 2.5, 4.4, -14).lerp(new THREE.Vector3(portrait ? 4 : 1.5, 3.8, -17), transform);
            focus = new THREE.Vector3(-8, 2.7, -27);
          } else {
            const train = gesture.phase === 'train_window' ? THREE.MathUtils.smoothstep(gesture.elapsed, .2, 3.4) : 0;
            ideal = new THREE.Vector3(portrait ? 10.5 : 9.5, 5.2, 2).lerp(new THREE.Vector3(portrait ? 9.5 : 8.5, 4.2, -11), train);
            focus = new THREE.Vector3(16, 1.5, -6);
          }
        } else if (gesture.phase === 'briefing') {
          ideal = new THREE.Vector3(portrait ? 17 : 13, 6, 43); focus = new THREE.Vector3(0, 2.8, 29);
        } else if (gesture.phase === 'phone_failure') {
          ideal = new THREE.Vector3(portrait ? 15 : 11, 4.8, 9); focus = new THREE.Vector3(-3, 2.6, 17);
        } else if (citySwap) {
          ideal = new THREE.Vector3(portrait ? -19 : -14, 4.6, -18); focus = new THREE.Vector3(-5, 2.6, -27);
        } else if (gesture.phase === 'door' || gesture.phase === 'done') {
          ideal = new THREE.Vector3(portrait ? 18 : 14, portrait ? 8 : 7, portrait ? -21 : -23); focus = new THREE.Vector3(0, 3.1, -43);
        } else {
          const truck = gesture.phase === 'possession' ? 1 : gesture.phase === 'truck_window' ? THREE.MathUtils.smoothstep(gesture.elapsed, .2, 3) : 0;
          ideal = new THREE.Vector3(14, portrait ? 8 : 7.5, portrait ? -36 : -34)
            .lerp(new THREE.Vector3(13, portrait ? 7 : 6.5, portrait ? -32 : -30), truck);
          focus = new THREE.Vector3(7, 2.4, -10.5);
          if (gesture.phase === 'possession') focus.x = (7 + matrixEscapeRoot(gesture, 'neo').x) / 2;
        }
        ideal.add(origin); focus.add(origin);
        if (resetCamera || gesture.elapsed < .12) this.camera.position.copy(ideal); else this.camera.position.lerp(ideal, 1 - Math.exp(-8 * delta));
        this.camera.lookAt(focus);
      }
    } else if (this.motion.catch && catchCinematic) {
      const gesture = this.motion.catch, center = FILM_SETS[state.currentLocation].center;
      const origin = new THREE.Vector3(center.x, center.y - 1, center.z);
      if (this.firstPerson) {
        const lowered = ['landing', 'extract_ready', 'extracting', 'pulse', 'reviving'].includes(gesture.phase);
        const eye = new THREE.Vector3(this.position.x, this.position.y + (lowered ? 1.9 : 2.85), this.position.z);
        this.camera.position.copy(eye);
        const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
        this.camera.lookAt(eye.clone().add(forward));
      } else {
        const portrait = this.camera.aspect < .8, flying = gesture.phase === 'flight';
        const heading = gesture.yaw ?? Math.PI;
        const patient = new THREE.Vector3(CATCH.patient.x, .85, CATCH.patient.z - 1.17).add(origin);
        const medical = ['extract_ready', 'extracting', 'pulse', 'reviving', 'done'].includes(gesture.phase) || gesture.phase === 'failed' && gesture.checkpoint === 'pulse';
        const target = flying ? new THREE.Vector3(this.position.x, this.position.y + 1.8, this.position.z - 4)
          : gesture.phase === 'launch' || gesture.phase === 'departing' ? new THREE.Vector3(0, 18.3, 43).add(origin)
            : medical ? patient : new THREE.Vector3(this.position.x - .8, this.position.y + 1.7, this.position.z - .5)
              .lerp(patient, gesture.phase === 'landing' ? THREE.MathUtils.smoothstep(gesture.elapsed, 0, CATCH.landing) : 0);
        const ideal = gesture.phase === 'launch' || gesture.phase === 'departing' ? new THREE.Vector3(0, 20.3, 50).add(origin)
          : flying ? new THREE.Vector3(this.position.x - Math.sin(heading) * 10 + Math.cos(heading) * (portrait ? 2 : 4), this.position.y + 6, this.position.z - Math.cos(heading) * 10 - Math.sin(heading) * (portrait ? 2 : 4))
            : ['catching', 'ascent'].includes(gesture.phase) ? new THREE.Vector3(this.position.x + (portrait ? 6 : 9), this.position.y + 4, this.position.z - 7)
              : new THREE.Vector3(-5.8, 5.2, -23.8).add(origin);
        if (resetCamera || gesture.elapsed < .12) this.camera.position.copy(ideal);
        else this.camera.position.lerp(ideal, 1 - Math.exp(-9 * delta));
        this.camera.lookAt(target);
      }
    } else if (this.motion.reloaded && reloadedCinematic) {
      const framing = reloadedCamera(this.motion.reloaded, this.position, state.currentLocation, this.firstPerson, this.camera.aspect, this.yaw, this.pitch);
      if (this.firstPerson || resetCamera || this.motion.reloaded.elapsed < .12) this.camera.position.copy(framing.eye);
      else this.camera.position.lerp(framing.eye, 1 - Math.exp(-12 * delta));
      this.camera.lookAt(framing.target);
    } else if (this.motion.theOne && oneCinematic) {
      const gesture = this.motion.theOne; const center = FILM_SETS[state.currentLocation].center; const origin = new THREE.Vector3(center.x, center.y - 1, center.z);
      const pose = theOnePose(gesture);
      if (this.firstPerson) {
        const eyeHeight = gesture.kind === 'flight' ? 2.35 : pose.seated ? 2.42 : 2.99 - pose.wound * 1.25 - pose.fallen * 1.7;
        const eye = new THREE.Vector3(this.position.x, this.position.y + eyeHeight, this.position.z); this.camera.position.copy(eye);
        let focus: THREE.Vector3 | undefined;
        const role = gesture.kind === 'death' ? state.currentLocation === 'film_neb_deck' ? 'trinity' : 'smith'
          : gesture.kind === 'return' ? gesture.phase === 'emp' ? 'morpheus' : 'smith' : undefined;
        if (role) {
          const root = theOneRoot(gesture, role); focus = new THREE.Vector3(center.x + root.x, center.y + root.y + 2.15, center.z + root.z);
        }
        if (focus) this.camera.lookAt(focus);
        else if (gesture.kind === 'flight') this.camera.lookAt(eye.x, eye.y + .4, eye.z - 18);
        else {
          const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
          this.camera.lookAt(eye.clone().add(forward));
        }
      } else {
        const portrait = this.camera.aspect < .85; let ideal: THREE.Vector3; let focus: THREE.Vector3;
        if (state.currentLocation === 'film_neb_deck') {
          if (gesture.kind === 'death') {
            const close = gesture.phase === 'kiss' ? THREE.MathUtils.smoothstep(gesture.elapsed, .2, 1.55)
              : gesture.phase === 'revive' ? 1 - THREE.MathUtils.smoothstep(gesture.elapsed, 0, THE_ONE.death.shipCut) : 0;
            ideal = new THREE.Vector3(2, 4.8, portrait ? 3.5 : 1.5).lerp(new THREE.Vector3(4.8, 3.7, portrait ? .5 : -1), close);
            focus = new THREE.Vector3(5.1, 2.25, -5);
          } else {
            ideal = new THREE.Vector3(4, portrait ? 10 : 8.5, portrait ? 18 : 13); focus = new THREE.Vector3(4, 2.2, -2.8);
          }
          ideal.add(origin); focus.add(origin);
        } else if (state.currentLocation === 'film_final_phone') {
          if (gesture.phase === 'call') {
            ideal = new THREE.Vector3(portrait ? 13 : 10, 5.2, -14); focus = new THREE.Vector3(0, 2.6, -25); ideal.add(origin); focus.add(origin);
          } else {
            const distance = portrait ? 20 : 15; ideal = new THREE.Vector3(this.position.x + distance * .58, this.position.y + 7, this.position.z + distance);
            focus = new THREE.Vector3(this.position.x, this.position.y + 2, this.position.z - 3);
          }
        } else {
          if (gesture.kind === 'death') {
            ideal = new THREE.Vector3(5.35, 5.2, -8); focus = new THREE.Vector3(0, 2.25, -18);
          } else if (gesture.phase === 'dive' || gesture.phase === 'burst') {
            const reverse = gesture.phase === 'burst' ? THREE.MathUtils.smoothstep(gesture.elapsed, .3, 1.5) : 0;
            ideal = new THREE.Vector3(5.35, 4.8, -10).lerp(new THREE.Vector3(-5.35, 4.4, -12), reverse);
            focus = new THREE.Vector3(0, 2.25, -19.2);
          } else {
            ideal = new THREE.Vector3(5.35, 5.6, -3.2); focus = new THREE.Vector3(0, 2.35, -18.5);
          }
          ideal.add(origin); focus.add(origin);
        }
        if (resetCamera || gesture.elapsed < .12) this.camera.position.copy(ideal); else this.camera.position.lerp(ideal, 1 - Math.exp(-8 * delta));
        this.camera.lookAt(focus);
      }
    } else if (this.motion.lobbyEntry) {
      const gesture = this.motion.lobbyEntry;
      if (this.firstPerson) {
        const eye = new THREE.Vector3(this.position.x, this.position.y + 2.99, this.position.z);
        const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
        this.camera.position.copy(eye); this.camera.lookAt(eye.clone().add(forward));
      } else {
        const center = FILM_SETS.film_government_lobby.center; const origin = new THREE.Vector3(center.x, center.y - 1, center.z);
        const alarm = THREE.MathUtils.smoothstep(gesture.elapsed, LOBBY_ENTRY.alarmAt, LOBBY_ENTRY.drawAt);
        const portrait = this.camera.aspect < .85;
        const ideal = new THREE.Vector3(portrait ? 12.5 : 8.5, 5.7, 26.65)
          .lerp(new THREE.Vector3(portrait ? 12.9 : 9.2, 4.85, 26.45), alarm).add(origin);
        const focus = new THREE.Vector3(0, 2.6, 24).lerp(new THREE.Vector3(0, 2.4, 23.3), alarm).add(origin);
        if (resetCamera || gesture.elapsed < .12) this.camera.position.copy(ideal); else this.camera.position.lerp(ideal, 1 - Math.exp(-8 * delta));
        this.camera.lookAt(focus);
      }
    } else if (this.motion.club && !this.firstPerson) {
      const center = FILM_SETS.film_white_rabbit_club.center; const origin = new THREE.Vector3(center.x, center.y - 1, center.z);
      const intimate = ['whisper', 'question', 'reply'].includes(this.motion.club.phase);
      const close = intimate ? THREE.MathUtils.smoothstep(this.motion.club.phase === 'whisper' ? this.motion.club.elapsed : 2, 0, 2) : 0;
      const portrait = this.camera.aspect < 1;
      const ideal = new THREE.Vector3(portrait ? 12.8 : 11.5, 4.8, -1.2).lerp(new THREE.Vector3(6.72, 4.14, portrait ? -2.22 : -2.5), close).add(origin);
      const focus = new THREE.Vector3(6.7, 3.5, -5.2).lerp(new THREE.Vector3(6.77, 3.9, -4.51), close).add(origin);
      if (resetCamera) this.camera.position.copy(ideal); else this.camera.position.lerp(ideal, 1 - Math.exp(-7 * delta));
      this.camera.lookAt(focus);
    } else if (this.motion.morning && this.firstPerson) {
      const head = group.getObjectByName('head'); group.updateWorldMatrix(true, true);
      const eye = head ? head.localToWorld(new THREE.Vector3(0, .1, .23)) : target;
      if (this.morningAim) {
        const x = APARTMENT_ROOM.center.x + MORNING.alarm.x - eye.x, z = APARTMENT_ROOM.center.z + MORNING.alarm.z - eye.z;
        this.yaw = this.movementYaw = Math.atan2(x, z);
        this.pitch = Math.atan2(eye.y - MORNING.alarm.y - .255, Math.hypot(x, z)); this.morningAim = false;
      }
      const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
      this.camera.position.copy(eye); this.camera.lookAt(eye.clone().add(forward));
    } else if (this.motion.wakeCall && !this.firstPerson) {
      const call = this.motion.wakeCall; const center = FILM_SETS.film_anderson_flat.center; const origin = new THREE.Vector3(center.x, center.y - 1, center.z);
      const waking = call.phase === 'waking'; const rise = waking ? THREE.MathUtils.smoothstep(call.elapsed, 1.1, 3.5) : 1;
      const leaving = call.phase === 'leaving'; const crossing = leaving ? THREE.MathUtils.smoothstep(call.elapsed, 1.15, 3.9) : 0;
      const ideal = (waking ? new THREE.Vector3(15.4, 5.2, -5.2).lerp(new THREE.Vector3(8.3, 4.35, -4.8), rise)
        : leaving ? new THREE.Vector3(4.5, 4.6, 6.8).lerp(new THREE.Vector3(4.6, 4.7, 7.2), crossing)
          : new THREE.Vector3(-2.55, 4.35, -11.05)).add(origin);
      const focus = (waking ? new THREE.Vector3(10.1, 2.05, -9.2).lerp(new THREE.Vector3(6.2, 3.05, -8.9), rise)
        : leaving ? new THREE.Vector3(.8, 3.05, 11).lerp(new THREE.Vector3(.1, 3.05, 13), crossing)
          : new THREE.Vector3(-5.95, 3.15, -9.05)).add(origin);
      if (this.motion.morning) {
        ideal.copy(new THREE.Vector3(MORNING.alarm.x - 3.1, 4.1, -7.5).lerp(new THREE.Vector3(8.3, 4.35, -4.8), rise).add(origin));
        focus.copy(new THREE.Vector3(MORNING.bedX - .35, 1.92, -10.2).lerp(new THREE.Vector3(6.2, 3.05, -8.9), rise).add(origin));
      }
      if (resetCamera || call.elapsed < .12) this.camera.position.copy(ideal); else this.camera.position.lerp(ideal, 1 - Math.exp(-7 * delta));
      this.camera.lookAt(focus);
    } else if (this.motion.contact && this.performing && !this.firstPerson) {
      const contact = this.motion.contact, { phase, elapsed } = contact; const center = FILM_SETS.film_anderson_flat.center;
      const computer = apartmentAtComputer(phase); const book = phase === 'retrieving';
      const origin = new THREE.Vector3(center.x, center.y - 1, center.z);
      const ideal = (computer ? new THREE.Vector3(-6.6, 4.7, -7.1) : book ? new THREE.Vector3(9.3, 4.9, 3.1) : new THREE.Vector3(4.2, 5.4, 7.4)).add(origin);
      const focus = (computer ? new THREE.Vector3(-9, 2.9, -11.8) : book ? new THREE.Vector3(6, 2.1, 6) : new THREE.Vector3(0, 3.5, 12.3)).add(origin);
      if (computer && contact.chairMotion) {
        const pose = apartmentComputerPose(contact);
        ideal.lerp(new THREE.Vector3(-16, 5.6, -8.8).add(origin), 1 - pose.seated);
        focus.lerp(new THREE.Vector3(pose.x, 1.6, pose.z).add(origin), 1 - pose.seated);
      }
      if (contact.chairMotion === 'seated' && computer) {
        const portrait = this.camera.aspect < .85;
        const desk = phase === 'knocking' ? 1 - THREE.MathUtils.smoothstep(elapsed, 1.4, 2.2) : 1;
        ideal.lerp(new THREE.Vector3(-5.8, 3.95, -9.25).add(origin), desk);
        focus.lerp(new THREE.Vector3(-9.05, 2.95, -10.3).add(origin), desk);
        const reveal = phase === 'arrival' ? THREE.MathUtils.smoothstep(elapsed, .65, 2.45) : 1;
        if (phase === 'arrival') {
          const screen = APARTMENT_NETWORK.screen;
          ideal.lerp(new THREE.Vector3(screen.x, screen.y + .11, screen.z + 1.9).add(origin), 1 - reveal);
          focus.lerp(new THREE.Vector3(screen.x, screen.y, screen.z).add(origin), 1 - reveal);
        }
        const screenFov = Math.max(40, THREE.MathUtils.radToDeg(2 * Math.atan(.62 / this.camera.aspect)));
        this.camera.fov = THREE.MathUtils.lerp(screenFov, portrait ? 72 : 57, reveal);
        this.camera.updateProjectionMatrix();
      }
      if (book && contact.propMotion === 'minidisc') {
        const crouch = apartmentBookCrouch(contact);
        ideal.copy(new THREE.Vector3(this.camera.aspect < .85 ? 2 : 2.8, 4.6, -3.5).lerp(new THREE.Vector3(this.camera.aspect < .85 ? 2.8 : 3.6, 2.6, -3.6), crouch).add(origin));
        focus.copy(new THREE.Vector3(5.8, 2, -6.35).lerp(new THREE.Vector3(5.8, .75, -5.95), crouch).add(origin));
      }
      if (phase === 'inspecting') { ideal.copy(origin).add(new THREE.Vector3(-1.45, 4, 12.7)); focus.copy(origin).add(new THREE.Vector3(-.65, 3.42, 14.38)); }
      if (resetCamera || phase === 'arrival' || elapsed < .12) this.camera.position.copy(ideal); else this.camera.position.lerp(ideal, 1 - Math.exp(-8 * delta));
      this.camera.lookAt(focus);
    } else if (this.motion.workday?.role === 'neo' && this.motion.workday.phase === 'signing' && this.firstPerson) {
      const head = group.getObjectByName('head'); group.updateWorldMatrix(true, true);
      const eye = head ? head.localToWorld(new THREE.Vector3(0, .1, .23)) : target;
      if (this.signingAim) {
        const board = officeClipboardPoint(this.motion.workday), center = FILM_SETS.film_metacortex_floor.center;
        const x = center.x + board.x - eye.x, z = center.z + board.z - eye.z;
        this.yaw = this.movementYaw = Math.atan2(x, z);
        this.pitch = Math.atan2(eye.y - center.y + 1 - board.y, Math.hypot(x, z)); this.signingAim = false;
      }
      const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
      this.camera.position.copy(eye); this.camera.lookAt(eye.clone().add(forward));
    } else if (this.motion.workday && !this.firstPerson) {
      const signing = this.motion.workday.phase === 'signing'; const center = FILM_SETS.film_metacortex_floor.center;
      const origin = new THREE.Vector3(center.x, center.y - 1, center.z);
      const ideal = (signing ? new THREE.Vector3(10.5, 5.7, 4.6) : new THREE.Vector3(this.camera.aspect < 1 ? -10 : -14.6, this.camera.aspect < 1 ? 5.2 : 4.6, 31)).add(origin);
      const focus = (signing ? new THREE.Vector3(13.5, 3.15, 7.1) : new THREE.Vector3(-20.5, 3, 27.4)).add(origin);
      if (resetCamera || this.motion.workday.elapsed < .12) this.camera.position.copy(ideal); else this.camera.position.lerp(ideal, 1 - Math.exp(-8 * delta));
      this.camera.lookAt(focus);
    } else if (this.motion.training || this.motion.download?.phase === 'connecting') {
      const gesture = this.motion.training ?? { kind: 'download', elapsed: this.motion.download!.elapsed }; const center = FILM_SETS[state.currentLocation].center;
      if (this.firstPerson) {
        const seated = gesture.kind === 'download' || gesture.kind === 'jump_return';
        const head = seated || gesture.kind === 'jump_fall' || gesture.kind === 'red_dress' ? group.getObjectByName('head') : undefined;
        const localEye = (head?.userData.patientEye ?? head?.userData.cameraEye) as THREE.Vector3 | undefined;
        const eye = head ? head.localToWorld(localEye?.clone() ?? new THREE.Vector3(0, .18, .17)) : new THREE.Vector3(this.position.x, this.position.y + (seated ? 3.13 - .684 * (this.motion.download ? cabinSeat(gesture.elapsed) : 1) : 3), this.position.z);
        const pitch = this.pitch + (gesture.kind === 'jump_fall' ? jumpImpactPose(this.motion.training!.fall!, gesture.elapsed).prone * .7 : 0);
        const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(pitch), -Math.sin(pitch), Math.cos(this.yaw) * Math.cos(pitch));
        this.camera.position.copy(eye); this.camera.lookAt(eye.clone().add(forward));
      } else {
        const origin = new THREE.Vector3(center.x, center.y - 1, center.z); let ideal: THREE.Vector3; let focus: THREE.Vector3;
        if (gesture.kind === 'jump_fall') {
          const root = trainingRoot({ ...this.motion.training!, started: true }, 'neo'), landed = jumpImpactPose(this.motion.training!.fall!, gesture.elapsed).landed;
          ideal = new THREE.Vector3(root.x + 7, root.y + (landed ? 3 : 7), THREE.MathUtils.clamp(root.z + 4, -26, -17));
          focus = new THREE.Vector3(root.x, root.y + (landed ? .45 : 2), root.z);
        } else if (gesture.kind === 'jump_return') {
          const portrait = this.camera.aspect < .85;
          ideal = new THREE.Vector3(portrait ? -4 : -2, portrait ? 5.3 : 4.3, -2);
          focus = new THREE.Vector3(4.15, 2.6, -6.5);
        } else if (gesture.kind === 'download') {
          const portrait = this.camera.aspect < .85;
          ideal = new THREE.Vector3(portrait ? -4 : -1.3, portrait ? 7 : 5.1, 1.3);
          focus = new THREE.Vector3(9, 2.4, -6.9);
        } else if (gesture.kind === 'jump') {
          const root = trainingRoot({ kind: 'jump', elapsed: gesture.elapsed, started: true }, 'morpheus');
          ideal = new THREE.Vector3(12, 7.8, -7).lerp(new THREE.Vector3(9, 5.8, -28), THREE.MathUtils.smoothstep(gesture.elapsed, 1.7, 4.2));
          focus = new THREE.Vector3(root.x, Math.max(2.4, root.y + 1.8), root.z);
        } else {
          const root = trainingRoot({ ...this.motion.training!, started: true }, 'neo');
          const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
          focus = new THREE.Vector3(root.x, root.y + 3, root.z).addScaledVector(forward, 7);
          ideal = new THREE.Vector3(root.x, root.y + 3.6, root.z).addScaledVector(forward, -5.2);
          // A parallel shoulder offset exposes the threat without changing the player's look direction.
          const shoulder = new THREE.Vector3(-Math.cos(this.yaw), 0, Math.sin(this.yaw)).multiplyScalar(1.8);
          ideal.add(shoulder); focus.add(shoulder);
          const mentor = trainingRoot({ ...this.motion.training!, started: true }, 'morpheus');
          if (Math.hypot(ideal.x - mentor.x, ideal.z - mentor.z) < 2.8) ideal.y = root.y + 6.5;
        }
        ideal.add(origin); focus.add(origin);
        if (resetCamera || gesture.elapsed < .12) this.camera.position.copy(ideal); else this.camera.position.lerp(ideal, 1 - Math.exp(-7 * delta));
        this.camera.lookAt(focus);
      }
    } else if (this.motion.interlude) {
      const gesture = this.motion.interlude; const center = FILM_SETS[state.currentLocation].center;
      if (this.firstPerson) {
        const seated = gesture.kind !== 'console';
        const head = group.getObjectByName('head'); head?.updateWorldMatrix(true, false);
        const eye = head ? head.localToWorld((head.userData.cameraEye as THREE.Vector3 | undefined)?.clone() ?? new THREE.Vector3(0, .1, .23))
          : new THREE.Vector3(this.position.x, this.position.y + (seated ? 2.65 : 3), this.position.z);
        const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
        this.camera.position.copy(eye); this.camera.lookAt(eye.clone().add(forward));
      } else {
        const origin = new THREE.Vector3(center.x, center.y - 1, center.z); let ideal: THREE.Vector3; let focus: THREE.Vector3;
        if (gesture.kind === 'console') {
          const reverse = gesture.phase === 'responding' ? 1 : THREE.MathUtils.smoothstep(interludeAge(gesture), 4.5, 6.4);
          ideal = new THREE.Vector3(-5.5, 4.8, 1.5).lerp(new THREE.Vector3(-8, 4.3, -2.5), reverse);
          focus = new THREE.Vector3(5.1, 3.05, 6.35).lerp(new THREE.Vector3(6.4, 3.05, 6), reverse);
        } else if (gesture.kind === 'steak') {
          const portrait = this.camera.aspect < .85;
          ideal = new THREE.Vector3(portrait ? 8.2 : 6.4, 4, -12.7);
          focus = new THREE.Vector3(0, 2.65, -13);
        } else {
          const age = interludeAge(gesture), close = THREE.MathUtils.smoothstep(age, 3.8, 5) * (1 - THREE.MathUtils.smoothstep(age, 7.8, 10.4));
          ideal = new THREE.Vector3(-3.1, 4.7, 15.4).lerp(new THREE.Vector3(-8.5, 3.75, 17.5), close);
          focus = new THREE.Vector3(-8, 2.45, 22).lerp(new THREE.Vector3(-6, 2.75, 19.4), close);
          if (this.camera.aspect < .85) ideal.sub(focus).multiplyScalar(1.55).add(focus);
        }
        ideal.add(origin); focus.add(origin);
        if (resetCamera || gesture.elapsed < .12) this.camera.position.copy(ideal); else this.camera.position.lerp(ideal, 1 - Math.exp(-7 * delta));
        this.camera.lookAt(focus);
      }
    } else if (this.motion.spoonLesson) {
      const gesture = this.motion.spoonLesson, seat = spoonLessonSeat(gesture);
      const center = FILM_SETS.film_oracle_home.center;
      if (this.firstPerson) {
        const head = group.getObjectByName('head'); head?.updateWorldMatrix(true, false);
        const eye = head ? head.localToWorld(new THREE.Vector3(0, .1, .23)) : new THREE.Vector3(this.position.x, this.position.y + 2.99 - seat * 2.1, this.position.z);
        const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
        this.camera.position.copy(eye); this.camera.lookAt(eye.clone().add(forward));
      } else {
        const focus = new THREE.Vector3(center.x - 8, center.y + 1.3 - seat * .5, center.z + 9);
        const offset = new THREE.Vector3(5.2, 2.2 - seat * 1.2, -6.5).multiplyScalar((this.camera.aspect < .85 ? 1.4 : 1) * (1 - seat * .22));
        const ideal = focus.clone().add(offset);
        if (resetCamera) this.camera.position.copy(ideal); else this.camera.position.lerp(ideal, 1 - Math.exp(-7 * delta));
        this.camera.lookAt(focus);
      }
    } else if (departureCinematic && this.motion.oracleDeparture) {
      const gesture = this.motion.oracleDeparture;
      if (this.firstPerson) {
        const eye = new THREE.Vector3(this.position.x, this.position.y + 2.99, this.position.z);
        const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
        this.camera.position.copy(eye); this.camera.lookAt(eye.clone().add(forward));
      } else {
        const focus = new THREE.Vector3(this.position.x - (gesture.phase === 'talking' ? .7 : 0), this.position.y + 2.7, this.position.z);
        const ideal = focus.clone().add(new THREE.Vector3(0, 1.15, this.camera.aspect < .85 ? 8.4 : 6));
        if (resetCamera || gesture.elapsed < .12) this.camera.position.copy(ideal); else this.camera.position.lerp(ideal, 1 - Math.exp(-8 * delta));
        this.camera.lookAt(focus);
      }
    } else if (this.motion.logosBane) {
      const center = FILM_SETS.film_logos_deck.center;
      if (this.firstPerson) {
        const head = group.getObjectByName('head'); head?.updateWorldMatrix(true, false);
        const eye = head ? head.localToWorld((head.userData.cameraEye as THREE.Vector3 | undefined)?.clone() ?? new THREE.Vector3(0, .02, .23)) : new THREE.Vector3(this.position.x, this.position.y + 2.9, this.position.z);
        const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
        this.camera.position.copy(eye); this.camera.lookAt(eye.clone().add(forward));
      } else {
        const focus = new THREE.Vector3(this.position.x, this.position.y + 2.2, this.position.z), distance = this.camera.aspect < .85 ? 6.5 : 4.8;
        const ideal = focus.clone().add(new THREE.Vector3(-Math.sin(this.yaw) * distance, 1.6 + Math.sin(this.pitch) * distance, -Math.cos(this.yaw) * distance));
        ideal.x = THREE.MathUtils.clamp(ideal.x, center.x - 5.6, center.x + 5.6); ideal.y = Math.min(ideal.y, center.y + 5.1);
        ideal.z = THREE.MathUtils.clamp(ideal.z, center.z - 33.8, center.z + 21.8);
        if (resetCamera) this.camera.position.copy(ideal); else this.camera.position.lerp(ideal, 1 - Math.exp(-8 * delta));
        this.cameraTarget.copy(focus); this.camera.lookAt(focus);
      }
    } else if (this.motion.maggieDiscovery && maggieDiscoveryLocked(this.motion.maggieDiscovery) || this.motion.zionDeployment && zionDeploymentLocked(this.motion.zionDeployment) || this.motion.hammerBriefing && hammerBriefingLocked(this.motion.hammerBriefing)) {
      const focus = new THREE.Vector3(this.position.x, this.position.y + 1.7, this.position.z);
      if (this.firstPerson) {
        const head = group.getObjectByName('head'); head?.updateWorldMatrix(true, false);
        const eye = head ? head.localToWorld((head.userData.cameraEye as THREE.Vector3 | undefined)?.clone() ?? new THREE.Vector3(0, .1, .23))
          : new THREE.Vector3(this.position.x, this.position.y + 2.9, this.position.z);
        const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
        this.camera.position.copy(eye); this.camera.lookAt(eye.clone().add(forward));
      } else {
        const distance = this.camera.aspect < .85 ? 11 : 7.6;
        const ideal = focus.clone().add(new THREE.Vector3(-Math.sin(this.yaw) * distance, 1.8 + Math.sin(this.pitch) * distance, -Math.cos(this.yaw) * distance));
        if (resetCamera) this.camera.position.copy(ideal); else this.camera.position.lerp(ideal, 1 - Math.exp(-8 * delta));
        this.cameraTarget.copy(focus); this.camera.lookAt(focus);
      }
    } else if (this.motion.baneInquiry && baneInquiryLocked(this.motion.baneInquiry)) {
      const center = FILM_SETS.film_hammer_deck.center, origin = new THREE.Vector3(center.x, center.y - 1, center.z);
      if (this.firstPerson) {
        const head = group.getObjectByName('head'); head?.updateWorldMatrix(true, false);
        const eye = head ? head.localToWorld((head.userData.cameraEye as THREE.Vector3 | undefined)?.clone() ?? new THREE.Vector3(0, .1, .23))
          : new THREE.Vector3(this.position.x, this.position.y + 2.9, this.position.z);
        const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
        this.camera.position.copy(eye); this.camera.lookAt(eye.clone().add(forward));
      } else {
        const portrait = this.camera.aspect < .85, focus = new THREE.Vector3(-1.4, 2.8, -20.8).add(origin);
        const ideal = new THREE.Vector3(portrait ? 7.8 : 6.8, portrait ? 5.6 : 4.8, portrait ? -9.5 : -12.2).add(origin);
        if (resetCamera) this.camera.position.copy(ideal); else this.camera.position.lerp(ideal, 1 - Math.exp(-8 * delta));
        this.cameraTarget.copy(focus); this.camera.lookAt(focus);
      }
    } else if (this.motion.oracleAbsorption) {
      const center = FILM_SETS.film_oracle_home.center, origin = new THREE.Vector3(center.x, center.y - 1, center.z);
      if (this.firstPerson) {
        const head = group.getObjectByName('head'); head?.updateWorldMatrix(true, false);
        const eye = head ? head.localToWorld((head.userData.cameraEye as THREE.Vector3 | undefined)?.clone() ?? new THREE.Vector3(0, .1, .23)) : new THREE.Vector3(this.position.x, this.position.y + 3.2, this.position.z);
        const replacement = group.userData.oracleSmithHead as THREE.Object3D | undefined;
        if (replacement) {
          replacement.updateWorldMatrix(true, false);
          eye.lerp(replacement.localToWorld((replacement.userData.cameraEye as THREE.Vector3).clone()), THREE.MathUtils.smoothstep(this.motion.oracleAbsorption.coating, .66, 1));
        }
        const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
        this.camera.position.copy(eye); this.camera.lookAt(eye.clone().add(forward));
      } else {
        const portrait = this.camera.aspect < .85, farewell = this.motion.oracleAbsorption.escape < 27;
        const focus = new THREE.Vector3(farewell ? -3.5 : portrait ? -5.35 : -3.8, farewell ? 2.8 : portrait ? 2.9 : 2.6, farewell ? -23.1 : portrait ? -22.5 : -20.9).add(origin);
        const ideal = (farewell || portrait ? new THREE.Vector3(portrait ? -9.8 : -10.8, portrait ? 5.2 : 4.35, portrait ? -12.8 : -15.2)
          : new THREE.Vector3(-11, 4.25, -20.2)).add(origin);
        if (resetCamera) this.camera.position.copy(ideal); else this.camera.position.lerp(ideal, 1 - Math.exp(-8 * delta));
        this.cameraTarget.copy(focus); this.camera.lookAt(focus);
      }
    } else if (this.motion.oracleLast && oracleLastLocked(this.motion.oracleLast)) {
      const center = FILM_SETS.film_oracle_home.center;
      if (this.firstPerson) {
        const head = group.getObjectByName('head'); head?.updateWorldMatrix(true, false);
        const eye = head ? head.localToWorld((head.userData.cameraEye as THREE.Vector3 | undefined)?.clone() ?? new THREE.Vector3(0, .1, .23))
          : new THREE.Vector3(this.position.x, this.position.y + 2.99, this.position.z);
        const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
        this.camera.position.copy(eye); this.camera.lookAt(eye.clone().add(forward));
      } else {
        const portrait = this.camera.aspect < .85, origin = new THREE.Vector3(center.x, center.y - 1, center.z);
        const focus = new THREE.Vector3(ORACLE_LAST.oracle.x, 3.15, -20.1).add(origin);
        const ideal = new THREE.Vector3(portrait ? -10 : -11.4, portrait ? 5.6 : 4.5, portrait ? -9.8 : -11.4).add(origin);
        if (resetCamera) this.camera.position.copy(ideal); else this.camera.position.lerp(ideal, 1 - Math.exp(-8 * delta));
        this.cameraTarget.copy(focus); this.camera.lookAt(focus);
      }
    } else if (this.motion.oracleVisit) {
      const gesture = this.motion.oracleVisit; const center = FILM_SETS.film_oracle_home.center;
      if (this.firstPerson) {
        const eye = new THREE.Vector3(this.position.x, this.position.y + 2.99, this.position.z);
        const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
        this.camera.position.copy(eye); this.camera.lookAt(eye.clone().add(forward));
      } else {
        const origin = new THREE.Vector3(center.x, center.y - 1, center.z); const portrait = this.camera.aspect < .85;
        let ideal = new THREE.Vector3(-5.72, 4.72, portrait ? -12.6 : -15.4);
        let focus = new THREE.Vector3(-5.72, 4.04, -22);
        if (gesture.phase === 'examining' && gesture.elapsed >= 4.6 && gesture.elapsed < 7.25) {
          ideal = new THREE.Vector3(-1.45, 4.45, -18.1); focus = new THREE.Vector3(-7.05, 4.08, -22);
        } else if (gesture.phase === 'examining' && gesture.elapsed >= 7.25) {
          ideal = new THREE.Vector3(-5.55, 3.72, -16.25); focus = new THREE.Vector3(-5.76, 2.78, -21.8);
        } else if (gesture.phase === 'question') {
          ideal = new THREE.Vector3(-1.35, 4.4, -18.2); focus = new THREE.Vector3(-7.05, 4.08, -22);
        } else if (gesture.phase === 'responding') {
          ideal = new THREE.Vector3(-10.1, 4.42, -18.1); focus = new THREE.Vector3(-4.4, 4.08, -22);
        }
        ideal.add(origin); focus.add(origin);
        if (resetCamera || gesture.elapsed < .12) this.camera.position.copy(ideal); else this.camera.position.lerp(ideal, 1 - Math.exp(-8 * delta));
        this.camera.lookAt(focus);
      }
    } else if (this.motion.rescue) {
      const gesture = this.motion.rescue; const center = FILM_SETS[state.currentLocation].center;
      if (this.firstPerson) {
        const eye = new THREE.Vector3(this.position.x, this.position.y + 2.99, this.position.z);
        const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
        this.camera.position.copy(eye); this.camera.lookAt(eye.clone().add(forward));
      } else {
        const origin = new THREE.Vector3(center.x, center.y - 1, center.z); let ideal: THREE.Vector3; let focus: THREE.Vector3;
        if (gesture.phase === 'briefing') {
          const close = THREE.MathUtils.smoothstep(gesture.elapsed, 5.6, 7.9);
          ideal = new THREE.Vector3(-4.8, 6.2, -10.5).lerp(new THREE.Vector3(-3.1, 5.4, -8.8), close);
          if (this.camera.aspect < .85) ideal.z -= 3.8;
          focus = new THREE.Vector3(0, 2.35, .35).lerp(new THREE.Vector3(0, 2.65, -.3), close);
        } else if (gesture.phase === 'racks_arriving') {
          const approach = THREE.MathUtils.smoothstep(gesture.elapsed, .3, RESCUE.racksArrival);
          ideal = new THREE.Vector3(0, 8.2, 18).lerp(new THREE.Vector3(13.5, 5.6, 5), approach);
          focus = new THREE.Vector3(0, 2.7, -18).lerp(new THREE.Vector3(0, 2.6, -11), approach);
        } else {
          const selected = RESCUE.loadoutRoots[gesture.loadout ?? 'rifle']; const reverse = THREE.MathUtils.smoothstep(gesture.elapsed, 2.5, 4.6);
          ideal = new THREE.Vector3(selected.x + 6.8, 4.7, selected.z + 5.5).lerp(new THREE.Vector3(selected.x - 5.4, 4.35, selected.z + 4.2), reverse);
          focus = new THREE.Vector3(selected.x, 2.65, selected.z + .4);
        }
        ideal.add(origin); focus.add(origin);
        if (resetCamera || gesture.elapsed < .12) this.camera.position.copy(ideal); else this.camera.position.lerp(ideal, 1 - Math.exp(-8 * delta));
        this.camera.lookAt(focus);
      }
    } else if (this.motion.sixth) {
      const gesture = this.motion.sixth, center = FILM_SETS.film_ambush_house.center;
      if (this.firstPerson) {
        const head = group.getObjectByName('head'); head?.updateWorldMatrix(true, false);
        const eye = head ? head.localToWorld(new THREE.Vector3(0, .1, 0)) : new THREE.Vector3(this.position.x, this.position.y + 3.1, this.position.z);
        const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
        eye.addScaledVector(forward, .85);
        this.camera.position.copy(eye); this.camera.lookAt(eye.clone().add(forward));
      } else {
        const breach = ['breach', 'done'].includes(gesture.phase), contact = ['rushing', 'grapple'].includes(gesture.phase), origin = new THREE.Vector3(center.x, center.y - 1, center.z);
        const ideal = breach ? new THREE.Vector3(-20.5, WETWALL_SHAFT.sixth + 5.8, -19.5).add(origin)
          : contact ? new THREE.Vector3(-14.35, WETWALL_SHAFT.sixth + 3.8, -33.15).add(origin)
          : new THREE.Vector3(-19.7, WETWALL_SHAFT.sixth + (this.camera.aspect < .85 ? 3.2 : 2.8), -31.35).add(origin);
        const focus = breach ? new THREE.Vector3(-16.4, WETWALL_SHAFT.sixth + 2.5, -28.3).add(origin)
          : contact ? new THREE.Vector3(this.position.x, this.position.y + 3.25, center.z + WETWALL_SHAFT.bodyZ + .25)
          : new THREE.Vector3(this.position.x, this.position.y + 2.25, center.z + WETWALL_SHAFT.bodyZ);
        if (resetCamera) this.camera.position.copy(ideal); else this.camera.position.lerp(ideal, 1 - Math.exp(-10 * delta));
        this.camera.lookAt(focus);
      }
    } else if (dropRoot) {
      const center = FILM_SETS.film_ambush_house.center;
      group.updateWorldMatrix(true, true);
      if (this.firstPerson) {
        const head = group.getObjectByName('head'), eye = head ? head.localToWorld(new THREE.Vector3(0, .1, .32)) : new THREE.Vector3(this.position.x, this.position.y + 3.2, this.position.z);
        const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
        this.camera.position.copy(eye); this.camera.lookAt(eye.clone().add(forward));
      } else {
        const side = 1 + 3 * THREE.MathUtils.smoothstep(dropRoot.drop, .62, .82);
        this.camera.position.set(THREE.MathUtils.clamp(this.position.x - side, center.x - 21.3, center.x - 13.7),
          Math.min(center.y - 1 + BASEMENT.floor + BASEMENT.ceiling - .45, this.position.y + 2.6), this.position.z + .95);
        this.camera.lookAt(this.position.x, this.position.y + 1.6, this.position.z);
      }
    } else if (basement?.crawling) {
      const center = FILM_SETS.film_ambush_house.center, floor = Math.max(center.y - 1 + BASEMENT.tunnelFloor, this.position.y - 1);
      group.updateWorldMatrix(true, true);
      const head = group.getObjectByName('head');
      const focus = new THREE.Vector3(this.position.x, floor + 2.45, this.position.z);
      const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
      if (this.firstPerson) {
        const eye = head ? head.localToWorld(new THREE.Vector3(0, .1, .32)) : focus;
        eye.y = THREE.MathUtils.clamp(eye.y, floor + .4, floor + BASEMENT.tunnelHeight - .15);
        this.camera.position.copy(eye); this.camera.lookAt(eye.clone().add(forward));
      } else if (basement.phase === 'draining' && this.position.y > center.y + BASEMENT.tunnelFloor + .1) {
        this.camera.position.set(center.x + BASEMENT.grate.x + .95, center.y - 1 + BASEMENT.floor + 3.15, center.z + BASEMENT.grate.z + .65);
        this.camera.lookAt(focus);
      } else {
        const right = new THREE.Vector3(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
        const shoulder = focus.clone().addScaledVector(right, .95);
        const behind = Math.min(2.8, Math.max(1.05, this.position.z - center.z - BASEMENT.grate.z + 1.05));
        const ideal = shoulder.clone().addScaledVector(forward, -behind); ideal.y = floor + BASEMENT.tunnelHeight - .2;
        let distance = 0;
        for (let t = .05; t <= 1; t += .05) {
          const sample = focus.clone().lerp(ideal, t);
          if (basementBlocked(sample.x - center.x, sample.y - center.y + 1, sample.z - center.z, .14)) break;
          distance = t;
        }
        this.camera.position.copy(focus.clone().lerp(ideal, distance)); this.camera.lookAt(shoulder.clone().addScaledVector(forward, 2.5));
      }
    } else if (this.motion.wetwall?.hanging) {
      const center = FILM_SETS.film_ambush_house.center;
      if (this.firstPerson) {
        const head = group.getObjectByName('head'); head?.updateWorldMatrix(true, false);
        const eye = head ? head.localToWorld(new THREE.Vector3(0, .1, .32)) : new THREE.Vector3(this.position.x, this.position.y + 3.1, this.position.z - .32);
        const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
        this.camera.position.copy(eye); this.camera.lookAt(eye.clone().add(forward));
      } else {
        const rescue = ['jammed', 'rescuing'].includes(this.motion.wetwall.phase);
        const ideal = new THREE.Vector3(center.x + (rescue ? -18.5 : -19.7), rescue ? center.y + WETWALL_SHAFT.top - WETWALL.jam + (this.camera.aspect < .85 ? 8.3 : 7.2) : this.position.y + (this.camera.aspect < .85 ? 3.2 : 1.8), center.z + WETWALL_SHAFT.front - .5);
        if (resetCamera) this.camera.position.copy(ideal); else this.camera.position.lerp(ideal, 1 - Math.exp(-10 * delta));
        this.camera.lookAt(rescue ? center.x - 19.1 : this.position.x, rescue ? center.y + WETWALL_SHAFT.top - WETWALL.jam + 2.35 : this.position.y + 1.3, center.z + WETWALL_SHAFT.bodyZ);
        this.camera.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), this.yaw - Math.PI));
        this.camera.rotateX(.65 - this.pitch);
      }
    } else if (this.motion.bathroom) {
      const gesture = this.motion.bathroom, center = FILM_SETS.film_ambush_house.center;
      const ground = ['ready', 'pinning', 'failed'].includes(gesture.phase) || gesture.phase === 'breakout' && gesture.elapsed < 1.4;
      if (this.firstPerson) {
        const head = group.getObjectByName('head'); group.updateWorldMatrix(true, true);
        const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
        const eye = head ? head.getWorldPosition(new THREE.Vector3()) : new THREE.Vector3(this.position.x, this.position.y + 2.1, this.position.z);
        if (ground) {
          const smith = bathroomFightRoot(gesture, 'smith');
          forward.set(center.x + smith.x, center.y - 1 + WETWALL_SHAFT.sixth + .75, center.z + smith.z - 1.7).sub(eye).normalize();
          forward.applyAxisAngle(new THREE.Vector3(0, 1, 0), this.yaw - bathroomFightRoot(gesture, gesture.role).yaw);
          forward.applyAxisAngle(new THREE.Vector3(0, 1, 0).cross(forward).normalize(), this.pitch - .65);
        }
        eye.addScaledVector(forward, ground ? .72 : .12); this.camera.position.copy(eye); this.camera.lookAt(eye.clone().add(forward));
      } else {
        const origin = new THREE.Vector3(center.x, center.y - 1 + WETWALL_SHAFT.sixth, center.z);
        const falling = gesture.phase === 'done' ? 1 : gesture.phase === 'capturing' ? THREE.MathUtils.smoothstep(gesture.elapsed, 1.3, 2.8) : 0;
        const ideal = new THREE.Vector3(ground ? -21 : -14.8, ground ? 4.8 : 5.2 + falling * .6, ground ? -26.1 : -26.4 + falling).add(origin);
        const focus = new THREE.Vector3(-17.7 - falling * .9, ground ? 1.2 : 2.4 - falling * .8, -26.9 - falling * 1.3).add(origin);
        if (resetCamera || gesture.elapsed < .12) this.camera.position.copy(ideal); else this.camera.position.lerp(ideal, 1 - Math.exp(-8 * delta));
        this.camera.lookAt(focus);
      }
    } else if (tvExit?.phase === 'emerging') {
      const center = FILM_SETS.film_tv_repair.center;
      if (this.firstPerson) {
        const head = group.getObjectByName('head'); group.updateWorldMatrix(true, true);
        const eye = head ? head.localToWorld(new THREE.Vector3(0, .1, .32)) : new THREE.Vector3(this.position.x, this.position.y + 2.9, this.position.z);
        const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
        this.camera.position.copy(eye); this.camera.lookAt(eye.clone().add(forward));
      } else {
        const role = tvExitEmergingRole(tvExit), progress = role ? tvExit.emerge?.[role] ?? 0 : 1;
        const root = role ? tvExitEmergeRoot(role, progress) : undefined, climbing = progress < TV_EXIT.emerge.mantleEnd;
        const ideal = climbing && root
          ? new THREE.Vector3(center.x + TV_EXIT.street.drain.x + (this.camera.aspect < .85 ? 3.2 : 3.6), center.y + root.y + 2, center.z + TV_EXIT.street.drain.z - (this.camera.aspect < .85 ? 1.4 : 1.8))
          : new THREE.Vector3(center.x + TV_EXIT.street.drain.x + (this.camera.aspect < .85 ? 7.2 : 6), center.y + (this.camera.aspect < .85 ? 7.8 : 6.4), center.z + TV_EXIT.street.drain.z - (this.camera.aspect < .85 ? 8.2 : 6.8));
        const focus = root ? new THREE.Vector3(center.x + root.x, center.y + root.y + (climbing ? 2.45 : 1.7), center.z + root.z) : new THREE.Vector3(this.position.x, this.position.y + 1.7, this.position.z);
        if (resetCamera) this.camera.position.copy(ideal); else this.camera.position.lerp(ideal, 1 - Math.exp(-9 * delta));
        this.camera.lookAt(focus);
      }
    } else if (this.motion.crosscut && this.performing && !['trinity_ready', 'neo_ready'].includes(this.motion.crosscut.phase)) {
      const cut = this.motion.crosscut, ship = crosscutView(cut) === 'ship', center = FILM_SETS[ship ? 'film_neb_deck' : 'film_tv_repair'].center;
      const origin = new THREE.Vector3(center.x, center.y - 1, center.z);
      if (this.firstPerson) {
        const head = group.getObjectByName('head'); group.updateWorldMatrix(true, true);
        const eye = head ? head.localToWorld(new THREE.Vector3(0, .1, .32)) : new THREE.Vector3(this.position.x, this.position.y + 2.9, this.position.z);
        const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
        this.camera.position.copy(eye); this.camera.lookAt(eye.clone().add(forward));
      } else {
        const pulling = ship && cut.phase === 'call', second = pulling && cut.elapsed >= 14;
        const ideal = cut.phase === 'done' ? new THREE.Vector3(0, 6, -14) : ship ? pulling ? new THREE.Vector3(second ? 0 : -12, 5.5, second ? 11 : 1) : new THREE.Vector3(4, 5.7, -17)
          : new THREE.Vector3(3.5, 5.2, -16.5);
        const focus = cut.phase === 'done' ? new THREE.Vector3(2.5, 2.6, -5) : ship ? pulling ? new THREE.Vector3(second ? 6.5 : -6.5, 2.7, second ? 6 : -5) : new THREE.Vector3(-5, 2.5, -10.8)
          : cut.phase === 'call' && cut.elapsed >= 8.6 ? new THREE.Vector3(cut.elapsed < 17.6 ? 4.5 : 8.5, 1.4, cut.elapsed < 17.6 ? -11 : -9) : new THREE.Vector3(-5.5, 3.1, -17.5);
        this.camera.position.copy(ideal.add(origin)); this.camera.lookAt(focus.add(origin));
      }
    } else if (this.motion.betrayal) {
      const gesture = this.motion.betrayal; const center = FILM_SETS[state.currentLocation].center;
      if (this.firstPerson) {
        const low = gesture.kind === 'unplugged' && gesture.role === 'tank' && ['unplugging', 'aiming', 'window'].includes(gesture.phase);
        const eye = new THREE.Vector3(this.position.x, this.position.y + (low ? 1.35 : 2.99), this.position.z);
        const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
        this.camera.position.copy(eye); this.camera.lookAt(eye.clone().add(forward));
      } else {
        const origin = new THREE.Vector3(center.x, center.y - 1, center.z); let ideal: THREE.Vector3; let focus: THREE.Vector3;
        if (gesture.kind === 'bathroom') {
          const crash = gesture.phase === 'sacrifice' && gesture.elapsed > 2.1;
          ideal = gesture.sixth ? new THREE.Vector3(-20.5, WETWALL_SHAFT.sixth + 5.8, -19.5) : crash ? new THREE.Vector3(-5.8, 3.7, -1.8) : new THREE.Vector3(9.8, 5.2, 5.8);
          focus = gesture.sixth ? new THREE.Vector3(this.position.x - center.x, WETWALL_SHAFT.sixth + 2.5, this.position.z - center.z + 1.2) : crash ? new THREE.Vector3(3.2, 2.5, -6.7) : new THREE.Vector3(0, 3, -2.7);
        } else if (gesture.phase === 'unplugging') {
          const second = gesture.elapsed > 3.5; ideal = second ? new THREE.Vector3(12.5, 5.1, 1.8) : new THREE.Vector3(-14.5, 5.7, -1.5);
          focus = second ? new THREE.Vector3(3.4, 2.4, 5.5) : new THREE.Vector3(-4.6, 2.55, -5);
        } else if (gesture.phase === 'aiming' || gesture.phase === 'window') {
          ideal = new THREE.Vector3(-10.8, 2.3, -16.5); focus = new THREE.Vector3(-2.6, 3.1, -8.2);
        } else if (gesture.phase === 'countering') {
          ideal = gesture.elapsed < 2.2 ? new THREE.Vector3(-11.6, 2.15, -14.8) : new THREE.Vector3(5.8, 4.25, -13.8);
          focus = gesture.elapsed < 2.2 ? new THREE.Vector3(-7, 1.45, -14) : new THREE.Vector3(-3, 2.6, -8);
        } else if (gesture.phase === 'reconnect') {
          ideal = new THREE.Vector3(0, 6.8, -21.5); focus = new THREE.Vector3(0, 2.6, 1);
        } else {
          ideal = new THREE.Vector3(-13.5, 5.3, -8.5); focus = new THREE.Vector3(0, 2.7, -2);
        }
        ideal.add(origin); focus.add(origin);
        if (resetCamera || gesture.elapsed < .12) this.camera.position.copy(ideal); else this.camera.position.lerp(ideal, 1 - Math.exp(-8 * delta));
        this.camera.lookAt(focus);
      }
    } else if (this.motion.sentinel && !this.firstPerson) {
      const gesture = this.motion.sentinel; const center = FILM_SETS.film_service_tunnels.center; const origin = new THREE.Vector3(center.x, center.y - 1, center.z);
      const detected = gesture.phase === 'detected' || gesture.phase === 'failed'; const window = ['clear', 'confirming'].includes(gesture.phase);
      const sweep = gesture.phase === 'sweep'; const machine = sentinelMachinePose(gesture);
      const ideal = (detected ? new THREE.Vector3(9.5, 5.6, -35.5) : window ? new THREE.Vector3(10.5, 5.2, -38.5)
        : sweep ? new THREE.Vector3(-5.8, 6.15, -34.5) : new THREE.Vector3(-11.5, 6.2, -31.5)).add(origin);
      const focus = (detected ? new THREE.Vector3(0, 5.4, -52) : window ? new THREE.Vector3(0, 5, -55)
        : sweep ? new THREE.Vector3(machine.x * .35, 5.25, machine.z + 1.5) : new THREE.Vector3(0, 3.1, -39)).add(origin);
      if (resetCamera || gesture.elapsed < .12) this.camera.position.copy(ideal); else this.camera.position.lerp(ideal, 1 - Math.exp(-7 * delta));
      this.camera.lookAt(focus);
    } else if (this.motion.truth) {
      const truth = this.motion.truth, rest = truthRest(truth), program = truth.phase === 'ready' || truth.phase === 'exit';
      if (this.firstPerson) {
        const kneel = truth.phase === 'unplug' ? truthKneel(truth.elapsed) : 0;
        const height = rest ? 1.7 : 3.02 - (truth.phase === 'unplug' ? truthSeat(truth.elapsed) * .684 : 0) - kneel * 1.9;
        const eye = new THREE.Vector3(0, height, rest ? -1.78 : 0).applyAxisAngle(new THREE.Vector3(0, 1, 0), this.facing)
          .add(new THREE.Vector3(this.position.x, this.position.y, this.position.z));
        const head = group.getObjectByName('head');
        const localEye = (head?.userData.patientEye ?? head?.userData.cameraEye) as THREE.Vector3 | undefined;
        if (head && localEye) eye.copy(head.localToWorld(localEye.clone()));
        else if (head && truth.phase === 'unplug') eye.copy(head.localToWorld(new THREE.Vector3(0, .18, .17)));
        this.camera.position.copy(eye);
        const pitch = rest ? THREE.MathUtils.clamp(this.pitch - Math.PI / 2, -1.48, 1.1) : this.pitch + kneel * .5;
        const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(pitch), -Math.sin(pitch), Math.cos(this.yaw) * Math.cos(pitch));
        this.camera.lookAt(eye.clone().add(forward));
      } else {
        const center = FILM_SETS[program ? 'film_white_construct' : 'film_neb_deck'].center;
        const portrait = this.camera.aspect < .85;
        const ideal = rest ? portrait ? new THREE.Vector3(7.2, 5.4, -28) : new THREE.Vector3(8.7, 4.6, -30.4) : program ? new THREE.Vector3(13.5, 5.2, -10.5) : new THREE.Vector3(1, portrait ? 6 : 5.1, portrait ? 6 : 1.3);
        const focus = rest ? new THREE.Vector3(13.5, 1.4, -33) : program ? new THREE.Vector3(1.2, 2.2, -5.5) : new THREE.Vector3(portrait ? 5.2 : 5 - 2 * THREE.MathUtils.smoothstep(truth.elapsed, 5.5, 8), 1.8, -5);
        ideal.add(new THREE.Vector3(center.x, center.y - 1, center.z)); focus.add(new THREE.Vector3(center.x, center.y - 1, center.z));
        // The two physical spaces are separated by the authored blackout.
        this.camera.position.copy(ideal); this.camera.lookAt(focus);
      }
    } else if (this.motion.construct) {
      const center = FILM_SETS.film_white_construct.center;
      if (this.firstPerson) {
        const head = this.motion.construct.role === 'neo' && this.motion.construct.phase === 'image' ? group.getObjectByName('head') : undefined;
        const localEye = (head?.userData.patientEye ?? head?.userData.cameraEye) as THREE.Vector3 | undefined;
        const eye = head && localEye ? head.localToWorld(localEye.clone()) : new THREE.Vector3(this.position.x, this.position.y + 3.02, this.position.z);
        this.camera.position.copy(eye);
        this.camera.lookAt(eye.clone().add(new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch))));
      } else {
        const ideal = new THREE.Vector3(center.x + 15, center.y + 5.3, center.z - .6);
        if (resetCamera) this.camera.position.copy(ideal); else this.camera.position.lerp(ideal, 1 - Math.exp(-7 * delta));
        this.camera.lookAt(center.x + 1.5, center.y + 2.1, center.z + 1.8);
      }
    } else if (this.motion.reveal) {
      const gesture = this.motion.reveal; const center = FILM_SETS[gesture.kind === 'construct' ? 'film_white_construct' : 'film_real_desert'].center;
      if (this.firstPerson) {
        const head = gesture.kind === 'construct' && gesture.role === 'neo' ? group.getObjectByName('head') : undefined;
        const localEye = (head?.userData.patientEye ?? head?.userData.cameraEye) as THREE.Vector3 | undefined;
        const eye = head && localEye ? head.localToWorld(localEye.clone()) : new THREE.Vector3(this.position.x, this.position.y + 3.02, this.position.z);
        const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
        this.camera.position.copy(eye); this.camera.lookAt(eye.clone().add(forward));
      } else if (gesture.kind === 'construct') {
        const boot = THREE.MathUtils.smoothstep(gesture.elapsed, 4.8, 7.8); const entry = THREE.MathUtils.smoothstep(gesture.elapsed, 8.1, 10.7);
        const ideal = new THREE.Vector3(12.8, 5.5, -10.8).lerp(new THREE.Vector3(9.5, 5.1, -.5), boot).lerp(new THREE.Vector3(0, 1.8, -10.4), entry).add(new THREE.Vector3(center.x, center.y - 1, center.z));
        const focus = new THREE.Vector3(.5, 2.5, -6.2).lerp(new THREE.Vector3(0, 1.8, -12), boot).lerp(new THREE.Vector3(0, 1.8, -13), entry).add(new THREE.Vector3(center.x, center.y - 1, center.z));
        if (resetCamera || gesture.elapsed < .12) this.camera.position.copy(ideal); else this.camera.position.lerp(ideal, 1 - Math.exp(-6 * delta));
        this.camera.lookAt(focus);
      } else {
        const reaction = THREE.MathUtils.smoothstep(gesture.elapsed, 10.1, 11.4);
        const greeting = THREE.MathUtils.smoothstep(gesture.elapsed, 1.3, 2.8) * (1 - THREE.MathUtils.smoothstep(gesture.elapsed, 4.1, 5.5));
        const landscape = THREE.MathUtils.smoothstep(gesture.elapsed, 4.5, 6.2);
        const ideal = new THREE.Vector3(10, 7.2, -15).lerp(new THREE.Vector3(1.4, 3.4, -31.5), greeting)
          .lerp(new THREE.Vector3(-6.5, 4.6, -20), reaction).add(new THREE.Vector3(center.x, center.y - 1, center.z));
        const focus = new THREE.Vector3(.7, 2.3, -29).lerp(new THREE.Vector3(-3.2, 2.4, -26.8), greeting)
          .lerp(new THREE.Vector3(-1, 5, -55), landscape).lerp(new THREE.Vector3(1.8, 2.5, -28), reaction).add(new THREE.Vector3(center.x, center.y - 1, center.z));
        if (resetCamera || gesture.elapsed < .12) this.camera.position.copy(ideal); else this.camera.position.lerp(ideal, 1 - Math.exp(-5 * delta));
        this.camera.lookAt(focus);
      }
    } else if (this.motion.cabin?.kind === 'core') {
      if (this.firstPerson) {
        const eye = new THREE.Vector3(this.position.x, this.position.y + (3.13 - .684 * cabinSeat(this.motion.cabin.elapsed)), this.position.z);
        this.camera.position.copy(eye);
        const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
        this.camera.lookAt(eye.clone().add(forward));
      } else {
        const ideal = new THREE.Vector3(this.position.x + 2.9, this.position.y + 4.1, this.position.z + 5.3);
        if (resetCamera) this.camera.position.copy(ideal); else this.camera.position.lerp(ideal, 1 - Math.exp(-7 * delta));
        this.camera.lookAt(this.position.x, this.position.y + 1.9, this.position.z);
      }
    } else if (this.motion.recovery !== undefined) {
      const rise = THREE.MathUtils.smoothstep(this.motion.recovery, 7, 11.7);
      const body = recoveryBodyPose(this.motion.recovery);
      if (this.firstPerson) {
        const eye = new THREE.Vector3(0, THREE.MathUtils.lerp(1.7, 3, body.sit) + .13 * body.rise, THREE.MathUtils.lerp(-1.78, .18, body.sit));
        const head = group.getObjectByName('head'), localEye = (head?.userData.patientEye ?? head?.userData.cameraEye) as THREE.Vector3 | undefined;
        if (head && localEye) eye.copy(head.localToWorld(localEye.clone()));
        else eye.applyAxisAngle(new THREE.Vector3(0, 1, 0), state.rotation).add(new THREE.Vector3(this.position.x, this.position.y, this.position.z));
        this.camera.position.copy(eye);
        const pitch = this.pitch - Math.PI / 2 * (1 - body.sit);
        const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(pitch), -Math.sin(pitch), Math.cos(this.yaw) * Math.cos(pitch));
        this.camera.lookAt(eye.clone().add(forward));
      } else {
        const bedside = THREE.MathUtils.smoothstep(this.motion.recovery, 6.8, 8.4);
        const waking = this.motion.cabin?.kind === 'wake';
        const center = FILM_SETS.film_neb_deck.center;
        const ideal = waking ? new THREE.Vector3(center.x + 7.3, center.y + 3.8, center.z - 26.7)
          : new THREE.Vector3(this.position.x + THREE.MathUtils.lerp(3, -3.4, bedside), this.position.y + THREE.MathUtils.lerp(4, 5.5, bedside), this.position.z + THREE.MathUtils.lerp(6, 7.5, bedside));
        const focus = waking ? new THREE.Vector3(center.x + 14, center.y + 1.1, center.z - 32.4)
          : new THREE.Vector3(this.position.x, this.position.y + THREE.MathUtils.lerp(1.55, 2.05, rise), this.position.z);
        if (resetCamera) this.camera.position.copy(ideal); else this.camera.position.lerp(ideal, 1 - Math.exp(-7 * delta));
        this.camera.lookAt(focus);
      }
    } else if (this.motion.meeting && !this.firstPerson) {
      const gesture = this.motion.meeting; const pose = meeting!; const center = FILM_SETS.film_adams_bridge.center;
      const car = meetingCarPose(gesture); const origin = new THREE.Vector3(center.x + car.x, center.y - 1, center.z + car.z);
      const entering = gesture.phase === 'boarding' || gesture.phase === 'leaving' || gesture.phase === 'exiting';
      const doorway = gesture.phase === 'hesitating' || gesture.phase === 'reconsidering';
      const travelling = gesture.phase === 'driving' || gesture.phase === 'parked';
      const portrait = this.camera.aspect < .8;
      const ideal = travelling ? portrait ? new THREE.Vector3(9, 6.2, 13) : new THREE.Vector3(14, 8, 19)
        : entering ? new THREE.Vector3(9, 4.4, 7) : doorway ? portrait ? new THREE.Vector3(8, 4.1, 5) : new THREE.Vector3(9, 4.4, 5.5) : new THREE.Vector3(.1, 3.65, -2.85);
      const focus = travelling ? new THREE.Vector3(0, 2.1, 0) : entering ? new THREE.Vector3(2.6, 2.3, 1.5) : doorway ? new THREE.Vector3(2.3, 2.75, 1.65) : new THREE.Vector3(.12, 2.95, 1.85);
      if (!entering && pose.probe > 0) { ideal.lerp(new THREE.Vector3(1.1, 3.65, -1.25), pose.probe); focus.lerp(new THREE.Vector3(.65, 2.65, 1.65), pose.probe); }
      if (!entering && pose.discard > 0) { ideal.lerp(new THREE.Vector3(.1, 3.55, -.8), pose.discard); focus.lerp(new THREE.Vector3(-1.8, 2.9, .65), pose.discard); }
      const rotation = new THREE.Euler(0, car.yaw, 0); ideal.applyEuler(rotation).add(origin); focus.applyEuler(rotation).add(origin);
      if (resetCamera || (entering || doorway || gesture.phase === 'rolling' || gesture.phase === 'scanning') && gesture.elapsed < .15) this.camera.position.copy(ideal); else this.camera.position.lerp(ideal, 1 - Math.exp(-8 * delta));
      this.camera.lookAt(focus);
    } else if (this.motion.meeting && this.firstPerson) {
      const eye = this.meetingEye(this.motion.meeting);
      const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
      this.camera.position.copy(eye); this.camera.lookAt(eye.clone().add(forward));
    } else if (interviewApproach) {
      const room = FILM_SETS.film_agent_interrogation;
      // Orbit sideways: the entry is too close to the rear wall for a straight follow camera.
      const forward = new THREE.Vector3(Math.sin(this.yaw), 0, Math.cos(this.yaw));
      const right = new THREE.Vector3(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
      const ideal = this.cameraTarget.clone().addScaledVector(forward, -4).addScaledVector(right, -6);
      ideal.x = THREE.MathUtils.clamp(ideal.x, room.center.x - room.width / 2 + .65, room.center.x + room.width / 2 - .65);
      ideal.z = THREE.MathUtils.clamp(ideal.z, room.center.z - room.depth / 2 + .65, room.center.z + room.depth / 2 - .65);
      ideal.y = this.position.y + 4.8;
      if (resetCamera) this.camera.position.copy(ideal); else this.camera.position.lerp(ideal, 1 - Math.exp(-10 * delta));
      this.camera.lookAt(this.cameraTarget.clone().addScaledVector(forward, 3));
    } else if (this.motion.interrogation && !this.firstPerson) {
      const gesture = this.motion.interrogation; const center = FILM_SETS.film_agent_interrogation.center; const origin = new THREE.Vector3(center.x, center.y - 1, center.z);
      const action = gesture.phase === 'coercion' || gesture.phase === 'done'; const t = gesture.elapsed;
      let ideal = new THREE.Vector3(2, 4.7, 9.6); let focus = new THREE.Vector3(.1, 2.5, 0);
      if (gesture.phase === 'response' || action && t < 5.3) {
        ideal.set(.9, 3.4, 3.5); focus.set(4, 3.15, 0);
        const mouth = action ? THREE.MathUtils.smoothstep(t, 1.8, 3.1) : 0;
        ideal.lerp(new THREE.Vector3(2.35, 3.25, .48), mouth); focus.lerp(new THREE.Vector3(3.85, 3.12, 0), mouth);
      } else if (action && t < 12.7) {
        const pin = THREE.MathUtils.smoothstep(t, 9.8, 12.7);
        ideal.set(2.2, 5.8, 7.5).lerp(new THREE.Vector3(3.5, 5.5, 7.5), pin); focus.set(4.8, 3, 0).lerp(new THREE.Vector3(0, 2.6, 0), pin);
      }
      else if (action) {
        ideal.set(4.8, 5.8, 6.2); focus.set(.3, 2.75, 0);
        const device = THREE.MathUtils.smoothstep(t, 14, 15.2); const implant = THREE.MathUtils.smoothstep(t, 17.7, 19);
        ideal.lerp(new THREE.Vector3(.3, 4.55, 3), device).lerp(new THREE.Vector3(-.2, 4.8, 1.6), implant);
        focus.lerp(new THREE.Vector3(-.35, 3.25, -.55), device).lerp(new THREE.Vector3(-.43, 2.94, .01), implant);
      }
      ideal.add(origin); focus.add(origin);
      if (resetCamera) this.camera.position.copy(ideal); else this.camera.position.lerp(ideal, 1 - Math.exp(-7 * delta));
      this.camera.lookAt(focus);
    } else if (this.motion.knock !== undefined && !this.firstPerson) {
      const center = FILM_SETS.film_lafayette.center;
      const ideal = new THREE.Vector3(center.x + 26.2, center.y + 4.45, center.z + 5.3);
      const focus = new THREE.Vector3(center.x + 21.55, center.y + 2.55, center.z + .2);
      if (resetCamera || this.motion.knock < .12) this.camera.position.copy(ideal); else this.camera.position.lerp(ideal, 1 - Math.exp(-8 * delta));
      this.camera.lookAt(focus);
    } else if (this.motion.welcome && !this.firstPerson) {
      const gesture = this.motion.welcome; const center = FILM_SETS.film_lafayette.center;
      const origin = new THREE.Vector3(center.x, center.y - 1, center.z);
      const shot = lafayetteWelcomeCamera(gesture); const ideal = shot.ideal; const focus = shot.focus;
      ideal.add(origin); focus.add(origin);
      const changed = this.welcomeShot !== shot.name; this.welcomeShot = shot.name;
      if (resetCamera || changed) this.camera.position.copy(ideal); else this.camera.position.lerp(ideal, 1 - Math.exp(-7 * delta));
      this.camera.lookAt(focus);
    } else if (this.motion.pills && this.firstPerson) {
      const head = group.getObjectByName('head'); head?.updateWorldMatrix(true, false);
      const eye = head ? head.localToWorld(new THREE.Vector3(0, .1, .32)) : target;
      const pitch = THREE.MathUtils.clamp(this.pitch + (this.motion.pills.role === 'neo' ? pillPose(this.motion.pills).drink * .7 : 0), -.4, 1.1);
      const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(pitch), -Math.sin(pitch), Math.cos(this.yaw) * Math.cos(pitch));
      this.camera.position.copy(eye); this.camera.lookAt(eye.clone().add(forward));
    } else if (this.motion.pills?.phase === 'talking' && !this.firstPerson) {
      const center = FILM_SETS.film_lafayette.center;
      const shot = pillConversationCamera(this.motion.pills, this.camera.aspect);
      const origin = new THREE.Vector3(center.x, center.y - 1, center.z);
      // A reverse shot stays on the same side of the chair axis. Do not sweep
      // the camera through either seated body when the speaker changes.
      this.camera.position.copy(shot.ideal.add(origin)); this.camera.lookAt(shot.focus.add(origin));
    } else if (this.motion.pills && !this.firstPerson) {
      const center = FILM_SETS.film_lafayette.center;
      const taking = this.motion.pills.phase === 'taking';
      const close = taking ? THREE.MathUtils.smoothstep(this.motion.pills.elapsed, .1, 1.2) * (1 - THREE.MathUtils.smoothstep(this.motion.pills.elapsed, 3.65, 4.3)) : 0;
      const mouth = taking ? THREE.MathUtils.smoothstep(this.motion.pills.elapsed, 2.15, 2.85) * (1 - THREE.MathUtils.smoothstep(this.motion.pills.elapsed, 3.85, 4.3)) : 0;
      const departure = taking ? THREE.MathUtils.smoothstep(this.motion.pills.elapsed, 10, PILL_TIMING.walk) : 0;
      const mirrorReveal = taking && this.motion.pills.choice === 'red' ? THREE.MathUtils.smoothstep(this.motion.pills.elapsed, PILL_TIMING.exit - .7, PILL_TIMING.take) : 0;
      const wide = new THREE.Vector3(.1, 1.6, 8.6).multiplyScalar(Math.max(1, 1.1 / this.camera.aspect)).add(new THREE.Vector3(0, 1.1, -6));
      const ideal = wide.lerp(new THREE.Vector3(.6, 3.05, -2.1), close).lerp(new THREE.Vector3(-.3, 3.85, -2.8), mouth)
        .lerp(new THREE.Vector3(-1.5, 5.2, 8), departure).add(new THREE.Vector3(center.x, center.y - 1, center.z));
      const focus = new THREE.Vector3(0, 1.1, -6).lerp(new THREE.Vector3(-.2, 2.5, -5.8), close).lerp(new THREE.Vector3(1.3, 3.2, -6), mouth)
        .lerp(new THREE.Vector3(-1, 2.7, -5.4), departure).lerp(new THREE.Vector3(-4, 3.1, -9.5), mirrorReveal)
        .add(new THREE.Vector3(center.x, center.y - 1, center.z));
      if (resetCamera) this.camera.position.copy(ideal); else this.camera.position.lerp(ideal, 1 - Math.exp(-6 * delta));
      this.camera.lookAt(focus);
    } else if (this.motion.mirrorEntry && this.firstPerson) {
      this.syncTrackingCamera(group);
    } else if (this.motion.mirrorBeat !== undefined && !this.firstPerson) {
      const center = FILM_SETS.film_lafayette.center;
      const ideal = new THREE.Vector3(center.x + MIRROR_SEAT.x + 5.2, center.y + 5.1, center.z + MIRROR_SEAT.z + 2);
      const focus = new THREE.Vector3(this.position.x, center.y + 2.5, this.position.z - .5);
      if (this.motion.mirrorEntry) {
        const entry = mirrorEntryPose(this.motion.mirrorEntry);
        ideal.lerp(new THREE.Vector3(this.position.x + 7.4, center.y + 6.6, Math.min(center.z - 12.5, this.position.z + 4.8)), 1 - entry.seated);
        focus.lerp(new THREE.Vector3(this.position.x, center.y + 1.7, this.position.z), 1 - entry.seated);
      }
      if (resetCamera || (this.motion.mirrorEntry?.elapsed ?? this.motion.mirrorBeat) < .12) this.camera.position.copy(ideal);
      else this.camera.position.lerp(ideal, 1 - Math.exp(-8 * delta));
      this.camera.lookAt(focus);
    } else if ((this.motion.performance === 'pod' || this.motion.performance === 'fall') && state.currentLocation === 'film_power_plant_pods') {
      if (this.firstPerson) {
        this.syncPodCamera(group);
      } else {
        const falling = this.motion.performance === 'fall', { focus, ideal } = podThirdPersonCamera(group, this.position, this.motion.performance);
        if (resetCamera || falling) this.camera.position.copy(ideal); else this.camera.position.lerp(ideal, 1 - Math.exp(-8 * delta));
        this.camera.lookAt(focus);
      }
    } else if (this.firstPerson && state.currentLocation === 'film_power_plant_pods' &&
      (this.motion.performance === 'float' || this.motion.performance === 'lift')) {
      this.syncPodCamera(group);
    } else if (state.currentLocation === 'film_power_plant_pods' &&
      (this.motion.performance === 'float' || this.motion.performance === 'lift')) {
      // The ordinary rear boom rises through the tower behind the drain.
      // Keep the cinematic shot in the open channel; V retains free eye movement.
      const { ideal, focus, interior } = podThirdPersonCamera(group, this.position, this.motion.performance, this.motion.podRescue);
      if (resetCamera || interior !== this.podInterior) this.camera.position.copy(ideal);
      else this.camera.position.lerp(ideal, 1 - Math.exp(-8 * delta));
      this.podInterior = interior;
      this.camera.lookAt(focus);
    } else if (this.performing && this.motion.crossing !== undefined && !this.firstPerson) {
      const center = FILM_SETS.film_metacortex_floor.center;
      const outside = THREE.MathUtils.smoothstep(this.motion.crossing, 1.7, 5.4);
      const ideal = new THREE.Vector3(center.x - 29.4, center.y + 3.8, center.z - 31 - outside * 4.5);
      if (state.currentLocation !== 'film_office_ledge' && this.motion.crossing < .15 || resetCamera) this.camera.position.copy(ideal);
      else this.camera.position.lerp(ideal, 1 - Math.exp(-8 * delta));
      this.camera.lookAt(this.position.x, this.position.y + 1.9, this.position.z);
    } else if (this.performing && this.motion.window !== undefined && !this.firstPerson) {
      const center = FILM_SETS.film_metacortex_floor.center;
      const reveal = THREE.MathUtils.smoothstep(this.motion.window, 2, 3.2);
      const ideal = new THREE.Vector3(-20, 6.6, -22.5).lerp(new THREE.Vector3(-24, 6.8, -25), reveal).add(new THREE.Vector3(center.x, center.y - 1, center.z));
      const focus = new THREE.Vector3(-28.5, 3.8, -27).lerp(new THREE.Vector3(-42, -8, -36), reveal).add(new THREE.Vector3(center.x, center.y - 1, center.z));
      if (resetCamera) this.camera.position.copy(ideal);
      else this.camera.position.lerp(ideal, 1 - Math.exp(-8 * delta));
      this.camera.lookAt(focus);
    } else if (this.performing && this.phone && this.motion.window === undefined && this.motion.crossing === undefined && this.firstPerson) {
      const head = group.getObjectByName('head'); head?.updateWorldMatrix(true, false);
      const eye = head ? head.localToWorld(new THREE.Vector3(0, .1, .32)) : target;
      const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
      this.camera.position.copy(eye); this.camera.lookAt(eye.clone().add(forward));
    } else if (this.performing && this.phone && this.motion.window === undefined && this.motion.crossing === undefined && !this.firstPerson) {
      const center = FILM_SETS.film_metacortex_floor.center;
      const call = this.phone.phase === 'answering' ? THREE.MathUtils.smoothstep(this.phone.elapsed, .4, 2) : 0;
      const lift = this.phone.phase === 'pickup' ? THREE.MathUtils.smoothstep(this.phone.elapsed, .65, 1.8) : 1;
      const origin = new THREE.Vector3(center.x + OFFICE_CONTACT.x, center.y - 1, center.z + OFFICE_CONTACT.z);
      const ideal = origin.clone().add(new THREE.Vector3(.7, 4.25, .5).lerp(new THREE.Vector3(2.35, 4.35, -2.5), call));
      const target = origin.clone().add(new THREE.Vector3(.5, 2.725, -1.39).lerp(new THREE.Vector3(.38, 3.255, -.66), lift).lerp(new THREE.Vector3(.15, 3.65, -.1), call));
      if (resetCamera) this.camera.position.copy(ideal);
      else this.camera.position.lerp(ideal, 1 - Math.exp(-8 * delta));
      this.camera.lookAt(target);
    } else if (this.performing && this.motion.vase !== undefined) {
      if (this.firstPerson) {
        const eye = new THREE.Vector3(this.position.x, this.position.y + 2.99, this.position.z);
        const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
        this.camera.position.copy(eye); this.camera.lookAt(eye.clone().add(forward));
      } else {
        const center = FILM_SETS.film_oracle_home.center;
        const ideal = new THREE.Vector3(center.x + 1.8, center.y + 4.8, center.z - 8.8);
        this.camera.position.lerp(ideal, 1 - Math.exp(-7 * delta));
        this.camera.lookAt(center.x + 7.6, center.y + 1.7, center.z - 11.7);
      }
    } else if (spoon) {
      spoon.updateWorldMatrix(true, false);
      const hand = spoon.localToWorld(new THREE.Vector3(.1, .55, 0));
      const focus = new THREE.Vector3(this.position.x, this.position.y + 2.85, this.position.z).lerp(hand, .58);
      const distance = this.camera.aspect < 1 ? 4.6 : 3.7;
      const ideal = focus.clone().add(new THREE.Vector3(Math.sin(this.facing + .22) * distance, .3, Math.cos(this.facing + .22) * distance));
      this.camera.position.lerp(ideal, 1 - Math.exp(-8 * delta)); this.camera.lookAt(focus);
    } else if (this.motion.mountainFlight && ['takeoff', 'flying', 'arrived'].includes(this.motion.mountainFlight.phase)) {
      if (this.firstPerson) {
        const eye = new THREE.Vector3(this.position.x, this.position.y + 2.3, this.position.z);
        this.camera.position.copy(eye); this.camera.lookAt(eye.x, eye.y + .35, eye.z - 24);
      } else {
        const ideal = new THREE.Vector3(this.position.x + 3, this.position.y + 8, this.position.z + 21);
        const focus = new THREE.Vector3(this.position.x, this.position.y + 1, this.position.z - 8);
        if (resetCamera) this.camera.position.copy(ideal);
        else this.camera.position.lerp(ideal, 1 - Math.exp(-7 * delta));
        this.camera.lookAt(focus);
      }
    } else if (this.motion.burly?.phase === 'flight') {
      if (this.firstPerson) {
        const eye = new THREE.Vector3(this.position.x, this.position.y + 2.35, this.position.z);
        const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
        this.camera.position.copy(eye); this.camera.lookAt(eye.clone().add(forward));
      } else {
        const center = FILM_SETS.film_oracle_courtyard.center;
        const ideal = new THREE.Vector3(center.x + 14, this.position.y + 16, center.z - 61);
        const focus = new THREE.Vector3(this.position.x, this.position.y + 1.7, this.position.z + 2.2);
        if (resetCamera || this.motion.burly.elapsed < .12) this.camera.position.copy(ideal);
        else this.camera.position.lerp(ideal, 1 - Math.exp(-9 * delta));
        this.camera.lookAt(focus);
      }
    } else if (this.motion.truckRescue && this.firstPerson) {
      this.camera.position.copy(target);
      this.syncTruckRescueCamera(group);
    } else if (this.motion.truckRescue) {
      const side = this.motion.truckRescue.road ? -1 : 1;
      const width = this.motion.truckRescue.road && this.camera.aspect < 1 ? 1.2 : 1;
      const ideal = new THREE.Vector3(this.position.x + 9 * side * width, this.position.y + (this.motion.truckRescue.road ? 2.5 : 5), this.position.z + 13 * side * width);
      const focus = new THREE.Vector3(this.position.x - 1.4 * side, this.position.y - .2, this.position.z + 2.3 * side);
      if (resetCamera) this.camera.position.copy(ideal); else this.camera.position.lerp(ideal, 1 - Math.exp(-8 * delta));
      this.camera.lookAt(focus);
    } else if (this.motion.truckHood && !this.firstPerson) {
      const h = this.motion.truckHood, c = FILM_SETS.film_freeway_101.center;
      const impact = h.role === 'morpheus' && h.phase === 'impact';
      const focus = new THREE.Vector3((this.position.x + c.x + h.truck.x + h.car.x) / 2, this.position.y + 1.5 + (impact ? truckHoodBack(h) * 1.2 : 0), this.position.z);
      const orbit = this.yaw - truckHoodRoot(h, h.role).yaw + h.car.yaw;
      const forward = new THREE.Vector3(Math.sin(orbit), 0, Math.cos(orbit));
      const right = new THREE.Vector3(Math.cos(orbit), 0, -Math.sin(orbit));
      const ideal = focus.clone().addScaledVector(forward, impact ? -6 : -18).addScaledVector(right, impact ? 4 : 8); ideal.y += impact ? 3.5 : 9;
      if (resetCamera || impact) this.camera.position.copy(ideal); else this.camera.position.lerp(ideal, 1 - Math.exp(-8 * delta));
      this.camera.lookAt(focus);
    } else if (this.motion.truckRoad && this.motion.truckRoad.phase !== 'ready' && !this.firstPerson) {
      const forward = new THREE.Vector3(Math.sin(this.yaw), 0, Math.cos(this.yaw));
      const right = new THREE.Vector3(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
      const ideal = new THREE.Vector3(this.position.x, this.position.y + 7.7, this.position.z)
        .addScaledVector(forward, 22).addScaledVector(right, -14);
      const focus = new THREE.Vector3(this.position.x, this.position.y + 4.5, this.position.z);
      if (resetCamera) this.camera.position.copy(ideal); else this.camera.position.lerp(ideal, 1 - Math.exp(-8 * delta));
      this.camera.lookAt(focus);
    } else if (state.currentLocation === 'film_freeway_trucks' && this.truckRescue && !this.firstPerson) {
      const ideal = new THREE.Vector3(this.position.x + 8, this.position.y + 8, this.position.z + 12);
      const focus = new THREE.Vector3(this.position.x, this.position.y + 1.8, this.position.z - 3);
      if (resetCamera) this.camera.position.copy(ideal); else this.camera.position.lerp(ideal, 1 - Math.exp(-8 * delta));
      this.camera.lookAt(focus);
    } else if ((state.currentLocation === 'film_freeway_trucks' || this.motion.truckRoad) && !this.firstPerson) {
      const forward = new THREE.Vector3(Math.sin(this.yaw), 0, Math.cos(this.yaw));
      const right = new THREE.Vector3(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
      const ideal = new THREE.Vector3(this.position.x, this.position.y + 8, this.position.z)
        .addScaledVector(forward, -17).addScaledVector(right, this.camera.aspect < .8 ? -3.5 : -6);
      const focus = new THREE.Vector3(this.position.x, this.position.y + 1.8, this.position.z).addScaledVector(forward, 3);
      if (resetCamera) this.camera.position.copy(ideal); else this.camera.position.lerp(ideal, 1 - Math.exp(-8 * delta));
      this.camera.lookAt(focus);
    } else if (this.climbing && state.currentLocation === 'film_office_ledge' && !this.firstPerson) {
      const ideal = new THREE.Vector3(this.position.x - 6.5, this.position.y + 5.5, this.position.z - 15);
      const focus = new THREE.Vector3(this.position.x - 4, this.position.y - 2.5, this.position.z + 9);
      if (resetCamera) this.camera.position.copy(ideal); else this.camera.position.lerp(ideal, 1 - Math.exp(-8 * delta));
      this.camera.lookAt(focus);
    } else if (dockLastStandLocked(this.motion.dockLastStand)) {
      const center = FILM_SETS.film_zion_hangar.center, gesture = this.motion.dockLastStand!;
      if (this.firstPerson) this.syncDockLastStandCamera(group);
      else {
        const attack = gesture.phase === 'attack', fall = dockLastStandPose(gesture).fallen;
        const narrow = this.camera.aspect < .85;
        const ideal = new THREE.Vector3(center.x - (attack ? 5.8 : 5.4), center.y + (attack ? 8 : 3.5), center.z + (attack ? narrow ? -8 : -3 : narrow ? -5.5 : .2));
        const focus = new THREE.Vector3(center.x - .7, center.y + (attack ? (APU_RIG.eye.y - .8) * (1 - fall) + 1.3 * fall : 1.3), center.z + (attack ? 11 - fall * 3 : 6.3));
        if (resetCamera) this.camera.position.copy(ideal); else this.camera.position.lerp(ideal, 1 - Math.exp(-8 * delta));
        this.camera.lookAt(focus);
      }
    } else if (dockReloadLocked(this.motion.dockReload)) {
      const center = FILM_SETS.film_zion_hangar.center;
      if (this.firstPerson) this.syncDockReloadCamera(group);
      else {
        const height = dockReloadHeight(this.motion.dockReload!.climb);
        const ideal = new THREE.Vector3(center.x + (this.camera.aspect < .85 ? 8 : 6.2), center.y + 5.2 + height * .35, center.z + 24.5);
        const focus = new THREE.Vector3(center.x - .75, center.y + 2.6 + height * .5, center.z + 14.5);
        if (resetCamera) this.camera.position.copy(ideal); else this.camera.position.lerp(ideal, 1 - Math.exp(-8 * delta));
        this.camera.lookAt(focus);
      }
    } else if (upperDiggerLocked(this.motion.upperDigger)) {
      const state = this.motion.upperDigger!, center = FILM_SETS.film_zion_hangar.center;
      const root = upperDiggerRoot(state, 'zee'), climbing = ['climbing', 'descending'].includes(state.phase);
      const origin = new THREE.Vector3(center.x, center.y, center.z);
      const focus = new THREE.Vector3(root.x + (climbing ? 0 : Math.sin(root.yaw) * 1.8), root.y + (climbing ? 2.5 : 1.5), root.z).add(origin);
      if (this.firstPerson) {
        const eye = upperDiggerEye(state).add(origin);
        const glance = upperDiggerLookBack(state);
        let yaw = this.yaw, pitch = this.pitch;
        if (glance) {
          const direction = upperDiggerEye({ ...state, role: 'charra' }).add(origin).sub(eye);
          const turn = (Math.atan2(direction.x, direction.z) - root.yaw + Math.PI * 2) % (Math.PI * 2);
          yaw += turn * glance;
          pitch += (Math.atan2(-direction.y, Math.hypot(direction.x, direction.z)) - .2) * glance;
        }
        this.camera.position.copy(eye);
        this.camera.lookAt(eye.clone().add(new THREE.Vector3(Math.sin(yaw) * Math.cos(pitch), -Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch))));
      } else {
        const ideal = new THREE.Vector3(root.x + (climbing ? 6 : -Math.sin(root.yaw) * 4), root.y + (climbing ? 4.8 : 2.2), root.z + (climbing ? 2.5 : 0)).add(origin);
        if (state.phase === 'mounting' || state.phase === 'dismounting') {
          const transfer = THREE.MathUtils.smoothstep(upperDiggerHatch(state, 'zee')!, 0, .25);
          ideal.set(center.x + root.x + 6, center.y + root.y + 4.8, center.z + root.z + 2.5)
            .lerp(new THREE.Vector3(center.x - 43, center.y + 54, center.z + 29.3), transfer);
          focus.set(center.x + root.x + Math.sin(root.yaw) * .7, center.y + root.y + 1.8, center.z + root.z);
        } else if (['ready', 'bracing', 'shot'].includes(state.phase)) {
          ideal.set(center.x - 16, center.y + 48, center.z + 29.2);
          focus.set(center.x - 11, center.y + 45.8, center.z + 28);
          if (state.phase === 'shot' && state.elapsed < 2) { const shot = upperDiggerShot(); focus.set(center.x + shot.to.x, center.y + shot.to.y, center.z + shot.to.z); ideal.set(center.x - 9, center.y + 48.5, center.z + 41); }
        } else if (state.phase === 'attack' || state.phase === 'failed' && state.charraDead) {
          ideal.set(center.x - 24, center.y + 46.8, center.z + 29.6); focus.set(center.x - 19.7, center.y + 45.2, center.z + 28);
        }
        this.camera.position.copy(ideal); this.camera.lookAt(focus);
      }
      this.camera.fov = this.firstPerson ? 72 : this.camera.aspect < .85 ? 78 : 64;
      this.camera.near = .06; this.camera.updateProjectionMatrix();
    } else if (diggersLocked(this.motion.diggers)) {
      const state = { ...this.motion.diggers!, yaw: this.yaw, pitch: this.pitch }, center = FILM_SETS.film_zion_hangar.center;
      const eye = new THREE.Vector3().copy(diggerEye(state)).add(new THREE.Vector3(center.x, center.y, center.z));
      const direction = new THREE.Vector3().copy(diggerDirection(this.yaw, this.pitch));
      const joint = DIGGERS.knees[state.station];
      const range = Math.hypot(joint.x - (eye.x - center.x), joint.y - (eye.y - center.y), joint.z - (eye.z - center.z));
      const target = eye.clone().addScaledVector(direction, range);
      const ideal = eye.clone();
      if (!this.firstPerson) {
        ideal.add(new THREE.Vector3(-Math.sin(this.yaw) * 4.4 - Math.cos(this.yaw) * 1.4, .35, -Math.cos(this.yaw) * 4.4 + Math.sin(this.yaw) * 1.4));
        ideal.x = Math.max(center.x - 46.7, ideal.x);
        if (state.phase === 'loading' || state.phase === 'failed') {
          const position = DIGGERS.stations[state.station];
          ideal.set(center.x + position.x - Math.sin(state.yaw) * 3.8 - Math.cos(state.yaw) * 4.5, center.y + 4.8,
            center.z + position.z - Math.cos(state.yaw) * 3.8 + Math.sin(state.yaw) * 4.5);
          target.set(center.x + position.x - Math.sin(state.yaw) * .75, center.y + 2.85, center.z + position.z - Math.cos(state.yaw) * .75);
        }
        ideal.x = THREE.MathUtils.clamp(ideal.x, center.x - 46.7, center.x - 37.2);
        if (state.phase === 'collapsing') {
          target.set(center.x + DIGGERS.center.x - 8, center.y + 18, center.z + DIGGERS.center.z);
          ideal.set(center.x + 14, center.y + 25, center.z + 45);
          ideal.sub(target).multiplyScalar(Math.max(1, 1 / this.camera.aspect)).add(target);
        }
      }
      this.camera.fov = this.camera.aspect < .85 ? 70 : state.phase === 'aiming' ? 48 : 63; this.camera.position.copy(ideal); this.camera.lookAt(target);
    } else if (!this.firstPerson && (this.motion.shaftSeal?.phase === 'reporting' || this.motion.shaftSeal?.phase === 'detonating')) {
      const seal = this.motion.shaftSeal, center = FILM_SETS.film_zion_command_bunker.center;
      const exterior = seal.phase === 'detonating' && seal.elapsed < 5.4;
      const target = exterior ? new THREE.Vector3(center.x, center.y + 4, center.z - 13)
        : new THREE.Vector3(center.x - (seal.phase === 'reporting' && seal.elapsed < SHAFT_SEAL.report ? 9 : 7), center.y + 2.2, center.z);
      const ideal = exterior ? new THREE.Vector3(center.x + .6, center.y + 22, center.z - 12.6)
        : new THREE.Vector3(center.x - 3, center.y + 3.5, center.z - 4.3);
      const offset = ideal.sub(target).multiplyScalar(exterior ? 1 : Math.min(1.4, Math.max(1, 1 / this.camera.aspect)));
      this.camera.position.copy(target).add(offset);
      if (!exterior) this.camera.position.z = Math.max(center.z - 5.3, this.camera.position.z);
      this.camera.lookAt(target);
      this.camera.fov = this.camera.aspect < .85 ? 82 : exterior ? 68 : 62; this.camera.updateProjectionMatrix();
    } else if (!this.firstPerson && (dockEvacuationLocked(this.motion.dockEvacuation) || shaftSealLocked(this.motion.shaftSeal))) {
      const evacuation = this.motion.dockEvacuation, inLift = evacuation && ['waiting', 'closing', 'lowering', 'clear'].includes(evacuation.phase);
      const center = FILM_SETS[this.motion.shaftSeal ? 'film_zion_command_bunker' : 'film_zion_dock_exit'].center;
      const focus = new THREE.Vector3(this.position.x, this.position.y + 1.6, this.position.z);
      const ideal = inLift ? new THREE.Vector3(center.x + 3.6, this.position.y + 3.7, center.z + DOCK_EVACUATION.lift.z - 1.9)
        : this.motion.shaftSeal ? new THREE.Vector3(center.x + SHAFT_SEAL.operator.x + 3.8, this.position.y + 3.4, center.z + 4.4)
          : new THREE.Vector3(this.position.x + 4, this.position.y + 3.8, this.position.z + 4.5);
      const offset = ideal.clone().sub(focus).applyAxisAngle(new THREE.Vector3(0, 1, 0), THREE.MathUtils.clamp(this.yaw - state.rotation, -.3, .3));
      if (inLift) { offset.x = THREE.MathUtils.clamp(offset.x, -3.7, 3.7); offset.z = THREE.MathUtils.clamp(offset.z, -4.2, .2); }
      this.camera.position.copy(focus.add(offset)); this.camera.lookAt(this.position.x, this.position.y + 1.6, this.position.z);
      this.camera.fov = this.camera.aspect < .85 ? 88 : inLift ? 79 : 64; this.camera.updateProjectionMatrix();
    } else if (this.motion.dockBriefing && dockBriefingLocked(this.motion.dockBriefing) && !this.firstPerson) {
      const briefing = this.motion.dockBriefing, lift = ['ready', 'lowering', 'gate'].includes(briefing.phase);
      const center = FILM_SETS.film_zion_personnel.center;
      const focus = lift ? new THREE.Vector3(center.x, this.position.y + 1.85, center.z + 13)
        : new THREE.Vector3(center.x, this.position.y + 1.9, center.z - 1.8);
      const ideal = lift ? new THREE.Vector3(center.x + 3.7, this.position.y + 3.5, center.z + 10.5)
        : new THREE.Vector3(center.x + 7.7, this.position.y + 3.8, center.z - 2.6);
      const offset = ideal.clone().sub(focus).applyAxisAngle(new THREE.Vector3(0, 1, 0), THREE.MathUtils.clamp(this.yaw - state.rotation, -.5, .5));
      offset.y += THREE.MathUtils.clamp(this.pitch - .1, -.25, .4) * 2;
      ideal.copy(focus).add(offset);
      ideal.x = THREE.MathUtils.clamp(ideal.x, center.x - (lift ? 3.7 : 8), center.x + (lift ? 3.7 : 8));
      if (lift) ideal.z = THREE.MathUtils.clamp(ideal.z, center.z + 10.3, center.z + 15.7);
      if (resetCamera) this.camera.position.copy(ideal); else this.camera.position.lerp(ideal, 1 - Math.exp(-8 * delta));
      this.camera.lookAt(focus); this.camera.fov = this.camera.aspect < .85 ? 88 : lift ? 78 : 64; this.camera.updateProjectionMatrix();
    } else if (this.motion.mobilReunion?.reunion.phase === 'embracing' && !this.firstPerson) {
      const reunion = this.motion.mobilReunion.reunion, center = FILM_SETS.film_mobil_station.center;
      const target = new THREE.Vector3(center.x + (reunion.neo!.x + reunion.trinity.x) / 2, this.position.y + 2, center.z + (reunion.neo!.z + reunion.trinity.z) / 2);
      const orbit = THREE.MathUtils.clamp(this.yaw - state.rotation, -.65, .65);
      const offset = new THREE.Vector3(-6.4, 1.15 + THREE.MathUtils.clamp(this.pitch - .12, -.3, .35) * 3, 4.2).applyAxisAngle(new THREE.Vector3(0, 1, 0), orbit);
      this.camera.position.copy(target).add(offset); this.camera.position.x = Math.max(center.x - 15.8, this.camera.position.x);
      this.camera.lookAt(target); this.camera.fov = this.camera.aspect < .85 ? 70 : 48; this.camera.updateProjectionMatrix();
    } else if (this.motion.dockReunion && dockReunionLocked(this.motion.dockReunion) && !this.firstPerson) {
      const reunion = this.motion.dockReunion, center = FILM_SETS.film_zion_hangar.center;
      const departing = reunion.departure !== undefined && ['ready', 'disembarking'].includes(reunion.phase);
      const exiting = ['ready', 'disembarking', 'exiting'].includes(reunion.phase), pose = dockReunionRoot(reunion, 'link');
      const local = dockArrivalPoint(pose, reunion.forward);
      const focus = dockArrivalPoint(departing ? { x: 21, y: 4.2, z: 55.5 }
        : exiting ? { ...local, y: local.y + 1.2 } : { x: 7, y: 1.9 + (reunion.forward ? reunion.floor : 0), z: 57.6 }, reunion.forward);
      const target = new THREE.Vector3(center.x + focus.x, center.y + focus.y, center.z + focus.z);
      const orbit = THREE.MathUtils.clamp(this.yaw - state.rotation, -.5, .5);
      const emerging = reunion.departure !== undefined && reunion.phase === 'exiting' ? 1 - THREE.MathUtils.smoothstep(local.z, 55.35, 56.8) : 0;
      const offset = (departing ? new THREE.Vector3(11, 4.5, 10) : exiting ? new THREE.Vector3(9 - emerging * 5, 3.4 + emerging * .6,
        THREE.MathUtils.lerp(3.4, 63.35 - local.z, emerging)) : new THREE.Vector3(5.2, 1.5, 3.8)).applyAxisAngle(new THREE.Vector3(0, 1, 0), orbit * (1 - emerging) + (reunion.forward ? Math.PI : 0));
      offset.y += THREE.MathUtils.clamp(this.pitch - .18, -.35, .45) * 3;
      this.camera.fov = this.camera.aspect < .85 ? 78 : exiting ? 64 : 53; this.camera.updateProjectionMatrix();
      this.camera.position.copy(target).add(offset); this.camera.lookAt(target);
    } else if (this.motion.dockEmp !== undefined && !this.firstPerson) {
      const center = FILM_SETS.film_zion_hangar.center;
      const orbit = THREE.MathUtils.clamp((this.yaw - state.rotation) * .2, -.18, .18), pitch = THREE.MathUtils.clamp(this.pitch - .24, -.35, .45);
      const target = new THREE.Vector3(center.x + 20, center.y + 10, center.z + 28);
      const offset = new THREE.Vector3(50, 25 + pitch * 24, 30).applyAxisAngle(new THREE.Vector3(0, 1, 0), orbit);
      this.camera.fov = this.camera.aspect < .85 ? 88 : 72; this.camera.updateProjectionMatrix();
      this.camera.position.copy(target).add(offset); this.camera.lookAt(target);
    } else if (this.motion.empOperator && !this.firstPerson) {
      const center = FILM_SETS.film_hammer_deck.center;
      const target = new THREE.Vector3(center.x + .35, center.y + 1.7, center.z - 16.35);
      const orbit = THREE.MathUtils.clamp(this.yaw - state.rotation, -.55, .55);
      const offset = new THREE.Vector3(3.4, 3.1 + this.pitch, -4.4).applyAxisAngle(new THREE.Vector3(0, 1, 0), orbit);
      offset.multiplyScalar(Math.max(1, .85 / this.camera.aspect));
      this.camera.position.copy(target).add(offset); this.camera.lookAt(target); this.camera.fov = 53; this.camera.updateProjectionMatrix();
    } else if (this.motion.dockGate) {
      const gate = this.motion.dockGate, center = FILM_SETS.film_zion_hangar.center;
      const origin = new THREE.Vector3(center.x, center.y - 1, center.z);
      const eye = new THREE.Vector3().copy(dockGateEye(gate)).add(origin);
      const target = new THREE.Vector3().copy(dockGateAim({ ...gate, yaw: this.yaw, pitch: this.pitch })).add(origin);
      const shoulder = this.yaw + .25;
      if (!this.firstPerson) this.camera.fov = 80;
      const ideal = this.firstPerson ? eye : eye.clone().add(new THREE.Vector3(-Math.sin(shoulder) * 40, 20, -Math.cos(shoulder) * 40));
      ideal.y = Math.max(center.y + 2, ideal.y);
      if (!this.firstPerson && ['falling', 'rescue', 'braced'].includes(gate.phase)) {
        target.set(center.x + gate.x - 1, center.y + 3.2, center.z + gate.z + 2);
        ideal.set(center.x + gate.x - 15, center.y + 12, center.z + gate.z - 10);
        if (gate.phase !== 'falling') {
          this.camera.fov = 66;
          target.set(center.x + gate.x - 3.3, center.y + 3.1, center.z + gate.z + 4.3);
          ideal.set(center.x + gate.x - 18, center.y + 12, center.z + gate.z + 7);
        }
        ideal.sub(target).multiplyScalar(Math.max(1, 1 / this.camera.aspect)).add(target);
        ideal.z = Math.max(ideal.z, center.z + DOCK_GATE.z + 4);
      }
      if (!this.firstPerson && ['opening', 'entering', 'done'].includes(gate.phase)) {
        this.camera.fov = this.camera.aspect < .85 ? 80 : 64;
        ideal.set(center.x - 34, center.y + 31, center.z);
        target.set(center.x + 13, center.y + 26, center.z - 64);
        if (gate.phase !== 'opening') {
          const ship = dockGateShip(gate); target.set(center.x + ship.x, center.y - 1 + ship.y, center.z + ship.z);
        }
      }
      this.camera.position.copy(ideal); this.camera.lookAt(target);
    } else if (this.motion.apuDriving) {
      const eye = new THREE.Vector3().copy(this.position).add(new THREE.Vector3(APU_RIG.eye.x, APU_RIG.eye.y - APU_RIG.pilot.y - 1, APU_RIG.eye.z));
      const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
      if (this.firstPerson) {
        this.camera.position.copy(eye); this.camera.lookAt(eye.clone().addScaledVector(forward, 30));
      } else {
        // Frame the whole machine and the next stretch of dock, rather than following the pilot's eye line.
        const focus = new THREE.Vector3(this.position.x + Math.sin(this.yaw) * 4, this.position.y - .8, this.position.z + Math.cos(this.yaw) * 4);
        const offset = new THREE.Vector3(-Math.sin(this.yaw) * 24 - Math.cos(this.yaw) * 4,
          3.5 + Math.sin(this.pitch) * 18, -Math.cos(this.yaw) * 24 + Math.sin(this.yaw) * 4);
        offset.multiplyScalar(Math.max(1, .9 / this.camera.aspect));
        this.camera.position.copy(focus).add(offset);
        this.camera.position.y = Math.max(this.position.y - APU_RIG.pilot.y + 2, this.camera.position.y);
        this.camera.lookAt(focus);
      }
    } else if (this.motion.dockGunnery) {
      const view = dockGunneryView(this.yaw, this.pitch, this.firstPerson), center = FILM_SETS.film_zion_hangar.center;
      this.camera.position.set(center.x + view.eye.x, center.y - 1 + view.eye.y, center.z + view.eye.z);
      this.camera.lookAt(this.camera.position.clone().add(new THREE.Vector3().copy(view.direction)));
    } else if (this.gunner) {
      const forward = new THREE.Vector3(Math.sin(this.yaw), 0, Math.cos(this.yaw));
      const side = new THREE.Vector3(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
      const ideal = new THREE.Vector3(this.position.x, this.position.y + (this.firstPerson ? 5.6 : 8.4), this.position.z)
        .addScaledVector(forward, this.firstPerson ? 6 : -10).addScaledVector(side, this.firstPerson ? 0 : -7);
      const focus = new THREE.Vector3(this.position.x, this.position.y + 5.6 - Math.sin(this.pitch - .24) * 24, this.position.z)
        .addScaledVector(forward, 36);
      if (this.firstPerson || resetCamera) this.camera.position.copy(ideal);
      else this.camera.position.lerp(ideal, 1 - Math.exp(-12 * delta));
      this.camera.lookAt(focus);
    } else if (this.motion.epilogue && trilogyEpilogueLocked(this.motion.epilogue) && this.firstPerson) {
      const carried = this.motion.epilogue.kind === 'neo_carried';
      const eye = new THREE.Vector3(this.position.x, this.position.y + (carried ? 1.25 : 2.25), this.position.z + (carried ? .7 : 0));
      if (this.ceasefireAim && this.motion.epilogue.phase === 'retreat') {
        const pose = ceasefireWitnessTarget(this.motion.epilogue), center = FILM_SETS[state.currentLocation].center;
        const x = center.x + pose.x - eye.x, z = center.z + pose.z - eye.z;
        this.yaw = this.movementYaw = Math.atan2(x, z); this.pitch = Math.atan2(eye.y - (center.y - 1 + pose.y), Math.hypot(x, z));
      }
      const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
      this.camera.position.copy(eye); this.camera.lookAt(eye.clone().addScaledVector(forward, 20));
    } else if (this.motion.epilogue && trilogyEpilogueLocked(this.motion.epilogue)) {
      const gesture = this.motion.epilogue; const center = FILM_SETS[state.currentLocation].center;
      const carried = gesture.kind === 'neo_carried'; const dawn = gesture.kind === 'dawn';
      const retreat = gesture.kind === 'ceasefire' && gesture.phase === 'retreat';
      const reporting = gesture.kind === 'ceasefire' && ['announcement', 'embrace'].includes(gesture.phase);
      const focus = carried ? new THREE.Vector3(this.position.x, this.position.y + .4, this.position.z + 1.8)
        : gesture.kind === 'reset' ? new THREE.Vector3(this.position.x + .9, this.position.y - .45, this.position.z)
          : new THREE.Vector3(center.x, center.y + 5.5, center.z + (gesture.phase === 'retreat' ? -42 : 14));
      const ideal = carried ? new THREE.Vector3(this.position.x + 9.4, this.position.y + 6.4, this.position.z - 6)
        : gesture.kind === 'reset' ? new THREE.Vector3(this.position.x + 6, this.position.y + 3.4, this.position.z + 6)
          : new THREE.Vector3(center.x + 15, center.y + 9, center.z + (gesture.phase === 'retreat' ? -20 : 31));
      if (retreat || reporting) {
        const shot = ceasefireCamera(gesture, this.camera.aspect), offset = new THREE.Vector3(center.x, center.y - 1, center.z);
        focus.copy(shot.focus).add(offset); ideal.copy(shot.ideal).add(offset);
      }
      if (carried) {
        const reveal = neoCarryPose(gesture).transfer;
        focus.y -= .6 * reveal; focus.z -= 1.8 * reveal;
        ideal.x += 2.4 * reveal; ideal.z -= 1.5 * reveal;
        ideal.sub(focus).multiplyScalar(Math.max(1, .92 / this.camera.aspect)).add(focus);
      }
      if (gesture.kind === 'reset' && gesture.resetVersion === 2) {
        const approach = gesture.phase === 'ready' ? 0 : gesture.phase === 'cat' ? THREE.MathUtils.smoothstep(gesture.elapsed, 0, 8.8) : 1;
        focus.set(this.position.x + THREE.MathUtils.lerp(-3, .7, approach), this.position.y - .3, this.position.z);
        ideal.set(this.position.x + THREE.MathUtils.lerp(-1.6, 4.1, approach),
          this.position.y + THREE.MathUtils.lerp(.65, 1.6, approach), this.position.z + THREE.MathUtils.lerp(8.8, 5.2, approach));
        ideal.sub(focus).multiplyScalar(Math.max(1, 1.15 / this.camera.aspect)).add(focus);
      }
      if (dawn) {
        const shot = gardenCamera(gesture, this.camera.aspect, this.gardenLook), offset = new THREE.Vector3(center.x, center.y - 1, center.z);
        focus.copy(shot.focus).add(offset); ideal.copy(shot.ideal).add(offset);
        this.camera.fov = shot.fov; this.camera.updateProjectionMatrix();
      }
      if (dawn || carried || retreat || reporting || resetCamera || gesture.elapsed < .08) this.camera.position.copy(ideal);
      else this.camera.position.lerp(ideal, 1 - Math.exp(-7 * delta));
      this.camera.lookAt(focus);
    } else if (this.motion.smithFinale && smithFinaleLocked(this.motion.smithFinale) && this.firstPerson && !smithOracleRestored(this.motion.smithFinale)) {
      const pose = smithFinalePose(this.motion.smithFinale);
      const eye = new THREE.Vector3(this.position.x, this.position.y + 2.32 - pose.fallen * 1.05, this.position.z);
      const pitch = this.pitch - pose.fallen * .44;
      const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(pitch), -Math.sin(pitch), Math.cos(this.yaw) * Math.cos(pitch));
      this.camera.position.copy(eye); this.camera.lookAt(eye.clone().addScaledVector(forward, 18));
    } else if (this.motion.smithFinale && smithFinaleLocked(this.motion.smithFinale)) {
      const gesture = smithFinaleBeat(this.motion.smithFinale); const pose = smithFinalePose(gesture); const center = FILM_SETS.film_smith_avenue.center;
      const neo = new THREE.Vector3(center.x + pose.neo.x, center.y + pose.neo.y + 1.7, center.z + pose.neo.z);
      const smith = new THREE.Vector3(center.x + pose.smith.x, center.y + pose.smith.y + 1.7, center.z + pose.smith.z);
      const crater = smithCraterAmount(gesture);
      neo.y -= pose.fallen * 1.1;
      const focus = neo.clone().lerp(smith, gesture.phase === 'surrender' || gesture.phase === 'assimilating' ? .56 : .5 - crater * .15);
      const distance = THREE.MathUtils.lerp(14, 18, pose.flight);
      const height = THREE.MathUtils.lerp(THREE.MathUtils.lerp(6.4, 10, crater), 7.5, pose.flight);
      const side = THREE.MathUtils.lerp(THREE.MathUtils.lerp(5.5, 7.5, crater), 5, pose.flight);
      const forward = new THREE.Vector3(Math.sin(this.yaw), 0, Math.cos(this.yaw)); const right = new THREE.Vector3(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
      const ideal = focus.clone().addScaledVector(forward, -distance).addScaledVector(right, side); ideal.y += height;
      if (['entrance', 'greeting', 'reply', 'prediction', 'charge_ready', 'charging'].includes(gesture.phase)) {
        const amount = gesture.phase === 'charging' ? 1 - THREE.MathUtils.smoothstep(gesture.elapsed, SMITH_FINALE.entrance.charge - .45, SMITH_FINALE.entrance.charge) : 1;
        const openingFocus = neo.clone().lerp(smith, .22);
        const openingCamera = new THREE.Vector3(neo.x + 3.4, center.y + 4.6, neo.z - 9);
        openingCamera.sub(openingFocus).multiplyScalar(Math.max(1, 1 / this.camera.aspect)).add(openingFocus);
        ideal.lerp(openingCamera, amount); focus.lerp(openingFocus, amount);
      }
      if (gesture.phase.startsWith('interior_') || gesture.phase === 'building' && gesture.roomFight || gesture.phase === 'relaunch') {
        const room = SMITH_FINALE.interior;
        focus.copy(neo).lerp(smith, .5); focus.y = center.y - 1 + room.floor + 1.65;
        ideal.set(center.x - 38.5, center.y - 1 + room.floor + 3.65, center.z - 25.8);
        if (gesture.phase === 'building') {
          const entry = THREE.MathUtils.smoothstep(gesture.elapsed, .7, SMITH_FINALE.building);
          ideal.x = center.x - 19 - entry * 19.5;
          focus.y = (neo.y + smith.y) / 2;
        }
        if (gesture.phase === 'interior_kick') {
          const recoil = THREE.MathUtils.smoothstep(gesture.elapsed, .65, room.kick);
          focus.copy(neo).lerp(smith, .5 - .35 * recoil);
        }
        if (gesture.phase === 'relaunch') {
          const p = gesture.elapsed / SMITH_FINALE.relaunch;
          const exit = THREE.MathUtils.smoothstep(p, 0, .3), climb = THREE.MathUtils.smoothstep(p, .3, 1);
          focus.copy(neo).lerp(smith, .15 + climb * .35);
          focus.y -= (1 - climb);
          const aerial = focus.clone().addScaledVector(forward, -distance).addScaledVector(right, side); aerial.y += height;
          ideal.x += exit * 18; ideal.y += exit * 1.5; ideal.z -= exit * 9;
          ideal.lerp(aerial, climb);
        }
      }
      if (gesture.phase.startsWith('pit_') || ['vision', 'understanding', 'surrender', 'assimilating', 'purging', 'done'].includes(gesture.phase)) {
        const midZ = (pose.neo.z + pose.smith.z) / 2;
        focus.set(center.x, center.y + pose.neo.y + 1.65, center.z + midZ);
        ideal.set(center.x + (this.camera.aspect < 1 ? 10.5 : 6.8), center.y + pose.neo.y + 3.1, center.z + midZ - 1.3);
        focus.y -= pose.fallen * 1.1;
        if (gesture.phase.startsWith('pit_')) {
          const close = pose.facePunch;
          focus.y += close * .95;
          ideal.x -= close * (this.camera.aspect < 1 ? 2 : 2.5);
          ideal.y += close * .6;
        }
        const reveal = gesture.phase === 'done' ? 1 : gesture.phase === 'purging' ? THREE.MathUtils.smoothstep(gesture.elapsed, 4.2, 6.2) : 0;
        focus.lerp(new THREE.Vector3(center.x, center.y + 3, center.z + 6), reveal);
        ideal.lerp(new THREE.Vector3(center.x + 6, center.y + 22, center.z - (this.camera.aspect < 1 ? 100 : 80)), reveal);
        const restore = gesture.phase === 'done' ? 1 : gesture.phase === 'purging' ? THREE.MathUtils.smoothstep(gesture.elapsed, 8.2, 10.5) : 0;
        const host = SMITH_FINALE.oracle, portrait = this.camera.aspect < 1 ? 2.1 : 1;
        focus.lerp(new THREE.Vector3(center.x + host.x - 2.1, center.y - SMITH_FINALE.crater.depth - .2, center.z + host.z), restore);
        ideal.lerp(new THREE.Vector3(center.x + host.x - 1.3, center.y - SMITH_FINALE.crater.depth + 1.6 * portrait, center.z + host.z - 5.3 * portrait), restore);
      }
      if (crater > 0) ideal.y = Math.max(ideal.y, center.y + smithCraterFloor(ideal.x - center.x, ideal.z - center.z) * crater + .6);
      this.camera.position.copy(ideal);
      this.camera.lookAt(focus);
    } else if (this.motion.deusPact && deusPactLocked(this.motion.deusPact) && this.firstPerson) {
      const pose = deusPactPose(this.motion.deusPact);
      const eye = new THREE.Vector3(this.position.x, this.position.y + 2.05 - pose.seated * .72, this.position.z + .22);
      const pitch = this.pitch - (Math.atan2(17.95, 22.22) + .24) * pose.face * (1 - pose.seated) - DEUS_PACT.reclineAngle * .82 * pose.seated;
      const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(pitch), -Math.sin(pitch), Math.cos(this.yaw) * Math.cos(pitch));
      this.camera.position.copy(eye); this.camera.lookAt(eye.clone().add(forward));
    } else if (this.motion.deusPact && deusPactLocked(this.motion.deusPact)) {
      const pose = deusPactPose(this.motion.deusPact);
      const orbit = this.yaw - Math.PI;
      const side = THREE.MathUtils.lerp(THREE.MathUtils.lerp(6.4, this.camera.aspect < .85 ? 8 : 13, pose.face), 6, pose.seated);
      const back = THREE.MathUtils.lerp(THREE.MathUtils.lerp(18, 40, pose.face), -7, pose.seated);
      const ideal = new THREE.Vector3(this.position.x + Math.cos(orbit) * side + Math.sin(orbit) * back,
        this.position.y + THREE.MathUtils.lerp(THREE.MathUtils.lerp(7, 9, pose.face), 3.8, pose.seated),
        this.position.z - Math.sin(orbit) * side + Math.cos(orbit) * back);
      const focus = new THREE.Vector3(this.position.x,
        this.position.y + THREE.MathUtils.lerp(THREE.MathUtils.lerp(2.5, 9.5, pose.face), -.3, pose.seated),
        this.position.z + THREE.MathUtils.lerp(THREE.MathUtils.lerp(-8, -13, pose.face), .1, pose.seated));
      this.camera.position.copy(ideal);
      this.camera.lookAt(focus);
    } else if (this.motion.farewell && this.firstPerson) {
      // Temporary eye while the GLB loads; Engine resamples the posed head below.
      const eye = new THREE.Vector3(this.position.x, this.position.y + 2.05, this.position.z + .72);
      const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
      this.camera.position.copy(eye); this.camera.lookAt(eye.clone().add(forward));
    } else if (this.motion.farewell) {
      const center = FILM_SETS.film_logos_wreck.center;
      const ideal = new THREE.Vector3(this.position.x - 1.35, this.position.y + 4.5, this.position.z + 3.2);
      const inside = THREE.MathUtils.smoothstep(center.z + LOGOS_WRECK.cabin.z + LOGOS_COCKPIT.frame.rear - ideal.z, 0, 1.4);
      ideal.x = THREE.MathUtils.lerp(center.x + LOGOS_WRECK.cabin.x, ideal.x, inside);
      ideal.y = this.position.y + THREE.MathUtils.lerp(3.9, 4.5, inside);
      const focus = new THREE.Vector3(this.position.x, this.position.y + 1.45, this.position.z - .35);
      this.camera.position.copy(ideal);
      this.camera.lookAt(focus);
    } else if (callView && !this.firstPerson) {
      // Keep this short observation in the eighth-floor aisle, above Neo's silhouette.
      const focus = new THREE.Vector3().copy(this.ambushCallTarget!);
      const offset = new THREE.Vector3(0, 2.5, 7.4), length = offset.length(), direction = offset.clone().normalize();
      let distance = length;
      for (let step = .5; step <= length; step += .5) {
        const point = focus.clone().addScaledVector(direction, step);
        // The shared collision routine takes a standing body's foot height.
        point.y = this.position.y;
        if (playerBlocked(point, state.isInMatrix, .5, this.structures)) { distance = Math.max(.5, step - .5); break; }
      }
      this.camera.position.copy(focus).addScaledVector(direction, distance);
      this.camera.lookAt(focus);
    } else if (state.currentAction?.parameters.metacortexLift && !this.firstPerson) {
      const focus = target.clone(); focus.y = this.position.y + 1.75;
      const ideal = focus.clone().add(new THREE.Vector3(-Math.sin(this.yaw) * 3.8, .4 + Math.sin(this.pitch) * 1.4, -Math.cos(this.yaw) * 3.8));
      ideal.x = THREE.MathUtils.clamp(ideal.x, METACORTEX.center.x - 2.65, METACORTEX.center.x + 2.65);
      ideal.z = THREE.MathUtils.clamp(ideal.z, METACORTEX.center.z - 31.65, METACORTEX.center.z - 26.2);
      this.camera.position.copy(ideal); this.camera.lookAt(focus);
    } else if (this.firstPerson && apartmentHandsView) {
      const head = group.getObjectByName('head'); group.updateWorldMatrix(true, true);
      const eye = head ? head.localToWorld(new THREE.Vector3(0, .1, .44)) : target;
      if (this.bookAim) {
        const x = APARTMENT_ROOM.center.x + APARTMENT_BOOK.x - eye.x, z = APARTMENT_ROOM.center.z + APARTMENT_BOOK.z - eye.z;
        this.yaw = this.movementYaw = Math.atan2(x, z);
        this.pitch = Math.atan2(eye.y - APARTMENT_BOOK.y - .2, Math.hypot(x, z)); this.bookAim = false;
      }
      this.camera.position.copy(eye);
      const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
      this.camera.lookAt(eye.clone().add(forward));
    } else if (this.firstPerson && this.motion.computerCheck) {
      const head = group.getObjectByName('head'); group.updateWorldMatrix(true, true);
      const eye = head ? head.localToWorld(new THREE.Vector3(0, .1, .44)) : target;
      if (this.cableAim) {
        this.cablePitch ??= this.pitch;
        const pull = computerNetworkPull(this.motion.computerCheck);
        const x = APARTMENT_ROOM.center.x + APARTMENT_NETWORK.plug.x - eye.x;
        const z = APARTMENT_ROOM.center.z + APARTMENT_NETWORK.plug.z + .31 * pull - eye.z;
        this.yaw = this.movementYaw = Math.atan2(x, z);
        this.pitch = THREE.MathUtils.clamp(Math.atan2(eye.y - APARTMENT_NETWORK.plug.y + .16 * pull - APARTMENT_NETWORK.gripHeight, Math.hypot(x, z)), -.4, 1.5);
        this.cableAim = false;
      }
      this.camera.position.copy(eye);
      const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
      this.camera.lookAt(eye.clone().add(forward));
    } else if (this.firstPerson) {
      const reload = this.motion.hotelReload === undefined ? 0 : openingHotelPistolLowering(this.motion.hotelReload);
      target.x += Math.sin(this.yaw) * .19 * reload;
      target.z += Math.cos(this.yaw) * .19 * reload;
      this.camera.position.copy(target);
      if (this.motion.grounded && this.motion.speed > .1) this.camera.position.y += Math.sin(this.cameraStep * 2) * .018;
      const pitch = interview?.pinned ? THREE.MathUtils.lerp(this.pitch, -Math.PI / 2 + this.pitch * .6, interview.pinned)
        : THREE.MathUtils.lerp(this.pitch, .67, reload);
      let yaw = this.yaw;
      const club = this.motion.club, close = club?.role === 'neo' ? clubCloseness(club) : 0;
      if (club && close > 0) {
        const { center } = FILM_SETS.film_white_rabbit_club, trinity = clubRoot(club, 'trinity');
        // Her head leans forward from the saved stance as she moves beside Neo.
        const turn = Math.atan2(center.x + trinity.x - target.x, center.z + trinity.z + .34 * close - target.z) - state.rotation;
        yaw += Math.atan2(Math.sin(turn), Math.cos(turn)) * close;
      }
      this.camera.lookAt(target.x + Math.sin(yaw) * Math.cos(pitch), target.y - Math.sin(pitch), target.z + Math.cos(yaw) * Math.cos(pitch));
    } else if (this.motion.persephone?.role === 'neo' && this.motion.persephone.phase === 'enacting'
      && state.currentLocation === 'film_le_vrai' && !this.dragging && now - this.lastLook > 700) {
      // Keep the eye and both actors on the inside of the washroom screen.
      const { center } = FILM_SETS.film_le_vrai;
      const eye = new THREE.Vector3(center.x + 23.65, center.y + 3.35, center.z + (this.camera.aspect < .85 ? 28.3 : 27.2));
      this.camera.position.lerp(eye, resetCamera ? 1 : 1 - Math.exp(-10 * delta));
      this.camera.lookAt(center.x + 22.75, center.y + 2.45, center.z + 22.15);
    } else if (bookDoor?.role === 'neo' && ['reaching', 'unlatching', 'grasping', 'opening', 'releasing'].includes(bookDoor.phase)
      && !this.dragging && now - this.lastLook > 700) {
      // Look through the opening from the side of Neo as the contact moves with the shelf.
      const { center } = FILM_SETS[BOOK_DOOR.set], palm = bookDoorPalm(bookDoor), { persephone } = bookDoor;
      const focus = new THREE.Vector3(center.x + palm.x, center.y - 1 + palm.y, center.z + palm.z)
        .lerp(new THREE.Vector3(center.x + persephone.x, center.y + 1.9, center.z + persephone.z), .25);
      const eye = new THREE.Vector3(center.x + BOOK_DOOR.anchor.x + 5.6, center.y + 4.2, center.z + BOOK_DOOR.anchor.z + 1.8);
      this.camera.position.lerp(eye, resetCamera ? 1 : 1 - Math.exp(-10 * delta));
      this.camera.lookAt(focus);
    } else if (zionMessage?.role === 'neo' && ['unlatching', 'opening', 'taking', 'transfer', 'stowing'].includes(zionMessage.phase)
      && !this.dragging && now - this.lastLook > 700) {
      // Frame the contact from the open side of the aisle, beside Neo's silhouette.
      const atDoor = zionMessage.phase === 'unlatching' || zionMessage.phase === 'opening';
      const point = atDoor ? zionMessageHandle(zionMessage.door) : zionMessageDisk(zionMessage);
      const { center } = FILM_SETS.film_zion_bedroom;
      const focus = new THREE.Vector3(center.x + point.x, center.y - 1 + point.y, center.z + point.z).lerp(this.cameraTarget, .24);
      const eye = new THREE.Vector3(this.position.x + (atDoor ? -4.2 : 5), this.position.y + 4.4, this.position.z - 3.6);
      this.camera.position.lerp(eye, resetCamera ? 1 : 1 - Math.exp(-10 * delta));
      this.camera.lookAt(focus);
    } else if (this.architectDialogue && state.currentLocation === 'film_architect_room' && state.status === 'alive'
      && !this.dragging && now - this.lastLook > 700 && this.motion.speed < .1 && this.motion.grounded
      && !this.movementForward && !this.movementRight) {
      const { center } = FILM_SETS.film_architect_room, { chair } = ARCHITECT_ROOM;
      const x = center.x + chair.x, z = center.z + chair.z;
      const focus = new THREE.Vector3(THREE.MathUtils.lerp(x, this.position.x, .48), center.y + 1.45,
        THREE.MathUtils.lerp(z, this.position.z, .48));
      // Look across both actors, with enough of a frontal angle to see the seated speaker.
      const angle = THREE.MathUtils.clamp(Math.atan2(this.position.x - x, this.position.z - z) * .6, -.42, .42);
      const distance = Math.max(6.6, 5.8 / this.camera.aspect);
      const eye = new THREE.Vector3(focus.x + Math.cos(angle) * distance, center.y + 2.9, focus.z + 2.7 - Math.sin(angle) * distance);
      this.camera.position.lerp(eye, resetCamera ? 1 : 1 - Math.exp(-10 * delta));
      this.camera.lookAt(focus);
    } else if (this.templeSpeech && !this.dragging && now - this.lastLook > 700 && this.motion.speed < .1) {
      // Look over the rostrum so the speaker and the listening rows share the shot.
      const eye = new THREE.Vector3(this.position.x + 3.2, this.position.y + 9.3, this.position.z - 9);
      const focus = new THREE.Vector3(this.position.x, this.position.y + 2.55, this.position.z + 9);
      this.camera.position.copy(eye);
      this.camera.lookAt(focus);
      this.yaw = this.movementYaw = Math.atan2(focus.x - eye.x, focus.z - eye.z);
      this.pitch = Math.atan2(eye.y - focus.y, Math.hypot(focus.x - eye.x, focus.z - eye.z));
    } else {
      const offset = new THREE.Vector3(-Math.sin(this.yaw) * Math.cos(this.pitch), Math.sin(this.pitch) + 0.1, -Math.cos(this.yaw) * Math.cos(this.pitch));
      const wreckCabin = state.currentLocation === 'film_logos_wreck';
      if (wreckCabin) offset.y = Math.sin(this.pitch) * .22 + .1;
      const roof = FILM_SETS.film_hotel_roofs, roofZ = this.position.z - roof.center.z;
      const { roofGapNear, roofGapFar } = OPENING_ESCAPE;
      const alleyView = state.currentLocation === roof.id && this.position.y >= roof.center.y
        ? THREE.MathUtils.smoothstep(-Math.cos(this.yaw), .45, .9) * THREE.MathUtils.smoothstep(roofZ, roofGapFar - 6, roofGapFar + 4)
          * (1 - THREE.MathUtils.smoothstep(roofZ, roofGapNear + 1, roofGapNear + 10)) : 0;
      offset.y += .5 * alleyView;
      // In the ambush aisle the bathroom partition sits to Neo's right.
      const ambushAisle = state.currentLocation === 'film_ambush_house' && this.position.z < FILM_SETS.film_ambush_house.center.z - 4;
      const sixthBathroom = ambushAisle && state.id === 'morpheus' && Math.abs(this.position.y - FILM_SETS.film_ambush_house.center.y - WETWALL_SHAFT.sixth) < 3;
      // The cat passes beside Neo's silhouette, so its low body needs a wider shoulder gap.
      const pickupFraming = hotelPickup ? THREE.MathUtils.smoothstep(hotelPickup.time, .035, .34) * (1 - THREE.MathUtils.smoothstep(hotelPickup.time, .79, OPENING_HOTEL.pickup.end)) : 0;
      const shoulderDistance = wreckCabin ? -1.35 : sixthBathroom ? 2.6 : doorwayView ? -2.5 : ambushAisle ? -1.1 : this.camera.aspect < .8 ? .3 : .8;
      const shoulder = new THREE.Vector3(-Math.cos(this.yaw), 0, Math.sin(this.yaw)).multiplyScalar(shoulderDistance + 1.95 * pickupFraming);
      shoulder.x -= Math.cos(this.yaw) * (this.camera.aspect < .8 ? 1.4 : 3.4) * alleyView;
      const pivot = this.cameraTarget.clone().add(shoulder);
      const lafayetteWalking = state.currentLocation === 'film_lafayette' && !this.performing;
      const dojoWalking = state.currentLocation === 'film_kungfu_dojo';
      const chateauWalking = state.currentLocation === 'film_chateau_hall';
      const garageDriving = state.currentLocation === 'film_chateau_garage' && Boolean(this.ride);
      const garageWalking = state.currentLocation === 'film_chateau_garage' && !this.ride;
      const officeFollow = state.currentLocation === 'film_metacortex_floor';
      const lobbyRearWall = METACORTEX.center.z + METACORTEX.depth / 2;
      const metacortexLobby = state.isInMatrix && this.position.y < 8
        && Math.abs(this.position.x - METACORTEX.center.x) < METACORTEX.width / 2
        && Math.abs(this.position.z - lobbyRearWall) < 16;
      const lobbyWallBlocksCamera = (point: THREE.Vector3) => metacortexLobby
        && (this.position.z < lobbyRearWall
          ? point.z >= lobbyRearWall - .5 : point.z <= lobbyRearWall + .5)
        && Math.abs(point.x - METACORTEX.center.x) < METACORTEX.width / 2;
      const subwayCenter = state.currentLocation === 'film_subway_platform' ? FILM_SETS.film_subway_platform.center : undefined;
      const columnBlocks = (point: THREE.Vector3) => subwayCenter && subwayCameraBlocked(point.x - subwayCenter.x, point.y - subwayCenter.y + 1, point.z - subwayCenter.z, .5);
      const closeFollow = lafayetteWalking || dojoWalking || chateauWalking || garageWalking || officeFollow || metacortexLobby || subwayCenter !== undefined || Boolean(this.motion.mobilRefusal);
      if (closeFollow) for (let step = 0; step < 4 && (columnBlocks(pivot) || playerBlocked(pivot, state.isInMatrix, .5, this.structures, garageDriving)); step++) pivot.lerp(this.cameraTarget, .5);
      const followDistance = hotelPickup ? (this.camera.aspect < .8 ? 13 : 11.5) - 5.5 * pickupFraming
        : wreckCabin || doorwayView ? 4.2 : this.motion.engineering ? 6 : lafayetteWalking || state.currentLocation === 'film_zion_personnel' || state.currentLocation === 'film_zion_bedroom' ? 6 : this.ride?.mode ? 34 : this.ride ? 22 : this.camera.aspect < .8 ? 13 : 11.5;
      const cabinCenter = state.currentLocation === 'film_neb_deck' ? FILM_SETS.film_neb_deck.center : undefined;
      const cameraCeiling = (point: THREE.Vector3) => {
        if (officeFollow) {
          const tangent = Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2));
          const lens = this.camera.near * Math.hypot(1, tangent, tangent * this.camera.aspect);
          return FILM_SETS.film_metacortex_floor.center.y - 1 + 9.1 - lens - .05;
        }
        if (dojoWalking) {
          const room = FILM_SETS.film_kungfu_dojo, tangent = Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2));
          const lens = this.camera.near * Math.hypot(1, tangent, tangent * this.camera.aspect);
          // The gallery underside is 7.3 high and extends 3.5 into the hall.
          if (Math.abs(point.x - room.center.x) > room.width / 2 - 3.5 - lens
            || Math.abs(point.z - room.center.z) > room.depth / 2 - 3.5 - lens)
            return room.center.y - 1 + 7.3 - lens - .05;
        }
        return cabinCenter
        && Math.abs(point.x - cabinCenter.x - CABIN.deck.x) < CABIN.deck.width / 2 + .5
        && Math.abs(point.z - cabinCenter.z - CABIN.deck.z) < CABIN.deck.depth / 2 + .5
        ? cabinCenter.y - 1 + CABIN.ceiling.headroom - this.camera.near - .12 : Infinity;
      };
      let cameraDistance = followDistance;
      for (let distance = .5; !(this.performing && state.currentLocation === 'film_power_plant_pods') && distance <= followDistance; distance += .5) {
        const point = pivot.clone().addScaledVector(offset, distance);
        const center = FILM_SETS.film_power_station.center;
        const blocked = state.currentLocation === 'film_power_station'
          ? primaryCameraBlocked(point.x - center.x, point.y - center.y + 1, point.z - center.z, .5)
          // Hotel floor support is checked at a standing body's foot height.
          : playerBlocked(lafayetteWalking ? { ...point, y: Math.min(point.y, this.position.y + 2) } : point, state.isInMatrix, 0.5, this.structures, garageDriving);
        if (blocked || columnBlocks(point) || lobbyWallBlocksCamera(point) || point.y > cameraCeiling(point)) { cameraDistance = Math.max(.25, distance - .5); break; }
      }
      // A wall that shortens the follow distance also raises the camera above the player's silhouette.
      if (closeFollow) pivot.y += 2.1 * (1 - THREE.MathUtils.smoothstep(cameraDistance, 1.5, 4.5));
      const ideal = pivot.clone().addScaledVector(offset, cameraDistance);
      if (wreckCabin) {
        const center = FILM_SETS.film_logos_wreck.center;
        const inside = THREE.MathUtils.smoothstep(center.z + LOGOS_WRECK.cabin.z + LOGOS_COCKPIT.frame.rear - ideal.z, 0, 1.4);
        ideal.y = this.position.y + THREE.MathUtils.lerp(3.9, 4.5, inside) + Math.sin(this.pitch - .24) * 3;
        // Keep the view through the actual hatch while the camera is aft of it.
        if (this.position.z < center.z + LOGOS_WRECK.entry.z + 1)
          ideal.x = THREE.MathUtils.lerp(center.x + LOGOS_WRECK.cabin.x, ideal.x, inside);
      }
      if (resetCamera) this.camera.position.copy(ideal);
      else this.camera.position.lerp(ideal, 1 - Math.exp(-20 * delta));
      if (closeFollow) {
        // Easing between two clear positions can still cut through a door jamb.
        const sweep = this.camera.position.clone().sub(pivot), length = sweep.length(); sweep.normalize();
        for (let distance = .25; distance <= length; distance += .25) {
          const point = pivot.clone().addScaledVector(sweep, distance); point.y = Math.min(point.y, this.position.y + 2);
          if (columnBlocks(point) || lobbyWallBlocksCamera(point) || playerBlocked(point, state.isInMatrix, .5, this.structures, garageDriving)) {
            this.camera.position.copy(pivot).addScaledVector(sweep, Math.max(0, distance - .5)); break;
          }
        }
        if (cameraDistance < 4.5 || this.camera.position.distanceTo(pivot) < 4.5) { this.camera.near = .1; this.camera.updateProjectionMatrix(); }
        // A compressed walking view must clear the body during V transitions
        // and jumps, before the follow interpolation has reached its new height.
        if ((dojoWalking || chateauWalking || garageWalking) && Math.hypot(this.camera.position.x - this.position.x, this.camera.position.z - this.position.z) < 1.5)
          this.camera.position.y = Math.max(this.camera.position.y, this.position.y + 4.15);
        // The window can compress either walking view into Neo and nearby people.
        if (officeFollow && Math.hypot(this.camera.position.x - this.position.x, this.camera.position.z - this.position.z) < 4.5)
          this.camera.position.y = Math.max(this.camera.position.y, this.position.y + 5.3);
      }
      this.camera.position.y = Math.min(this.camera.position.y, cameraCeiling(this.camera.position));
      const { center: home, width, depth, exitHeight } = APARTMENT_ROOM;
      if (state.isInMatrix && Math.abs(this.position.x - home.x) < width / 2 && this.position.y < home.y + 5
        && Math.abs(this.position.z - home.z) < depth / 2 + followDistance + 1) {
        // The walking collider leaves the doorway open at all heights. Keep the lens and its near plane below the lintel.
        const tangent = Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2));
        const lens = this.camera.near * Math.hypot(1, tangent, tangent * this.camera.aspect);
        const low = Math.min(this.position.z, this.camera.position.z) - home.z - lens - .33;
        const high = Math.max(this.position.z, this.camera.position.z) - home.z + lens + .33;
        const headroom = low < APARTMENT.doorZ && high > APARTMENT.doorZ ? APARTMENT.doorHeight
          : low < depth / 2 && high > depth / 2 ? exitHeight : Infinity;
        this.camera.position.y = Math.min(this.camera.position.y, home.y - 1 + headroom - lens - .05);
      }
      const lookAhead = officeFollow || chateauWalking || garageWalking ? 2 * THREE.MathUtils.smoothstep(Math.hypot(this.camera.position.x - this.position.x, this.camera.position.z - this.position.z), 1.5, 4.5) : 2;
      const focus = (wreckCabin || officeFollow || chateauWalking || garageWalking ? this.cameraTarget.clone() : sixthBathroom || doorwayView ? pivot.clone().lerp(this.cameraTarget, .6) : pivot.clone())
        .add(new THREE.Vector3(Math.sin(this.yaw) * lookAhead, -.08 - 1.2 * alleyView, Math.cos(this.yaw) * lookAhead));
      if (this.motion.hotel303?.phase === 'pickup') focus.lerp(openingHotelPistolRest(this.motion.hotel303.fallen).add(new THREE.Vector3(0, 1.05, 0)), .78 * pickupFraming);
      this.camera.lookAt(focus);
    }
    this.impactAge += delta;
    if (this.impactAge < .18) {
      const kick = this.impactStrength * (1 - this.impactAge / .18) ** 2;
      this.camera.position.x += Math.cos(this.yaw) * Math.sin(this.impactAge * 95) * kick;
      this.camera.position.y += Math.sin(this.impactAge * 80) * kick * .6;
    }
  }

  syncPrimaryDemolitionCamera(group: THREE.Group): void {
    const state = this.motion.primaryDemolition;
    const watching = state?.blast && ['countdown', 'blast'].includes(state.blast.phase);
    if (!state || !watching && (!this.firstPerson || state.phase !== 'mounting')) return;
    if (watching && !this.firstPerson) {
      const center = FILM_SETS.film_power_station.center, distance = this.camera.aspect < .8 ? 125 : 90;
      this.camera.fov = 65; this.camera.updateProjectionMatrix();
      const focus = new THREE.Vector3(center.x, center.y + 13, center.z + 7);
      this.camera.position.set(focus.x - Math.sin(this.yaw) * distance, focus.y + 12 + Math.sin(this.pitch) * 18, focus.z - Math.cos(this.yaw) * distance);
      this.camera.lookAt(focus); return;
    }
    const head = group.getObjectByName('head'); if (!head) return;
    group.updateWorldMatrix(true, true);
    const localEye = head.userData.cameraEye as THREE.Vector3 | undefined;
    const eye = head.localToWorld(localEye?.clone() ?? new THREE.Vector3(0, .1, .32));
    if (watching) {
      const phase = state.blast!.phase + (primaryWatchAmount(state) >= .5 ? ':watch' : ':plant');
      if (phase !== this.primaryViewPhase) {
        const center = FILM_SETS.film_power_station.center, watch = group.getObjectByName('primary-watch');
        const target = phase.endsWith(':watch') && watch ? watch.getWorldPosition(new THREE.Vector3()) : new THREE.Vector3(center.x, center.y + 12, center.z);
        const delta = target.sub(eye); this.yaw = Math.atan2(delta.x, delta.z); this.pitch = Math.atan2(-delta.y, Math.hypot(delta.x, delta.z));
        this.primaryViewPhase = phase;
      }
    }
    if (this.primaryAim) {
      const point = primaryMountPoint(state), center = FILM_SETS.film_power_station.center;
      const delta = new THREE.Vector3(center.x + point.x, center.y - 1 + point.y, center.z + point.z).sub(eye);
      this.yaw = Math.atan2(delta.x, delta.z); this.pitch = Math.atan2(-delta.y, Math.hypot(delta.x, delta.z)); this.primaryAim = false;
    }
    this.camera.near = .06; this.camera.fov = 70; this.camera.updateProjectionMatrix();
    const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
    this.camera.position.copy(eye); this.camera.lookAt(eye.clone().add(forward));
  }
  syncFreewayPickupCamera(group: THREE.Group): void {
    const pickup = this.motion.freewayPickup, ride = this.motion.freewayRide, handoff = this.motion.freewayHandoff; if (!pickup && !ride) return;
    this.camera.fov = this.firstPerson ? 70 : this.camera.aspect < .85 ? 76 : 64;
    this.camera.near = .06; this.camera.updateProjectionMatrix(); group.updateWorldMatrix(true, true);
    if (this.firstPerson) {
      const head = group.getObjectByName('head');
      const localEye = head?.userData.cameraEye as THREE.Vector3 | undefined;
      const eye = head ? head.localToWorld(localEye?.clone() ?? new THREE.Vector3(0, .1, .32)) : group.position.clone().add(new THREE.Vector3(0, 3.5, 0));
      this.camera.position.copy(eye);
      const pitch = this.pitch - (pickup ? freewayPickupBike(pickup).pitch : 0);
      this.camera.lookAt(eye.clone().add(new THREE.Vector3(Math.sin(this.yaw) * Math.cos(pitch), -Math.sin(pitch), Math.cos(this.yaw) * Math.cos(pitch))));
    } else {
      const high = Boolean(pickup && ['ready', 'bridge', 'jumping'].includes(pickup.phase)), center = FILM_SETS.film_freeway_101.center;
      const exchanging = Boolean(pickup && ['key', 'keyhandoff'].includes(pickup.phase));
      const focus = group.position.clone().add(new THREE.Vector3(0, 2.3, 0));
      if (exchanging) {
        const partner = freewayPickupRoot(pickup!, 'keymaker');
        focus.lerp(new THREE.Vector3(center.x + partner.x, center.y + partner.y + 2.3, center.z + partner.z), .35);
      }
      if (high) {
        const carrier = new THREE.Vector3(center.x + 14, center.y + 7, center.z + 350 + pickup!.total * 18);
        focus.lerp(carrier, .5);
      }
      const transferring = handoff && ['reaching', 'lifting', 'departing'].includes(handoff.phase);
      if (transferring) focus.lerp(new THREE.Vector3(center.x + handoff.truck.x + 1, center.y + 8, center.z + handoff.truck.z - 3.5), .45);
      const distance = transferring ? 24 + Math.abs(handoff!.bike.z - handoff!.truck.z) * .5 : high ? 50 : exchanging ? 7.5 : ride || pickup?.phase === 'launching' || pickup?.phase === 'merging' ? 20 : 15;
      const azimuth = this.yaw + (exchanging ? Math.PI / 2 : high ? -Math.PI / 2 : handoff ? .55 : -.55);
      this.camera.position.copy(focus).add(new THREE.Vector3(-Math.sin(azimuth) * distance, high ? 16 : exchanging ? 1.5 + this.pitch * 1.2 : 7 + this.pitch * 3, -Math.cos(azimuth) * distance));
      this.camera.lookAt(focus);
    }
  }
  syncEmpOperatorCamera(group: THREE.Group): void {
    if (!this.firstPerson || !this.motion.empOperator) return;
    const head = group.getObjectByName('head'); if (!head) return;
    group.updateWorldMatrix(true, true);
    const localEye = head.userData.cameraEye as THREE.Vector3 | undefined;
    const eye = head.localToWorld(localEye?.clone() ?? new THREE.Vector3(0, .1, .32));
    if (this.empAim) {
      const point = empCrankPoint(this.motion.empOperator), center = FILM_SETS.film_hammer_deck.center;
      const delta = new THREE.Vector3(center.x + point.x, center.y - 1 + point.y, center.z + point.z).sub(eye);
      this.yaw = Math.atan2(delta.x, delta.z); this.pitch = Math.atan2(-delta.y, Math.hypot(delta.x, delta.z)); this.empAim = false;
    }
    const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
    this.camera.position.copy(eye); this.camera.lookAt(eye.clone().add(forward));
  }

  syncTruckRescueCamera(group: THREE.Group): void {
    if (!this.firstPerson || !this.motion.truckRescue && !this.motion.truckWeapons && !this.motion.truckHood) return;
    // AgentRenderer poses the body after controls; resample its current head before rendering.
    const head = group.getObjectByName('head'); group.updateWorldMatrix(true, true);
    const localEye = this.motion.truckWeapons || this.motion.truckHood ? head?.userData.cameraEye as THREE.Vector3 | undefined : undefined;
    const eye = head ? head.localToWorld(localEye?.clone() ?? new THREE.Vector3(0, .1, .32)) : this.camera.position;
    if (this.motion.truckWeapons || this.motion.truckHood) { this.camera.near = .06; this.camera.updateProjectionMatrix(); }
    const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
    const hood = this.motion.truckHood;
    if (head && hood?.role === 'morpheus' && ['falling', 'impact'].includes(hood.phase)) {
      const offset = this.yaw - truckHoodRoot(hood, hood.role).yaw;
      forward.set(Math.sin(offset) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(offset) * Math.cos(this.pitch))
        .applyQuaternion(head.getWorldQuaternion(new THREE.Quaternion()));
    }
    this.camera.position.copy(eye); this.camera.lookAt(eye.clone().add(forward));
  }

  syncDockReunionCamera(group: THREE.Group): void {
    if (!this.firstPerson || !this.motion.dockReunion && !this.motion.dockBriefing && !this.motion.dockEvacuation && !this.motion.shaftSeal && !this.motion.templeDefense) return;
    const role = this.motion.dockEvacuation?.role ?? this.motion.shaftSeal?.role ?? this.motion.templeDefense?.role;
    const head = group.getObjectByName('head') ?? (role ? group.getObjectByName(`${role}-head`) : undefined); if (!head) return;
    group.updateWorldMatrix(true, true);
    const localEye = head.userData.cameraEye as THREE.Vector3 | undefined;
    const eye = head.localToWorld(localEye?.clone() ?? new THREE.Vector3(0, .1, .32));
    if (this.templeAim && this.motion.templeDefense) {
      const gesture = this.motion.templeDefense, center = FILM_SETS.film_zion_temple.center;
      const target = gesture.mount !== undefined ? { x: TEMPLE_DEFENSE.mounts[gesture.mount].x, y: TEMPLE_DEFENSE.wheel.y - 1, z: TEMPLE_DEFENSE.wheel.z }
        : gesture.phase === 'breach' ? { x: 0, y: 24, z: -105 } : gesture.phase === 'waiting' ? { x: -1.9, y: 1.8, z: -18 } : { x: 0, y: 2.5, z: -46 };
      const delta = new THREE.Vector3(center.x + target.x, center.y + target.y, center.z + target.z).sub(eye);
      this.yaw = Math.atan2(delta.x, delta.z); this.pitch = Math.atan2(-delta.y, Math.hypot(delta.x, delta.z)); this.templeAim = false;
    }
    if (this.sealAim && this.motion.shaftSeal) {
      const center = FILM_SETS.film_zion_command_bunker.center, lever = shaftSealLever(this.motion.shaftSeal);
      const delta = new THREE.Vector3(center.x + lever.x, center.y - 1 + lever.y, center.z + lever.z).sub(eye);
      this.yaw = Math.atan2(delta.x, delta.z); this.pitch = Math.atan2(-delta.y, Math.hypot(delta.x, delta.z)); this.sealAim = false;
    }
    const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
    this.camera.position.copy(eye); this.camera.lookAt(eye.clone().add(forward));
  }

  syncSentinelSignalCamera(group: THREE.Group): void {
    if (!this.firstPerson || !this.motion.signal) return;
    const head = group.getObjectByName('head'); if (!head) return;
    group.updateWorldMatrix(true, true);
    const localEye = head.userData.cameraEye as THREE.Vector3 | undefined;
    const eye = head.localToWorld(localEye?.clone() ?? new THREE.Vector3(0, .1, .32));
    const signal = this.motion.signal, elapsed = signal.phase === 'collapsed' ? SENTINEL_SIGNAL.collapseSeconds : signal.phase === 'collapsing' ? signal.elapsed ?? 0 : 0;
    const pitch = this.pitch - THREE.MathUtils.smoothstep(elapsed, .65, 2.7) * Math.PI / 2;
    const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(pitch), -Math.sin(pitch), Math.cos(this.yaw) * Math.cos(pitch));
    this.camera.position.copy(eye); this.camera.lookAt(eye.clone().add(forward));
    this.camera.near = .06; this.camera.updateProjectionMatrix();
  }

  syncMobilRefusalCamera(group: THREE.Group): void {
    if (!this.firstPerson || !this.motion.mobilRefusal) return;
    const head = group.getObjectByName('head'); if (!head) return;
    group.updateWorldMatrix(true, true);
    const localEye = head.userData.cameraEye as THREE.Vector3 | undefined;
    const eye = head.localToWorld(localEye?.clone() ?? new THREE.Vector3(0, .1, .32));
    const pitch = this.pitch + mobilRefusalPose(this.motion.mobilRefusal.elapsed).tilt;
    const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(pitch), -Math.sin(pitch), Math.cos(this.yaw) * Math.cos(pitch));
    this.camera.position.copy(eye); this.camera.lookAt(eye.clone().add(forward));
    this.camera.near = .06; this.camera.updateProjectionMatrix();
  }

  syncOpeningHotelPickupCamera(group: THREE.Group): void {
    const gesture = this.motion.hotel303;
    if (!this.firstPerson || gesture?.phase !== 'pickup') return;
    const { time, bent } = openingHotelPickupPose(gesture), head = group.getObjectByName('head');
    const eye = head?.userData.cameraEye as THREE.Vector3 | undefined;
    if (!head || !eye) return;
    const weight = THREE.MathUtils.smoothstep(time, .06, .35) * (1 - THREE.MathUtils.smoothstep(time, .74, OPENING_HOTEL.pickup.end));
    if (weight <= 0) return;
    const point = head.localToWorld(eye.clone().add(new THREE.Vector3(0, .025, .13)));
    const gun = group.getObjectByName('character-hel_pistol'), floor = openingHotelPistolRest(gesture.fallen);
    const target = gun?.visible ? gun.getWorldPosition(new THREE.Vector3()) : floor;
    const forward = this.camera.getWorldDirection(new THREE.Vector3());
    this.camera.position.lerp(point, weight);
    target.lerp(floor, .15 * bent).sub(this.camera.position).normalize();
    this.camera.lookAt(this.camera.position.clone().add(forward.lerp(target, weight)));
  }

  private wellsAftermathCamera(elapsed: number, curbside?: true): void {
    const { center } = FILM_SETS.film_wells_phone;
    const { streetShot, conversationShot, receiverShot, receiver } = WELLS_AFTERMATH;
    const portrait = this.camera.aspect < .85;
    const rise = curbside ? elapsed < streetShot ? WELLS_CURB.truckLift : WELLS_CURB.height : 0;
    const setShot = (eye: [number, number, number], aim: [number, number, number], vertical: number, horizontal: number) => {
      this.camera.fov = Math.max(vertical, THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(horizontal / 2)) / this.camera.aspect)));
      this.camera.updateProjectionMatrix();
      this.camera.position.set(center.x + eye[0], center.y + eye[1] + rise, center.z + (curbside ? Math.max(eye[2], WELLS_CURB.wallZ + .65) : eye[2]));
      this.camera.lookAt(center.x + aim[0], center.y + aim[1] + rise, center.z + aim[2]);
    };
    if (elapsed >= receiverShot) {
      const close = THREE.MathUtils.smoothstep(elapsed, receiverShot, WELLS_AFTERMATH.seconds);
      const { lerp } = THREE.MathUtils;
      setShot([lerp(-6.5, receiver.x + .045, close), lerp(-.05, receiver.y - .59, close), lerp(-38.75, receiver.z + .17, close)],
        [receiver.x + .12 * close, receiver.y - 1 + .13 * close, receiver.z + .285 * close], 28, 24);
    } else if (elapsed >= conversationShot) {
      const line = wellsAftermathDialogue(elapsed);
      if (line?.role === 'agent_jones') setShot([-7.9, 3.35, -36.45], [-5.8, 2.58, -32.24], 31, 32);
      else if (line?.role === 'agent_brown') setShot([-5.55, 3.14, -36.3], [-8.12, 2.78, -37.09], 35, 38);
      else if (line?.role === 'smith' && line.from >= 10) setShot([-9.05, 3.46, -39.1], [-4.95, 2.81, -35.58], 28, 32);
      else if (line?.role === 'smith') setShot([-3.65, .95, -37.12], [-4.55, 2.63, -35.74], 32, 32);
      else setShot([portrait ? -15.85 : -15.1, 4.2, -35.2], [-5.65, 1.12, -34.75], 47, 65);
    } else if (elapsed >= streetShot) {
      const smith = wellsAftermathPose({ elapsed, role: 'smith', curbside });
      setShot([-12.15, 3.25, smith.z - 5.2], [smith.x + 1.8, 1.55, smith.z - 1.25], 44, 63);
    } else {
      const lowered = THREE.MathUtils.smoothstep(elapsed, 1.06, 2.24);
      const widen = (1 - THREE.MathUtils.smoothstep(elapsed, 1.5, 1.92));
      setShot([-7.8 - 1.2 * widen, .18 + .52 * widen, -25.4 + 1.45 * widen], [-2.85 - .6 * lowered, .48 - .89 * lowered + 1.4 * widen, -26.52], 35 + 5 * widen, 54);
    }
  }

  syncLogosCamera(group: THREE.Group): void {
    const gesture = this.motion.logosPilot; if (!gesture) return;
    const flight = gesture.flight, ship = logosShipPose(flight);
    const center = FILM_SETS[logosFlightSet(flight)].center;
    const rotation = new THREE.Quaternion().setFromEuler(new THREE.Euler(ship.pitch, ship.yaw, ship.roll, 'YXZ'));
    const relative = this.yaw - ship.yaw - Math.PI;
    this.camera.up.set(0, 1, 0).applyQuaternion(rotation);
    if (this.firstPerson) {
      const head = group.getObjectByName(`${gesture.role}-head`) ?? group.getObjectByName('head'); group.updateWorldMatrix(true, true);
      if (!head) return;
      const eye = head.localToWorld((head.userData.cameraEye as THREE.Vector3 | undefined)?.clone() ?? new THREE.Vector3(0, .1, .32));
      const forward = new THREE.Vector3(-Math.sin(relative) * Math.cos(this.pitch), -Math.sin(this.pitch), -Math.cos(relative) * Math.cos(this.pitch)).applyQuaternion(rotation);
      this.camera.position.copy(eye); this.camera.lookAt(eye.clone().add(forward));
    } else {
      const offset = gesture.waiting ? new THREE.Vector3(-.2, 1.7, -9.35)
        : new THREE.Vector3(0, 7.5 + Math.sin(this.pitch) * 5, this.camera.aspect < .85 ? 32 : 25).applyAxisAngle(new THREE.Vector3(0, 1, 0), relative);
      const eye = logosShipPoint(flight, offset), focus = logosShipPoint(flight, { x: 0, y: gesture.waiting ? 1.3 : 0, z: -5.1 });
      this.camera.position.set(center.x + eye.x, center.y - 1 + eye.y, center.z + eye.z);
      this.camera.lookAt(center.x + focus.x, center.y - 1 + focus.y, center.z + focus.z);
    }
  }

  syncFarewellCamera(group: THREE.Group): void {
    if (!this.firstPerson || !this.motion.farewell) return;
    const head = group.getObjectByName('head'); if (!head) return;
    // Read after both actors' current poses/contact, including the first paused frame.
    group.updateWorldMatrix(true, true);
    const localEye = head.userData.cameraEye as THREE.Vector3 | undefined;
    const eye = head.localToWorld(localEye?.clone() ?? new THREE.Vector3(0, .1, .32));
    const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
    this.camera.position.copy(eye); this.camera.lookAt(eye.clone().add(forward));
  }

  syncPodCamera(group: THREE.Group, journey?: FilmJourney): void {
    const state = this.authoritative;
    if (!this.firstPerson || state?.currentLocation !== 'film_power_plant_pods' || !['pod', 'fall', 'float', 'lift'].includes(this.motion.performance ?? '')) {
      this.podView = undefined; return;
    }
    group.updateWorldMatrix(true, true);
    const head = group.getObjectByName('head'), center = FILM_SETS.film_power_plant_pods.center;
    const marker = head?.userData.cameraEye as THREE.Vector3 | undefined;
    const floating = this.motion.performance === 'float' || this.motion.performance === 'lift';
    const boarding = floating ? podRescuePose(this.motion.podRescue ?? 0) : undefined;
    const eye = head ? head.localToWorld(marker?.clone() ?? new THREE.Vector3(0, .1, .32))
      : boarding ? new THREE.Vector3(this.position.x, this.position.y + 3.25 - boarding.settle * 1.1, this.position.z - .25)
        : new THREE.Vector3(center.x, center.y + 1.45, center.z - 15);
    if (boarding) {
      this.podView = undefined;
      const crew = recoveryCrewPose({ elapsed: this.motion.podRescue ?? 0, role: 'morpheus', boarding: true });
      const dx = center.x + crew.x - eye.x, dz = center.z + crew.z - eye.z;
      const crewPitch = -Math.atan2(center.y + 3.2 - boarding.settle * .75 - eye.y, Math.hypot(dx, dz));
      const receiving = THREE.MathUtils.smoothstep(this.motion.podRescue ?? 0, POD_RESCUE.lowered, 10.1);
      const pitch = THREE.MathUtils.clamp(this.pitch - 1.42 * (1 - boarding.board) + (crewPitch - .24) * receiving, -1.48, 1.1);
      const yaw = this.yaw - Math.PI / 2 * (1 - boarding.board) + (Math.atan2(dx, dz) - Math.PI) * receiving;
      const forward = new THREE.Vector3(Math.sin(yaw) * Math.cos(pitch), -Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch));
      this.camera.position.copy(eye); this.camera.lookAt(eye.add(forward)); return;
    }
    const rotation = head?.getWorldQuaternion(new THREE.Quaternion());
    if (head && rotation && journey?.scene === 'm1_pod' && !journey.visiting && journey.actor === this.id) {
      const beat = journey.awakening, kind = beat?.kind ?? 'emerge';
      if (this.podView?.kind !== kind) this.podView = { kind, automatic: kind === 'breather', yaw: this.yaw, pitch: this.pitch };
      if (beat?.kind === 'breather' && this.podView?.automatic) {
        const right = group.getObjectByName('wrist_R'), left = group.getObjectByName('wrist_L');
        if (right && left) {
          // Centre the two wrist directions to include the hands below the pipe.
          // The saved reach/release clock also controls the amount of attention.
          const rightDirection = right.getWorldPosition(new THREE.Vector3()).sub(eye).normalize();
          const leftDirection = left.getWorldPosition(new THREE.Vector3()).sub(eye).normalize();
          const target = rightDirection.add(leftDirection).normalize().applyQuaternion(rotation.clone().invert()), pose = podBreatherPose(beat.elapsed);
          const yaw = this.podView.yaw - state.rotation, pitch = this.podView.pitch;
          const direction = new THREE.Vector3(Math.sin(yaw) * Math.cos(pitch), -Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch))
            .lerp(target, Math.min(pose.reachR, pose.reachL)).normalize();
          this.yaw = this.movementYaw = state.rotation + Math.atan2(direction.x, direction.z);
          this.pitch = Math.atan2(-direction.y, Math.hypot(direction.x, direction.z));
        }
      }
    }
    const yaw = this.yaw - state.rotation;
    if (this.motion.performance === 'pod' && this.camera.fov !== 78) { this.camera.fov = 78; this.camera.updateProjectionMatrix(); }
    const forward = rotation ? new THREE.Vector3(Math.sin(yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(yaw) * Math.cos(this.pitch)).applyQuaternion(rotation)
      : new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch - 1.47), -Math.sin(this.pitch - 1.47), Math.cos(this.yaw) * Math.cos(this.pitch - 1.47));
    this.camera.position.copy(eye); this.camera.lookAt(eye.add(forward));
  }

  syncRecoveryCamera(group: THREE.Group): void {
    const state = this.authoritative;
    if (this.id !== 'neo' || state?.currentLocation !== 'film_neb_deck'
      || this.motion.performance !== 'recover' && this.motion.cabin?.kind !== 'wake') { this.recoveryLook = undefined; this.recoveryRoll = 0; return; }
    if (!this.firstPerson) return;
    const head = group.getObjectByName('head'); if (!head) return;
    // Sample after the current mattress/bed-exit pose. Both position and the
    // cranial frame follow the actor; mouse angles remain relative to that frame.
    head.updateWorldMatrix(true, false);
    const marker = (head.userData.patientEye ?? head.userData.cameraEye) as THREE.Vector3 | undefined;
    const eye = head.localToWorld(marker?.clone() ?? new THREE.Vector3(0, .1, .32));
    const rotation = head.getWorldQuaternion(new THREE.Quaternion());
    if (this.recoveryLook) {
      const look = new THREE.Vector3(0, 0, -1).applyQuaternion(this.recoveryLook).applyQuaternion(rotation.clone().invert());
      this.yaw = this.movementYaw = state.rotation + Math.atan2(look.x, look.z);
      this.pitch = Math.atan2(-look.y, Math.hypot(look.x, look.z));
    }
    const yaw = this.yaw - state.rotation;
    const sit = recoveryBodyPose(this.motion.recovery ?? 0).sit;
    this.pitch = THREE.MathUtils.clamp(this.pitch, THREE.MathUtils.lerp(-1.45, -.4, sit), THREE.MathUtils.lerp(1.85, 1.1, sit));
    this.camera.up.set(0, 1, 0).applyQuaternion(rotation);
    this.camera.position.copy(eye);
    // Keep the cranial basis continuous when looking past 90 degrees toward the
    // chest; lookAt with a fixed up vector would roll over at that crossing.
    this.camera.quaternion.copy(rotation)
      .multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(this.pitch, yaw, 0, 'YXZ')))
      .multiply(new THREE.Quaternion(0, 1, 0, 0));
    if (this.recoveryLook) {
      const correction = this.camera.quaternion.clone().invert().multiply(this.recoveryLook);
      const roll = 2 * Math.atan2(correction.z, correction.w);
      this.recoveryRoll = Math.atan2(Math.sin(roll), Math.cos(roll)); this.recoveryLook = undefined;
    }
    // Retain the bedside horizon, then settle into the upright head frame as Neo sits up.
    if (this.recoveryRoll) this.camera.rotateZ(this.recoveryRoll * (1 - sit));
    this.camera.near = .06; this.camera.updateProjectionMatrix();
  }

  syncTrackingCamera(group: THREE.Group): void {
    if (!this.firstPerson || this.motion.mirrorBeat === undefined) return;
    const head = group.getObjectByName('head');
    // Engine calls this after the current feet, seated body and head are posed.
    group.updateWorldMatrix(true, true);
    // This body is hidden locally and revealed in the mirror. Use its eye,
    // rather than the external patient-view marker beyond the face surface.
    const marker = head?.userData.cameraEye as THREE.Vector3 | undefined;
    const eye = head ? head.localToWorld(marker?.clone() ?? new THREE.Vector3(0, .1, .23))
      : new THREE.Vector3(this.position.x, this.position.y + 2.99 - THREE.MathUtils.smoothstep(this.motion.mirrorBeat, .65, MIRROR_TIMING.sit) * .9, this.position.z);
    const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
    this.camera.position.copy(eye); this.camera.lookAt(eye.clone().add(forward));
  }

  syncTrainmanChaseCamera(group: THREE.Group, environment?: THREE.Object3D): void {
    const oracleThirdPerson = !this.firstPerson && this.authoritative?.currentLocation === 'film_oracle_home';
    const bedroomThirdPerson = !this.firstPerson && this.authoritative?.currentLocation === 'film_zion_bedroom';
    if (!oracleThirdPerson && !bedroomThirdPerson && !this.motion.logosBane && !this.motion.baneInquiry && !this.motion.hammerBriefing && !this.motion.maggieDiscovery && !this.motion.zionDeployment && !this.motion.oracleLast && !this.motion.trainmanChase && !this.motion.helGarage && !this.motion.helElevator && !this.motion.helDoorPush && !this.motion.helDisarm && !this.motion.helBreakout) return;
    if (!this.firstPerson) {
      if (!environment) return;
      environment.updateWorldMatrix(true, true);
      const direction = this.camera.position.clone().sub(this.cameraTarget), length = direction.length();
      this.trainmanViewRay.set(this.cameraTarget, direction.normalize()); this.trainmanViewRay.near = .25; this.trainmanViewRay.far = length;
      const obstruction = this.trainmanViewRay.intersectObject(environment, true).find(hit => {
        for (let object: THREE.Object3D | null = hit.object; object; object = object.parent) if (!object.visible) return false;
        return true;
      });
      if (obstruction) {
        this.camera.position.copy(this.cameraTarget).addScaledVector(direction, Math.max(.6, obstruction.distance - .25));
        this.camera.lookAt(this.cameraTarget); this.camera.near = .1; this.camera.updateProjectionMatrix();
      }
      return;
    }
    const head = group.getObjectByName('head') ?? group.getObjectByName(`${this.id}-head`); if (!head) return;
    group.updateWorldMatrix(true, true);
    const localEye = head.userData.cameraEye as THREE.Vector3 | undefined;
    const eye = head.localToWorld(localEye?.clone() ?? new THREE.Vector3(0, .1, .32));
    if (this.deploymentAim && this.motion.zionDeployment?.phase === 'allocating') {
      const point = ZION_DEPLOYMENT.screen, center = FILM_SETS.film_zion_defense_council.center;
      const direction = new THREE.Vector3(center.x + point.x, center.y - 1 + point.y, center.z + point.z).sub(eye);
      this.yaw = Math.atan2(direction.x, direction.z); this.pitch = Math.atan2(-direction.y, Math.hypot(direction.x, direction.z)); this.deploymentAim = false;
    }
    if (this.logosAim && this.motion.logosBane) {
      const encounter = this.motion.logosBane.encounter, center = FILM_SETS.film_logos_deck.center;
      const rescue = ['opening', 'climbing', 'checking', 'done'].includes(logosBaneBeat(encounter));
      const root = logosBaneRoot(encounter, rescue ? 'trinity' : 'bane');
      const target = new THREE.Vector3(center.x + root.x, center.y - 1 + root.y + 3.8, center.z + root.z);
      const direction = target.sub(this.camera.position);
      this.yaw = Math.atan2(direction.x, direction.z); this.pitch = Math.atan2(-direction.y, Math.hypot(direction.x, direction.z)); this.logosAim = false;
    }
    if (this.discoveryAim && this.motion.maggieDiscovery) {
      const visit = this.motion.maggieDiscovery, center = FILM_SETS.film_hammer_deck.center;
      const point = visit.phase === 'covering' ? { x: -8.65, y: 1.96,
        z: MAGGIE_DISCOVERY.corpse.z + THREE.MathUtils.lerp(-.25, -2.75, THREE.MathUtils.smoothstep(visit.cover, 0, MAGGIE_DISCOVERY.coverSeconds)) }
        : visit.phase === 'checking' ? { ...MAGGIE_DISCOVERY.berth, y: HAMMER_MEDICAL.mattressTop + .1 }
          : { ...maggieDiscoveryRoot(visit, visit.phase === 'calling' ? 'ak' : visit.phase === 'searching' ? 'colt' : 'link'), y: 3.2 };
      const direction = new THREE.Vector3(center.x + point.x, center.y - 1 + point.y, center.z + point.z).sub(eye);
      this.yaw = Math.atan2(direction.x, direction.z); this.pitch = Math.atan2(-direction.y, Math.hypot(direction.x, direction.z)); this.discoveryAim = false;
    }
    if (this.hammerAim && this.motion.hammerBriefing && ['planning', 'confirmation'].includes(this.motion.hammerBriefing.phase)) {
      const point = HAMMER_BRIEFING.screen, center = FILM_SETS.film_hammer_deck.center;
      const direction = new THREE.Vector3(center.x + point.x, center.y - 1 + point.y, center.z + point.z).sub(eye);
      this.yaw = Math.atan2(direction.x, direction.z); this.pitch = Math.atan2(-direction.y, Math.hypot(direction.x, direction.z)); this.hammerAim = false;
    }
    if (this.elevatorAim && this.motion.helElevator) {
      const lift = { ...this.motion.helElevator, physical: true, lastTick: 0 }, center = FILM_SETS.film_club_hel.center;
      const point = this.elevatorViewAction === 'press' ? HEL_ELEVATOR.button : helElevatorHandle(lift);
      const direction = new THREE.Vector3(center.x + point.x, center.y - 1 + helElevatorFloor(lift) + point.y, center.z + point.z).sub(eye);
      this.yaw = Math.atan2(direction.x, direction.z); this.pitch = Math.atan2(-direction.y, Math.hypot(direction.x, direction.z)); this.elevatorAim = false;
    }
    if (this.doorAim && this.motion.helDoorPush) {
      const point = helDanceDoorContact(this.motion.helDoorPush, -1), center = FILM_SETS.film_club_hel.center;
      const direction = new THREE.Vector3(center.x, center.y - 1 + point.y, center.z + point.z).sub(eye);
      this.yaw = Math.atan2(direction.x, direction.z); this.pitch = Math.atan2(-direction.y, Math.hypot(direction.x, direction.z)); this.doorAim = false;
    }
    if (this.disarmAim && this.motion.helDisarm) {
      this.yaw = this.motion.helDisarm.starts[this.motion.helDisarm.role].yaw; this.pitch = .16; this.disarmAim = false;
    }
    if (this.breakoutAim && this.motion.helBreakout?.breakout.caught) {
      const point = this.motion.helBreakout.breakout.caught, center = FILM_SETS.film_club_hel.center;
      const direction = new THREE.Vector3(center.x + point.x, center.y - 1 + point.y, center.z + point.z).sub(eye);
      this.yaw = Math.atan2(direction.x, direction.z); this.pitch = Math.atan2(-direction.y, Math.hypot(direction.x, direction.z)); this.breakoutAim = false;
    }
    const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
    this.camera.position.copy(eye); this.camera.lookAt(eye.clone().add(forward));
    this.camera.near = .06; this.camera.updateProjectionMatrix();
  }

  syncReloadedCatchCamera(group: THREE.Group, patient?: THREE.Object3D): void {
    if (!this.firstPerson || !this.motion.catch || this.id !== 'neo') return;
    const head = group.getObjectByName('head'); if (!head) return;
    const localEye = head.userData.cameraEye as THREE.Vector3 | undefined; if (!localEye) return;
    group.updateWorldMatrix(true, true);
    const eye = head.localToWorld(localEye.clone());
    const chest = patient?.getObjectByName('chest');
    if (this.catchAim && chest) {
      patient!.updateWorldMatrix(true, true);
      const delta = chest.localToWorld(new THREE.Vector3(-.02, .18, .3)).sub(eye);
      this.yaw = Math.atan2(delta.x, delta.z); this.pitch = Math.atan2(-delta.y, Math.hypot(delta.x, delta.z)); this.catchAim = false;
    }
    const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
    this.camera.position.copy(eye); this.camera.lookAt(eye.clone().add(forward));
  }

  syncDockReloadCamera(group: THREE.Group): void {
    if (!this.firstPerson || !dockReloadLocked(this.motion.dockReload)) return;
    const head = group.getObjectByName('kid-head'); if (!head) return;
    group.updateWorldMatrix(true, true);
    const eye = head.localToWorld(new THREE.Vector3(0, -.005, .275));
    const hands = ['wrist_R', 'wrist_L'].map(name => group.getObjectByName(name));
    if (this.reloadAim && hands.every(Boolean)) {
      const target = hands[0]!.localToWorld(new THREE.Vector3(0, -.14, .05))
        .add(hands[1]!.localToWorld(new THREE.Vector3(0, -.14, .05))).multiplyScalar(.5);
      const direction = target.sub(eye);
      this.yaw = Math.atan2(direction.x, direction.z); this.pitch = Math.atan2(-direction.y, Math.hypot(direction.x, direction.z));
      this.reloadAim = false;
    }
    const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
    this.camera.position.copy(eye); this.camera.lookAt(eye.clone().add(forward));
    this.camera.near = .06; this.camera.fov = 90; this.camera.updateProjectionMatrix();
  }

  syncDockLastStandCamera(group: THREE.Group): void {
    if (!this.firstPerson || !dockLastStandLocked(this.motion.dockLastStand)) return;
    const head = group.getObjectByName('kid-head'); if (!head) return;
    group.updateWorldMatrix(true, true);
    const eye = head.localToWorld(new THREE.Vector3(0, -.005, .275));
    if (this.lastStandAim) {
      const center = FILM_SETS.film_zion_hangar.center, attack = this.motion.dockLastStand?.phase === 'attack';
      const captain = group.parent?.getObjectByName('mifune-head');
      const target = captain ? captain.localToWorld(new THREE.Vector3(0, 0, .23))
        : new THREE.Vector3(center.x, center.y + (attack ? APU_RIG.eye.y - .8 : -.4), center.z + (attack ? 12 : 5.1));
      const direction = target.sub(eye);
      this.yaw = this.movementYaw = Math.atan2(direction.x, direction.z);
      this.pitch = Math.atan2(-direction.y, Math.hypot(direction.x, direction.z)); this.lastStandAim = false;
    }
    const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
    this.camera.position.copy(eye); this.camera.lookAt(eye.clone().add(forward));
  }

  syncSmithFinaleCamera(group: THREE.Group): void {
    if (!this.firstPerson || !smithFinaleLocked(this.motion.smithFinale)
      || smithOracleRestored(this.motion.smithFinale)
      || this.authoritative?.currentLocation !== 'film_smith_avenue') return;
    const head = group.getObjectByName('head'); if (!head) return;
    // Controls run before the saved flight/fall pose is applied to the GLB.
    group.updateWorldMatrix(true, true);
    const localEye = head.userData.cameraEye as THREE.Vector3 | undefined;
    if (!localEye) return;
    const eye = head.localToWorld(localEye.clone());
    const pitch = this.pitch - smithFinalePose(this.motion.smithFinale!).fallen * .44;
    const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(pitch), -Math.sin(pitch), Math.cos(this.yaw) * Math.cos(pitch));
    this.camera.position.copy(eye); this.camera.lookAt(eye.clone().add(forward));
  }

  syncNeoCarryCamera(group: THREE.Group): void {
    if (!this.firstPerson || !this.motion.epilogue) return;
    if (['ceasefire', 'dawn', 'reset'].includes(this.motion.epilogue.kind)) {
      const head = group.getObjectByName(this.motion.epilogue.kind === 'ceasefire' ? 'kid-head' : this.motion.epilogue.kind === 'dawn' ? 'oracle-head' : 'sati-head'); if (!head) return;
      group.updateWorldMatrix(true, true);
      const eye = head.localToWorld(new THREE.Vector3(0, 0, .27));
      if (this.ceasefireAim && this.motion.epilogue.phase === 'retreat') {
        const pose = ceasefireWitnessTarget(this.motion.epilogue), center = FILM_SETS.film_zion_temple.center;
        const x = center.x + pose.x - eye.x, z = center.z + pose.z - eye.z;
        this.yaw = this.movementYaw = Math.atan2(x, z); this.pitch = Math.atan2(eye.y - (center.y - 1 + pose.y), Math.hypot(x, z));
      }
      const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
      this.camera.position.copy(eye); this.camera.lookAt(eye.clone().add(forward)); return;
    }
    if (this.motion.epilogue.kind !== 'neo_carried') return;
    const head = group.getObjectByName('head'); if (!head) return;
    group.updateWorldMatrix(true, true);
    const localEye = head.userData.cameraEye as THREE.Vector3 | undefined; if (!localEye) return;
    const eye = head.localToWorld(localEye.clone());
    const pitch = this.pitch - 1.15;
    const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(pitch), -Math.sin(pitch), Math.cos(this.yaw) * Math.cos(pitch));
    this.camera.position.copy(eye); this.camera.lookAt(eye.clone().add(forward));
  }

  syncDeusCamera(group: THREE.Group): void {
    if (!this.firstPerson || this.id !== 'neo' || !deusPactLocked(this.motion.deusPact)
      || this.authoritative?.isInMatrix || this.authoritative?.currentLocation !== 'film_machine_core') return;
    const head = group.getObjectByName('head'); if (!head) return;
    group.updateWorldMatrix(true, true);
    const localEye = head.userData.cameraEye as THREE.Vector3 | undefined;
    if (!localEye) return;
    const eye = head.localToWorld(localEye.clone()), pose = deusPactPose(this.motion.deusPact!);
    const pitch = this.pitch - (Math.atan2(17.95, 22.22) + .24) * pose.face * (1 - pose.seated) - DEUS_PACT.reclineAngle * .82 * pose.seated;
    const forward = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(pitch), -Math.sin(pitch), Math.cos(this.yaw) * Math.cos(pitch));
    this.camera.position.copy(eye); this.camera.lookAt(eye.clone().add(forward));
  }

  dispose(): void {
    this.release(); window.removeEventListener('keydown', this.keyDown); window.removeEventListener('keyup', this.keyUp);
    window.removeEventListener('blur', this.blur); document.removeEventListener('visibilitychange', this.visibility);
    document.removeEventListener('mousemove', this.mouseMove); this.canvas.removeEventListener('mousedown', this.mouseDown);
    window.removeEventListener('mouseup', this.mouseUp); this.canvas.removeEventListener('click', this.click);
  }
}
