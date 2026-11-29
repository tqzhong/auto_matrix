import { isDeepStrictEqual } from 'node:util';
import { SeraphDoorSystem } from './SeraphDoorSystem.js';
import { savedChateauAction, savedMountainAction } from './ChateauMountainPose.js';
import { BookDoorSystem } from './BookDoorSystem.js';
import { bookDoorLocked } from '@auto_matrix/shared';
import { savedPersephoneAction } from './PersephonePose.js';
import { seraphDoorLocked } from '@auto_matrix/shared';
import { SourcePortalSystem } from './SourcePortalSystem.js';
import { ZionEngineeringSystem } from './ZionEngineeringSystem.js';
import { ZionMessageSystem } from './ZionMessageSystem.js';
import { ZION_MESSAGE, zionMessageLocked } from '@auto_matrix/shared';
import { newEngineering } from '@auto_matrix/shared';
import { mouseRoomGuard, mouseRoomDoor, MOUSE_ROOM_SHOTS, MOUSE_ROOM_RETURN } from '@auto_matrix/shared';
import { PILL_BELIEFS, PILL_TALK_SECONDS, pillTalkReady, pillTalkCue } from '@auto_matrix/shared';
import { newHammerGunnery, hammerGunneryAngles, fireHammerGunnery, stepHammerGunnery, hammerNiobeInput } from '@auto_matrix/shared';
import { HAMMER_MEDICAL, HAMMER_MEDICAL_BEDS, HAMMER_MEDICAL_SUPPLIES } from '@auto_matrix/shared';
import { MOBIL_STATION, MOBIL_REFUSAL, MOBIL_FAMILY, MOBIL_FAMILY_QUESTIONS, MOBIL_LUGGAGE, MOBIL_REUNION, mobilReunionRoot, mobilReunionText, mobilLuggagePose, mobilLuggageParent, mobilFamilyLine, mobilFamilyDuration, mobilFamilyText, mobilRefusalPose, mobilTrainPose, mobilPassengerPose, mobilTrainObstacles } from '@auto_matrix/shared';
import { ARCHITECT_ROOM, architectDoorAngle, architectDoorLocked, architectExitRoot, type ArchitectGesture } from '@auto_matrix/shared';
import { SOURCE_PORTAL, sourcePortalAngle, sourcePortalSourceAngle, sourcePortalLocked } from '@auto_matrix/shared';
import { TruckRoadSystem } from './TruckRoadSystem.js';
import { OracleRequestSystem } from './OracleRequestSystem.js';
import { OracleLastSystem } from './OracleLastSystem.js';
import { BaneInquirySystem } from './BaneInquirySystem.js';
import { HammerBriefingSystem } from './HammerBriefingSystem.js';
import { MaggieDiscoverySystem } from './MaggieDiscoverySystem.js';
import { LogosBaneSystem } from './LogosBaneSystem.js';
import { maggieDiscoveryLocked } from '@auto_matrix/shared';
import { ZionDeploymentSystem } from './ZionDeploymentSystem.js';
import { zionDeploymentLocked } from '@auto_matrix/shared';
import { HAMMER_BRIEFING, hammerBriefingLocked } from '@auto_matrix/shared';
import { baneInquiryLocked } from '@auto_matrix/shared';
import { OracleAbsorptionSystem } from './OracleAbsorptionSystem.js';
import { oracleAbsorptionLocked, oracleAbsorptionActive } from '@auto_matrix/shared';
import { oracleLastLocked } from '@auto_matrix/shared';
import { oracleRequestLocked, trainmanChaseLocked, type OracleRequestGesture } from '@auto_matrix/shared';
import { TrainmanChaseSystem } from './TrainmanChaseSystem.js';
import { HelGarageSystem } from './HelGarageSystem.js';
import { helGarageLocked, newHelGarage } from '@auto_matrix/shared';
import { helElevatorFloor, helElevatorText, helElevatorTrinityRoot } from '@auto_matrix/shared';
import { helDanceDoorDuration, helDanceDoorRoot, helDanceDoorText } from '@auto_matrix/shared';
import { HEL_DISARM, HEL_TRIO, HEL_BREAKOUT, helDisarmText, helDisarmGun, helBreakoutGun, type HelDisarm } from '@auto_matrix/shared';
import { SourceBriefingSystem } from './SourceBriefingSystem.js';
import { PrimaryDemolitionSystem } from './PrimaryDemolitionSystem.js';
import { TrinityTerminalSystem } from './TrinityTerminalSystem.js';
import { trinityTerminalLocked } from '@auto_matrix/shared';
import { TrinityRelaySystem } from './TrinityRelaySystem.js';
import { TRINITY_RELAY } from '@auto_matrix/shared';
import { PRIMARY_DEMOLITION, primaryActive, primaryLocked } from '@auto_matrix/shared';
import { newTruckRoad, filmSceneForJourney } from '@auto_matrix/shared';
import { FreewayHandoffSystem } from './FreewayHandoffSystem.js';
import { newFreewayHandoff } from '@auto_matrix/shared';
import { FreewayPickupSystem } from './FreewayPickupSystem.js';
import { newFreewayPickup, freewayRideRoot } from '@auto_matrix/shared';
import { UpperDiggerSystem } from './UpperDiggerSystem.js';
import { DockBriefingSystem } from './DockBriefingSystem.js';
import { DockEvacuationSystem } from './DockEvacuationSystem.js';
import { TempleDefenseSystem } from './TempleDefenseSystem.js';
import { templeDefenseActive, templeDefenseLocked, newTempleDefense } from '@auto_matrix/shared';
import { dockEvacuationActive, dockEvacuationLocked, shaftSealActive, shaftSealLocked } from '@auto_matrix/shared';
import { dockBriefingActive, dockBriefingLocked } from '@auto_matrix/shared';
import { DOCK_EMP, EMP_OPERATOR, dockEmpLocked, empOperatorPose, empOperatorText } from '@auto_matrix/shared';
import { DOCK_REUNION, dockDepartureFinished, dockDepartureRoot, dockReunionLocked, dockReunionRoot, dockReunionText } from '@auto_matrix/shared';
import { newUpperDigger, upperDiggerActive, upperDiggerLocked } from '@auto_matrix/shared';
import { diggersActive, diggersLocked, newDiggers } from '@auto_matrix/shared';
import { DiggersSystem } from './DiggersSystem.js';
import { TRUTH_SECONDS, truthScene, truthRoot, truthText, truthRest, type TruthGesture, type TruthRole, DOWNLOAD_SETUP_SECONDS, DOWNLOAD_OPERATOR, downloadRoot, downloadSetupText } from '@auto_matrix/shared';
import { METACORTEX, OFFICE_LEDGE_OFFSET, OFFICE_PATROLS, metacortexPosition } from '@auto_matrix/shared';
import { ReloadedOpeningSystem } from './ReloadedOpeningSystem.js';
import { ReloadedCatchSystem } from './ReloadedCatchSystem.js';
import { DockReloadSystem } from './DockReloadSystem.js';
import { DockLastStandSystem } from './DockLastStandSystem.js';
import { DockGateSystem } from './DockGateSystem.js';
import { dockGateActive } from '@auto_matrix/shared';
import { dockLastStandActive, dockLastStandLocked } from '@auto_matrix/shared';
import { dockReloadActive, dockReloadLocked } from '@auto_matrix/shared';
import { WetwallEscapeSystem } from './WetwallEscapeSystem.js';
import { SixthFloorSystem } from './SixthFloorSystem.js';
import { BasementEscapeSystem } from './BasementEscapeSystem.js';
import { basementLocked, tvExitLocked } from '@auto_matrix/shared';
import { sixthLocked, WETWALL_SHAFT, WETWALL_ROLES, wetwallEntry } from '@auto_matrix/shared';
import { wetwallLocked } from '@auto_matrix/shared';
import { newReloaded, reloadedLocked, ZION_BEDROOM_DOOR, ZION_BOARDING_BAY_WALLS, ZION_BOARDING_RAILS, ZION_CAST, BANE_COPY_ESCORT } from '@auto_matrix/shared';
import { CABIN, CABIN_ROUTE_LENGTH, MEDICAL_OPERATOR, cabinBodyPose, cabinGuidePose } from '@auto_matrix/shared';
import { CONSTRUCT, CONSTRUCT_FURNITURE, constructGuidePose, constructArrivalText, type ConstructGesture } from '@auto_matrix/shared';
import { catchLocked, newCatch } from '@auto_matrix/shared';
import { awakeningDuration, mirrorTime } from '@auto_matrix/shared';
import { SENTINEL_SIGNAL, SIGNAL_OBSTACLES, signalLocked, type WorldStructure } from '@auto_matrix/shared';
import { FILM_SCENES, FILM_SCENE_BY_ID, FILM_SETS, FILM_CAST, GRID_WINDOW_SECONDS, GRID_REROUTE_SECONDS, GRID_HACK_SECONDS, ARCHITECT_DOOR_SECONDS, RELOADED_FINALE, HEL_ELEVATOR, HEL_DANCE_DOOR, helElevatorLocked, helDanceDoorLocked, filmReflections, CHARACTERS, LOCATIONS, NEO_CHAPTERS, filmCharacterFates, filmEntry, filmPosition, filmStepPosition, filmStepNear, filmStepActionReady, locationEntrance, distance, playerBlocked, newFreewayRide, stepFreeway, OFFICE_LADDER, awakeningLocked, awakeningPose, AWAKENING_SECONDS, MIRROR_TOUCH, MIRROR_TIMING, MIRROR_GUIDE_LENGTH, mirrorGuidePose, mirrorGuideProgress, mirrorSilver, recoveryCrewPose, CONSTRUCT_REVEAL, DESERT_REVEAL, oracleActing,
  AMBUSH_REWRITE, AMBUSH_SECONDS, AMBUSH_SEALS, OFFICE_CONTACT, OFFICE_WINDOW, OFFICE_CROSSING_SECONDS, OFFICE_RETREAT_WINDOW, officeCrossingPose, officeRetreat, officeRetreatReady, windowCrossing, phoneLocked, heldPhone, windowOpening, pillLocked, pillRoot, PILL_ROOM, PILL_TIMING, trainingLocked, trainingRoot, trainingText, redDressAttention, confirmRedDress, stepRedDress, TRAINING_SECONDS, DOJO_COMBO_WINDOW,
  lobbyLocked, meleeReach, groundHeight, MIRROR_SEAT, MIRROR_TRINITY, type DriveInput, type AgentState, type FilmScene, type FilmStep, type GridOperation, type SandboxState, type SandboxThreat, type TrainingRole, type CombatImpact } from '@auto_matrix/shared';
import type { WorldState } from '../world/WorldState.js';
import { LobbyCombatSystem } from './LobbyCombatSystem.js';
import { HelCoatcheckSystem } from './HelCoatcheckSystem.js';
import { jumpImpactPose } from '@auto_matrix/shared';
import { OfficeEscapeSystem } from './OfficeEscapeSystem.js';
import { OfficeCustodySystem } from './OfficeCustodySystem.js';
import { INTERROGATION_CAST, INTERROGATION_ROOM, INTERROGATION_TIMING, interrogationLocked, interrogationRoot, type InterrogationGesture } from '@auto_matrix/shared';
import { BRIDGE_TAIL, BRIDGE_ARRIVAL_SECONDS, MEETING_CAR, MEETING_CAST, MEETING_DRIVE_SECONDS, MEETING_TIMING, bridgeArrivalPose, meetingBoardPoint, meetingCarPose, meetingLocked, meetingRollRoadTime, meetingRoot, type MeetingEncounter, type MeetingGesture } from '@auto_matrix/shared';
import { LAFAYETTE, LAFAYETTE_WELCOME, LAFAYETTE_KNOCK_SECONDS, HOTEL_ROUTE_LENGTH, HOTEL_DOOR_PROGRESS, hotelRoutePose, hotelRouteProgress, lafayetteKnocking, lafayetteKnockRoot, lafayetteWelcomeLocked, lafayetteWelcomeRoot, filmSetAt } from '@auto_matrix/shared';
import { OFFICE_WORKDAY, OFFICE_DELIVERY_SECONDS, officeCourierRoot, officeRecipientRoot, workdayLocked, workdayText, type OfficeWorkday, type OfficeWorkdayGesture } from '@auto_matrix/shared';
import { APARTMENT, WAKE_CALL, apartmentAfter, apartmentDoor, apartmentLocked, apartmentAtComputer, apartmentComputerPose, apartmentPaymentPose, apartmentText, savedApartmentIdle, wakeCallDoor, wakeCallLocked, wakeCallRoot, wakeCallText, lifeRoomCenter, insideLifeRoom, type ApartmentPhase, type WakeCallPhase } from '@auto_matrix/shared';
import { CLUB, clubLocked, clubRoot, clubText, type ClubPhase } from '@auto_matrix/shared';
import { MORNING, morningLocked, morningRoot, morningWakePose, morningText, type FilmJourney } from '@auto_matrix/shared';
import { SENTINEL_CAST, SENTINEL_TIMING, SENTINEL_POWER, sentinelActive, sentinelDanger, sentinelLocked, sentinelRoot, sentinelText, type SentinelRole } from '@auto_matrix/shared';
import { INTERLUDE_CAST, interludeDuration, interludeKind, interludeLocked, interludeWaiting, interludeRoot, interludeSeated, interludeText, type InterludeEncounter, type InterludeRole } from '@auto_matrix/shared';
import { ORACLE_VISIT, ORACLE_DEPARTURE, oracleDepartureRoot, oracleDepartureLocked, oracleDepartureText, oracleDepartureTarget, ORACLE_KITCHEN_CHAIRS, SPOON_LESSON, ORACLE_RECEPTION, ORACLE_RECEPTION_CAST, ORACLE_WAITING_CAST, oracleReceptionRoot, oracleReceptionLength, oracleReceptionText, spoonLessonLocked, spoonLessonRoot, spoonLessonBend, spoonLessonText, oracleLegacyChoice, oracleVisitDuration, oracleVisitLocked, oracleVisitRoot, oracleVisitText, type OracleVisitRole, type OracleWaitingGesture } from '@auto_matrix/shared';
import { ORACLE_ENTRANCE, oracleArrivalPending, oracleArrivalDoor, oracleArrivalLength, oracleArrivalRoot, oracleArrivalText, type OracleArrivalGesture } from '@auto_matrix/shared';
import { AMBUSH_CAT_STAIRS, AMBUSH_CAT_DOORWAY, AMBUSH_CAT_WALLS, AMBUSH_WALLS, ambushStairsBlocked, AMBUSH_COMPANY, newAmbushApproach, ambushRouteRoot, ambushRouteLength, ambushRouteProgress, type AmbushCompanion } from '@auto_matrix/shared';
import { AMBUSH_ESCAPE, AMBUSH_CALL, AMBUSH_DOFF, AMBUSH_WINDOW_PROGRESS, AMBUSH_RETREAT_LANDINGS, newAmbushEscape, ambushRetreatRoot, ambushRetreatLength, ambushRetreatShift, ambushRetreatProgress, ambushRetreatGoal, ambushEscapeText, ambushCompanyBlocked, ambushCompanyStep } from '@auto_matrix/shared';
import { combatDisplace } from '@auto_matrix/shared';
import { BETRAYAL, betrayalDuration, betrayalLocked, betrayalRoot, betrayalText, type BetrayalEncounter, type BetrayalRole } from '@auto_matrix/shared';
import { newBathroomFight, stepBathroomFight, bathroomFightAction } from '@auto_matrix/shared';
import { RESCUE, rescueDuration, rescueLocked, rescueRoot, rescueText, type RescueLoadout, type RescuePreparation, type RescueRole } from '@auto_matrix/shared';
import { GOVERNMENT_RESCUE, governmentLocked, governmentRoot, governmentText, type GovernmentRescueEncounter, type GovernmentRescueRole } from '@auto_matrix/shared';
import { AIR_RESCUE, airRescueLocked, airRescueRoot, airRescueText, type AirRescueEncounter, type AirRescueRole } from '@auto_matrix/shared';
import { MATRIX_ESCAPE, matrixEscapeLocked, matrixEscapeRoot, matrixEscapeText, subwayCrewRoot, type MatrixEscapeEncounter, type MatrixEscapeRole } from '@auto_matrix/shared';
import { THE_ONE, theOneLocked, theOneRoot, theOneText, type TheOneEncounter, type TheOneRole } from '@auto_matrix/shared';
import { BURLY, burlyLocked, burlyText, savedBurlyFailedIdle, savedBurlyReadyIdle, type BurlyEncounter } from '@auto_matrix/shared';
import { burlyCopyOccupied } from './BurlyMovement.js';
import { EXILES } from '@auto_matrix/shared';
import { CHATEAU, chateauRailBlocked, chateauStairTreadAt, type ChateauEncounter } from '@auto_matrix/shared';
import { MOUNTAIN, type MountainFlight, type PlayerInput } from '@auto_matrix/shared';
import { GARAGE, garageCarPose, garageRiderPose, newGarageEscape, stepGarageEscape, type GarageCarPose } from '@auto_matrix/shared';
import { HAMMER_ROUTE, HAMMER_COCKPIT, HAMMER_HANDOVER_SECONDS, HAMMER_HANDOVER_CAST, hammerHandoverDuration, hammerHandoverPose, hammerHandoverText, hammerCrewRoot, hammerHeight, hammerRouteFrame, hammerRoutePoint, newHammerFlight, stepHammerFlight } from '@auto_matrix/shared';
import { newLogosFlight, continueLogosFlight, stepLogosFlight, logosCrewRoot, logosFlightSet, logosIgnitionText } from '@auto_matrix/shared';
import { farewellLocked, farewellPose, newFarewell, stepFarewell } from '@auto_matrix/shared';
import { DEUS_PACT, deusPactDialogue, deusPactLocked, deusPactPose, newDeusPact, stepDeusPact } from '@auto_matrix/shared';
import { SMITH_FINALE, newSmithFinale, retrySmithFinale, smithFinaleAction as reduceSmithFinaleAction,
  smithFinaleLocked, smithFinalePose, smithFinaleDialogue, smithCraterAmount, smithOracleRestored, stepSmithFinale } from '@auto_matrix/shared';
import { STREET_RESET, newTrilogyEpilogue, stepTrilogyEpilogue, trilogyEpilogueLocked, trilogyEpilogueProgress, neoCarryPose, ceasefireReunionPose,
  type TrilogyEpilogueKind, type TrilogyEpilogueEncounter } from '@auto_matrix/shared';
import { gardenPose, SUNRISE_GARDEN } from '@auto_matrix/shared';
import { newApuRun, stepApuRun } from '@auto_matrix/shared';
import { APU_RIG, DOCK_GUNNERY, dockGunneryAngles, newDockGunnery, fireDockGunnery, stepDockGunnery } from '@auto_matrix/shared';
import { TRUCKS, truckApproachPose, truckRescuePose } from '@auto_matrix/shared';
import { OPENING_ESCAPE, OPENING_HOTEL, OPENING_PHONE, OPENING_ROOF_EXIT, PLAYER_GRAVITY, openingRoofLeapPose, openingRoofStairPose, openingAnswerPose, openingHotelTraceTime, openingPhoneContact, openingHitPose, openingBoothCrush, openingTruckPose, wellsStreetStructures, wellsTruckContact, wellsHitRoute, wellsSidewalkHeight, type OpeningPhoneEncounter, type OpeningRoofEncounter, type OpeningRoofExit } from '@auto_matrix/shared';
import { WELLS_AFTERMATH, wellsAftermathCaption, wellsAftermathPose, wellsAftermathReady, type WellsAftermathGesture, type WellsAgentPlacement } from '@auto_matrix/shared';
import { OpeningHotelSystem } from './OpeningHotelSystem.js';
import { NebEscapeSystem } from './NebEscapeSystem.js';
import { nebEscapeLocked } from '@auto_matrix/shared';

const BATHROOM_ROLES = ['neo', 'trinity', 'switch', 'apoc'] as const;
const UNPLUGGED_ROLES = ['tank', 'cypher', 'dozer', 'apoc', 'switch', 'neo', 'trinity'] as const;
const DOJO_COUNTER_TICKS = DOJO_COMBO_WINDOW * 2;
const MOBIL_RESCUERS = [
  { id: 'trinity', source: 'film_mobil_station' },
  { id: 'morpheus', source: 'film_club_hel' },
] as const;

function wellsConnectionCaption(phone: OpeningPhoneEncounter): string {
  return openingBoothCrush(openingTruckPose(phone)) > 0
    ? '卡车撞进已经空下来的电话亭。'
    : 'Trinity 将听筒接到耳边，信号随即断开。';
}

export function savedWorkdayIdle(workday: OfficeWorkday | undefined, action: AgentState['currentAction']): boolean {
  if (!workday || action?.type !== 'idle') return false;
  const saved = action.parameters.workday as OfficeWorkdayGesture | undefined;
  return saved?.role === 'neo' && saved.phase === workday.phase && saved.elapsed === workday.elapsed;
}

export function savedMorningIdle(journey: FilmJourney | undefined, agent: AgentState): boolean {
  const action = agent.currentAction, morning = journey?.morning;
  return Boolean(journey && morning && journey.actor === agent.id && morningLocked(journey)
    && action?.type === 'idle' && action.parameters.player === true && action.parameters.resolved === true
    && isDeepStrictEqual(action.parameters.morning, morning)
    && isDeepStrictEqual(action.parameters.wakeCall, morningWakePose(morning)));
}

export function savedWakeCallIdle(journey: FilmJourney | undefined, agent: AgentState): boolean {
  const action = agent.currentAction;
  return Boolean(journey && journey.actor === agent.id && wakeCallLocked(journey)
    && action?.type === 'idle' && action.parameters.player === true && action.parameters.resolved === true
    && isDeepStrictEqual(action.parameters.wakeCall, journey.wakeCall));
}

export function savedClubIdle(journey: FilmJourney | undefined, agent: AgentState): boolean {
  const action = agent.currentAction;
  return Boolean(journey?.scene === 'm1_club' && !journey.visiting && journey.club
    && (agent.id === 'neo' ? clubLocked(journey) : agent.id === 'trinity')
    && action?.type === 'idle' && action.duration === 1 && action.parameters.resolved === true
    && action.parameters.player === (agent.id === 'neo')
    && isDeepStrictEqual(action.parameters.club, { ...journey.club, role: agent.id }));
}

export function savedGarageDriveTick(action: AgentState['currentAction']): number | undefined {
  if (action?.type === 'move_to' && action.parameters.riding === true && action.parameters.seated === true
    && action.parameters.resolved === true && Number.isFinite(action.startedAt)) return action.startedAt;
}

export class FilmStorySystem {
  private openingRoofFrames?: OpeningRoofEncounter;
  private helElevatorFrames = false;
  private helDanceDoorFrames = false;
  private helDisarmFrames = false;
  private helBreakoutFrames = false;
  // The controller owns socket sessions. It can refuse a handoff occupied by another player.
  handoff?: (from: AgentState, to: string, tick: number, newCycle?: boolean) => boolean;
  onImpact?: (impact: CombatImpact, tick: number) => void;
  readonly reloaded: ReloadedOpeningSystem;
  readonly catch: ReloadedCatchSystem;
  readonly diggers: DiggersSystem;
  readonly upperDigger: UpperDiggerSystem;
  readonly freewayPickup: FreewayPickupSystem;
  readonly truckRoad: TruckRoadSystem;
  readonly freewayHandoff: FreewayHandoffSystem;
  readonly dockBriefing: DockBriefingSystem;
  readonly oracleRequest: OracleRequestSystem;
  readonly oracleLast: OracleLastSystem;
  readonly baneInquiry: BaneInquirySystem;
  readonly hammerBriefing: HammerBriefingSystem;
  readonly zionDeployment: ZionDeploymentSystem;
  readonly maggieDiscovery: MaggieDiscoverySystem;
  readonly logosBane: LogosBaneSystem;
  readonly oracleAbsorption: OracleAbsorptionSystem;
  readonly trainmanChase: TrainmanChaseSystem;
  readonly helGarage: HelGarageSystem;
  readonly sourceBriefing: SourceBriefingSystem;
  readonly primaryDemolition: PrimaryDemolitionSystem;
  readonly trinityTerminal: TrinityTerminalSystem;
  readonly sourcePortal: SourcePortalSystem;
  readonly trinityRelay: TrinityRelaySystem;
  readonly dockEvacuation: DockEvacuationSystem;
  readonly templeDefense: TempleDefenseSystem;
  readonly dockReload: DockReloadSystem;
  readonly dockLastStand: DockLastStandSystem;
  readonly dockGate: DockGateSystem;
  readonly wetwall: WetwallEscapeSystem;
  readonly sixth: SixthFloorSystem;
  readonly basement: BasementEscapeSystem;
  readonly lobby: LobbyCombatSystem;
  readonly coatcheck: HelCoatcheckSystem;
  readonly openingHotel: OpeningHotelSystem;
  readonly office: OfficeEscapeSystem;
  readonly custody: OfficeCustodySystem;
  readonly nebEscape: NebEscapeSystem;
  readonly engineering: ZionEngineeringSystem;
  readonly zionMessage: ZionMessageSystem;
  readonly seraphDoor: SeraphDoorSystem;
  readonly bookDoor: BookDoorSystem;
  constructor(private world: WorldState, private sandbox: () => SandboxState, private returnToLife: (tick: number) => void, private elapse: (minutes: number, tick: number) => void) { this.bookDoor = new BookDoorSystem(world,sandbox); this.bookDoor.onAdvance = (text,actor,tick) => this.advance(text,actor,tick); this.seraphDoor = new SeraphDoorSystem(world, sandbox); this.seraphDoor.onAdvance = (text, actor, tick) => this.advance(text, actor, tick); this.zionMessage = new ZionMessageSystem(world, sandbox); this.zionMessage.onAdvance = (text, actor, tick) => this.advance(text, actor, tick); this.engineering = new ZionEngineeringSystem(world, sandbox); this.engineering.onAdvance = (text, actor, tick) => this.advance(text, actor, tick); this.logosBane = new LogosBaneSystem(world, sandbox); this.logosBane.onAdvance = (text, actor, tick) => this.advance(text, actor, tick); this.maggieDiscovery = new MaggieDiscoverySystem(world, sandbox); this.maggieDiscovery.onAdvance = (text, actor, tick) => this.advance(text, actor, tick); this.zionDeployment = new ZionDeploymentSystem(world, sandbox); this.zionDeployment.onAdvance = (text, actor, tick) => this.advance(text, actor, tick); this.hammerBriefing = new HammerBriefingSystem(world, sandbox); this.hammerBriefing.onAdvance = (text, actor, tick) => this.advance(text, actor, tick); this.baneInquiry = new BaneInquirySystem(world, sandbox); this.baneInquiry.onAdvance = (text, actor, tick) => this.advance(text, actor, tick); this.nebEscape = new NebEscapeSystem(world, sandbox); this.nebEscape.onAdvance = (text, actor, tick) => this.advance(text, actor, tick); this.sourcePortal = new SourcePortalSystem(world, sandbox); this.sourcePortal.onAdvance = (text, actor, tick) => this.advance(text, actor, tick); this.trinityTerminal = new TrinityTerminalSystem(world, sandbox); this.trinityTerminal.onAdvance = (text, actor, tick) => this.advance(text, actor, tick); this.trinityRelay = new TrinityRelaySystem(world, sandbox); this.trinityRelay.onAdvance = (text, actor, tick) => this.advance(text, actor, tick); this.primaryDemolition = new PrimaryDemolitionSystem(world, sandbox); this.primaryDemolition.onAdvance = (text, actor, tick) => this.advance(text, actor, tick); this.helGarage = new HelGarageSystem(world, sandbox); this.helGarage.onAdvance = (text, actor, tick) => this.advance(text, actor, tick); this.helGarage.onImpact = (impact, tick) => this.onImpact?.(impact, tick); this.trainmanChase = new TrainmanChaseSystem(world, sandbox); this.trainmanChase.onAdvance = (text, actor, tick) => this.advance(text, actor, tick); this.oracleLast = new OracleLastSystem(world, sandbox); this.oracleLast.onAdvance = (text, actor, tick) => this.advance(text, actor, tick); this.oracleAbsorption = new OracleAbsorptionSystem(world, sandbox); this.oracleAbsorption.onAdvance = (text, actor, tick) => this.advance(text, actor, tick); this.oracleRequest = new OracleRequestSystem(world, sandbox); this.oracleRequest.onAdvance = (text, actor, tick) => this.advance(text, actor, tick); this.sourceBriefing = new SourceBriefingSystem(world, sandbox); this.sourceBriefing.onAdvance = (text, actor, tick) => this.advance(text, actor, tick); this.truckRoad = new TruckRoadSystem(world, sandbox); this.truckRoad.hood.onImpact = (impact, tick) => this.onImpact?.(impact, tick); this.truckRoad.hood.onAdvance = (text, actor, tick) => this.advance(text, actor, tick); this.truckRoad.weapons.onUnarmed = (actor, tick) => this.spawn(actor, this.step!, tick); this.truckRoad.weapons.onImpact = (impact, tick) => this.onImpact?.(impact, tick); this.freewayHandoff = new FreewayHandoffSystem(world, sandbox); this.freewayHandoff.onAdvance = (text, actor, tick) => this.advance(text, actor, tick); this.freewayPickup = new FreewayPickupSystem(world, sandbox); this.freewayPickup.onAdvance = (text, actor, tick) => this.advance(text, actor, tick); this.templeDefense = new TempleDefenseSystem(world, sandbox); this.templeDefense.onAdvance = (text, actor, tick) => this.advance(text, actor, tick); this.dockEvacuation = new DockEvacuationSystem(world, sandbox); this.dockEvacuation.onAdvance = (text, actor, tick) => this.advance(text, actor, tick); this.dockBriefing = new DockBriefingSystem(world, sandbox); this.dockBriefing.onAdvance = (text, actor, tick) => this.advance(text, actor, tick); this.upperDigger = new UpperDiggerSystem(world, sandbox); this.upperDigger.onAdvance = (text, actor, tick) => this.advance(text, actor, tick); this.diggers = new DiggersSystem(world, sandbox); this.diggers.onAdvance = (text, actor, tick) => this.advance(text, actor, tick); this.lobby = new LobbyCombatSystem(world, sandbox); this.coatcheck = new HelCoatcheckSystem(world, sandbox); this.openingHotel = new OpeningHotelSystem(world, sandbox); this.openingHotel.onAdvance = (text, actor, tick) => this.advance(text, actor, tick); this.openingHotel.onImpact = (impact, tick) => this.onImpact?.(impact, tick); this.office = new OfficeEscapeSystem(sandbox); this.custody = new OfficeCustodySystem(world, sandbox); this.custody.onDeparted = (agent, tick) => { this.command(agent, 'next', tick); }; this.reloaded = new ReloadedOpeningSystem(world, sandbox); this.reloaded.onAdvance = (text, actor, tick) => this.advance(text, actor, tick); this.reloaded.onImpact = (impact, tick) => this.onImpact?.(impact, tick); this.dockGate = new DockGateSystem(world, sandbox); this.dockGate.onAdvance = (text, actor, tick) => this.advance(text, actor, tick); this.dockLastStand = new DockLastStandSystem(world, sandbox); this.dockLastStand.onAdvance = (text, actor, tick) => this.advance(text, actor, tick); this.dockReload = new DockReloadSystem(world, sandbox); this.dockReload.onAdvance = (text, actor, tick) => this.advance(text, actor, tick); this.dockReload.onHandoff = (actor, id, tick) => this.changeActor(actor, id, tick); this.catch = new ReloadedCatchSystem(world, sandbox); this.catch.onAdvance = (text, actor, tick) => this.advance(text, actor, tick); this.wetwall = new WetwallEscapeSystem(world, sandbox); this.wetwall.onAdvance = (text, actor, tick) => this.advance(text, actor, tick); this.sixth = new SixthFloorSystem(world, sandbox); this.sixth.onAdvance = (text, actor, tick) => this.advance(text, actor, tick); this.sixth.onImpact = (impact, tick) => this.onImpact?.(impact, tick); this.basement = new BasementEscapeSystem(world, sandbox); this.basement.onAdvance = (text, actor, tick) => this.advance(text, actor, tick); this.basement.crosscut.onAdvance = (text, actor, tick) => this.advance(text, actor, tick); this.basement.crosscut.onHandoff = (actor, id, tick) => this.changeActor(actor, id, tick); this.basement.crosscut.onImpact = (impact, tick) => this.onImpact?.(impact, tick); }
  get state() { return this.sandbox().neoLife?.journey; }
  get scene(): FilmScene | undefined { return this.state && filmSceneForJourney(this.state); }
  get step(): FilmStep | undefined { return this.scene?.steps[this.state!.step]; }
  controls(agent: AgentState): boolean { return Boolean(this.state && this.state.actor === agent.id); }
  private ensureBane(tick: number): void {
    const actor = this.state && this.world.agents.get(this.state.actor);
    if (actor) this.logosBane.frame(actor, { focus: false, yaw: actor.rotation }, 0, tick);
  }
  private banePose(agent: AgentState, tick: number): void {
    this.logosBane.frame(agent, { focus: false, yaw: agent.rotation }, 0, tick);
  }
  baneFrame(agent: AgentState, input: { focus: boolean; yaw: number }, dt: number, tick: number): boolean {
    return this.logosBane.frame(agent, input, dt, tick);
  }
  baneAction(agent: AgentState, kind: string, tick: number): string | undefined {
    return this.logosBane.action(agent, kind, tick);
  }
  private ensureFarewell(): void {
    const state = this.state;
    if (state?.scene !== 'm3_farewell' || state.visiting || state.farewell) return;
    state.farewell = state.step >= 2 ? { ...newFarewell(), phase: 'still' } : newFarewell();
  }
  private placeFarewell(agent: AgentState, tick: number): void {
    this.ensureFarewell();
    const state = this.state; const encounter = state?.farewell;
    if (state?.scene !== 'm3_farewell' || !encounter) return;
    const pose = farewellPose(encounter); const trinity = this.world.agents.get('trinity');
    if (trinity && !trinity.controller) {
      trinity.position = filmPosition(this.scene!.set, pose.trinity.x, pose.trinity.z);
      trinity.currentLocation = this.scene!.set; trinity.isInMatrix = false; trinity.rotation = pose.trinity.yaw;
      trinity.velocity = { x: 0, y: 0, z: 0 };
      trinity.status = encounter.phase === 'still' || state.step >= 2 ? 'dead' : 'alive';
      trinity.health = trinity.status === 'dead' ? 0 : Math.max(1, Math.ceil(trinity.maxHealth * .08));
      trinity.currentAction = { type: 'idle', parameters: { resolved: true, floorSeated: true,
        farewell: { ...encounter, role: 'trinity' } }, startedAt: tick, duration: 1, progress: 0 };
    }
    if (encounter.phase !== 'ready') {
      agent.position = filmPosition(this.scene!.set, pose.neo.x, pose.neo.z); agent.rotation = pose.neo.yaw;
      agent.velocity = { x: 0, y: 0, z: 0 };
      agent.currentAction = { type: 'idle', parameters: { player: true, resolved: true, crouching: true,
        farewell: { ...encounter, role: 'neo' } }, startedAt: tick, duration: 1, progress: 0 };
    }
  }
  farewellFrame(agent: AgentState, dt: number, tick: number): boolean {
    if (!this.controls(agent) || this.state?.scene !== 'm3_farewell' || this.state.visiting) return false;
    this.ensureFarewell(); const state = this.state; const encounter = state.farewell!;
    if (encounter.phase === 'ready') { this.placeFarewell(agent, tick); return false; }
    if (this.world.agents.get('trinity')?.controller) {
      state.lastText = 'Trinity 正由另一位玩家控制。告别停在当前一拍，等待她空闲后继续。'; return true;
    }
    if (encounter.phase === 'still') { this.placeFarewell(agent, tick); return true; }
    const before = encounter.phase; state.farewell = stepFarewell(encounter, dt);
    if (state.farewell.phase !== before) {
      state.lastText = state.farewell.phase === 'discovery' ? 'Neo 循着 Trinity 的声音摸到她伸出的手，才意识到驾驶席已经被钢梁贯穿。'
        : state.farewell.phase === 'promise' ? 'Trinity 请 Neo 独自完成余下的路。她的信任没有消除失去，却把下一步交到他手里。'
          : state.farewell.phase === 'goodbye' ? '她把仅剩的力气留给真正想说的话，抬手触到 Neo 的脸。'
            : state.farewell.phase === 'kiss' ? 'Neo 俯身回应最后的请求。残骸中的火花渐渐安静。'
              : 'Trinity 的手失去力量。Neo 仍握着她，直到最后一口气完全停下。';
    }
    this.placeFarewell(agent, tick);
    if (state.farewell.phase === 'still' && state.step === 1)
      this.advance('Neo 没有用战争的目标替这一刻辩解。他听完告别，在撞毁的 Logos 中为两个人留下最后的安静。', agent, tick);
    return true;
  }
  private ensureDeus(): void {
    const state = this.state;
    if (state?.scene !== 'm3_deus' || state.visiting || state.deus || state.completed.includes('m3_deus')) return;
    const oldChoice = state.reflections['m3_deus:1'];
    if (oldChoice) { state.reflections['m3_deus:2'] = oldChoice; delete state.reflections['m3_deus:1']; }
    state.deus = newDeusPact();
    if (state.step > 0) {
      state.step = 1; state.deus.phase = 'ready'; delete state.started; delete state.fighting;
      state.lastText = '旧存档已接回机器核心谈判前。走到平台，亲自让机器集体听完交换条件。';
    }
  }
  private placeDeus(agent: AgentState, tick: number): void {
    this.ensureDeus(); const state = this.state; const encounter = state?.deus;
    if (state?.scene !== 'm3_deus' || !encounter) return;
    const collective = this.world.agents.get('deus_ex_machina');
    if (collective && !collective.controller) {
      collective.position = filmPosition(this.scene!.set, 0, -47); collective.position.y -= 24;
      collective.currentLocation = this.scene!.set; collective.isInMatrix = false; collective.rotation = 0;
      collective.velocity = { x: 0, y: 0, z: 0 }; collective.currentAction = null;
    }
    if (!deusPactLocked(encounter)) {
      if (agent.currentAction?.parameters.deusPact) agent.currentAction = null;
      return;
    }
    const pose = deusPactPose(encounter);
    agent.position = filmPosition(this.scene!.set, DEUS_PACT.platform.x, DEUS_PACT.platform.z);
    agent.rotation = DEUS_PACT.platform.yaw; agent.velocity = { x: 0, y: 0, z: 0 };
    agent.currentAction = { type: 'idle', parameters: { player: true, resolved: true, seated: pose.seated > .48,
      deusPact: { ...encounter, role: 'neo' } }, startedAt: tick, duration: 1, progress: 0 };
  }
  deusFrame(agent: AgentState, focus: boolean, dt: number, tick: number): boolean {
    if (!this.controls(agent) || this.state?.scene !== 'm3_deus' || this.state.visiting) return false;
    this.ensureDeus(); const state = this.state; const encounter = state.deus!;
    if (!deusPactLocked(encounter)) { this.placeDeus(agent, tick); return false; }
    if (this.world.agents.get('deus_ex_machina')?.controller) {
      state.lastText = '机器集体正由另一位玩家控制。谈判停在当前一拍，等待它空闲后继续。';
      this.placeDeus(agent, tick); return true;
    }
    const before = encounter.phase; state.deus = stepDeusPact(encounter, focus, dt);
    if (state.deus.phase !== before) {
      state.lastText = deusPactDialogue(state.deus) ?? (state.deus.phase === 'forming' ? 'Neo 没有退开。环绕他的机器散开又重组，一张由无数机械个体构成的面孔开始升起。'
        : state.deus.phase === 'terms' ? '机器无法靠自身清除 Smith；Neo 可以尝试，但交换条件必须现在说清。J 打开手记，选择如何提出和平。'
            : state.deus.phase === 'pact' ? '机器接受这项有限交换；锡安方向的哨兵停止，连接平台开始展开。'
            : state.deus.phase === 'cabling' ? '平台的机械触须托住 Neo；多条接线寻找他身体上的旧插口。'
                : state.deus.phase === 'connecting' ? '探针刺入颈后接口。机器城的金色能量沿身体插口同时点亮。'
                  : state.deus.phase === 'connected' ? '连接完成。机器把 Neo 送入被 Smith 占据的矩阵，停战协议已经先于决战生效。'
                    : '机器群压过平台。Neo 没能让集体听完交换条件；J 打开手记，从谈判平台重试。');
      if (state.deus.phase === 'terms' && state.step === 1)
        this.advance(state.lastText, agent, tick);
      if (state.deus.phase === 'connected' && state.step === 3) {
        this.sandbox().neoLife!.choices.machine_connection = 'active';
        this.advance(state.lastText, agent, tick);
      }
    }
    this.placeDeus(agent, tick);
    return deusPactLocked(state.deus);
  }
  private ensureSmithFinale(): void {
    const state = this.state;
    if (!state || state.visiting || !['m3_rain', 'm3_surrender'].includes(state.scene)) return;
    if (state.smithFinale) {
      const encounter = state.smithFinale;
      // Join before the collision; never rewind an existing descent or ending.
      if (encounter.roomFight === undefined && ['approach', 'entrance', 'greeting', 'reply', 'prediction', 'charge_ready',
        'charging', 'ready', 'ground_warning', 'ground_dodge', 'ground_counter', 'shockwave', 'air_warning', 'air_dodge', 'air_counter'].includes(encounter.phase)) encounter.roomFight = true;
      return;
    }
    const encounter = newSmithFinale();
    if (state.scene === 'm3_rain') encounter.phase = state.step === 0 ? 'approach' : state.step === 1 ? 'ready' : 'choice';
    else encounter.phase = state.step === 0 ? 'assault_ready' : state.step === 1 ? 'vision' : state.step === 2 ? 'understanding' : 'done';
    state.smithFinale = encounter; delete state.started; delete state.fighting; this.clearThreats();
    if (state.scene === 'm3_rain' && state.step > 0)
      state.lastText = state.step === 1 ? '旧存档已接回大道中央。最后交锋现在需要亲自闪避、反击并从陨石坑中站起。'
        : '旧存档已接回陨石坑。按住 G 站起，再在手记中回答为何继续。';
    if (state.scene === 'm3_surrender')
      state.lastText = '旧存档已接回最终选择。Smith 的预见、Neo 主动停手与机器清除感染现在会逐拍保存。';
  }
  private placeSmithFinale(agent: AgentState, tick: number): void {
    this.ensureSmithFinale(); const state = this.state; const encounter = state?.smithFinale;
    if (!state || !encounter || !['m3_rain', 'm3_surrender'].includes(state.scene)) return;
    if (smithOracleRestored(encounter)) this.placeRestoredOracle(tick);
    const amount = smithCraterAmount(encounter), structures = this.sandbox().structures;
    const terrain = structures.find(s => s.id === 'film:smith:crater');
    if (amount > 0) {
      if (terrain) terrain.film!.height = SMITH_FINALE.crater.depth * amount;
      else structures.push({ id: 'film:smith:crater', kind: 'crater', owner: 'matrix', matrix: true, health: 1,
        position: filmPosition(this.scene!.set, SMITH_FINALE.crater.x, SMITH_FINALE.crater.z),
        film: { scene: state.scene, width: 38, depth: 38, height: SMITH_FINALE.crater.depth * amount } });
    } else if (terrain) structures.splice(structures.indexOf(terrain), 1);
    const pose = smithFinalePose(encounter); const smith = this.world.agents.get('smith');
    if (smith && !smith.controller) {
      smith.position = filmPosition(this.scene!.set, pose.smith.x, pose.smith.z); smith.position.y += pose.smith.y;
      smith.rotation = pose.smith.yaw; smith.currentLocation = this.scene!.set; smith.isInMatrix = true;
      smith.status = smithOracleRestored(encounter) ? 'dead' : 'alive'; smith.health = smithOracleRestored(encounter) ? 0 : smith.maxHealth;
      smith.velocity = { x: 0, y: 0, z: 0 };
      smith.currentAction = { type: (encounter.phase.startsWith('pit_') ? pose.smithPunch : pose.strike) > .05 ? 'attack' : 'idle', target: agent.id,
        parameters: { resolved: true, smithFinale: { ...encounter, role: 'smith' } }, startedAt: tick, duration: 1, progress: 0 };
    }
    if (!smithFinaleLocked(encounter)) {
      if (agent.currentAction?.parameters.smithFinale) agent.currentAction = null;
      return;
    }
    agent.position = filmPosition(this.scene!.set, pose.neo.x, pose.neo.z); agent.position.y += pose.neo.y;
    agent.rotation = pose.neo.yaw; agent.velocity = { x: 0, y: 0, z: 0 };
    agent.currentAction = { type: pose.strike > .05 && encounter.phase !== 'assault' ? 'attack' : 'idle', target: smith?.id,
      parameters: { player: true, resolved: true, smithFinale: { ...encounter, role: 'neo' } }, startedAt: tick, duration: 1, progress: 0 };
  }
  private placeRestoredOracle(tick: number): void {
    const oracle = this.world.agents.get('oracle'); if (!oracle || oracle.controller) return;
    const pose = SMITH_FINALE.oracle;
    oracle.position = filmPosition('film_smith_avenue', pose.x, pose.z); oracle.position.y -= SMITH_FINALE.crater.depth - .025;
    oracle.rotation = pose.yaw; oracle.currentLocation = 'film_smith_avenue'; oracle.isInMatrix = true;
    oracle.status = 'alive'; oracle.health = oracle.maxHealth;
    oracle.velocity = { x: 0, y: 0, z: 0 }; oracle.targetPosition = null; oracle.currentPath = [];
    if (!oracle.currentAction?.parameters.oracleRestored)
      oracle.currentAction = { type: 'idle', parameters: { resolved: true, oracleRestored: true },
        startedAt: tick, duration: 100000, progress: 0 };
  }
  smithFinaleFrame(agent: AgentState, input: { focus: boolean; x: number; z: number; yaw: number }, dt: number, tick: number): boolean {
    if (!this.controls(agent) || !['m3_rain', 'm3_surrender'].includes(this.state?.scene ?? '') || this.state?.visiting) return false;
    this.ensureSmithFinale(); const state = this.state!; const encounter = state.smithFinale!;
    if (!smithFinaleLocked(encounter)) {
      state.smithFinale = stepSmithFinale(encounter, input, dt); this.placeSmithFinale(agent, tick); return false;
    }
    if (this.world.agents.get('smith')?.controller) {
      state.lastText = 'Smith 正由另一位玩家控制。终局停在当前一拍，等待他空闲后继续。';
      this.placeSmithFinale(agent, tick); return true;
    }
    if (encounter.phase === 'purging' && encounter.elapsed + dt >= SMITH_FINALE.surrender.restoreAt
      && this.world.agents.get('oracle')?.controller) {
      state.lastText = '先知正由另一位玩家控制。清除停在恢复身体之前，等待她空闲后继续。';
      return true;
    }
    const before = encounter.phase;
    state.smithFinale = stepSmithFinale(encounter, { focus: input.focus, x: input.x, z: input.z }, dt);
    const phase = state.smithFinale.phase;
    if (!smithOracleRestored(encounter) && smithOracleRestored(state.smithFinale))
      state.lastText = '白光散去，先知的身体重新出现在坑底的积水里。与 Neo 交战的 Smith 曾经覆盖了她；现在感染已经解除。';
    if (phase !== before) {
      state.lastText = smithFinaleDialogue(state.smithFinale) ?? (phase === 'ground_warning' ? '两个人冲向大道中央。看清 Smith 的起手，攻击窗口亮起时按 X 闪避。'
        : phase === 'charge_ready' ? 'Smith 把先知的预见当成必胜的证明。按 G 主动迎战；其他复制体仍在两侧旁观。'
        : phase === 'ground_dodge' ? 'Smith 的拳头穿过雨幕。现在按 X 侧闪，错过窗口会回到大道中央。'
        : phase === 'air_warning' ? '第一轮对拳压出球形冲击波。两个人冲上高空，Smith 正从雨云后再度逼近。'
          : phase === 'air_dodge' ? 'Smith 从上方俯冲。现在按 X 在空中错开正面撞击。'
            : phase === 'interior_warning' ? 'Neo 落在楼内的混凝土地板上。Smith 穿过破窗追进来，等他出拳时再闪避。'
              : phase === 'interior_dodge' ? 'Smith 沿着窗前逼近。现在按 X 避开这一拳。'
                : phase === 'relaunch' ? 'Neo 的高踢把 Smith 送出破窗；先穿过窗洞，再升向大楼上方的雨幕。'
                  : phase === 'sky_warning' ? '两个人在楼顶上方再次相撞。准备躲开 Smith 的第二轮攻击。'
                    : phase === 'sky_dodge' ? 'Smith 从雨幕中逼近。现在按 X 错开，再用 F 反击。'
            : phase === 'descent' ? 'Smith 把 Neo 向街面压下。按住 G 稳住意识，让连接在坠落中保持清醒。'
              : phase === 'crater' ? '撞击掀开路面、管线与下层结构。按住 G 从坑底站起来；松开不会替 Neo 继续。'
                : phase === 'choice' ? 'Smith 问他为何还要坚持。Neo 已经站起，但理由必须由玩家在手记中亲自选择。'
                  : phase === 'pit_dodge' ? 'Smith 再次扑向 Neo。现在按 X 错开拳锋，准备最后的反击。'
                    : phase === 'pit_counter' ? 'Neo 已经站稳。按 F 主动打出最后的重拳；等待不会替你还击。'
                      : phase === 'pit_retaliation' ? '重拳让 Smith 的脸偏向一侧，但没有解除感染。他再次逼近，把 Neo 压回积水中。'
                        : phase === 'pit_recovery' ? 'Neo 倒在坑底，连接还在。按住 G 撑起身体；松开会停在当前姿态。'
                          : phase === 'understanding' ? 'Neo 再次站起。他已经看见 Smith 的盲点；按 G 主动放下抵抗，承担最后的选择。'
                  : phase === 'vision' ? '最后一轮猛攻停下。Smith 说出从先知那里复制来的预见，又因为眼前一切完全重合而迟疑。'
                    : phase === 'assimilating' ? 'Neo 明确放下抵抗。Smith 的黑色代码从胸口与面部扩散，直到两具身体共享同一份感染。'
                      : phase === 'purging' ? '机器沿着 Neo 仍然开放的连接抵达感染核心。白光从复制体的眼睛与裂隙透出，再沿 Smith 网络传遍大道。'
                        : phase === 'done' ? 'Smith 的网络已经崩解，雨停了。先知仍躺在坑底的积水中；机器开始履行停战协议。'
                          : '交锋窗口已经错过。J 打开手记，从保存的战斗检查点重试。');
      if (phase === 'choice' && state.scene === 'm3_rain' && state.step === 1) this.advance(state.lastText, agent, tick);
      if (phase === 'vision' && state.scene === 'm3_surrender' && state.step === 0) this.advance(state.lastText, agent, tick);
      if (phase === 'done' && state.scene === 'm3_surrender' && state.step === 2) {
        this.sandbox().neoLife!.choices.smith_resolution = 'connection'; this.advance(state.lastText, agent, tick);
      }
    }
    this.placeSmithFinale(agent, tick);
    return smithFinaleLocked(state.smithFinale);
  }
  smithFinaleAction(agent: AgentState, kind: string, tick: number): string | undefined {
    if (!this.controls(agent) || !['m3_rain', 'm3_surrender'].includes(this.state?.scene ?? '') || this.state?.visiting) return;
    this.ensureSmithFinale(); const state = this.state!; const encounter = state.smithFinale!;
    if (kind !== 'attack' && kind !== 'dodge') return;
    if (this.world.agents.get('smith')?.controller) return 'Smith 正由另一位玩家控制；当前战斗窗口已经暂停。';
    const before = encounter.phase; const hits = encounter.hits;
    state.smithFinale = reduceSmithFinaleAction(encounter, kind);
    const next = state.smithFinale;
    if (next.phase !== before || next.hits !== hits) {
      state.lastText = next.phase === 'ground_counter' ? 'Smith 的拳锋擦过外套。WASD 调整站位，面向他用 F 完成两次有效反击。'
        : next.phase === 'shockwave' ? '第二次反击与 Smith 同时命中。冲击波推开积水、雨滴和街边的复制体，两个人被抛向高空。'
          : next.phase === 'air_counter' ? 'Neo 在俯冲线外翻身。现在按 F 在空中反击，把交锋推向楼体。'
            : next.phase === 'interior_counter' ? 'Neo 避开了楼内追击。现在按 F 高踢反击；等待会失去窗口。'
              : next.phase === 'interior_kick' ? 'Neo 踏稳支撑脚，抬腿踢向 Smith，再把他送出破窗。'
                : next.phase === 'sky_counter' ? '第二轮空中窗口已经打开。现在按 F 反击。'
                  : next.phase === 'sky_grapple' ? '反击后 Smith 近身抓住 Neo，翻转交锋并压向下面的街道。'
                    : next.phase === 'pit_evade' ? 'Neo 侧身错开 Smith 的起手，双脚仍落在坑底。'
                      : next.phase === 'pit_punch' ? 'Neo 把最后的力量送进右拳，穿过雨幕击向 Smith 的面部。'
            : next.phase === 'building' ? '反击命中，Smith 随即把 Neo 砸穿侧面楼体。碎石与玻璃落向积水中的大道。'
              : `反击 ${next.hits}/${SMITH_FINALE.ground.hits} 命中。拉开一拍，再按 F 完成下一击。`;
      this.placeSmithFinale(agent, tick); return state.lastText;
    }
    return ['ground_dodge', 'air_dodge', 'interior_dodge', 'sky_dodge', 'pit_dodge'].includes(encounter.phase) ? '观察 Smith 的攻击窗口，按 X 闪避。'
      : encounter.phase === 'ground_counter' ? '面向 Smith，用 F 反击；连续点击不能跳过动作间隔。'
        : ['air_counter', 'interior_counter', 'sky_counter', 'pit_counter'].includes(encounter.phase) ? '窗口已经打开，用 F 反击。'
          : encounter.phase === 'failed' ? '这一轮交锋已经失败。J 打开手记，从战斗检查点重试。'
            : '按当前终局提示行动；普通攻击不能跳过哲学选择或同化确认。';
  }
  private epilogueKind(): TrilogyEpilogueKind | undefined {
    return this.state?.scene === 'm3_ceasefire' ? 'ceasefire'
      : this.state?.scene === 'm3_neo_carried' ? 'neo_carried'
        : this.state?.scene === 'm3_reset' ? 'reset' : this.state?.scene === 'm3_dawn' ? 'dawn' : undefined;
  }
  private ensureEpilogue(): void {
    const state = this.state; const kind = this.epilogueKind();
    if (!state || state.visiting || !kind) return;
    if (state.epilogue) {
      if (kind === 'dawn' && state.step === 0 && state.epilogue.phase === 'ready'
        && state.lastText.includes('重复出现的黑猫')) state.lastText = this.scene!.context;
      // Older park saves mixed the street reset into the bench conversation.
      if (kind === 'dawn' && state.epilogue.phase === 'cat') {
        state.epilogue.phase = 'sitting'; state.epilogue.elapsed = Math.min(2.4, state.epilogue.elapsed);
        state.epilogue.parkApproach = { x: -7, z: -20, yaw: Math.PI };
      }
      if (kind === 'dawn' && state.epilogue.parkArrivalVersion !== 3
        && ['ready', 'sitting', 'architect', 'choice', 'leaving', 'promise'].includes(state.epilogue.phase)
        && !['architect', 'sati', 'seraph'].some(id => this.world.agents.get(id)?.controller))
        state.epilogue.parkArrivalVersion = 3;
      return;
    }
    const encounter = newTrilogyEpilogue(kind);
    if (kind === 'ceasefire') encounter.phase = state.step >= 3 ? 'done' : state.step >= 2 ? 'message_ready' : 'ready';
    if (kind === 'neo_carried' && state.step >= 1) encounter.phase = 'done';
    if (kind === 'reset' && state.step >= 1) encounter.phase = 'done';
    if (kind === 'dawn') encounter.phase = state.step >= 4 ? 'done' : state.step >= 3 ? 'promise' : state.step >= 2 ? 'choice' : 'ready';
    state.epilogue = encounter; delete state.started; delete state.fighting;
    if (state.step > 0 && encounter.phase !== 'done')
      state.lastText = kind === 'ceasefire' ? '旧存档已接回停战现场。撤军与报信现在会逐拍保存。'
        : kind === 'neo_carried' ? '旧存档已接回机器核心。连接、放低身体和驳船离开现在会完整呈现。'
          : '旧存档已接回当前尾声。人物位置、协议与日出会逐拍保存。';
  }
  private placeNeoBody(agent: AgentState, encounter: TrilogyEpilogueEncounter, tick: number): void {
    const pose = neoCarryPose(encounter);
    const action = agent.currentAction, saved = action?.parameters.epilogue as TrilogyEpilogueEncounter | undefined;
    const sameBeat = action?.parameters.finaleComa && saved?.kind === encounter.kind && saved.phase === encounter.phase;
    agent.position = filmPosition('film_machine_core', pose.x, pose.z); agent.position.y += pose.y;
    agent.currentLocation = 'film_machine_core'; agent.isInMatrix = false; agent.rotation = Math.PI;
    agent.velocity = { x: 0, y: 0, z: 0 }; agent.targetPosition = null; agent.currentPath = [];
    agent.currentAction = { type: 'idle', parameters: { resolved: true, finaleComa: true,
      epilogue: { ...encounter, role: 'neo' } }, startedAt: sameBeat ? action.startedAt : tick,
      duration: 100000, progress: sameBeat ? action.progress : 0 };
  }
  private placeEpilogue(agent: AgentState, tick: number): void {
    this.ensureEpilogue(); const state = this.state; const encounter = state?.epilogue;
    if (!state || !encounter || !this.epilogueKind()) return;
    const progress = trilogyEpilogueProgress(encounter);
    const set = this.scene!.set;
    if (encounter.kind === 'ceasefire') {
      for (const id of ['morpheus', 'niobe', 'link', 'zee'] as const) {
        const member = this.world.agents.get(id); if (!member || member.controller || member.status !== 'alive') continue;
        const pose = ceasefireReunionPose(encounter, id);
        member.position = filmPosition(set, pose.x, pose.z); member.rotation = pose.yaw; member.currentLocation = set; member.isInMatrix = false;
        member.velocity = { x: 0, y: 0, z: 0 }; member.currentAction = { type: 'idle', parameters: { resolved: true,
          epilogue: { ...encounter, role: id } }, startedAt: tick, duration: 1, progress: 0 };
      }
      if (trilogyEpilogueLocked(encounter)) {
        const z = encounter.phase === 'running' ? -30 + progress * 44 : ['announcement', 'embrace'].includes(encounter.phase) ? 14 : -30;
        const stand = encounter.phase === 'retreat' ? encounter.witnessOrigin : undefined;
        agent.position = filmPosition(set, stand?.x ?? 0, stand?.z ?? z); agent.rotation = encounter.phase === 'retreat' ? Math.PI : 0; agent.velocity = { x: 0, y: 0, z: 0 };
      }
    } else if (encounter.kind === 'neo_carried') {
      this.placeNeoBody(agent, encounter, tick); return;
    } else if (encounter.kind === 'reset') {
      agent.position = filmPosition(set, 0, -12); agent.rotation = -Math.PI / 2;
      agent.currentLocation = set; agent.isInMatrix = true; agent.velocity = { x: 0, y: 0, z: 0 };
    } else {
      for (const id of ['architect', 'sati', 'seraph'] as const) {
        const member = this.world.agents.get(id); if (!member || member.controller) continue;
        const pose = gardenPose(encounter, id);
        member.position = filmPosition(set, pose.x, pose.z);
        member.rotation = pose.yaw; member.currentLocation = set; member.isInMatrix = true; member.velocity = { x: 0, y: 0, z: 0 };
        member.currentAction = { type: 'idle', parameters: { resolved: true, epilogue: { ...encounter, role: id } }, startedAt: tick, duration: 1, progress: 0 };
      }
      if (trilogyEpilogueLocked(encounter)) {
        const pose = gardenPose(encounter, 'oracle');
        agent.position = filmPosition(set, pose.x, pose.z); agent.rotation = pose.yaw; agent.velocity = { x: 0, y: 0, z: 0 };
        agent.currentLocation = set; agent.isInMatrix = true;
      }
    }
    if (trilogyEpilogueLocked(encounter)) agent.currentAction = { type: 'idle', parameters: { player: true, resolved: true,
      epilogue: { ...encounter, role: agent.id } }, startedAt: tick, duration: 1, progress: 0 };
    else if (agent.currentAction?.parameters.epilogue) agent.currentAction = null;
  }
  epilogueFrame(agent: AgentState, dt: number, tick: number): boolean {
    if (!this.controls(agent) || !this.epilogueKind() || this.state?.visiting) return false;
    this.ensureEpilogue(); const state = this.state!; const encounter = state.epilogue!;
    if (!trilogyEpilogueLocked(encounter)) { this.placeEpilogue(agent, tick); return false; }
    const cast = encounter.kind === 'ceasefire' ? ['morpheus', 'niobe', 'zee', 'link']
      : encounter.kind === 'dawn' ? ['architect', 'sati', 'seraph'] : [];
    if (cast.some(id => this.world.agents.get(id)?.controller)) {
      state.lastText = '这段尾声中的一位角色正由另一位玩家控制。演出停在当前一拍，等待角色空闲。';
      this.placeEpilogue(agent, tick); return true;
    }
    const before = encounter.phase; state.epilogue = stepTrilogyEpilogue(encounter, dt); const phase = state.epilogue.phase;
    if (phase !== before) {
      state.lastText = phase === 'message_ready' ? '最后一批哨兵转身升出竖井。Kid 终于敢转身：现在亲自跑回人群，把“战争结束了”说出口。'
        : phase === 'announcement' ? 'Kid 冲上台阶，喘着气喊出消息。神庙先是一片迟疑，随后有人开始哭、笑和相互确认。'
          : phase === 'embrace' ? 'Link 找到 Zee；Morpheus 与 Niobe 在人群里抱住彼此。Morpheus 看着空下来的入口，终于允许自己相信奇迹。'
            : phase === 'lowering' ? '最后的接口从 Neo 身上松开。机器触须没有抛下他，而是缓慢放低失去回应的身体。'
              : phase === 'transfer' ? '发光的机械托架接住 Neo，把身体转移到等待的机器驳船上。'
                : phase === 'departing' ? '驳船沿金色机器城的脉络远去。没有人宣布他的命运，只有停战仍在继续。'
                  : phase === 'cat' ? '黑猫走过街面，损坏的道路逐渐恢复。'
                    : phase === 'waking' && encounter.kind === 'reset' ? 'Sati 睁开眼睛，看见身边的黑猫。她撑住地面，收起双腿，慢慢站起。'
                  : phase === 'architect' ? '建筑师从水岸走向长椅，承认先知玩了一场危险的游戏。先知把问题留给了眼前仍须履行的承诺。'
                    : phase === 'choice' ? '建筑师承诺：凡是愿意离开矩阵的人，系统都会放行。先知仍要决定怎样理解一份没有永久保证的和平。'
                      : phase === 'promise' ? '建筑师已经离开。先知留在长椅上，看见 Sati 和 Seraph 从树荫下走来。按 G 迎接他们。'
                      : phase === 'sunrise' ? 'Sati 站在先知面前，告诉她这片日出是送给 Neo 的。她转身望向水面和天空。'
                        : phase === 'belief' ? 'Sati 问还能否见到 Neo；先知说也许有一天。Seraph 问她是否早就知道结局，她回答自己选择了相信。'
                          : phase === 'done' ? encounter.kind === 'ceasefire' ? '神庙里的人终于开始庆祝。停战消息已经由亲眼见证它的人传到每一个角落。'
                            : encounter.kind === 'neo_carried' ? '机器驳船消失在金色城市深处。Neo 的身体与去向被保留在本轮记录里。'
                              : encounter.kind === 'reset' ? 'Sati 已经醒来，城市也已恢复。按 G 接到水岸公园的先知视角。'
                                : '新的太阳照亮恢复后的矩阵。三部曲尾声已经看完，是否结束本轮仍由玩家在手记中确认。'
                            : state.lastText;
      if (encounter.kind === 'ceasefire' && phase === 'message_ready' && state.step === 1) this.advance(state.lastText, agent, tick);
      if (encounter.kind === 'ceasefire' && phase === 'done' && state.step === 2) this.advance(state.lastText, agent, tick);
      if (encounter.kind === 'neo_carried' && phase === 'done' && state.step === 0) this.advance(state.lastText, agent, tick);
      if (encounter.kind === 'reset' && phase === 'done' && state.step === 0) this.advance(state.lastText, agent, tick);
      if (encounter.kind === 'dawn' && phase === 'choice' && state.step === 1) this.advance(state.lastText, agent, tick);
      if (encounter.kind === 'dawn' && phase === 'done' && state.step === 3) this.advance(state.lastText, agent, tick);
    }
    this.placeEpilogue(agent, tick);
    return trilogyEpilogueLocked(state.epilogue);
  }
  restoreOpeningRoofSpace(): void {
    const state = this.state;
    if (state?.scene !== 'm1_roofs' || state.openingRoof?.wideAlley) return;
    const scene = FILM_SCENE_BY_ID.m1_roofs, oldRoofHadNoGap = !state.openingRoof;
    const chase = state.openingRoof ??= { phase: state.step >= scene.steps.length ? 'escaped' : 'running',
      lastTick: this.world.simulationTick, attempts: 0 };
    chase.wideAlley = true;
    const roof = FILM_SETS.film_hotel_roofs, { center } = roof;
    const { roofGapNear, roofGapFar, roofJumpWindow, roofJumpForward, roofJumpVertical } = OPENING_ESCAPE;
    const oldNear = -2, entry = filmEntry(scene).z - center.z;
    const moveWithRoof = (position?: AgentState['position']) => {
      if (!position) return;
      const z = position.z - center.z;
      if (z <= roofGapFar || z >= entry) return;
      if (oldRoofHadNoGap && z < oldNear && position.y === center.y) {
        position.z = center.z + (state.step >= 2 ? roofGapFar - 1 : roofGapNear + roofJumpWindow);
        return;
      }
      position.z = center.z + (z < oldNear
        ? roofGapFar + (z - roofGapFar) * (roofGapNear - roofGapFar) / (oldNear - roofGapFar)
        : roofGapNear + (z - oldNear) * (entry - roofGapNear) / (entry - oldNear));
    };
    moveWithRoof(state.checkpoint);
    moveWithRoof(state.returnPosition);
    for (const actor of this.world.agents.values()) {
      if (actor.currentLocation !== roof.id) continue;
      if (actor.id === 'agent_brown' && chase.leap) {
        const pose = openingRoofLeapPose(chase.leap);
        actor.position = { x: center.x + pose.x, y: center.y + pose.y, z: center.z + pose.z };
        actor.rotation = pose.yaw;
        continue;
      }
      const z = actor.position.z - center.z, height = actor.position.y - center.y;
      moveWithRoof(actor.position);
      if (actor.id !== state.actor || state.visiting || chase.phase !== 'running' || z <= roofGapFar || z > oldNear + roofJumpWindow) continue;
      if (height === 0 && actor.velocity.y === 0 && z < oldNear && z >= oldNear - .5)
        actor.position.z = center.z + roofGapNear + (z - oldNear);
      if (height <= 0 || actor.velocity.z >= 0) continue;
      const remaining = (actor.velocity.y + Math.sqrt(actor.velocity.y ** 2 + 2 * PLAYER_GRAVITY * height)) / PLAYER_GRAVITY;
      if (-actor.velocity.z * remaining < z - roofGapFar) continue;
      // Put a successful old jump on the longer arc at the same fraction of the gap.
      const elapsed = (center.z + roofGapNear + roofJumpWindow - actor.position.z) / roofJumpForward;
      actor.position.y = center.y + (roofJumpVertical - PLAYER_GRAVITY * elapsed / 2) * elapsed;
      actor.velocity = { x: actor.velocity.x, y: roofJumpVertical - PLAYER_GRAVITY * elapsed, z: -roofJumpForward };
    }
  }
  openingRoofFrame(actor: AgentState, dt: number, tick: number, startStairwell = false): boolean {
    const state = this.state;
    if (state?.scene !== 'm1_roofs' || state.visiting || state.actor !== actor.id || state.openingRoof?.phase === 'failed') return false;
    const previous = actor.currentAction?.parameters.roofExit as OpeningRoofExit | undefined;
    if (!previous && !(state.step === 2 && state.started !== undefined)) return false;
    const { land, rollEnd, rise, walk } = OPENING_ROOF_EXIT;
    const runSeconds = land - OPENING_HOTEL.diveSeconds;
    const exit: OpeningRoofExit = previous ?? { elapsed: Math.min(land, Math.max(0, tick - state.started!) * .5),
      origin: { ...actor.position }, ...(startStairwell ? { stairwell: true } : {}) };
    const duration = exit.stairwell ? OPENING_ROOF_EXIT.duration : land;
    exit.elapsed = Math.min(duration, exit.elapsed + Math.max(0, Math.min(.1, dt)));
    if (!previous) actor.currentAction = { type: 'move_to', parameters: { resolved: true, roofExit: exit }, startedAt: state.started!, duration: 1e9, progress: 0 };
    const set = FILM_SETS.film_hotel_roofs, windowZ = set.center.z - set.depth / 2 + 3.8;
    if (exit.stairwell && exit.elapsed >= land) {
      const pose = openingRoofStairPose(exit.elapsed);
      actor.position = { x: set.center.x, y: set.center.y + pose.y, z: set.center.z + pose.z };
      actor.velocity = { x: 0, y: pose.vy, z: pose.vz };
      actor.rotation = pose.yaw;
      delete actor.currentAction!.parameters.hotel303;
      if (state.step === 2) state.lastText = exit.elapsed < rollEnd ? 'Trinity 抱头滚下楼梯。'
        : exit.elapsed < rise ? '她回头盯住上方的破窗。楼梯间里只有风声。'
        : exit.elapsed < walk ? '她撑住地面，忍着疼站起来。'
        : 'Trinity 护着肋侧下完楼梯，朝巷口走去。';
    } else if (exit.elapsed < runSeconds) {
      const progress = exit.elapsed / runSeconds;
      actor.position = { x: exit.origin.x + (set.center.x - exit.origin.x) * progress, y: exit.origin.y, z: exit.origin.z + (windowZ - exit.origin.z) * progress };
      actor.velocity = { x: (set.center.x - exit.origin.x) / runSeconds, y: 0, z: (windowZ - exit.origin.z) / runSeconds };
      const yaw = Math.atan2(set.center.x - exit.origin.x, windowZ - exit.origin.z);
      actor.rotation = yaw + Math.atan2(Math.sin(Math.PI - yaw), Math.cos(Math.PI - yaw)) * progress;
      delete actor.currentAction!.parameters.hotel303;
    } else {
      const elapsed = exit.elapsed - runSeconds, progress = Math.min(1, elapsed / OPENING_HOTEL.diveSeconds);
      actor.position = { x: set.center.x, y: set.center.y + Math.sin(progress * Math.PI) * 1.1 - progress * .35, z: windowZ - progress * 6 };
      actor.rotation = Math.PI;
      actor.velocity = progress >= 1 ? { x: 0, y: 0, z: 0 } : { x: 0, y: (Math.cos(progress * Math.PI) * Math.PI * 1.1 - .35) / OPENING_HOTEL.diveSeconds, z: -6 / OPENING_HOTEL.diveSeconds };
      actor.currentAction!.parameters.hotel303 = { phase: 'dive', elapsed };
    }
    if (state.step === 2 && exit.elapsed >= duration) this.advance(exit.stairwell
      ? 'Trinity 到达巷口。按 G 接到 Wells 与 Lake 路口。'
      : 'Trinity 冲过对面的窗户，落上上层平台，继续赶往 Wells 与 Lake 的出口。', actor, tick);
    return true;
  }
  openingRoofPursuitFrame(actor: AgentState, dt: number, tick: number): void {
    const state = this.state;
    if (dt <= 0 || state?.scene !== 'm1_roofs' || state.visiting || state.actor !== actor.id) return;
    const chase = state.openingRoof ??= { phase: 'running', lastTick: tick, attempts: 0, wideAlley: true };
    this.openingRoofFrames = chase;
    this.openingRoofPursuitStep(actor, chase, dt, tick);
  }
  private openingRoofTick(actor: AgentState, tick: number): void {
    const chase = this.state!.openingRoof ??= { phase: 'running', lastTick: tick, attempts: 0, wideAlley: true };
    const dt = this.openingRoofFrames === chase ? 0 : Math.min(.5, Math.max(0, tick - chase.lastTick) * .5);
    this.openingRoofFrames = undefined;
    chase.lastTick = tick;
    if (dt > 0) this.openingRoofPursuitStep(actor, chase, dt, tick);
  }
  private openingRoofPursuitStep(actor: AgentState, chase: OpeningRoofEncounter, dt: number, tick: number): void {
    if (chase.phase !== 'running') return;
    const state = this.state!;
    if (actor.position.y < FILM_SETS.film_hotel_roofs.center.y - 7) {
      chase.phase = 'failed'; delete state.started;
      state.lastText = 'Trinity 没能跨过楼间空隙。J 打开手记，从屋顶入口重试。'; return;
    }
    const brown = this.world.agents.get('agent_brown');
    if (!brown || brown.currentLocation !== this.scene!.set) return;
    const roof = FILM_SETS.film_hotel_roofs;
    const exit = actor.currentAction?.parameters.roofExit as OpeningRoofExit | undefined;
    const inside = exit?.stairwell && actor.position.z < roof.center.z + OPENING_ROOF_EXIT.paneZ - .15;
    if (inside && !chase.leap) {
      if (!brown.controller && brown.currentAction?.type !== 'idle') {
        brown.velocity = { x: 0, y: 0, z: 0 };
        brown.currentAction = { type: 'idle', parameters: { resolved: true, filmPursuit: true }, startedAt: tick, duration: 1, progress: 0 };
      }
      return;
    }
    const takeoff = OPENING_ESCAPE.roofGapNear + 2;
    const landing = OPENING_ESCAPE.roofGapFar - 1;
    const localZ = brown.position.z - roof.center.z;
    if (!chase.crossed && !chase.leap && localZ <= OPENING_ESCAPE.roofGapFar) chase.crossed = true;
    if (!chase.crossed && !chase.leap && localZ < takeoff && localZ > OPENING_ESCAPE.roofGapFar) {
      chase.leap = { elapsed: (takeoff - localZ) / (takeoff - landing) * OPENING_ESCAPE.pursuerLeapSeconds,
        fromX: brown.position.x - roof.center.x, toX: brown.position.x - roof.center.x };
    }
    if (!brown.controller) {
      if (!chase.crossed && !chase.leap && actor.position.z - roof.center.z < OPENING_ESCAPE.roofGapFar && localZ <= takeoff + .1) {
        chase.leap = { elapsed: 0, fromX: brown.position.x - roof.center.x,
          toX: Math.max(-roof.width / 2 + 4, Math.min(roof.width / 2 - 4, actor.position.x - roof.center.x)) };
      }
      if (chase.leap) {
        const leap = chase.leap;
        const duration = OPENING_ESCAPE.pursuerLeapSeconds + OPENING_ESCAPE.pursuerRollSeconds;
        leap.elapsed = Math.min(duration, leap.elapsed + dt);
        const pose = openingRoofLeapPose(leap), before = brown.position;
        brown.position = { x: roof.center.x + pose.x, y: roof.center.y + pose.y, z: roof.center.z + pose.z };
        brown.rotation = pose.yaw;
        brown.velocity = { x: (brown.position.x - before.x) / dt, y: (brown.position.y - before.y) / dt, z: (brown.position.z - before.z) / dt };
        brown.currentAction = { type: 'move_to', parameters: { resolved: true, filmPursuit: true,
          ...(pose.roll === undefined ? { openingRoofLeap: pose.flight } : { openingRoofRoll: pose.roll }) }, startedAt: tick, duration: 1, progress: 0 };
        if (pose.roll !== undefined) chase.crossed = true;
        if (leap.elapsed >= duration) delete chase.leap;
      } else {
        const dx = actor.position.x - brown.position.x;
        const dz = (chase.crossed ? actor.position.z : Math.max(actor.position.z, roof.center.z + takeoff)) - brown.position.z;
        const length = Math.hypot(dx, dz); const travel = Math.min(length, OPENING_ESCAPE.pursuerSpeed * dt);
        if (length > .01) {
          brown.position.x += dx / length * travel; brown.position.z += dz / length * travel;
          brown.rotation = Math.atan2(dx, dz);
        }
        brown.velocity = { x: dx / Math.max(length, .01) * travel / dt, y: 0, z: dz / Math.max(length, .01) * travel / dt };
        brown.currentAction = { type: travel > .01 ? 'move_to' : 'idle', parameters: { resolved: true, filmPursuit: true }, startedAt: tick, duration: 1, progress: 0 };
      }
    }
    this.openingHotel.roofPursuers(dt, tick);
    if (!inside && distance(actor.position, brown.position) < 2.7) {
      chase.phase = 'failed'; delete state.started;
      state.lastText = 'Brown 追上了 Trinity。J 打开手记，从屋顶入口重试。';
    }
  }
  openingPhoneFrame(actor: AgentState, dt: number, tick: number): boolean {
    const state = this.state, phone = state?.openingPhone;
    if (state?.scene !== 'm1_phone_escape' || state.visiting || state.actor !== actor.id || !phone) return false;
    if (dt > 0 && (phone.phase === 'running' || phone.phase === 'answering' || phone.phase === 'connected' || phone.phase === 'done' && !wellsAftermathReady(phone)
      || phone.phase === 'failed' && (phone.hit && (phone.remaining > 0 || phone.hit.elapsed < OPENING_PHONE.hitSeconds)
        || phone.impactElapsed !== undefined && phone.impactElapsed < OPENING_ESCAPE.truckImpactSeconds))) {
      const end = Math.max(phone.lastTick, tick) + Math.min(.1, dt) * 2;
      const elapsed = (end - phone.lastTick) * .5; phone.lastTick = end;
      this.openingPhoneStep(actor, elapsed, tick);
    }
    if (dt === 0 && phone.aftermath) this.wellsAftermathFrame(0);
    return this.openingPhonePose(actor) || phone.phase === 'done';
  }
  private openingPhonePose(actor: AgentState): boolean {
    const state = this.state, phone = state?.openingPhone;
    if (state?.scene !== 'm1_phone_escape' || state.visiting || state.actor !== actor.id || !(phone?.answer || phone?.hit)) return false;
    if (!phone.hit) { const contact = openingPhoneContact(phone); if (contact) phone.hit = contact; }
    const pose = phone.hit ? openingHitPose(phone.hit) : openingAnswerPose(phone.answer!);
    const floor = phone.hit && !phone.answer ? wellsSidewalkHeight(FILM_SETS.film_wells_phone.width, pose.x, pose.z, phone.curbside) : pose.y;
    actor.position = filmPosition(this.scene!.set, pose.x, pose.z); actor.position.y += Math.max(pose.y, floor); actor.rotation = pose.yaw;
    actor.velocity = 'velocity' in pose ? { ...pose.velocity, y: pose.y < floor ? 0 : pose.velocity.y } : { x: 0, y: 0, z: 0 }; actor.targetPosition = null;
    actor.currentAction = { type: 'idle', parameters: { resolved: true,
      ...(phone.answer ? { openingAnswer: { ...phone.answer, origin: { ...phone.answer.origin } } } : {}),
      ...(phone.hit ? { openingHit: { ...phone.hit, origin: { ...phone.hit.origin }, direction: { ...phone.hit.direction } } } : {}) }, startedAt: state.enteredAt, duration: 1e9, progress: 0 };
    return true;
  }
  private openingPhoneStep(actor: AgentState, dt: number, tick: number): void {
    if (dt <= 0) return;
    const state = this.state!, phone = state.openingPhone!;
    if (phone.phase === 'done') { this.wellsAftermathFrame(dt); return; }
    const before = openingTruckPose(phone), beforeTime = OPENING_ESCAPE.phoneSeconds - phone.remaining + (phone.impactElapsed ?? 0);
    const hit = phone.hit;
    let impactTime = dt;
    if (phone.phase === 'running' || phone.phase === 'answering' || phone.phase === 'failed' && hit && phone.remaining > 0) {
      const answer = phone.phase === 'answering' ? phone.answer : undefined;
      const elapsed = Math.min(dt, phone.remaining, answer ? Math.max(0, OPENING_PHONE.answerSeconds - answer.elapsed) : dt);
      impactTime -= elapsed;
      phone.remaining = Math.max(0, phone.remaining - elapsed);
      if (answer) answer.elapsed = Math.min(OPENING_PHONE.answerSeconds, answer.elapsed + elapsed);
      if (phone.remaining < 1e-9) {
        phone.remaining = 0; phone.phase = 'failed'; phone.impactElapsed = 0; phone.impactFrom = 0; delete state.started;
        if (!hit) state.lastText = '卡车已冲向电话亭，出口来不及接通。J 打开手记，从街口重试。';
      } else if (answer && answer.elapsed >= OPENING_PHONE.answerSeconds - 1e-9) {
        answer.elapsed = OPENING_PHONE.answerSeconds; phone.phase = 'connected'; phone.impactElapsed = 0; phone.impactFrom = phone.remaining;
        this.advance(wellsConnectionCaption(phone), actor, tick);
      }
    }
    if (impactTime > 1e-9) this.openingPhoneImpact(impactTime);
    const after = openingTruckPose(phone);
    if (hit) hit.elapsed = Math.min(OPENING_PHONE.hitSeconds, hit.elapsed + dt);
    if (!hit && !phone.answer && (phone.phase === 'running' || phone.phase === 'failed')) {
      const { center, width, depth } = FILM_SETS.film_wells_phone;
      const origin = { x: actor.position.x - center.x, y: actor.position.y - center.y, z: actor.position.z - center.z };
      const contact = wellsTruckContact(before, after, origin, actor.rotation, dt);
      if (contact) {
        contact.at += beforeTime;
        phone.hit = wellsHitRoute(contact, width, depth, phone.curbside);
        phone.phase = 'failed'; phone.impactElapsed ??= 0; phone.impactFrom ??= 0; delete state.started;
        state.lastText = 'Trinity 遭卡车撞击，无法接起电话。J 打开手记，从街口重试。';
      }
    }
    if (before.x !== after.x || before.z !== after.z || before.yaw !== after.yaw) this.restoreWellsSpace();
  }
  private openingPhoneImpact(dt: number): void {
    const state = this.state, phone = state?.openingPhone;
    if (!state || !phone || !(phone.phase === 'connected' || phone.phase === 'failed' && phone.impactElapsed !== undefined)) return;
    phone.impactElapsed = Math.min(OPENING_ESCAPE.truckImpactSeconds, (phone.impactElapsed ?? 0) + Math.max(0, dt));
    if (phone.phase === 'connected') state.lastText = wellsConnectionCaption(phone);
    if (phone.impactElapsed >= OPENING_ESCAPE.truckImpactSeconds) {
      if (phone.phase === 'connected') phone.phase = 'done';
      else if (!phone.hit || phone.answer) state.lastText = '卡车撞进电话亭，线路被切断。J 打开手记，从街口重试。';
    }
  }
  private wellsAftermathFrame(dt: number): void {
    const state = this.state!, phone = state.openingPhone!, roles = WELLS_AFTERMATH.roles;
    if (dt === 0 && !phone.aftermath || dt > 0 && wellsAftermathReady(phone)) return;
    if (roles.some(id => {
      const member = this.world.agents.get(id);
      return !member || member.controller || member.status !== 'alive';
    })) {
      if (dt > 0) state.lastText = '街口的特工暂时无法到场，当前进度已保存。';
      return;
    }
    const take = phone.aftermath ??= { elapsed: 0, cast: Object.fromEntries(roles.map(id => {
      const { position, rotation, velocity, currentLocation, isInMatrix, targetPosition, currentPath, currentAction } = this.world.agents.get(id)!;
      return [id, structuredClone({ position, rotation, velocity, currentLocation, isInMatrix, targetPosition, currentPath, currentAction })];
    })) as Record<typeof roles[number], WellsAgentPlacement> };
    take.elapsed = Math.min(WELLS_AFTERMATH.seconds, take.elapsed + dt);
    if (dt > 0) state.lastText = take.elapsed < WELLS_AFTERMATH.bootShot ? wellsConnectionCaption(phone) : wellsAftermathCaption(take.elapsed);
    for (const role of roles) {
      const member = this.world.agents.get(role)!;
      const gesture: WellsAftermathGesture = { elapsed: take.elapsed, role, ...(phone.curbside ? { curbside: true } : {}) };
      const saved = member.currentAction?.parameters.wellsAftermath as WellsAftermathGesture | undefined;
      if (dt === 0 && saved?.role === role && saved.elapsed === gesture.elapsed && saved.curbside === gesture.curbside) continue;
      const pose = wellsAftermathPose(gesture);
      member.position = filmPosition('film_wells_phone', pose.x, pose.z); member.position.y += pose.y;
      member.rotation = pose.yaw; member.currentLocation = 'film_wells_phone'; member.isInMatrix = true;
      member.targetPosition = null; member.currentPath = []; member.velocity = { x: 0, y: 0, z: 0 };
      member.currentAction = { type: 'idle', parameters: { resolved: true, wellsAftermath: gesture }, startedAt: state.enteredAt, duration: 1e9, progress: 0 };
    }
  }
  private clearWellsAftermath(): void {
    const take = this.state?.openingPhone?.aftermath;
    if (!take) return;
    for (const role of WELLS_AFTERMATH.roles) {
      const member = this.world.agents.get(role);
      if (member && !member.controller && member.currentAction?.parameters.wellsAftermath) Object.assign(member, take.cast[role]);
    }
  }
  private openingPhoneTick(actor: AgentState, tick: number): void {
    const state = this.state!;
    state.openingPhone ??= { phase: 'running', remaining: OPENING_ESCAPE.phoneSeconds, lastTick: tick, attempts: 0, curbside: true };
    const phone = state.openingPhone;
    const dt = Math.min(.5, Math.max(0, tick - phone.lastTick) * .5);
    phone.lastTick = Math.max(phone.lastTick, tick);
    this.openingPhoneStep(actor, dt, tick);
    this.openingPhonePose(actor);
  }
  private restoreWellsSpace(): void {
    const state = this.state, sandbox = this.sandbox();
    const phone = state?.scene === 'm1_phone_escape' && !state.visiting ? state.openingPhone : undefined;
    const index = sandbox.structures.findIndex(s => s.film?.scene === 'm1_phone_escape');
    if (index < 0 && !phone) return;
    const structures = sandbox.structures.filter(s => s.film?.scene !== 'm1_phone_escape');
    if (phone) structures.splice(index < 0 ? structures.length : index, 0, ...wellsStreetStructures(FILM_SETS.film_wells_phone.center, phone));
    sandbox.structures = structures;
  }
  private ensureMobil(tick: number): void {
    const state = this.state;
    if (!state || !['m3_mobil', 'm3_family', 'm3_trainman', 'm3_mobil_release'].includes(state.scene)) return;
    // A save from the original two-step station can continue at its recorded scene.
    state.mobil ??= { phase: state.scene === 'm3_mobil_release' || state.scene === 'm3_trainman' && state.step > 0 ? 'approaching' : 'waiting', elapsed: 0, lastTick: tick, loops: 0 };
    if (state.scene === 'm3_trainman' && state.step === 0) state.mobil.luggage ??= { phase: 'ready', elapsed: 0 };
  }
  private sealHelElevator(): void {
    const id = 'film:hel:elevator-door'; const state = this.state;
    if (state?.scene !== 'm3_hel_entry' || state.visiting || state.step > 0 || state.helElevator?.phase === 'open') {
      this.sandbox().structures = this.sandbox().structures.filter(s => s.id !== id); return;
    }
    if (!this.sandbox().structures.some(s => s.id === id)) this.sandbox().structures.push({ id, kind: 'barricade', owner: 'matrix',
      position: filmPosition('film_club_hel', 0, HEL_ELEVATOR.doorZ), matrix: true, health: 999,
      film: { scene: 'm3_hel_entry', width: HEL_ELEVATOR.doorWidth, depth: .4, height: HEL_ELEVATOR.doorHeight + HEL_ELEVATOR.upper } });
  }
  helElevatorFrame(actor: AgentState, dt: number, tick: number): boolean {
    const state = this.state;
    if (state?.scene !== 'm3_hel_entry' || state.visiting || state.step > 0 || actor.id !== state.actor || actor.currentLocation !== 'film_club_hel') return false;
    state.helElevator ??= { phase: 'ready', elapsed: 0, lastTick: tick };
    const lift = state.helElevator;
    if (!lift.physical && lift.phase === 'descending') return true; // Keep a pre-upgrade ride at its existing level.
    if (!lift.physical && lift.phase === 'ready') {
      lift.physical = true; actor.position.y = FILM_SETS.film_club_hel.center.y + HEL_ELEVATOR.upper;
      state.checkpoint = { ...actor.position };
    }
    if (dt > 0) this.helElevatorFrames = true;
    lift.paused = ['morpheus', 'seraph'].map(id => this.world.agents.get(id)).find(member => member?.controller)?.name;
    lift.unavailable = ['morpheus', 'seraph'].map(id => this.world.agents.get(id)).find(member => !member || member.status !== 'alive')?.name;
    const locked = lift.phase === 'descending' || lift.phase === 'opening';
    if (lift.paused || lift.unavailable) { state.lastText = helElevatorText(lift); return locked; }
    const delta = actor.controller && actor.status === 'alive' ? Math.max(0, dt) : 0;
    if (lift.phase === 'descending') {
      lift.elapsed = Math.min(HEL_ELEVATOR.seconds, lift.elapsed + delta);
      if (lift.elapsed >= HEL_ELEVATOR.seconds) lift.phase = 'arrived';
    } else if (lift.phase === 'opening') {
      lift.gateElapsed = Math.min(HEL_ELEVATOR.opening, (lift.gateElapsed ?? 0) + delta);
      if (lift.gateElapsed >= HEL_ELEVATOR.opening) lift.phase = 'open';
    }
    const floor = helElevatorFloor(lift), center = FILM_SETS.film_club_hel.center;
    for (const id of ['trinity', 'morpheus', 'seraph'] as const) {
      const member = this.world.agents.get(id)!;
      if (member.status !== 'alive' || member.controller && member !== actor) continue;
      member.currentLocation = 'film_club_hel'; member.isInMatrix = true;
      if (id === 'trinity') {
        if (lift.phase === 'descending') {
          const root = helElevatorTrinityRoot(lift);
          member.position = filmPosition('film_club_hel', root.x, root.z); member.rotation = root.yaw;
        } else if (lift.phase === 'opening') {
          const root = helElevatorTrinityRoot(lift);
          member.position = filmPosition('film_club_hel', root.x, root.z); member.rotation = root.yaw;
        }
        if (locked) { member.position.y = center.y + floor; state.checkpoint = { ...member.position }; }
      } else {
        const p = HEL_ELEVATOR.passengers[id]; member.position = filmPosition('film_club_hel', p.x, p.z); member.position.y += floor;
        member.rotation = id === 'seraph' && lift.phase === 'descending' ? -Math.PI * .8 : Math.PI;
      }
      if (locked || member !== actor) {
        member.velocity = { x: 0, y: 0, z: 0 };
        member.currentAction = { type: 'idle', parameters: { player: member === actor, resolved: true,
          helElevator: { role: id, phase: lift.phase, elapsed: lift.elapsed, gateElapsed: lift.gateElapsed ?? 0 } },
          startedAt: state.enteredAt, duration: 1e9, progress: 0 };
      } else if (member.currentAction?.parameters.helElevator) member.currentAction = null;
    }
    this.sealHelElevator(); state.lastText = helElevatorText(lift);
    if (lift.phase === 'open') {
      actor.currentAction = null;
      this.advance('Trinity 亲自拉开铁门。三人走到衣帽间，发现守卫比预计的更多。', actor, tick);
      for (const id of ['morpheus', 'seraph']) {
        const member = this.world.agents.get(id)!; if (member.currentAction?.parameters.helElevator) member.currentAction = null;
      }
    }
    return lift.phase === 'descending' || lift.phase === 'opening';
  }
  private helElevatorTick(actor: AgentState, tick: number): void {
    const state = this.state!;
    if (!state.helElevator) { state.helElevator = { phase: state.step ? 'open' : 'ready', elapsed: 0, lastTick: tick }; delete state.started; }
    const lift = state.helElevator;
    if (!lift.physical && lift.phase === 'descending') {
      lift.elapsed = Math.min(4.2, lift.elapsed + Math.max(0, tick - lift.lastTick) * .5);
      actor.velocity = { x: 0, y: 0, z: 0 };
      actor.currentAction = { type: 'idle', parameters: { player: true, resolved: true, helElevator: lift.elapsed / HEL_ELEVATOR.seconds },
        startedAt: tick, duration: 1, progress: lift.elapsed / HEL_ELEVATOR.seconds };
      state.checkpoint = { ...actor.position };
      if (lift.elapsed >= 4.2) {
        lift.phase = 'open'; actor.currentAction = null;
        this.sealHelElevator();
        this.advance('铁笼到达 Club Hel。前门滑开，衣帽间的守卫拦住去路。', actor, tick);
      }
    } else {
      const framed = this.helElevatorFrames;
      this.helElevatorFrame(actor, framed ? 0 : Math.max(0, tick - lift.lastTick) * .5, tick);
      this.helElevatorFrames = framed;
    }
    lift.lastTick = tick;
  }
  private ensureHelDanceDoor(tick: number): void {
    const state = this.state;
    if (state?.scene !== 'm3_hel_entry' || state.helDanceDoor) return;
    // Saves from before the door objective were already walking into the dance floor.
    const pastWeaponCheck = state.step >= 3;
    if (pastWeaponCheck) state.step++;
    state.helDanceDoor = { phase: pastWeaponCheck ? 'open' : 'sealed', elapsed: pastWeaponCheck ? HEL_DANCE_DOOR.seconds : 0, lastTick: tick };
  }
  private sealHelDanceDoor(): void {
    const id = 'film:hel:dance-door'; const state = this.state;
    if (state?.scene !== 'm3_hel_entry' || state.visiting || state.step > 3 || state.helDanceDoor?.phase === 'open') {
      this.sandbox().structures = this.sandbox().structures.filter(s => s.id !== id); return;
    }
    if (!this.sandbox().structures.some(s => s.id === id)) this.sandbox().structures.push({ id, kind: 'barricade', owner: 'matrix',
      position: filmPosition('film_club_hel', 0, HEL_DANCE_DOOR.z), matrix: true, health: 999,
      film: { scene: 'm3_hel_entry', width: HEL_DANCE_DOOR.width, depth: .5, height: HEL_DANCE_DOOR.height } });
  }
  helDanceDoorFrame(actor: AgentState, dt: number, tick: number): boolean {
    const state = this.state, door = state?.helDanceDoor;
    if (state?.scene !== 'm3_hel_entry' || state.visiting || state.step !== 3 || actor.id !== state.actor
      || actor.currentLocation !== 'film_club_hel' || !door?.physical || door.phase !== 'opening') return false;
    if (actor.status !== 'alive') return true;
    const delta = actor.controller ? Math.max(0, dt) : 0;
    if (delta > 0) this.helDanceDoorFrames = true;
    const before = { ...actor.position }, duration = helDanceDoorDuration(door);
    door.elapsed = Math.min(duration, door.elapsed + delta);
    const root = helDanceDoorRoot(door), center = FILM_SETS.film_club_hel.center;
    actor.position = { x: center.x + root.x, y: center.y, z: center.z + root.z }; actor.rotation = root.yaw;
    actor.velocity = { x: delta ? (actor.position.x - before.x) / delta : 0, y: 0, z: delta ? (actor.position.z - before.z) / delta : 0 };
    actor.currentAction = { type: 'idle', parameters: { player: true, resolved: true,
      helDoorPush: { ...door }, helDanceDoor: door.elapsed / duration }, startedAt: state.enteredAt, duration, progress: door.elapsed / duration };
    state.checkpoint = { ...actor.position }; state.lastText = helDanceDoorText(door); this.sealHelDanceDoor();
    if (door.elapsed >= duration) {
      door.phase = 'open'; actor.currentAction = null;
      this.advance('重门向内打开。舞曲盖过身后的枪声，穿过人群去见 Merovingian。', actor, tick);
      this.sealHelDanceDoor();
    }
    return door.phase === 'opening';
  }
  private helDanceDoorTick(actor: AgentState, tick: number): void {
    const state = this.state!; const door = state.helDanceDoor;
    if (!door) return;
    if (door.physical) {
      const framed = this.helDanceDoorFrames;
      this.helDanceDoorFrame(actor, framed ? 0 : Math.max(0, tick - door.lastTick) * .5, tick);
      this.helDanceDoorFrames = framed;
    } else if (door.phase === 'opening') {
      door.elapsed = Math.min(HEL_DANCE_DOOR.seconds, door.elapsed + Math.max(0, tick - door.lastTick) * .5);
      actor.velocity = { x: 0, y: 0, z: 0 }; actor.rotation = Math.PI;
      actor.currentAction = { type: 'idle', parameters: { player: true, resolved: true, helDanceDoor: door.elapsed / HEL_DANCE_DOOR.seconds },
        startedAt: tick, duration: 1, progress: door.elapsed / HEL_DANCE_DOOR.seconds };
      state.checkpoint = { ...actor.position };
      if (door.elapsed >= HEL_DANCE_DOOR.seconds) {
        door.phase = 'open'; actor.currentAction = null;
        this.advance('重门向内打开。舞曲盖过身后的枪声，穿过人群去见 Merovingian。', actor, tick);
      }
    }
    door.lastTick = tick;
  }
  private helDanceAlliesTick(actor: AgentState, tick: number): void {
    const state = this.state!; const door = state.helDanceDoor;
    if (!door || state.step < 2) return;
    const dt = Math.min(.5, Math.max(0, tick - (door.allyTick ?? tick - 1)) * .5);
    door.allyTick = tick;
    for (const [index, id] of (['morpheus', 'seraph'] as const).entries()) {
      const ally = this.world.agents.get(id);
      if (!ally || ally.controller || ally.status !== 'alive' || ally.currentLocation !== 'film_club_hel') continue;
      const side = index ? 1 : -1;
      const target = state.step === 2 ? filmPosition(this.scene!.set, side * 5, 7)
        : state.step === 3 ? filmPosition(this.scene!.set, side * 2.5, 5.5)
          : { ...actor.position, x: actor.position.x + side * 2.5, z: actor.position.z + 3.2 };
      const dx = target.x - ally.position.x; const dz = target.z - ally.position.z;
      const length = Math.hypot(dx, dz); const travel = Math.min(length, dt * 5.5);
      if (length > .01 && dt > 0) {
        ally.position.x += dx / length * travel; ally.position.z += dz / length * travel;
        ally.rotation = Math.atan2(dx, dz);
      }
      ally.position.y = groundHeight(ally.position, true);
      ally.velocity = { x: dt ? dx / Math.max(length, .01) * travel / dt : 0, y: 0, z: dt ? dz / Math.max(length, .01) * travel / dt : 0 };
      ally.currentAction = { type: travel > .01 ? 'move_to' : 'idle', parameters: { resolved: true, armed: true, weaponStyle: 'hel_pistol' },
        startedAt: tick, duration: 1, progress: 0 };
    }
  }
  private ensureHelBargain(tick: number): void {
    const state = this.state;
    if (state?.scene !== 'm3_hel_bargain' || state.helBargain) return;
    // Saves made before the playable standoff used three objectives. Keep their
    // decision, then resume at the corresponding new checkpoint.
    const oldStep = state.step;
    state.step = oldStep === 1 ? 2 : oldStep === 2 ? 3 : oldStep >= 3 ? this.scene!.steps.length : 0;
    const answer = state.reflections['m3_hel_bargain:1'];
    if (answer) state.reflections['m3_hel_bargain:2'] = answer;
    state.helBargain = { phase: oldStep === 0 ? 'armed' : oldStep === 1 ? 'offered' : oldStep === 2 ? 'ready' : 'released',
      elapsed: 0, lastTick: tick, attempts: 0 };
    delete state.started;
  }
  restoreHelBargain(tick: number): void {
    this.ensureHelBargain(tick);
    if (this.state?.scene === 'm3_hel_bargain' && !this.state.visiting) {
      const actor = this.world.agents.get(this.state.actor)!;
      this.helDisarmFrame(actor, 0, tick); this.helBargainFrame(actor, tick);
    }
  }
  private helBargainOccupied(): boolean {
    return ['morpheus', 'seraph', 'merovingian', 'persephone', 'trainman'].some(id => Boolean(this.world.agents.get(id)?.controller));
  }
  helDisarmFrame(actor: AgentState, dt: number, tick: number): boolean {
    const state = this.state, bargain = state?.helBargain, disarm = bargain?.disarm;
    if (state?.scene !== 'm3_hel_bargain' || state.visiting || actor.id !== state.actor || bargain?.phase !== 'disarming' || !disarm) return false;
    const available = actor.status === 'alive' && HEL_TRIO.every(id => {
      const member = this.world.agents.get(id);
      return member?.status === 'alive' && member.currentLocation === this.scene!.set && (id === actor.id || !member.controller);
    }) && !this.helBargainOccupied();
    const delta = actor.controller && available ? Math.max(0, dt) : 0;
    if (delta > 0) this.helDisarmFrames = true;
    disarm.elapsed = Math.min(HEL_DISARM.seconds, disarm.elapsed + delta);
    if (available) for (const role of HEL_TRIO) {
      const member = this.world.agents.get(role)!, start = disarm.starts[role], center = FILM_SETS.film_club_hel.center;
      member.position = { x: center.x + start.x, y: center.y + start.y, z: center.z + start.z }; member.rotation = start.yaw;
      member.velocity = { x: 0, y: 0, z: 0 };
    }
    state.lastText = available ? helDisarmText(disarm.elapsed) : '同伴的信号暂不可用，缴枪停在当前动作。';
    state.checkpoint = { ...actor.position }; this.helBargainFrame(actor, tick);
    if (disarm.elapsed >= HEL_DISARM.seconds) {
      bargain.phase = 'disarmed';
      this.advance('三人慢慢放低枪口，松手让武器落地。周围的人收走枪，Merovingian 让他们靠近高台。', actor, tick);
      this.helBargainFrame(actor, tick);
    }
    return bargain.phase === 'disarming';
  }
  private helBargainTick(actor: AgentState, tick: number): void {
    this.ensureHelBargain(tick);
    const state = this.state!; const bargain = state.helBargain!;
    if (this.helBargainOccupied()) { bargain.lastTick = tick; this.helBargainFrame(actor, tick); return; }
    const delta = Math.max(0, tick - bargain.lastTick) * .5;
    bargain.lastTick = tick;
    if (bargain.phase === 'disarming') {
      const framed = this.helDisarmFrames; this.helDisarmFrame(actor, framed ? 0 : delta, tick); this.helDisarmFrames = framed; return;
    }
    if (bargain.breakout && ['airborne', 'catching'].includes(bargain.phase)) {
      const framed = this.helBreakoutFrames;
      this.helBreakoutFrame(actor, framed ? 0 : delta, tick); this.helBreakoutFrames = framed; return;
    }
    if (bargain.phase === 'windup' && (bargain.elapsed += delta) >= .7) {
      bargain.phase = 'evade'; bargain.elapsed = 0;
      state.lastText = '前排守卫向 Trinity 挥拳。现在按 X 闪避，再面朝高台反击。';
    } else if (['evade', 'counter', 'airborne'].includes(bargain.phase)) {
      bargain.elapsed += delta;
      if (bargain.elapsed >= (bargain.phase === 'evade' ? 3 : bargain.phase === 'counter' ? 2.4 : 2.8)) {
        bargain.phase = 'failed'; bargain.elapsed = 0; actor.currentAction = null;
        state.lastText = '包围圈重新合拢，枪落在舞池。J 打开手记，从突围前的检查点重试。';
      }
    }
    this.helBargainFrame(actor, tick);
  }
  helBreakoutFrame(actor: AgentState, dt: number, tick: number): boolean {
    const state = this.state, bargain = state?.helBargain, breakout = bargain?.breakout;
    if (state?.scene !== 'm3_hel_bargain' || state.visiting || actor.id !== state.actor || !breakout
      || !['airborne', 'catching'].includes(bargain!.phase)) return false;
    const available = actor.status === 'alive' && HEL_TRIO.every(id => {
      const member = this.world.agents.get(id);
      return member?.status === 'alive' && member.currentLocation === this.scene!.set && (id === actor.id || !member.controller);
    }) && !this.helBargainOccupied();
    const delta = actor.controller && available ? Math.max(0, dt) : 0;
    if (delta > 0) this.helBreakoutFrames = true;
    bargain!.elapsed += delta;
    const center = FILM_SETS.film_club_hel.center;
    if (available && bargain!.phase === 'catching' && breakout.catchRoot) {
      const at = breakout.catchRoot;
      actor.position = { x: center.x + at.x, y: center.y + at.y, z: center.z + at.z }; actor.rotation = at.yaw;
      actor.velocity = { x: 0, y: 0, z: 0 };
    }
    if (!available) state.lastText = '同伴的信号暂不可用，踢枪与接枪停在当前动作。';
    if (bargain!.phase === 'catching' && bargain!.elapsed >= HEL_BREAKOUT.catch) {
      bargain!.phase = 'gunpoint'; bargain!.elapsed = 0;
      this.advance('Trinity 抓住枪柄，收拢手指，转向 Merovingian。亲自走近高台提出要求。', actor, tick);
    } else if (bargain!.phase === 'airborne' && bargain!.elapsed >= HEL_BREAKOUT.kick + HEL_BREAKOUT.flight) {
      bargain!.phase = 'failed'; bargain!.elapsed = 0; actor.currentAction = null;
      state.lastText = '没有及时接住枪，包围圈重新合拢。J 打开手记，从突围前重试。';
    }
    state.checkpoint = { ...actor.position }; this.helBargainFrame(actor, tick);
    return !available || bargain!.phase === 'catching' || bargain!.phase === 'airborne' && bargain!.elapsed < HEL_BREAKOUT.recover;
  }
  helBargainFrame(actor: AgentState, tick: number): void {
    const state = this.state;
    if (state?.scene !== 'm3_hel_bargain' || state.visiting || !this.controls(actor) || actor.status !== 'alive' || !state.helBargain) return;
    const bargain = state.helBargain;
    for (const id of [...HEL_TRIO, 'merovingian', 'persephone', 'trainman']) {
      const member = this.world.agents.get(id);
      if (member?.status === 'alive' && member.currentLocation === this.scene!.set && (id === actor.id || !member.controller)) member.position.y = groundHeight(member.position, true);
    }
    if (bargain.phase === 'disarming' && bargain.disarm) {
      for (const role of HEL_TRIO) {
        const member = this.world.agents.get(role)!;
        if (member.status !== 'alive' || member.currentLocation !== this.scene!.set || role !== actor.id && member.controller) continue;
        member.currentAction = { type: 'idle', parameters: { resolved: true, player: role === actor.id,
          armed: bargain.disarm.elapsed < HEL_DISARM.release, weaponStyle: 'hel_pistol', helDisarm: { ...bargain.disarm, role } },
          startedAt: state.enteredAt, duration: HEL_DISARM.seconds, progress: bargain.disarm.elapsed / HEL_DISARM.seconds };
      }
      return;
    }
    if (bargain.breakout && ['airborne', 'catching'].includes(bargain.phase)) {
      for (const role of ['trinity', 'seraph'] as const) {
        const member = this.world.agents.get(role)!;
        if (member.status !== 'alive' || member.currentLocation !== this.scene!.set || role !== actor.id && member.controller) continue;
        member.currentAction = { type: 'idle', parameters: { resolved: true, player: role === actor.id,
          armed: role === 'trinity' && bargain.phase === 'catching', weaponStyle: 'hel_pistol',
          helBreakout: { role, phase: bargain.phase, elapsed: bargain.elapsed, breakout: bargain.breakout } },
          startedAt: state.enteredAt, duration: HEL_BREAKOUT.kick + HEL_BREAKOUT.flight, progress: 0 };
      }
      return;
    }
    for (const role of ['trinity', 'seraph']) {
      const member = this.world.agents.get(role);
      if (member?.status === 'alive' && !member.controller && member.currentAction?.parameters.helBreakout) member.currentAction = null;
    }
    if (bargain.phase === 'gunpoint') actor.currentAction = { type: 'idle',
      parameters: { player: true, resolved: true, armed: true, weaponStyle: 'hel_pistol' }, startedAt: tick, duration: 1, progress: 0 };
    else if (bargain.phase === 'armed') actor.currentAction = { type: 'idle',
      parameters: { player: true, resolved: true, armed: true, weaponStyle: 'hel_pistol' }, startedAt: tick, duration: 1, progress: 0 };
    else if (actor.currentAction?.parameters.weaponStyle === 'hel_pistol') actor.currentAction = null;
    for (const id of ['morpheus', 'seraph']) {
      const companion = this.world.agents.get(id);
      if (!companion || companion.status !== 'alive' || companion.controller || companion.currentLocation !== this.scene!.set) continue;
      if (bargain.phase === 'armed') companion.currentAction = { type: 'idle',
        parameters: { resolved: true, armed: true, weaponStyle: 'hel_pistol' }, startedAt: tick, duration: 1, progress: 0 };
      else if (companion.currentAction?.parameters.weaponStyle === 'hel_pistol') companion.currentAction = null;
    }
  }
  helBargainDodge(agent: AgentState, tick: number): string | undefined {
    const state = this.state;
    if (state?.scene !== 'm3_hel_bargain' || !this.controls(agent) || state.step !== 3) return undefined;
    this.ensureHelBargain(tick);
    const bargain = state.helBargain!;
    if (this.helBargainOccupied()) return '对峙中的角色由另一位玩家控制，动作窗口已暂停。';
    if (bargain.phase !== 'evade') return bargain.phase === 'failed' ? '包围圈已合拢。J 打开手记重试。' : '等守卫真正挥拳时再按 X。';
    if (!this.near(agent, this.step!)) return '回到舞池中央，才能避开贴身的守卫。';
    bargain.phase = 'counter'; bargain.elapsed = 0; bargain.lastTick = tick;
    agent.currentAction = { type: 'defend', parameters: { player: true, resolved: true }, startedAt: tick, duration: .7, progress: 0 };
    state.lastText = 'Trinity 侧身躲过挥拳。趁守卫失去平衡，面朝高台按 F 反击。';
    return state.lastText;
  }
  helBargainStrike(agent: AgentState, tick: number): string | undefined {
    const state = this.state;
    if (state?.scene !== 'm3_hel_bargain' || !this.controls(agent) || state.step !== 3) return undefined;
    this.ensureHelBargain(tick);
    const bargain = state.helBargain!;
    if (this.helBargainOccupied()) return '对峙中的角色由另一位玩家控制，动作窗口已暂停。';
    if (bargain.phase !== 'counter') return bargain.phase === 'failed' ? '突围失败。J 打开手记重试。' : '先等守卫出拳，用 X 闪避后再按 F。';
    if (HEL_TRIO.some(id => this.world.agents.get(id)?.status !== 'alive' || this.world.agents.get(id)?.currentLocation !== this.scene!.set)) return '等待同伴在场，再一起突破人墙。';
    if (!this.near(agent, this.step!)) return '守卫还在舞池中央，靠近后再反击。';
    const vip = filmPosition(this.scene!.set, 0, -35);
    const dx = vip.x - agent.position.x; const dz = vip.z - agent.position.z;
    if ((Math.sin(agent.rotation) * dx + Math.cos(agent.rotation) * dz) / Math.hypot(dx, dz) < .55) return '转身面朝 VIP 高台，再用 F 打开缺口。';
    bargain.phase = 'airborne'; bargain.elapsed = 0; bargain.lastTick = tick;
    const center = FILM_SETS.film_club_hel.center;
    const starts = Object.fromEntries(HEL_TRIO.map(id => {
      const member = this.world.agents.get(id)!; member.position.y = groundHeight(member.position, true);
      return [id, { x: member.position.x - center.x, y: member.position.y - center.y, z: member.position.z - center.z, yaw: member.rotation }];
    })) as HelDisarm['starts'];
    bargain.breakout = { starts, guard: bargain.rush ?? starts.trinity, source: helDisarmGun(bargain.disarm ?? { starts, elapsed: HEL_DISARM.seconds }, 'seraph') };
    this.helBreakoutFrames = false;
    this.advance('Trinity 打开缺口；Seraph 抬腿踢向持枪者。看清枪的弧线，到手边时按 G 接住。', agent, tick);
    this.helBargainFrame(agent, tick);
    return state.lastText;
  }
  private helBargainAct(agent: AgentState, tick: number): string {
    const state = this.state!; const bargain = state.helBargain!; const step = this.step!;
    if (bargain.phase === 'failed') return '突围失败。J 打开手记，选择从当前检查点重试。';
    if (bargain.phase === 'disarming' || bargain.phase === 'catching') return state.lastText;
    if (state.step === 3 && bargain.phase !== 'ready') return bargain.phase === 'windup' || bargain.phase === 'evade'
      ? '守卫正在出拳，按 X 闪避。' : '闪避之后面朝高台，按 F 反击。';
    if (!this.near(agent, step)) return '靠近舞池里的当前目标（4 米内）再按 G。';
    if (state.step === 0) {
      if (this.helBargainOccupied() || HEL_TRIO.some(id => {
        const member = this.world.agents.get(id); return member?.status !== 'alive' || member.currentLocation !== this.scene!.set;
      })) return '等待同伴在场且空闲，再一起放下武器。';
      const center = FILM_SETS.film_club_hel.center;
      bargain.disarm = { elapsed: 0, starts: Object.fromEntries(HEL_TRIO.map(id => {
        const member = this.world.agents.get(id)!; member.position.y = groundHeight(member.position, true);
        return [id, { x: member.position.x - center.x, y: member.position.y - center.y, z: member.position.z - center.z, yaw: member.rotation }];
      })) as HelDisarm['starts'] };
      bargain.phase = 'disarming'; bargain.lastTick = tick; this.helDisarmFrames = false; this.helDisarmFrame(agent, 0, tick);
    } else if (state.step === 1) {
      bargain.phase = 'offered'; this.advance('Merovingian 要先知的双眼，才肯让 Trainman 带回 Neo。', agent, tick);
    } else if (state.step === 3) {
      if (this.helBargainOccupied()) return '对峙中的角色由另一位玩家控制，突围暂时停在检查点。';
      bargain.phase = 'windup'; bargain.elapsed = 0; bargain.lastTick = tick;
      const center = FILM_SETS.film_club_hel.center;
      bargain.rush = { x: agent.position.x - center.x, y: agent.position.y - center.y, z: agent.position.z - center.z, yaw: agent.rotation };
      state.lastText = 'Trinity 拒绝交易，向前冲入人群。前排守卫开始起手；等拳锋逼近再闪避。';
    } else if (state.step === 4) {
      if (bargain.phase !== 'airborne') return '枪还没被踢起。';
      if (bargain.breakout) {
        if (this.helBargainOccupied() || HEL_TRIO.some(id => this.world.agents.get(id)?.status !== 'alive')) return '同伴的信号暂不可用，接枪停在当前动作。';
        const gun = helBreakoutGun(bargain.breakout, bargain.elapsed), center = FILM_SETS.film_club_hel.center;
        const point = { x: agent.position.x - center.x - .5 * Math.cos(agent.rotation) + 1.05 * Math.sin(agent.rotation),
          y: agent.position.y - center.y + 3.6, z: agent.position.z - center.z + .5 * Math.sin(agent.rotation) + 1.05 * Math.cos(agent.rotation) };
        if (bargain.elapsed < HEL_BREAKOUT.kick || Math.hypot(point.x - gun.x, point.y - gun.y, point.z - gun.z) > .9)
          return '枪还没有飞到手边。面朝枪的弧线，靠近后再按 G。';
        bargain.breakout.caught = gun;
        bargain.breakout.catchRoot = { x: agent.position.x - center.x, y: agent.position.y - center.y, z: agent.position.z - center.z, yaw: agent.rotation };
        bargain.phase = 'catching'; bargain.elapsed = 0; bargain.lastTick = tick;
        state.lastText = 'Trinity 伸手接住枪柄，正把枪收回瞄准位置。'; this.helBargainFrame(agent, tick); return state.lastText;
      }
      const flight = Math.min(1, bargain.elapsed / 2.8);
      const gun = filmPosition(this.scene!.set, 3.2 * (1 - flight), -27 - 4 * flight);
      if (Math.hypot(agent.position.x - gun.x, agent.position.z - gun.z) > 2.2) return '枪还没有飞到手边。盯住空中的轨迹，再按 G 接住。';
      bargain.phase = 'gunpoint'; bargain.elapsed = 0; bargain.lastTick = tick;
      this.advance('Trinity 在人群上方接住 Seraph 踢来的枪，转向高台。', agent, tick);
    } else if (state.step === 5) {
      if (bargain.phase !== 'gunpoint') return '先接住枪。';
      const vip = filmPosition(this.scene!.set, 0, -35);
      const dx = vip.x - agent.position.x; const dz = vip.z - agent.position.z;
      if ((Math.sin(agent.rotation) * dx + Math.cos(agent.rotation) * dz) / Math.hypot(dx, dz) < .7) return '面朝 Merovingian，再举枪提出要求。';
      if (this.helBargainOccupied()) return '对峙中的角色由另一位玩家控制，营救决定停在当前检查点。';
      bargain.phase = 'released';
      this.advance('Trinity 把枪抵住 Merovingian。Persephone 看出她不会退让；Merovingian 让 Trainman 带回 Neo。', agent, tick);
    }
    return state.lastText;
  }
  private mobilPassengers(progress: number, tick: number, dt = 0): void {
    const encounter = this.state!.mobil!;
    encounter.boarding = Math.max(encounter.boarding ?? 0, Math.min(1, progress));
    const boarding = encounter.boarding;
    for (let index = 0; index < MOBIL_FAMILY.length; index++) {
      const passenger = this.world.agents.get(MOBIL_FAMILY[index].id);
      if (!passenger || passenger.controller || passenger.status !== 'alive') continue;
      const luggage = encounter.luggage;
      const parent = index === 0 && luggage && ['retrieving', 'returned'].includes(luggage.phase);
      const pose = parent ? { ...mobilLuggageParent(luggage!), seated: 0 }
        : mobilPassengerPose(index, index === 0 && luggage ? Math.min(.58, boarding) : boarding);
      if (index === 0 && luggage && !parent) {
        const start = MOBIL_FAMILY[0], p = Math.min(1, boarding / .58);
        pose.x = start.x + (6.1 - start.x) * p; pose.z = start.z + (-16.7 - start.z) * p;
        pose.yaw = p > 0 && p < 1 ? Math.atan2(6.1 - start.x, -16.7 - start.z) : Math.PI / 2;
        pose.moving = p > 0 && p < 1;
      }
      const previous = passenger.position;
      passenger.position = filmPosition(this.scene!.set, pose.x, pose.z);
      passenger.rotation = pose.yaw;
      passenger.velocity = { x: dt > 0 ? (passenger.position.x - previous.x) / dt : 0, y: 0, z: dt > 0 ? (passenger.position.z - previous.z) / dt : 0 };
      passenger.currentAction = { type: pose.moving ? 'move_to' : 'idle',
        parameters: { resolved: true, mobilBoarding: boarding, mobilSeat: passenger.id === 'kamala' ? pose.seated : undefined,
          mobilLuggage: parent ? { role: 'rama_kandra', luggage } : undefined,
          seated: passenger.id === 'kamala' && pose.seated > .5 }, startedAt: tick, duration: 1, progress: boarding };
    }
  }
  pauseMobilPassengers(actor: AgentState): void {
    if (this.state?.scene !== 'm3_trainman' || this.state.visiting || !this.controls(actor)) return;
    for (const { id } of MOBIL_FAMILY) {
      const passenger = this.world.agents.get(id);
      if (passenger?.status === 'alive' && !passenger.controller && passenger.currentAction?.parameters.mobilBoarding !== undefined)
        passenger.velocity = { x: 0, y: 0, z: 0 };
    }
  }
  private mobilCastBlocked(): boolean {
    const state = this.state;
    if (!state || state.visiting || state.scene === 'm3_trainman' && state.mobil?.phase === 'gone') return false;
    const roles = state.scene === 'm3_mobil' ? ['sati'] : state.scene === 'm3_family' ? ['rama_kandra', 'kamala', 'sati']
      : state.scene === 'm3_trainman' ? ['trainman', 'rama_kandra', 'kamala', 'sati'] : state.scene === 'm3_mobil_release' ? ['trainman', 'trinity'] : [];
    const unavailable = roles.find(id => this.world.agents.get(id)?.status !== 'alive' || this.world.agents.get(id)!.health <= 0);
    if (unavailable) { state.lastText = `${this.world.agents.get(unavailable)?.name ?? unavailable} 无法参与这段车站事件；当前检查点保持，不能自动改写角色的命运。`; return true; }
    const occupied = roles.find(id => this.world.agents.get(id)?.controller);
    if (occupied) { state.lastText = '车站中的角色由其他玩家控制，当前列车与登车动作已暂停。'; return true; }
    return false;
  }
  private mobilFamilyFrame(agent: AgentState, dt: number, tick: number): boolean {
    const state = this.state!; this.ensureMobil(tick);
    const family = state.mobil!.family ??= { phase: state.step >= 2 ? 'done' : state.reflections['m3_family:1'] ? 'reflection' : 'questions',
      answered: state.step >= 2 || state.reflections['m3_family:1'] ? MOBIL_FAMILY_QUESTIONS.map(item => item.id) : [], elapsed: 0 };
    const unavailable = MOBIL_FAMILY.find(spot => this.world.agents.get(spot.id)?.status !== 'alive');
    const occupied = MOBIL_FAMILY.find(spot => this.world.agents.get(spot.id)?.controller);
    family.unavailable = unavailable ? this.world.agents.get(unavailable.id)?.name ?? unavailable.id : undefined;
    family.paused = occupied ? this.world.agents.get(occupied.id)!.name : undefined;
    if (family.phase === 'hearing' && !family.paused && !family.unavailable && agent.controller && agent.status === 'alive') {
      family.elapsed = Math.min(mobilFamilyDuration(family), family.elapsed + Math.max(0, Math.min(.1, dt)));
      if (family.elapsed >= mobilFamilyDuration(family)) {
        if (family.selected && !family.answered.includes(family.selected)) family.answered.push(family.selected);
        delete family.selected; family.elapsed = 0;
        family.phase = family.answered.length === MOBIL_FAMILY_QUESTIONS.length ? 'reflection' : 'questions';
      }
    }
    if (state.step >= 2) family.phase = 'done';
    const line = mobilFamilyLine(family), speaker = line?.speaker ?? 'neo';
    const speakerAgent = this.world.agents.get(speaker)!, speakerHeight = speaker === 'kamala' ? 3.25 : 4.05;
    const look = { x: speakerAgent.position.x, y: speakerAgent.position.y + speakerHeight, z: speakerAgent.position.z };
    for (const spot of MOBIL_FAMILY) {
      const member = this.world.agents.get(spot.id);
      if (!member || member.controller || member.status !== 'alive') continue;
      member.position = filmPosition(this.scene!.set, spot.x, spot.z); member.rotation = Math.PI / 2;
      member.velocity = { x: 0, y: 0, z: 0 }; member.targetPosition = null; member.currentPath = [];
      member.currentAction = { type: 'idle', parameters: { resolved: true, seated: spot.id === 'kamala',
        mobilFamily: { role: spot.id, phase: family.phase, elapsed: line?.elapsed ?? 0, speaker,
          look: spot.id === speaker ? { x: agent.position.x, y: agent.position.y + 4.05, z: agent.position.z } : look } },
        startedAt: state.enteredAt, duration: 1e9, progress: 0 };
    }
    if (family.phase === 'hearing') {
      agent.velocity = { x: 0, y: 0, z: 0 };
      agent.currentAction = { type: 'idle', parameters: { player: true, resolved: true, mobilFamily: { role: 'neo', phase: family.phase,
        elapsed: line?.elapsed ?? 0, speaker, look } }, startedAt: state.enteredAt, duration: 1e9, progress: 0 };
    } else if (agent.currentAction?.parameters.mobilFamily) agent.currentAction = null;
    if (state.step > 0) state.lastText = mobilFamilyText(family);
    delete state.started;
    return family.phase === 'hearing' || Boolean(family.paused || family.unavailable);
  }
  private mobilFamilyCommand(agent: AgentState, target: string, tick: number): string | undefined {
    const state = this.state;
    if (!state || state.visiting || state.scene !== 'm3_family') return;
    this.mobilFamilyFrame(agent, 0, tick);
    const family = state.mobil!.family!;
    if (family.paused || family.unavailable || family.phase === 'hearing') return state.lastText;
    if (state.step === 0 || state.step >= 2) return;
    if (target.startsWith('reflect:') && family.phase !== 'reflection') return '先听完这一家关于身份、用途、爱与告别的回答，再记录自己的理解。';
    if (target !== 'act' && !target.startsWith('family:ask:')) return;
    if (family.phase === 'reflection') return target === 'act' ? 'J 亲自选择你如何理解这段关系。' : state.lastText;
    if (!this.near(agent, this.step!)) return '先走到长椅旁，再向 Sati 的父母提问。';
    const question = target === 'act' ? MOBIL_FAMILY_QUESTIONS.find(item => !family.answered.includes(item.id))
      : MOBIL_FAMILY_QUESTIONS.find(item => item.id === target.slice(11));
    if (!question || family.answered.includes(question.id)) return '这个问题已经听过；可以继续询问其他问题。';
    family.phase = 'hearing'; family.selected = question.id; family.elapsed = 0; state.checkpoint = { ...agent.position };
    this.mobilFamilyFrame(agent, 0, tick); return state.lastText;
  }
  private mobilLuggageFrame(agent: AgentState, dt: number, tick: number): boolean {
    const state = this.state!, luggage = state.mobil!.luggage;
    if (!luggage) return false;
    const center = FILM_SETS[this.scene!.set].center;
    if (luggage.phase === 'lifting') {
      luggage.elapsed = Math.min(MOBIL_LUGGAGE.lift, luggage.elapsed + dt);
      agent.position = filmPosition(this.scene!.set, luggage.approach!.x, luggage.approach!.z);
      agent.rotation = luggage.approach!.yaw; agent.velocity = { x: 0, y: 0, z: 0 };
      agent.currentAction = { type: 'idle', parameters: { resolved: true, player: true }, startedAt: tick, duration: MOBIL_LUGGAGE.lift, progress: luggage.elapsed / MOBIL_LUGGAGE.lift };
      if (luggage.elapsed >= MOBIL_LUGGAGE.lift) {
        luggage.phase = 'carried'; luggage.elapsed = 0;
        this.advance('你提起 Rama 的箱子。跟在家人身边，亲自走到打开的车门。', agent, tick);
      }
      return true;
    }
    if (luggage.phase === 'dropped') {
      luggage.elapsed += dt;
      if (luggage.elapsed >= .75) {
        const floor = mobilLuggagePose(luggage), parent = this.world.agents.get('rama_kandra')!;
        luggage.floor = { x: floor.x, z: floor.z, yaw: floor.yaw };
        luggage.parentFrom = { x: parent.position.x - center.x, z: parent.position.z - center.z, yaw: parent.rotation };
        luggage.walk = Math.max(MOBIL_LUGGAGE.walk, Math.hypot(floor.x - 1.25 - luggage.parentFrom.x, floor.z - luggage.parentFrom.z) / 2.8);
        luggage.phase = 'retrieving'; luggage.elapsed = 0;
      }
    } else if (luggage.phase === 'retrieving') {
      const walk = luggage.walk ?? MOBIL_LUGGAGE.walk;
      luggage.elapsed = Math.min(walk + MOBIL_LUGGAGE.lift, luggage.elapsed + dt);
      if (luggage.elapsed >= walk + MOBIL_LUGGAGE.lift) { luggage.phase = 'returned'; luggage.elapsed = 0; }
    } else if (luggage.phase === 'returned') luggage.elapsed = Math.min(MOBIL_LUGGAGE.return, luggage.elapsed + dt);
    return false;
  }
  mobilFrame(agent: AgentState, dt: number, tick: number): boolean {
    const state = this.state;
    if (!state || state.visiting || !this.controls(agent)) return false;
    if (state.scene === 'm3_family') return this.mobilFamilyFrame(agent, dt, tick);
    if (!['m3_trainman', 'm3_mobil_release'].includes(state.scene)) return false;
    this.ensureMobil(tick);
    if (this.mobilCastBlocked()) return true;
    this.mobilTick(agent, tick, dt);
    if (state.scene === 'm3_mobil_release') return state.mobil?.reunion?.phase === 'embracing';
    if (this.mobilLuggageFrame(agent, Math.max(0, dt), tick)) return true;
    const encounter = state.mobil!;
    const center = FILM_SETS[this.scene!.set].center;
    if (dt > 0 && state.step === 2 && encounter.phase === 'stopped' && encounter.elapsed >= .65
      && agent.position.x >= center.x + 6.4 && Math.abs(agent.position.z - center.z - MOBIL_STATION.train.stop) < 1.65) {
      if (this.mobilCastBlocked()) return true;
      encounter.phase = 'refusing'; encounter.elapsed = 0; encounter.refusalStartedAt = tick;
      if (encounter.luggage) encounter.closeElapsed = 0;
      encounter.approach = { x: agent.position.x - center.x, z: agent.position.z - center.z, yaw: agent.rotation };
      state.lastText = 'Trainman 挡住车门。这条线路不允许 Neo 离开。';
    }
    if (encounter.phase !== 'refusing') return false;
    if (this.mobilCastBlocked()) return true;
    const previous = encounter.elapsed;
    encounter.elapsed = Math.min(MOBIL_REFUSAL.seconds, encounter.elapsed + Math.max(0, dt));
    if (previous < MOBIL_REFUSAL.punch && encounter.elapsed >= MOBIL_REFUSAL.punch && encounter.luggage?.phase === 'carried') {
      const held = mobilLuggagePose(encounter.luggage, { ...encounter.approach!, y: 0 });
      encounter.luggage.phase = 'dropped'; encounter.luggage.elapsed = 0;
      encounter.luggage.drop = { x: held.x, y: held.y, z: held.z, yaw: held.yaw };
    }
    this.mobilPassengers((encounter.boarding ?? 0) + Math.max(0, dt) / 2.2, tick, dt);
    const bagOnTrain = !encounter.luggage || encounter.luggage.phase === 'returned' && encounter.luggage.elapsed >= MOBIL_LUGGAGE.return;
    if (encounter.luggage && bagOnTrain && encounter.boarding === 1) encounter.closeElapsed = Math.min(.65, (encounter.closeElapsed ?? 0) + Math.max(0, dt));
    this.sealMobil();
    const pose = mobilRefusalPose(encounter.elapsed, encounter.approach);
    agent.position = { x: center.x + pose.x, y: center.y + pose.y, z: center.z + pose.z };
    agent.rotation = pose.yaw;
    agent.velocity = { x: 0, y: 0, z: 0 };
    encounter.refusalStartedAt ??= tick;
    agent.currentAction = { type: 'defend', parameters: { player: true, resolved: true, mobilRefusal: { role: 'neo', elapsed: encounter.elapsed } },
      startedAt: encounter.refusalStartedAt, duration: MOBIL_REFUSAL.seconds, progress: encounter.elapsed / MOBIL_REFUSAL.seconds };
    const trainman = this.world.agents.get('trainman');
    if (trainman && !trainman.controller) {
      const step = Math.min(1, encounter.elapsed / .3);
      trainman.position = filmPosition(this.scene!.set, 6.9 + .15 * step, (encounter.approach?.z ?? -20) - 2.5 + 1.2 * step);
      trainman.rotation = -Math.PI / 2;
      trainman.currentAction = { type: 'attack', target: agent.id,
        parameters: { resolved: true, mobilRefusal: { role: 'trainman', elapsed: encounter.elapsed } },
        startedAt: encounter.refusalStartedAt, duration: MOBIL_REFUSAL.seconds, progress: pose.punch };
    }
    if (previous < MOBIL_REFUSAL.punch && encounter.elapsed >= MOBIL_REFUSAL.punch) this.onImpact?.({ source: 'trainman', target: agent.id,
      position: { ...agent.position }, direction: { x: -1, y: .35, z: 0 }, damage: 10, combo: 0, matrix: true, downed: true }, tick);
    if (encounter.elapsed >= MOBIL_REFUSAL.seconds && bagOnTrain && (!encounter.luggage || encounter.closeElapsed! >= .65)) {
      agent.health = Math.max(1, agent.health - 10);
      this.advance('Trainman 挡住 Neo：这条线路由他定规矩。Sati 一家已经上车，车门在 Neo 面前关闭。', agent, tick);
      encounter.phase = 'departing'; encounter.elapsed = 0; encounter.lastTick = tick;
      if (trainman && !trainman.controller) trainman.currentAction = null;
    }
    return true;
  }
  private mobilTick(actor: AgentState, tick: number, frame = 0): void {
    const state = this.state!; this.ensureMobil(tick);
    const encounter = state.mobil!;
    if (state.scene === 'm3_family') { this.mobilFamilyFrame(actor, 0, tick); encounter.lastTick = tick; return; }
    const elapsed = ['m3_trainman', 'm3_mobil_release'].includes(state.scene) ? Math.max(0, frame) : Math.max(0, tick - encounter.lastTick) * .5; encounter.lastTick = tick;
    if (state.scene === 'm3_trainman' && encounter.phase === 'waiting' && elapsed > 0) {
      encounter.phase = 'approaching'; encounter.elapsed = 0;
      state.lastText = 'Sati 听见轨道深处的声音。迟到的列车正在进站；等车门打开，再帮父亲提起行李。';
    }
    if (encounter.phase === 'waiting' && ['m3_family', 'm3_trainman'].includes(state.scene)) {
      for (const spot of MOBIL_FAMILY) {
        const person = this.world.agents.get(spot.id); if (!person || person.controller || person.status !== 'alive') continue;
        person.position = filmPosition(this.scene!.set, spot.x, spot.z); person.rotation = Math.PI / 2;
        person.currentAction = { type: 'idle', parameters: { resolved: true, seated: spot.id === 'kamala' }, startedAt: state.enteredAt, duration: 1e9, progress: 0 };
      }
    }
    if (encounter.phase === 'approaching' || encounter.phase === 'departing' || encounter.phase === 'stopped') encounter.elapsed += elapsed;
    if (encounter.phase === 'approaching' && encounter.elapsed >= 4.5) {
      encounter.phase = 'stopped'; encounter.elapsed = 0;
      state.lastText = '隧道灯逐盏亮起。只有一节车厢的列车停在站台前，Trainman 守在车门旁。';
    }
    if (encounter.phase === 'departing' && encounter.elapsed >= 3) {
      encounter.phase = 'gone'; encounter.elapsed = 0;
      state.lastText = '尾灯消失在隧道中。两端都没有楼梯；只剩下铁轨。';
    }
    if (encounter.phase === 'stopped' && state.scene === 'm3_trainman') this.mobilPassengers((encounter.boarding ?? 0) + (state.step > 0 && encounter.elapsed >= .65 ? elapsed / 6 : 0), tick, elapsed);
    if (encounter.phase === 'refusing') return;
    this.sealMobil();
    const trainPose = mobilTrainPose(encounter);
    if (state.scene === 'm3_mobil_release') {
      const trainman = this.world.agents.get('trainman');
      if (trainman && !trainman.controller) {
        trainman.position = filmPosition(this.scene!.set, 10.85, trainPose.z - 6);
        trainman.rotation = -Math.PI / 2;
      }
      this.mobilReunionFrame(actor, elapsed, tick);
      return;
    }
    const trainman = this.world.agents.get('trainman');
    if (trainman && !trainman.controller && trainman.status === 'alive' && state.scene === 'm3_trainman') {
      const boarding = encounter.phase === 'stopped';
      trainman.position = filmPosition(this.scene!.set, boarding ? 6.9 : 10.85, trainPose.z - (boarding ? 2.5 : 6));
      trainman.rotation = -Math.PI / 2;
    }
    if (encounter.phase === 'departing' || encounter.phase === 'gone') {
      for (let index = 0; index < MOBIL_FAMILY.length; index++) {
        const passenger = this.world.agents.get(MOBIL_FAMILY[index].id);
        if (passenger && !passenger.controller && passenger.status === 'alive') {
          const pose = mobilPassengerPose(index, 1, trainPose.z);
          passenger.position = filmPosition(this.scene!.set, pose.x, pose.z);
          passenger.rotation = Math.PI / 2; passenger.velocity = { x: 0, y: 0, z: 0 };
        }
      }
      if (encounter.luggage?.phase === 'returned') {
        const parent = this.world.agents.get('rama_kandra');
        if (parent && !parent.controller && parent.status === 'alive') parent.currentAction = { type: 'idle', parameters: { resolved: true }, startedAt: tick, duration: 1e9, progress: 0 };
      }
    }
    if (state.scene !== 'm3_trainman' || encounter.phase !== 'gone') return;
    const center = FILM_SETS[this.scene!.set].center;
    if (state.step === 3 && actor.position.z < center.z - 46) {
      actor.position = filmPosition(this.scene!.set, 0, 42); actor.velocity = { x: 0, y: 0, z: 0 };
      encounter.loops = 1; this.sandbox().neoLife!.choices.mobil_loop = 'one_end';
      this.advance('隧道转过弯，Neo 却从另一侧走回同一个站台：MOBIL AVE。', actor, tick);
    } else if (state.step === 4 && actor.position.z > center.z + 46) {
      actor.position = filmPosition(this.scene!.set, 0, -42); actor.velocity = { x: 0, y: 0, z: 0 };
      encounter.loops = 2; this.sandbox().neoLife!.choices.mobil_loop = 'both_ends';
      this.advance('另一端也返回 Mobil Ave。空间被 Trainman 折成闭环，Neo 必须等外面的人来开门。', actor, tick);
    }
  }
  private mobilReunionFrame(actor: AgentState, dt: number, tick: number): void {
    const state = this.state!, encounter = state.mobil!, trinity = this.world.agents.get('trinity')!;
    const center = FILM_SETS[this.scene!.set].center, train = mobilTrainPose(encounter);
    const reunion = encounter.reunion ??= { phase: 'exiting', elapsed: 0,
      trinity: { x: 10.85, z: MOBIL_STATION.train.stop, yaw: -Math.PI / 2 } };
    const previous = { ...trinity.position };
    if (encounter.phase !== 'stopped') {
      trinity.position = filmPosition(this.scene!.set, 10.85, train.z); trinity.rotation = -Math.PI / 2;
    } else {
      const embracing = reunion.phase === 'embracing';
      if (reunion.phase === 'exiting' && encounter.elapsed >= .65) {
        reunion.elapsed = Math.min(MOBIL_REUNION.exit, reunion.elapsed + dt);
        reunion.trinity.x = 10.85 - 5.05 * reunion.elapsed / MOBIL_REUNION.exit;
        if (reunion.elapsed >= MOBIL_REUNION.exit) { reunion.phase = 'approaching'; reunion.elapsed = 0; }
      } else if (dt > 0 && (reunion.phase === 'approaching' || reunion.phase === 'ready')) {
        const dx = actor.position.x - center.x - reunion.trinity.x, dz = actor.position.z - center.z - reunion.trinity.z;
        const gap = Math.hypot(dx, dz), walk = Math.min(Math.max(0, gap - MOBIL_REUNION.gap), MOBIL_REUNION.speed * dt);
        if (gap > .01) {
          const next = filmPosition(this.scene!.set, reunion.trinity.x + dx / gap * walk, reunion.trinity.z + dz / gap * walk);
          if (actor.position.x < center.x + MOBIL_STATION.edge - 1 && !playerBlocked(next, true, 1.1, this.sandbox().structures)) {
            reunion.trinity.x = next.x - center.x; reunion.trinity.z = next.z - center.z;
            reunion.trinity.yaw = Math.atan2(dx, dz);
            reunion.phase = gap - walk <= MOBIL_REUNION.gap + .03 ? 'ready' : 'approaching';
          } else reunion.phase = 'approaching';
        }
      } else if (reunion.phase === 'embracing') {
        reunion.elapsed = Math.min(MOBIL_REUNION.seconds, reunion.elapsed + dt);
        if (reunion.elapsed >= MOBIL_REUNION.seconds) reunion.phase = 'together';
      }
      const pose = mobilReunionRoot(reunion, 'trinity');
      trinity.position = filmPosition(this.scene!.set, pose.x, pose.z); trinity.rotation = pose.yaw;
      if (embracing) {
        const neo = mobilReunionRoot(reunion, 'neo');
        actor.position = filmPosition(this.scene!.set, neo.x, neo.z); actor.rotation = neo.yaw;
        actor.velocity = { x: 0, y: 0, z: 0 };
        actor.currentAction = { type: 'idle', parameters: { player: true, resolved: true, mobilReunion: { role: 'neo', reunion } },
          startedAt: state.enteredAt, duration: MOBIL_REUNION.seconds, progress: reunion.elapsed / MOBIL_REUNION.seconds };
      }
    }
    if (dt > 0) trinity.velocity = { x: (trinity.position.x - previous.x) / dt, y: 0, z: (trinity.position.z - previous.z) / dt };
    trinity.targetPosition = null; trinity.currentPath = [];
    trinity.currentAction = { type: Math.hypot(trinity.velocity.x, trinity.velocity.z) > .1 ? 'move_to' : 'idle',
      parameters: { resolved: true, mobilReunion: { role: 'trinity', reunion } }, startedAt: state.enteredAt, duration: 1e9, progress: 0 };
    state.lastText = mobilReunionText(encounter, state.step); delete state.started;
  }
  private sealMobil(): void {
    const prefix = 'film:mobil:', wanted: WorldStructure[] = [], state = this.state;
    if (state && !state.visiting && ['m3_mobil', 'm3_family', 'm3_trainman', 'm3_mobil_release'].includes(state.scene)) {
      const pose = mobilTrainPose(state.mobil);
      if (pose.visible) {
        wanted.push({ id: `${prefix}floor`, kind: 'barricade', owner: 'matrix', matrix: true, health: 999,
          position: filmPosition('film_mobil_station', pose.x, pose.z),
          film: { scene: state.scene, width: MOBIL_STATION.train.width + .3, depth: MOBIL_STATION.train.length, height: 0 } });
        for (const obstacle of mobilTrainObstacles(state.mobil)) wanted.push({ id: `${prefix}${obstacle.id}`, kind: 'barricade', owner: 'matrix', matrix: true, health: 999,
          position: filmPosition('film_mobil_station', obstacle.x, obstacle.z),
          film: { scene: state.scene, width: obstacle.width, depth: obstacle.depth, height: obstacle.height } });
      }
    }
    this.sandbox().structures = this.sandbox().structures.filter(s => !s.id.startsWith(prefix) || wanted.some(w => w.id === s.id));
    for (const structure of wanted) {
      const saved = this.sandbox().structures.find(s => s.id === structure.id);
      if (saved) Object.assign(saved, structure); else this.sandbox().structures.push(structure);
    }
  }
  private ensureFinale(tick: number): void {
    const state = this.state; if (!state || state.visiting) return;
    if (state.scene === 'm2_ship_lost' && !state.shipLoss) state.shipLoss = {
      phase: state.step >= this.scene!.steps.length ? 'escaped' : state.step >= 3 ? 'evacuating' : 'briefing',
      remaining: RELOADED_FINALE.evacuationSeconds, lastTick: tick, attempts: 0,
    };
    if (state.scene === 'm2_stop_sentinels' && !state.tunnel) state.tunnel = {
      phase: state.step >= this.scene!.steps.length ? 'collapsed' : state.step >= 1 ? 'sensing' : 'running',
      remaining: RELOADED_FINALE.sentinelSeconds, focus: 0, lastTick: tick, attempts: 0,
    };
  }
  private sealSentinelControls(): void {
    const prefix = 'film:sentinel-controls:', wanted: WorldStructure[] = [];
    if (this.state?.scene === 'm1_sentinels' && !this.state.visiting) {
      for (const [name, prop] of [['panel', SENTINEL_POWER.panel], ['emp', SENTINEL_POWER.emp]] as const) {
        const position = filmPosition('film_service_tunnels', prop.x, prop.z); position.y--;
        wanted.push({ id: prefix + name, kind: 'barricade', owner: 'matrix', position, matrix: false, health: 999,
          film: { scene: 'm1_sentinels', width: prop.width, depth: prop.depth, height: prop.y + prop.height / 2 + .16 } });
      }
    }
    this.sandbox().structures = this.sandbox().structures.filter(s => !s.id.startsWith(prefix) || wanted.some(w => w.id === s.id));
    for (const structure of wanted) if (!this.sandbox().structures.some(s => s.id === structure.id)) this.sandbox().structures.push(structure);
  }
  private sealSignal(): void {
    const prefix = 'film:sentinel-signal:', wanted: WorldStructure[] = [];
    if (this.state?.scene === 'm2_stop_sentinels' && !this.state.visiting) {
      wanted.push({ id: `${prefix}route`, kind: 'beacon', owner: 'matrix', position: { ...FILM_SETS.film_service_tunnels.center }, matrix: false, health: 999 });
      for (const [index, obstacle] of SIGNAL_OBSTACLES.entries()) wanted.push({ id: `${prefix}${index}`, kind: 'barricade', owner: 'matrix',
        position: filmPosition('film_service_tunnels', obstacle.x, obstacle.z), matrix: false, health: 999,
        film: { scene: 'm2_stop_sentinels', width: obstacle.width, depth: obstacle.depth, height: obstacle.height } });
    }
    this.sandbox().structures = this.sandbox().structures.filter(s => !s.id.startsWith(prefix) || wanted.some(w => w.id === s.id));
    for (const structure of wanted) if (!this.sandbox().structures.some(s => s.id === structure.id)) this.sandbox().structures.push(structure);
  }
  private sealMedical(): void {
    const prefix = 'film:hammer-medical:', wanted: WorldStructure[] = [];
    if ((this.state?.visiting ?? this.state?.scene) === 'm2_medical') {
      for (const bed of HAMMER_MEDICAL_BEDS) {
        wanted.push({ id: `${prefix}bed:${bed.role}`, kind: 'barricade', owner: 'matrix', position: filmPosition('film_hammer_deck', bed.x, bed.z), matrix: false, health: 999,
          film: { scene: 'm2_medical', width: HAMMER_MEDICAL.width + .5, depth: HAMMER_MEDICAL.length, height: HAMMER_MEDICAL.mattressTop } });
        for (const side of [-1, 1]) wanted.push({ id: `${prefix}monitor:${bed.role}:${side}`, kind: 'barricade', owner: 'matrix',
          position: filmPosition('film_hammer_deck', bed.x + side * 1.7, bed.z - Math.cos(bed.yaw) * 3.8), matrix: false, health: 999,
          film: { scene: 'm2_medical', width: 2.35, depth: .8, height: 4 } });
      }
      for (const cabinet of HAMMER_MEDICAL_SUPPLIES) wanted.push({ id: `${prefix}cabinet:${cabinet.x}`, kind: 'barricade', owner: 'matrix',
        position: filmPosition('film_hammer_deck', cabinet.x, cabinet.z), matrix: false, health: 999,
        film: { scene: 'm2_medical', width: cabinet.width, depth: cabinet.depth, height: cabinet.height } });
    }
    this.sandbox().structures = this.sandbox().structures.filter(s => !s.id.startsWith(prefix) || wanted.some(w => w.id === s.id));
    for (const structure of wanted) if (!this.sandbox().structures.some(s => s.id === structure.id)) this.sandbox().structures.push(structure);
  }
  finaleFrame(agent: AgentState, focus: boolean, yaw: number, dt: number, tick: number): boolean {
    const state = this.state;
    if (!state || state.visiting || !this.controls(agent)) return false;
    this.ensureFinale(tick);
    if (state.scene === 'm2_ship_lost') return this.nebEscape.frame(agent, dt, tick, yaw);
    if (state.scene !== 'm2_stop_sentinels' || !state.tunnel) return false;
    const encounter = state.tunnel;
    const crew = ['trinity', 'morpheus', 'link'].map(id => this.world.agents.get(id));
    encounter.paused = crew.find(member => member?.controller)?.name;
    encounter.unavailable = crew.find(member => !member || member.status !== 'alive' || member.health <= 0)?.name;
    const unavailable = crew.some(member => !member || member.status !== 'alive' || member.health <= 0);
    const elapsed = agent.controller && agent.status === 'alive' && !encounter.paused && !unavailable ? Math.max(0, Math.min(.1, dt)) : 0;
    if (encounter.paused || unavailable) {
      state.lastText = encounter.paused ? `${encounter.paused} 由其他玩家控制；哨兵与身体停在保存的一拍。` : '有同伴无法参与；保留已有伤亡，当前一拍暂停。'; return true;
    }
    if (encounter.phase !== 'running') agent.currentAction = { type: 'move_to', parameters: { resolved: true, signal: { ...encounter }, ...(encounter.phase === 'collapsed' ? { finaleCollapse: true } : {}) }, startedAt: state.enteredAt, duration: 1e9, progress: 0 };
    if (encounter.phase === 'collapsed' || encounter.phase === 'failed') { agent.velocity = { x: 0, y: 0, z: 0 }; return true; }
    encounter.age = (encounter.age ?? RELOADED_FINALE.sentinelSeconds - encounter.remaining) + elapsed;
    if (encounter.phase === 'running') {
      if (elapsed > 0) encounter.pursuit = Math.max(encounter.pursuit ?? 0, 46 - (agent.position.z - FILM_SETS.film_service_tunnels.center.z));
      return false;
    }
    if (elapsed > 0 && encounter.phase === 'sensing') agent.rotation = yaw;
    agent.velocity = { x: 0, y: 0, z: 0 };
    if (encounter.phase === 'stopping' || encounter.phase === 'collapsing') {
      encounter.elapsed = (encounter.elapsed ?? 0) + elapsed;
      for (const member of crew) if (member && !member.controller && member.status === 'alive') {
        if (elapsed > 0 && member.id === 'trinity') {
          const target = { x: agent.position.x - 2.8, z: agent.position.z + .6 }, length = Math.hypot(target.x - member.position.x, target.z - member.position.z);
          const travel = Math.min(length, elapsed * 4.2);
          if (length > .01) { member.position.x += (target.x - member.position.x) / length * travel; member.position.z += (target.z - member.position.z) / length * travel; }
        }
        if (elapsed > 0) member.rotation = Math.atan2(agent.position.x - member.position.x, agent.position.z - member.position.z);
        member.velocity = { x: 0, y: 0, z: 0 }; member.targetPosition = null;
        member.currentAction = { type: 'move_to', parameters: { resolved: true, signalWitness: true }, startedAt: state.enteredAt, duration: 1e9, progress: 0 };
      }
      if (encounter.phase === 'stopping' && encounter.elapsed >= SENTINEL_SIGNAL.stopSeconds - 1e-8) {
        encounter.phase = 'collapsing'; encounter.elapsed = 0;
        state.lastText = '哨兵落在管道旁，红色光点熄灭。Neo 放下手，失去平衡；Trinity 回身赶来。';
      } else if (encounter.phase === 'collapsing' && encounter.elapsed >= SENTINEL_SIGNAL.collapseSeconds - 1e-8) {
        encounter.phase = 'collapsed'; encounter.elapsed = SENTINEL_SIGNAL.collapseSeconds; agent.health = Math.min(agent.health, 1);
        this.advance('Neo 倒下。Morpheus 追问发生了什么，Trinity 也无法解释；Link 发现 Hammer 的探照灯。', agent, tick);
        agent.currentAction = { type: 'move_to', parameters: { resolved: true, finaleCollapse: true, signal: { ...encounter } }, startedAt: tick, duration: 1e9, progress: 0 };
      }
      return true;
    }
    const nearSignal = this.near(agent, this.step!); const facing = Math.cos(agent.rotation) > .45;
    if (nearSignal && focus && facing) encounter.focus = Math.min(RELOADED_FINALE.signalSeconds, encounter.focus + elapsed);
    else if (!focus) encounter.focus = Math.max(0, encounter.focus - elapsed * .25);
    if (encounter.focus >= RELOADED_FINALE.signalSeconds) {
      encounter.phase = 'stopping'; encounter.elapsed = 0;
      state.lastText = 'Neo 伸手感到机器的连接。哨兵失去动力，正在向地面坠落。';
      return true;
    }
    state.lastText = !nearSignal ? '跑到窄口，再回身面对追来的哨兵。' : !facing ? '哨兵在身后。转身朝向它们，再按住 G 感知连接。' : '面对哨兵，按住 G；信号不在矩阵里，Neo 的身体正承受代价。';
    return true;
  }
  private finaleTick(actor: AgentState | undefined, tick: number): void {
    const state = this.state!;
    this.nebEscape.tick(actor, tick);
    if (state.scene === 'm2_stop_sentinels' && state.tunnel?.phase === 'sensing') {
      const encounter = state.tunnel; const elapsed = Math.max(0, tick - encounter.lastTick) * .5; encounter.lastTick = tick;
      if (!actor?.controller || ['trinity', 'morpheus', 'link'].some(id => { const member = this.world.agents.get(id); return !member || member.controller || member.status !== 'alive' || member.health <= 0; })) return;
      encounter.remaining = Math.max(0, encounter.remaining - elapsed);
      if (encounter.remaining === 0) { encounter.phase = 'failed'; state.lastText = '哨兵逼到身前，Neo 失去接触信号的机会。按 J 从隧道窄口重试。'; }
    }
  }
  private grid(tick: number): GridOperation {
    const state = this.state!;
    if (!state.grid) {
      // Saves from before the linked operation existed retain their current scene and step.
      const current = FILM_SCENES.findIndex(scene => scene.id === state.scene);
      const reached = (id: string) => state.completed.includes(id) || current > FILM_SCENES.findIndex(scene => scene.id === id)
        || state.scene === id && state.step >= FILM_SCENE_BY_ID[id].steps.length;
      const backup = reached('m2_backup');
      state.grid = { primary: backup ? 'off' : reached('m2_power') ? 'armed' : 'online', emergency: backup ? 'off' : 'online',
        vigilant: reached('m2_vigilant') || state.scene === 'm2_vigilant' && state.step > 0 ? 'lost' : 'active',
        trinity: reached('m2_relay') || backup ? 'connected' : 'waiting',
        phase: reached('m2_key_door') ? 'opened' : backup ? 'window' : 'preparing',
        remaining: GRID_WINDOW_SECONDS, lastTick: tick, reroute: 0, attempts: 0 };
    }
    return state.grid;
  }
  private gridTick(actor: AgentState | undefined, tick: number): void {
    const state = this.state!; const grid = this.grid(tick);
    const elapsed = Math.max(0, tick - grid.lastTick) * .5;
    grid.lastTick = tick;
    if (!actor?.controller || actor.status !== 'alive') return;
    if (grid.phase === 'emergency' && state.scene === 'm2_key_door') {
      if (this.world.agents.get('trinity')?.controller) {
        state.lastText = 'Trinity 正由另一位玩家控制；应急系统等待她完成接管。'; return;
      }
      grid.hackRemaining = Math.max(0, (grid.hackRemaining ?? GRID_HACK_SECONDS) - elapsed);
      if (grid.hackRemaining === 0) {
        grid.emergency = 'off'; grid.phase = 'window'; grid.remaining = GRID_WINDOW_SECONDS;
        state.lastText = 'Trinity 关闭应急改线，城市灯光再次熄灭。钥匙匠的 314 秒连接窗口开始；快抵达白门。';
      }
    } else if (grid.phase === 'window') {
      grid.remaining = Math.max(0, grid.remaining - elapsed);
      if (grid.remaining === 0) {
        grid.phase = 'expired'; delete state.started;
        state.lastText = '314 秒窗口关闭，白门重新受保护。赶到门前让 Link 联系 Niobe 与 Trinity 改线；这是游戏中的补救路线。';
      }
    } else if (grid.phase === 'rerouting') {
      if (['niobe', 'trinity'].some(id => this.world.agents.get(id)?.controller)) {
        state.lastText = 'Niobe 或 Trinity 正由另一位玩家控制；改线等待队伍重新配合。'; return;
      }
      grid.reroute = Math.min(GRID_REROUTE_SECONDS, grid.reroute + elapsed);
      if (grid.reroute >= GRID_REROUTE_SECONDS) {
        grid.phase = 'window'; grid.remaining = GRID_WINDOW_SECONDS; grid.attempts++;
        state.lastText = 'Link 确认 Niobe 重设主网时序、Trinity 重新接入应急系统。白门获得新的 314 秒窗口，快拿钥匙进入。';
      }
    }
  }
  private architect(tick: number): void {
    const state = this.state!;
    if (state.architect) { state.architect.room ??= { elapsed: 0, chairYaw: 0 }; return; }
    // The original scene had only walk, reflection and a right-hand exit.
    // Re-enter the conversation so an old save sees both doors and their costs.
    if (state.step >= 3) state.step = FILM_SCENE_BY_ID.m2_architect.steps.length;
    else if (state.step > 0) { state.step = 1; delete state.started; }
    const oldReflection = state.reflections['m2_architect:1'];
    if (oldReflection) {
      state.reflections['m2_architect:4'] = oldReflection;
      delete state.reflections['m2_architect:1'];
      const choices = this.sandbox().neoLife!.choices;
      choices['m2_architect:4'] = oldReflection; delete choices['m2_architect:1'];
    }
    state.architect = { phase: state.step >= FILM_SCENE_BY_ID.m2_architect.steps.length ? 'done' : 'cycles',
      sourceReviewed: state.step >= FILM_SCENE_BY_ID.m2_architect.steps.length,
      trinityReviewed: state.step >= FILM_SCENE_BY_ID.m2_architect.steps.length,
      remaining: ARCHITECT_DOOR_SECONDS, lastTick: tick, attempts: 0, room: { elapsed: 0, chairYaw: 0 },
      door: state.step >= FILM_SCENE_BY_ID.m2_architect.steps.length ? 'matrix' : undefined };
    if (state.architect.door) this.sandbox().neoLife!.choices.architect_door = 'matrix';
    const performer = this.world.agents.get('architect');
    if (performer?.status === 'alive' && !performer.controller) {
      this.place(performer, FILM_SCENE_BY_ID.m2_architect, filmPosition('film_architect_room', 0, -14));
      performer.rotation = 0;
      performer.currentAction = { type: 'idle', parameters: { seated: true }, startedAt: state.enteredAt, duration: 100000, progress: 0 };
    }
    this.sealArchitectDoors();
  }
  private architectTick(actor: AgentState | undefined, tick: number): void {
    this.architect(tick);
    if (actor) this.architectFrame(actor, 0, tick);
    const state = this.state!; const encounter = state.architect!;
    const elapsed = Math.max(0, tick - encounter.lastTick) * .5;
    encounter.lastTick = tick;
    if (state.step !== FILM_SCENE_BY_ID.m2_architect.steps.length - 1 || encounter.phase !== 'decision' || !actor?.controller || actor.status !== 'alive') return;
    if (encounter.room?.exit || this.world.agents.get('trinity')?.controller || this.world.agents.get('architect')?.controller || this.world.agents.get('architect')?.status !== 'alive') return;
    encounter.remaining = Math.max(0, encounter.remaining - elapsed);
    if (encounter.remaining === 0) {
      encounter.phase = 'failed'; delete state.started;
      state.lastText = 'Trinity 的信号在屏幕中消失。按 J 从抉择检查点重试；关于循环与两扇门的了解会保留。';
    }
  }
  architectFrame(actor: AgentState, dt: number, tick: number): boolean {
    const state = this.state;
    if (state?.scene !== 'm2_architect' || state.visiting || !this.controls(actor) || actor.currentLocation !== this.scene!.set) return false;
    this.architect(tick);
    const encounter = state.architect!, room = encounter.room!, performer = this.world.agents.get('architect');
    const available = actor.status === 'alive' && Boolean(actor.controller) && performer?.status === 'alive' && !performer.controller
      && !this.world.agents.get('trinity')?.controller;
    const delta = available ? Math.max(0, Math.min(.1, dt)) : 0;
    room.elapsed += delta;
    if (performer?.status === 'alive' && !performer.controller) {
      const yaw = Math.max(-.65, Math.min(.65, Math.atan2(actor.position.x - FILM_SETS[this.scene!.set].center.x - ARCHITECT_ROOM.chair.x,
        actor.position.z - FILM_SETS[this.scene!.set].center.z - ARCHITECT_ROOM.chair.z)));
      room.chairYaw += (yaw - room.chairYaw) * (1 - Math.exp(-delta * 2));
      this.place(performer, this.scene!, filmPosition(this.scene!.set, ARCHITECT_ROOM.chair.x, ARCHITECT_ROOM.chair.z));
      performer.rotation = room.chairYaw; performer.velocity = { x: 0, y: 0, z: 0 };
      const gesture: ArchitectGesture = { role: 'architect', phase: encounter.phase, elapsed: room.elapsed, chairYaw: room.chairYaw };
      performer.currentAction = { type: 'idle', parameters: { architect: gesture, seated: true, resolved: true }, startedAt: state.enteredAt, duration: 100000, progress: 0 };
    }
    const locked = architectDoorLocked(encounter);
    if (room.exit && encounter.phase === 'decision') {
      room.exit.elapsed = Math.min(ARCHITECT_ROOM.openingSeconds, room.exit.elapsed + delta);
      if (locked && actor.status === 'alive') {
        const root = architectExitRoot(room.exit); actor.position = filmPosition(this.scene!.set, root.x, root.z); actor.rotation = root.yaw;
        actor.velocity = { x: 0, y: 0, z: 0 };
        const gesture: ArchitectGesture = { role: 'neo', phase: encounter.phase, elapsed: room.elapsed, chairYaw: 0, opening: room.exit.elapsed, start: { x: room.exit.x, z: room.exit.z } };
        actor.currentAction = { type: 'idle', parameters: { architect: gesture, resolved: true }, startedAt: tick, duration: 100000, progress: 0 };
      } else if (actor.currentAction?.parameters.architect) actor.currentAction = null;
      this.sealArchitectDoors();
      const c = FILM_SETS[this.scene!.set].center, door = ARCHITECT_ROOM.doors.matrix;
      if (available && !architectDoorLocked(encounter) && Math.abs(actor.position.x - c.x - door.x) < ARCHITECT_ROOM.doorWidth / 2 - .7
        && actor.position.z - c.z < door.z - .85) {
        this.advance('Neo 亲自跨过左门，返回矩阵。源头提出的重置没有执行；下一步是追上正在坠落的 Trinity。', actor, tick);
        actor.currentAction = null;
      }
    }
    return locked;
  }
  private sealArchitectDoors(): void {
    const state = this.state; const prefix = 'film:architect:';
    this.sandbox().structures = this.sandbox().structures.filter(s => !s.id.startsWith(prefix));
    if (state?.scene !== 'm2_architect' || state.visiting) return;
    for (const [side, x] of [['source', 8], ['matrix', -8]] as const) {
      if (side === 'matrix' && architectDoorAngle(state.architect) > 1.45) continue;
      this.sandbox().structures.push({ id: `${prefix}${side}`, kind: 'barricade', owner: 'matrix',
        position: filmPosition('film_architect_room', x, ARCHITECT_ROOM.doors[side].z), matrix: true, health: 999,
        film: { scene: 'm2_architect', width: ARCHITECT_ROOM.doorWidth, depth: .23, height: ARCHITECT_ROOM.doorHeight } });
    }
  }
  performing(agent: AgentState): boolean { return this.controls(agent) && (this.bookDoor.active(agent) && bookDoorLocked(this.state?.bookDoor) || this.seraphDoor.active(agent) && seraphDoorLocked(this.state?.seraphDoor) || this.zionMessage.active(agent) && zionMessageLocked(this.state?.zionMessage) || this.engineering.active(agent) && Boolean(this.state?.engineering?.operation) || this.state!.scene === 'm1_roofs' && this.state!.openingRoof?.phase !== 'failed' && Boolean(agent.currentAction?.parameters.roofExit || this.state!.step === 2 && this.state!.started !== undefined) || this.maggieDiscovery.active(agent) && maggieDiscoveryLocked(this.state?.maggieDiscovery) || this.zionDeployment.active(agent) && zionDeploymentLocked(this.state?.zionDeployment) || this.hammerBriefing.active(agent) && hammerBriefingLocked(this.state?.hammerBriefing) || this.baneInquiry.active(agent) && baneInquiryLocked(this.state?.baneInquiry) || this.helGarage.active(agent) && helGarageLocked(this.state?.helGarage) || this.trainmanChase.active(agent) && trainmanChaseLocked(this.state?.helChase?.performance) || this.oracleLast.active(agent) && oracleLastLocked(this.state?.oracleLast) || oracleAbsorptionActive(this.state) && oracleAbsorptionLocked(this.state?.oracleAbsorption) || this.oracleRequest.active(agent) && oracleRequestLocked(this.state?.oracleRequest) || this.state?.scene === 'm3_family' && !this.state.visiting && this.state.mobil?.family?.phase === 'hearing' || this.state?.scene === 'm2_stop_sentinels' && !this.state.visiting && signalLocked(this.state.tunnel) || this.nebEscape.active(agent) && nebEscapeLocked(this.state?.shipLoss) || this.state?.scene === 'm2_architect' && !this.state.visiting && architectDoorLocked(this.state.architect) || this.sourcePortal.active(agent) && sourcePortalLocked(this.state?.keyDoor?.performance) || this.trinityTerminal.active(agent) && trinityTerminalLocked(this.state?.trinityTerminal) || this.trinityRelay.active(agent) && ['hearing', 'connecting', 'connected'].includes(this.state?.trinityRelay?.phase ?? '') || primaryActive(this.state) && primaryLocked(this.state?.primaryDemolition) || this.truckRoad.locked(agent) || this.freewayHandoff.active(agent) || this.freewayPickup.active(agent) || templeDefenseActive(this.state) && templeDefenseLocked(this.state?.templeSeal, this.state?.templeBreach) || dockEvacuationActive(this.state) && dockEvacuationLocked(this.state?.dockEvacuation) || shaftSealActive(this.state) && shaftSealLocked(this.state?.shaftSeal) || dockBriefingActive(this.state) && dockBriefingLocked(this.state?.dockBriefing) || this.state!.scene === 'm3_dock_reunion' && dockReunionLocked(this.state!.dockReunion) || dockEmpLocked(this.state) || upperDiggerActive(this.state) && upperDiggerLocked(this.state?.upperDigger) || diggersActive(this.state) && diggersLocked(this.state?.diggers) || dockGateActive(this.state) || dockLastStandActive(this.state) && dockLastStandLocked(this.state?.dockLastStand) || dockReloadActive(this.state) && (this.state!.actor === 'mifune' || dockReloadLocked(this.state!.dockReload)) || basementLocked(this.state) || tvExitLocked(this.state) || sixthLocked(this.state) || wetwallLocked(this.state) || this.state!.scene === 'm1_bridge' && this.state!.bridgeTail?.phase === 'failed' || this.state!.scene === 'm1_room303' && (this.state!.step === 0 && openingHotelTraceTime(this.state!.openingHotel) !== undefined || Boolean(this.state!.openingHotel?.pickup) || ['breach', 'answering', 'dive', 'ladder_ready'].includes(this.state!.openingHotel?.phase ?? '')) || this.state!.scene === 'm1_phone_escape' && (Boolean(this.state!.openingPhone?.answer || this.state!.openingPhone?.hit) || ['connected', 'done'].includes(this.state!.openingPhone?.phase ?? '')) || helElevatorLocked(this.state!) || helDanceDoorLocked(this.state!) || this.state!.scene === 'm3_hel_bargain' && !this.state!.visiting && (['disarming', 'catching'].includes(this.state!.helBargain?.phase ?? '') || this.state!.helBargain?.phase === 'airborne' && Boolean(this.state!.helBargain.breakout) && this.state!.helBargain.elapsed < HEL_BREAKOUT.recover) || farewellLocked(this.state!.farewell) || deusPactLocked(this.state!.deus) || smithFinaleLocked(this.state!.smithFinale) || trilogyEpilogueLocked(this.state!.epilogue) || this.state!.scene === 'm3_trainman' && (this.state!.mobil?.phase === 'refusing' || this.state!.mobil?.luggage?.phase === 'lifting') || this.state!.trucks?.phase === 'rescue' || this.state!.persephone?.phase === 'enacting' || burlyLocked(this.state!) || clubLocked(this.state!) || apartmentLocked(this.state!) || wakeCallLocked(this.state!) || morningLocked(this.state!) || workdayLocked(this.state!) || awakeningLocked(this.state!) || trainingLocked(this.state!) || sentinelLocked(this.state!) || interludeLocked(this.state!) || oracleActing(this.state!) || betrayalLocked(this.state!) || rescueLocked(this.state!) || governmentLocked(this.state!) || airRescueLocked(this.state!) || matrixEscapeLocked(this.state!) || theOneLocked(this.state!) || reloadedLocked(this.state!) || catchLocked(this.state!.catch) || lobbyLocked(this.state!) || phoneLocked(this.state!) || windowOpening(this.state!) || windowCrossing(this.state!) || pillLocked(this.state!) || interrogationLocked(this.state!) || meetingLocked(this.state!) || lafayetteKnocking(this.state!) || lafayetteWelcomeLocked(this.state!)); }
  morningFrame(agent: AgentState, dt: number, tick: number): void {
    const state = this.state;
    if (state?.scene !== 'm1_morning' || state.visiting || !this.controls(agent)) return;
    const morning = state.morning ??= { phase: state.step >= 3 ? 'done' : state.step === 2 ? 'ready' : state.step === 1 ? 'alarm' : 'home', elapsed: 0 };
    if (morning.phase === 'alarm') morning.elapsed += Math.max(0, Math.min(.1, dt));
    const duration = morning.phase === 'lying' ? MORNING.lying : morning.phase === 'sleeping' ? MORNING.sleeping
      : morning.phase === 'stopping' ? MORNING.stopping : morning.phase === 'rising' ? WAKE_CALL.waking : 0;
    if (duration && dt > 0) {
      morning.elapsed = Math.min(duration, morning.elapsed + Math.min(.1, dt));
      if (morning.elapsed >= duration) {
        const previous = morning.phase;
        morning.phase = previous === 'lying' ? 'sleeping' : previous === 'sleeping' ? 'alarm' : previous === 'stopping' ? 'rising' : 'ready';
        morning.elapsed = 0;
        if (previous === 'sleeping') {
          const now = (this.world.day - 1) * 1440 + this.world.timeOfDay * .06;
          this.elapse(Math.max(0, (morning.wakeAt ?? now) - now), tick);
          this.sandbox().neoLife!.energy = 95; if (agent.mind) agent.mind.energy = 95;
          agent.health = agent.maxHealth;
          this.advance('窗外已经天亮。09:15 的闹钟催促你起床，身体恢复了精力。', agent, tick);
        }
        if (previous === 'rising') {
          agent.position = filmPosition(this.scene!.set, APARTMENT.bedside.x, APARTMENT.bedside.z); agent.rotation = APARTMENT.bedside.yaw;
          agent.currentAction = null; agent.velocity = { x: 0, y: 0, z: 0 }; state.checkpoint = { ...agent.position };
          this.advance('闹钟被关掉。Neo 离开床铺，今天仍然要去上班。', agent, tick);
        }
      }
    }
    if (morningLocked(state)) {
      const call = morningWakePose(morning); const root = morningRoot(morning);
      agent.position = filmPosition(this.scene!.set, root.x, root.z); agent.rotation = root.yaw;
      agent.velocity = { x: 0, y: 0, z: 0 };
      if (dt !== 0 || !savedMorningIdle(state, agent))
        agent.currentAction = { type: 'idle', parameters: { player: true, resolved: true, wakeCall: call, morning: { ...morning } }, startedAt: tick, duration: 1, progress: 0 };
      state.checkpoint = { ...agent.position };
    }
    state.lastText = morningText(morning);
  }
  private morningAct(agent: AgentState, target: string, tick: number): string {
    const state = this.state!; this.morningFrame(agent, 0, tick); const morning = state.morning!;
    if (target !== 'act') return state.lastText;
    if (morning.phase === 'home') {
      if (!this.near(agent, this.step!)) return '先走到床边，再决定休息。';
      const center = FILM_SETS[this.scene!.set].center;
      morning.approach = { x: agent.position.x - center.x, z: agent.position.z - center.z, yaw: agent.rotation };
      morning.wakeAt = (this.world.day - 1) * 1440 + (this.world.timeOfDay < 6000 ? 9250 : 33250) * .06;
      morning.phase = 'lying'; morning.elapsed = 0;
    } else if (morning.phase === 'alarm') { morning.phase = 'stopping'; morning.elapsed = 0; }
    else if (morning.phase === 'ready') {
      if (!this.near(agent, this.step!) || agent.position.z < FILM_SETS[this.scene!.set].center.z + 20) return '先走出 101 房间，穿过楼道，到街边再出发。';
      morning.phase = 'done'; state.checkpoint = { ...agent.position };
      this.advance('Neo 离开公寓楼。公司里的平常一天即将继续。', agent, tick);
    }
    this.morningFrame(agent, 0, tick); return state.lastText;
  }
  clubFrame(agent: AgentState, dt: number, tick: number): void {
    const state = this.state;
    if (state?.scene !== 'm1_club' || state.visiting || !this.controls(agent)) return;
    if (!state.club) {
      const complete = state.completed.includes(state.scene);
      state.club = { phase: complete ? 'done' : state.step ? 'question' : 'crowd', elapsed: 0 };
      state.step = complete ? this.scene!.steps.length : state.step ? 2 : 0; delete state.started;
    }
    const club = state.club; const trinity = this.world.agents.get('trinity')!;
    if (trinity.controller) { state.lastText = 'Trinity 正由另一位玩家控制，夜店交谈停在当前进度。'; return; }
    if (club.phase === 'crowd' && state.step === 1 && dt > 0) { club.phase = 'approaching'; club.elapsed = 0; }
    const durations: Partial<Record<ClubPhase, number>> = { approaching: CLUB.approach, introduction: CLUB.introduction, whisper: CLUB.whisper, reply: CLUB.reply, departing: CLUB.departure };
    const duration = durations[club.phase];
    if (duration) club.elapsed = Math.min(duration, club.elapsed + Math.max(0, Math.min(.1, dt)));
    if (duration && club.elapsed >= duration) {
      const previous = club.phase;
      club.phase = ({ approaching: 'ready', introduction: 'listen', whisper: 'question', reply: 'departing', departing: 'done' } as Partial<Record<ClubPhase, ClubPhase>>)[previous]!;
      club.elapsed = 0;
      if (previous === 'whisper' || previous === 'reply') this.advance(clubText(club), agent, tick);
      if (previous === 'reply') { agent.currentAction = null; agent.velocity = { x: 0, y: 0, z: 0 }; }
    }
    for (const role of ['neo', 'trinity'] as const) {
      if (role === 'neo' && !clubLocked(state)) continue;
      const actor = this.world.agents.get(role)!; const before = actor.position; const pose = clubRoot(club, role);
      const position = filmPosition(this.scene!.set, pose.x, pose.z);
      const saved = dt === 0 && savedClubIdle(state, actor) ? actor.currentAction : null;
      const velocity = actor.velocity;
      this.place(actor, this.scene!, position); actor.rotation = pose.yaw;
      if (dt > 0) actor.velocity = { x: (position.x - before.x) / dt, y: 0, z: (position.z - before.z) / dt };
      else if (saved && isDeepStrictEqual(before, position)) actor.velocity = velocity;
      actor.currentAction = saved ?? { type: 'idle', parameters: { resolved: true, player: role === 'neo', club: { ...club, role } }, startedAt: tick, duration: 1, progress: 0 };
    }
    if (clubLocked(state)) state.checkpoint = { ...agent.position };
    state.lastText = club.phase === 'reply' ? filmReflections('m1_club').find(choice => choice.id === club.answer)!.response : clubText(club);
  }
  private clubAct(agent: AgentState, target: string, tick: number): string {
    const state = this.state!; this.clubFrame(agent, 0, tick); const club = state.club!;
    if (this.world.agents.get('trinity')!.controller) return state.lastText;
    if (!this.near(agent, this.step!)) return '走近拱墙旁的 Trinity，再继续这次交谈。';
    if (target === 'act' && club.phase === 'ready') {
      const center = FILM_SETS[this.scene!.set].center;
      club.approach = { x: agent.position.x - center.x, z: agent.position.z - center.z, yaw: agent.rotation };
      club.phase = 'introduction'; club.elapsed = 0;
    } else if (target === 'act' && club.phase === 'listen') { club.phase = 'whisper'; club.elapsed = 0; }
    else if (target.startsWith('reflect:') && club.phase === 'question') {
      const choice = filmReflections('m1_club').find(choice => choice.id === target.slice(8));
      if (!choice) return '请选择手记里的一个具体问题。';
      const life = this.sandbox().neoLife!; const key = `${state.scene}:${state.step}`;
      if (!state.reflections[key]) {
        state.reflections[key] = choice.id; life.choices[key] = choice.id; life.philosophy[choice.id]++;
        life.journal.unshift({ day: life.day, time: this.world.timeOfDay, title: `${this.scene!.title} · ${choice.label}`, text: choice.response });
      }
      club.answer = choice.id; club.phase = 'reply'; club.elapsed = 0;
    }
    this.clubFrame(agent, 0, tick); return state.lastText;
  }
  apartmentFrame(agent: AgentState, dt: number, tick: number): void {
    const state = this.state;
    if (state?.scene === 'm1_wake_again' && !state.visiting) {
      this.wakeCallFrame(agent, dt, tick); return;
    }
    if (state?.scene !== 'm1_wake_up' || state.visiting) {
      this.sandbox().structures = this.sandbox().structures.filter(s => s.id !== 'film:apartment:door'); return;
    }
    if (!state || state.scene !== 'm1_wake_up' || state.visiting || !this.controls(agent)) return;
    if (!state.contact) {
      // Old saves had only computer and delivery objectives. Keep their completed history.
      if (state.completed.includes(state.scene)) state.step = this.scene!.steps.length;
      state.contact = { phase: state.completed.includes(state.scene) ? 'accepted' : state.step ? 'door' : 'idle', elapsed: 0 };
      delete state.started;
    }
    const contact = state.contact;
    const guests = [this.world.agents.get('choi')!, this.world.agents.get('dujour')!];
    if (guests.some(actor => actor.controller) && apartmentAfter(contact, 'door') && contact.phase !== 'accepted') {
      state.lastText = '门外的人物正由另一位玩家控制，来访停在当前进度。'; return;
    }
    const timed: Partial<Record<ApartmentPhase, number>> = { arrival: APARTMENT.arrival, signal: APARTMENT.signal, knocking: APARTMENT.knocking,
      opening: APARTMENT.opening, payment: APARTMENT.handover, retrieving: APARTMENT.retrieving, handover: APARTMENT.handover, invitation: 2, inspecting: 3 };
    const duration = timed[contact.phase];
    if (duration) contact.elapsed = Math.min(duration, contact.elapsed + Math.max(0, Math.min(.1, dt)));
    if (duration && contact.elapsed >= duration && contact.phase !== 'invitation') {
      const next: Partial<Record<ApartmentPhase, ApartmentPhase>> = { arrival: 'signal', signal: 'reply', knocking: 'door', opening: 'payment', payment: 'book', retrieving: 'disk', handover: 'invitation', inspecting: 'noticed' };
      const previous = contact.phase; contact.phase = next[previous]!; contact.elapsed = 0; agent.currentAction = null;
      if ((previous === 'payment' || previous === 'handover') && !contact.paid) { this.sandbox().neoLife!.money += 2000; contact.paid = true; }
      if (previous !== 'arrival' && previous !== 'signal' && previous !== 'opening') this.advance(apartmentText(contact), agent, tick);
    }
    for (const actor of guests) {
      if (actor.controller) continue;
      const saved = actor.currentAction;
      const pose = actor.id === 'choi' ? APARTMENT.choi : APARTMENT.dujour;
      this.place(actor, this.scene!, filmPosition(this.scene!.set, pose.x, pose.z)); actor.rotation = pose.yaw;
      if (actor.id === 'dujour' && apartmentAfter(contact, 'invitation')) actor.rotation = pose.yaw + (.35 - pose.yaw) * (contact.phase === 'invitation' ? Math.min(1, contact.elapsed / 2) : 1);
      actor.currentAction = dt === 0 && savedApartmentIdle(state, saved, actor.id) ? saved
        : { type: 'idle', parameters: { resolved: true, contact: { ...contact, role: actor.id } }, startedAt: tick, duration: 1, progress: 0 };
    }
    if (apartmentLocked(state)) {
      const pose = apartmentAtComputer(contact.phase) ? apartmentComputerPose(contact) : contact.phase === 'payment' ? apartmentPaymentPose(contact.elapsed)
        : contact.phase === 'retrieving' ? contact.propMotion === 'minidisc' ? APARTMENT.book : { x: 6, z: 3.95, yaw: 0 } : contact.phase === 'opening' ? APARTMENT.openDoor : APARTMENT.door;
      agent.position = filmPosition(this.scene!.set, pose.x, pose.z); agent.rotation = pose.yaw; agent.velocity = { x: 0, y: 0, z: 0 };
      if (dt > 0 || !savedApartmentIdle(state, agent.currentAction, 'neo'))
        agent.currentAction = { type: 'idle', parameters: { player: true, resolved: true, contact: { ...contact, role: 'neo' } }, startedAt: tick, duration: 1, progress: 0 };
      state.checkpoint = { ...agent.position };
    }
    if (contact.phase === 'disk') {
      agent.currentAction ??= { type: 'idle', parameters: { player: true, resolved: true }, startedAt: tick, duration: 1, progress: 0 };
      agent.currentAction.parameters.contact = { ...contact, role: 'neo' };
    }
    const seal = 'film:apartment:door';
    if (apartmentDoor(contact) >= .8) this.sandbox().structures = this.sandbox().structures.filter(s => s.id !== seal);
    else if (!this.sandbox().structures.some(s => s.id === seal)) this.sandbox().structures.push({ id: seal, kind: 'barricade', owner: 'matrix', position: filmPosition(this.scene!.set, 0, APARTMENT.doorZ), matrix: true, health: 1,
      film: { scene: state.scene, width: APARTMENT.doorWidth, depth: .28, height: 6.5 } });
    state.lastText = apartmentText(contact);
  }
  private wakeCallFrame(agent: AgentState, dt: number, tick: number): void {
    const state = this.state;
    if (!state || state.scene !== 'm1_wake_again' || state.visiting || !this.controls(agent)) return;
    const call = state.wakeCall ??= { phase: state.step ? 'done' : 'ringing', elapsed: 0, nightmare: state.office?.outcome !== 'escaped' };
    const duration = call.phase === 'waking' ? WAKE_CALL.waking : call.phase === 'pickup' ? WAKE_CALL.pickup
      : call.phase === 'listening' ? WAKE_CALL.listening : call.phase === 'reply' ? WAKE_CALL.reply : call.phase === 'leaving' ? WAKE_CALL.leaving : 0;
    if (duration) call.elapsed = Math.min(duration, call.elapsed + Math.max(0, Math.min(.1, dt)));
    if (duration && call.elapsed >= duration) {
      const previous = call.phase;
      if (previous === 'leaving') {
        agent.currentAction = null;
        this.advance('Neo 亲手打开 101 房门，走入楼道。Adams Street 的雨夜在下一次切换中出现。', agent, tick);
        this.command(agent, 'next', tick); return;
      }
      const next: Partial<Record<WakeCallPhase, WakeCallPhase>> = { waking: 'ringing', pickup: 'listening', listening: 'decision', reply: 'done' };
      call.phase = next[previous]!; call.elapsed = 0;
      if (previous === 'waking') {
        agent.position = filmPosition(this.scene!.set, APARTMENT.bedside.x, APARTMENT.bedside.z); agent.rotation = APARTMENT.bedside.yaw;
        agent.velocity = { x: 0, y: 0, z: 0 }; agent.currentAction = null; state.checkpoint = { ...agent.position };
      }
      if (previous === 'reply') {
        agent.currentAction = null; this.advance('Morpheus 约你到 Adams Street 桥下。接应车辆会在那里找到你。', agent, tick);
      }
    }
    if (wakeCallLocked(state)) {
      const before = { ...agent.position }; const root = wakeCallRoot(call);
      agent.position = filmPosition(this.scene!.set, root.x, root.z); agent.rotation = root.yaw;
      agent.velocity = dt > 0 ? { x: (agent.position.x - before.x) / dt, y: 0, z: (agent.position.z - before.z) / dt } : { x: 0, y: 0, z: 0 };
      if (dt > 0 || !savedWakeCallIdle(state, agent))
        agent.currentAction = { type: 'idle', parameters: { player: true, resolved: true, wakeCall: { ...call } }, startedAt: tick, duration: 1, progress: 0 };
      state.checkpoint = { ...agent.position };
    } else if (call.phase === 'ringing' || call.phase === 'done') agent.currentAction = null;
    const seal = 'film:apartment:door';
    const crossedDoor = call.phase === 'leaving' && call.elapsed >= 1.1;
    if (state.step >= this.scene!.steps.length || crossedDoor || wakeCallDoor(call) >= .8)
      this.sandbox().structures = this.sandbox().structures.filter(s => s.id !== seal);
    else if (!this.sandbox().structures.some(s => s.id === seal))
      this.sandbox().structures.push({ id: seal, kind: 'barricade', owner: 'matrix', position: filmPosition(this.scene!.set, 0, APARTMENT.doorZ), matrix: true, health: 1,
        film: { scene: state.scene, width: APARTMENT.doorWidth, depth: .28, height: 6.5 } });
    state.lastText = wakeCallText(call);
  }
  private wakeCallAct(agent: AgentState, target: string, tick: number): string {
    const state = this.state!; this.wakeCallFrame(agent, 0, tick); const call = state.wakeCall!;
    if (target !== 'act') return state.lastText;
    if (state.step === 1) {
      if (call.phase !== 'done') return state.lastText;
      if (!this.near(agent, this.step!)) return '先走到 101 房门内侧，再转动把手。';
      call.phase = 'leaving'; call.elapsed = 0;
    } else if (call.phase === 'ringing') {
      if (!this.near(agent, this.step!)) return '先走到工作台旁正在响的座机前。';
      call.phase = 'pickup'; call.elapsed = 0;
    } else if (call.phase === 'decision') { call.phase = 'reply'; call.elapsed = 0; }
    this.wakeCallFrame(agent, 0, tick); return state.lastText;
  }
  private apartmentAct(agent: AgentState, target: string, tick: number): string {
    const state = this.state!; this.apartmentFrame(agent, 0, tick); const contact = state.contact!;
    if (!this.near(agent, this.step!)) return '走近当前目标，再与眼前的物品或来客互动。';
    if (apartmentAfter(contact, 'door') && ['choi', 'dujour'].some(id => this.world.agents.get(id)!.controller)) return state.lastText;
    if (target === 'contact:wait' && contact.phase === 'noticed') {
      const life = this.sandbox().neoLife!; state.checkpoint = { ...agent.position };
      life.deferredContact = state; life.contactSignal = true; life.choices.white_rabbit = 'wait';
      this.releaseCast(); delete life.journey;
      agent.currentLocation = 'neo_apartment';
      this.sandbox().structures = this.sandbox().structures.filter(s => s.id !== 'film:apartment:door');
      agent.currentAction = null; agent.velocity = { x: 0, y: 0, z: 0 };
      life.journal.unshift({ day: life.day, time: this.world.timeOfDay, title: '先过完今天', text: '白兔线索和交易已记下。你暂时没有接受邀请；回到家后仍可继续这条联系。' });
      return '你暂时回到日常生活。线索、交易与门口的决定已保存。';
    }
    if (target === 'contact:follow' && contact.phase === 'noticed') {
      contact.phase = 'accepted'; contact.elapsed = 0; this.sandbox().neoLife!.choices.white_rabbit = 'follow';
      this.sandbox().neoLife!.philosophy.agency++; this.advance(apartmentText(contact), agent, tick); return state.lastText;
    }
    if (target !== 'act') return state.lastText;
    const next: Partial<Record<ApartmentPhase, ApartmentPhase>> = { idle: 'signal', reply: 'knocking', door: 'opening', book: 'retrieving', disk: 'handover', invitation: 'inspecting' };
    const phase = next[contact.phase];
    if (phase) {
      contact.phase = phase; contact.elapsed = 0;
      if (phase === 'signal') contact.chairMotion = 'stepping';
      if (phase === 'signal' || phase === 'retrieving') contact.propMotion = 'minidisc';
      if (phase === 'inspecting') {
        const life = this.sandbox().neoLife!; if (!life.evidence.includes('white_rabbit')) life.evidence.push('white_rabbit');
      }
      this.apartmentFrame(agent, 0, tick);
    }
    return state.lastText;
  }
  workdayFrame(agent: AgentState, dt: number, tick: number): boolean {
    const state = this.state;
    if (!state || state.scene !== 'm1_boss' || state.visiting || !this.controls(agent)) return false;
    const workday = state.workday ??= { phase: state.step === 0 ? 'waiting' : 'delivered', elapsed: 0 };
    const manager = this.world.agents.get('rhineheart')!; const courier = this.world.agents.get('courier')!;
    const busy = ['waiting', 'briefing', 'answer'].includes(workday.phase) ? manager.controller : courier.controller;
    if (busy) { state.lastText = '当前人物正由另一位玩家控制；交谈和快递停在原处，等待对方结束。'; return workdayLocked(state); }
    if (workday.phase === 'released' && this.near(agent, this.step!) && dt > 0) { workday.phase = 'delivery'; workday.elapsed = 0; }
    const duration = workday.phase === 'briefing' ? OFFICE_WORKDAY.briefing : workday.phase === 'signing' ? OFFICE_WORKDAY.signing
      : ['delivery', 'delivered'].includes(workday.phase) ? OFFICE_DELIVERY_SECONDS : 0;
    if (duration) workday.elapsed = Math.min(duration, workday.elapsed + Math.min(.1, dt));
    if (workday.phase === 'briefing' && workday.elapsed >= duration) { workday.phase = 'answer'; workday.elapsed = 0; }
    if (workday.phase === 'delivery' && workday.elapsed >= duration) { workday.phase = 'signature'; workday.elapsed = 0; }
    if (workday.phase === 'signing' && workday.elapsed >= duration) { workday.phase = 'delivered'; workday.elapsed = 0; agent.currentAction = null; }
    for (const actor of [manager, courier]) {
      if (actor.controller) continue;
      const savedWorkday = actor.currentAction?.parameters.workday as typeof workday & { role: string } | undefined;
      const restoring = dt === 0 && savedWorkday?.phase === workday.phase && savedWorkday.elapsed === workday.elapsed && savedWorkday.role === actor.id;
      const root = actor === manager ? OFFICE_WORKDAY.manager : officeCourierRoot(workday);
      const previous = actor.position; actor.position = filmPosition('film_metacortex_floor', root.x, root.z); actor.rotation = root.yaw;
      actor.velocity = dt > 0 ? { x: (actor.position.x - previous.x) / dt, y: 0, z: (actor.position.z - previous.z) / dt } : restoring ? actor.velocity : { x: 0, y: 0, z: 0 };
      actor.currentLocation = 'film_metacortex_floor'; actor.isInMatrix = true;
      if (!restoring) actor.currentAction = { type: 'idle', parameters: { resolved: true, seated: actor === manager,
        workday: { ...workday, role: actor.id } }, startedAt: tick, duration: 1, progress: 0 };
    }
    const locked = workdayLocked(state);
    if (locked) {
      const root = workday.phase === 'signing' ? officeRecipientRoot(workday) : OFFICE_WORKDAY.neo;
      agent.position = filmPosition('film_metacortex_floor', root.x, root.z); agent.rotation = root.yaw; agent.velocity = { x: 0, y: 0, z: 0 };
      const restoring = dt === 0 && savedWorkdayIdle(workday, agent.currentAction);
      if (!restoring) agent.currentAction = { type: 'idle', parameters: { player: true, resolved: true, workday: { ...workday, role: 'neo' } }, startedAt: tick, duration: 1, progress: 0 };
      state.checkpoint = { ...agent.position };
    }
    if (!state.phone) state.lastText = workdayText(workday);
    return locked;
  }
  private workdayAct(agent: AgentState, tick: number): string {
    const state = this.state!; this.workdayFrame(agent, 0, tick); const workday = state.workday!;
    if (!this.near(agent, this.step!)) return state.step === 0 ? '走进玻璃主管办公室，到桌前再交谈。' : '回到自己的隔间后才能签收这份快递。';
    const actor = this.world.agents.get(state.step === 0 ? 'rhineheart' : 'courier')!;
    if (actor.controller) return state.lastText;
    if (workday.phase === 'waiting') { workday.phase = 'briefing'; workday.elapsed = 0; }
    else if (workday.phase === 'answer') {
      workday.phase = 'released'; workday.elapsed = 0; agent.currentAction = null;
      this.advance('你向 Rhineheart 表示明白，转身回自己的隔间。', agent, tick);
    } else if (workday.phase === 'released') { workday.phase = 'delivery'; workday.elapsed = 0; }
    else if (workday.phase === 'signature') { workday.phase = 'signing'; workday.elapsed = 0; }
    this.workdayFrame(agent, 0, tick); return state.lastText;
  }
  hotelFrame(agent: AgentState, dt: number, tick: number): void {
    const state = this.state; const hotel = state?.hotel;
    if (!state || !hotel || state.visiting || !this.controls(agent) || !['m1_pills', 'm1_mirror'].includes(state.scene)) return;
    const guide = this.world.agents.get('trinity')!;
    if (guide.controller) { state.lastText = 'Trinity 暂时无法带路，楼梯和当前进度已保留。'; return; }
    const center = FILM_SETS.film_lafayette.center;
    const local = { x: agent.position.x - center.x, y: agent.position.y - center.y + LAFAYETTE.upper, z: agent.position.z - center.z };
    if (!hotel.entered) hotel.progress = Math.min(hotel.progress, HOTEL_DOOR_PROGRESS);
    if (hotel.door !== undefined) hotel.door = Math.min(LAFAYETTE.doorSeconds, hotel.door + dt);
    if (hotel.knock !== undefined && hotel.door === undefined) {
      hotel.knock = Math.min(LAFAYETTE_KNOCK_SECONDS, hotel.knock + dt);
      const root = lafayetteKnockRoot(hotel); agent.position = filmPosition('film_lafayette', root.x, root.z); agent.rotation = root.yaw;
      agent.velocity = { x: 0, y: 0, z: 0 }; agent.currentLocation = 'film_lafayette'; agent.isInMatrix = true;
      if (dt > 0 || agent.currentAction?.type !== 'idle' || agent.currentAction.parameters.knock !== hotel.knock)
        agent.currentAction = { type: 'idle', parameters: { player: true, resolved: true, knock: hotel.knock }, startedAt: tick, duration: 1, progress: 0 };
      state.checkpoint = { ...agent.position };
      state.lastText = hotel.knock < .7 ? 'Neo 走近 1313 的木门，抬起右手。' : hotel.knock < 1.55 ? '三下敲门声穿过安静的十三层走廊。' : '门内传来脚步。Trinity 向后退开。';
      const guidePose = hotelRoutePose(hotel.progress); guide.position = filmPosition('film_lafayette', guidePose.x, guidePose.z); guide.rotation = -Math.PI / 2;
      guide.velocity = { x: 0, y: 0, z: 0 };
      if (dt > 0 || guide.currentAction?.type !== 'idle' || !guide.currentAction.parameters.hotelGuide)
        guide.currentAction = { type: 'idle', parameters: { resolved: true, hotelGuide: true }, startedAt: tick, duration: 1, progress: 0 };
      if (hotel.knock < LAFAYETTE_KNOCK_SECONDS) { this.sealHotelDoor(); return; }
      delete hotel.knock; delete hotel.knockFrom; hotel.door = 0; agent.currentAction = null;
    }
    if (hotel.door === LAFAYETTE.doorSeconds && local.y > 83 && local.x < 19.5 && Math.abs(local.z) < 4) {
      hotel.entered = true;
      hotel.welcome ??= { phase: 'approach', elapsed: 0 };
    }
    if (hotel.welcome) {
      if (hotel.welcome.phase !== 'done') this.welcomeFrame(agent, dt, tick);
      else this.sealHotelDoor();
      return;
    }
    const allowed = hotel.entered ? HOTEL_ROUTE_LENGTH : Math.min(HOTEL_DOOR_PROGRESS, hotelRouteProgress(local) + 7);
    const before = hotelRoutePose(hotel.progress);
    hotel.progress = Math.min(Math.max(hotel.progress, allowed), hotel.progress + dt * (allowed - hotel.progress > 12 ? 9.2 : 3.4));
    const pose = hotelRoutePose(hotel.progress);
    guide.position = { x: center.x + pose.x, y: center.y - LAFAYETTE.upper + pose.y, z: center.z + pose.z };
    guide.rotation = hotel.progress >= HOTEL_DOOR_PROGRESS && !hotel.entered ? -Math.PI / 2 : pose.yaw;
    guide.currentLocation = filmSetAt(guide.position, true)?.id ?? 'film_lafayette'; guide.isInMatrix = true;
    guide.velocity = dt > 0 ? { x: (pose.x - before.x) / dt, y: (pose.y - before.y) / dt, z: (pose.z - before.z) / dt } : { x: 0, y: 0, z: 0 };
    guide.currentAction = { type: hotel.progress > 0 && hotel.progress < allowed ? 'move_to' : 'idle', parameters: { resolved: true, hotelGuide: true }, startedAt: tick, duration: 1, progress: 0 };
    this.sealHotelDoor();
    if (!hotel.entered) {
      state.checkpoint = { ...agent.position };
      state.lastText = hotel.door !== undefined ? hotel.door < LAFAYETTE.doorSeconds ? 'TRINITY · 门开了。进去吧，Morpheus 在等你。' : '走过打开的 1313 房门，去见 Morpheus。'
        : hotel.progress >= HOTEL_DOOR_PROGRESS - .01 ? 'TRINITY · 就是这里。进去后，把你真正的疑问告诉他。按 G 敲门。'
        : distance(agent.position, filmPosition('film_lafayette', 24, 0)) < 4 ? '你先到了 1313 门前；Trinity 正从楼梯赶来，等她到场再敲门。'
        : Math.abs(local.y - 84) < 1 ? '十三层。跟随 Trinity 沿走廊来到 1313 房间。'
        : `TRINITY · 跟我来。我们去十三层。当前 ${Math.min(13, Math.floor(local.y / 7) + 1)} 层；你停下来时，我会等你。`;
    }
  }
  private welcomeFrame(agent: AgentState, dt: number, tick: number): void {
    const state = this.state; const welcome = state?.hotel?.welcome;
    if (!state || !welcome || state.visiting || !this.controls(agent)) return;
    const morpheus = this.world.agents.get('morpheus')!; const trinity = this.world.agents.get('trinity')!;
    if (morpheus.controller || trinity.controller) {
      state.lastText = '迎接演出已停在当前动作：Morpheus 或 Trinity 正由另一位玩家控制。'; return;
    }
    const duration = welcome.phase === 'approach' ? LAFAYETTE_WELCOME.approach
      : welcome.phase === 'handshake' ? LAFAYETTE_WELCOME.handshake
      : welcome.phase === 'departing' ? LAFAYETTE_WELCOME.departing : undefined;
    if (duration !== undefined) welcome.elapsed = Math.min(duration, welcome.elapsed + Math.min(.1, dt));
    if (duration !== undefined && welcome.elapsed >= duration) {
      if (welcome.phase === 'approach') { welcome.phase = 'ready'; welcome.elapsed = 0; }
      else if (welcome.phase === 'handshake') { welcome.phase = 'departing'; welcome.elapsed = 0; }
      else { welcome.phase = 'done'; welcome.elapsed = LAFAYETTE_WELCOME.departing; }
    }
    for (const role of ['neo', 'morpheus', 'trinity'] as const) {
      const actor = role === 'neo' ? agent : this.world.agents.get(role)!;
      const previous = actor.currentAction;
      const before = { ...actor.position }; const root = lafayetteWelcomeRoot(welcome, role);
      actor.position = filmPosition('film_lafayette', root.x, root.z); actor.rotation = root.yaw;
      actor.velocity = dt > 0 ? { x: (actor.position.x - before.x) / dt, y: 0, z: (actor.position.z - before.z) / dt } : { x: 0, y: 0, z: 0 };
      actor.currentLocation = 'film_lafayette'; actor.isInMatrix = true;
      actor.currentAction = { type: 'idle', parameters: { player: role === 'neo', resolved: true,
        seated: role === 'morpheus' && welcome.phase === 'done', welcome: { phase: welcome.phase, elapsed: welcome.elapsed, role } }, startedAt: tick, duration: 1, progress: 0 };
      if (dt === 0 && previous?.type === 'idle' && JSON.stringify(previous.parameters) === JSON.stringify(actor.currentAction.parameters)) actor.currentAction = previous;
    }
    state.checkpoint = { ...agent.position };
    state.lastText = welcome.phase === 'approach' ? welcome.elapsed < 1.35 ? '雷声掠过窗外。窗前的人影转过身，离开垂着薄纱的高窗。'
      : welcome.elapsed < 3.7 ? 'MORPHEUS · 终于见面了，Neo。Morpheus 向你走来，Trinity 退到一旁。'
      : 'NEO · 能见到你是我的荣幸。MORPHEUS · 荣幸属于我。'
      : welcome.phase === 'ready' ? 'Morpheus 在你面前伸出右手。按 G 握住他的手。'
      : welcome.phase === 'handshake' ? welcome.elapsed < 1.15 ? '你伸出右手。两人的手掌在房间中央握紧。' : 'MORPHEUS · 请坐。我们需要谈谈你一直在寻找的问题。'
      : welcome.phase === 'departing' ? welcome.elapsed < 1.5 ? 'Morpheus 向 Trinity 点头。她转身推开通往相邻房间的门。'
        : 'Trinity 穿过相邻房门。Morpheus 走向两把开裂的酒红色皮椅。'
      : 'Morpheus 已在对面的皮椅落座。走到空椅前，按 G 开始交谈。';
    if (welcome.phase === 'done') {
      agent.currentAction = null; agent.velocity = { x: 0, y: 0, z: 0 };
      trinity.currentAction = null; trinity.velocity = { x: 0, y: 0, z: 0 };
    }
    this.sealHotelDoor();
  }
  private sealHotelDoor(): void {
    const hotel = this.state?.hotel; const id = 'film:lafayette:door';
    if (!hotel || hotel.door !== undefined && hotel.door >= LAFAYETTE.doorSeconds * .75) {
      this.sandbox().structures = this.sandbox().structures.filter(s => s.id !== id); return;
    }
    if (!this.sandbox().structures.some(s => s.id === id)) this.sandbox().structures.push({ id, kind: 'barricade', owner: 'matrix', position: filmPosition('film_lafayette', LAFAYETTE.door.x, LAFAYETTE.door.z), matrix: true, health: 1,
      film: { scene: 'm1_pills', width: LAFAYETTE.door.width, depth: LAFAYETTE.door.depth, height: LAFAYETTE.door.height } });
  }
  private mirrorGuideFrame(agent: AgentState, tick: number): void {
    const state = this.state, guide = state?.mirrorGuide;
    if (state?.scene !== 'm1_mirror' || !guide || state.visiting || state.awakening) return;
    const morpheus = this.world.agents.get('morpheus');
    const dt = Math.max(0, Math.min(1, tick - guide.lastTick) * .5);
    guide.lastTick = tick;
    if (!morpheus || morpheus.controller || !agent.controller) return;
    const before = mirrorGuidePose(guide.progress);
    const center = FILM_SETS.film_lafayette.center;
    const local = { x: agent.position.x - center.x, z: agent.position.z - center.z };
    const projected = mirrorGuideProgress(local), nearest = mirrorGuidePose(projected);
    const ahead = Math.hypot(local.x - nearest.x, local.z - nearest.z) < 4 && projected > guide.progress + 1;
    if (guide.rise !== undefined && guide.rise < 1) guide.rise = Math.min(1, guide.rise + dt);
    else if (!guide.done && (distance(agent.position, filmPosition('film_lafayette', before.x, before.z)) < 8 || ahead))
      guide.progress = Math.min(MIRROR_GUIDE_LENGTH, guide.progress + dt * 3.2);
    guide.done = guide.progress >= MIRROR_GUIDE_LENGTH;
    const pose = mirrorGuidePose(guide.progress);
    morpheus.position = filmPosition('film_lafayette', pose.x, pose.z); morpheus.rotation = pose.yaw;
    morpheus.currentLocation = 'film_lafayette'; morpheus.isInMatrix = true;
    morpheus.velocity = dt > 0 ? { x: (pose.x - before.x) / dt, y: 0, z: (pose.z - before.z) / dt } : { x: 0, y: 0, z: 0 };
    morpheus.currentAction = { type: guide.done || dt === 0 || guide.progress === 0 ? 'idle' : 'move_to',
      parameters: { resolved: true, seated: guide.progress === 0 && (guide.rise ?? 0) === 0, mirrorGuide: guide.progress,
        mirrorRise: guide.rise ?? (guide.progress > 0 ? 1 : 0) }, startedAt: tick, duration: 1, progress: 0 };
    if (!guide.done) state.lastText = 'Morpheus 起身，穿过会客厅后门走向追踪室。跟上他；你落后时他会停下等你。';
    else state.lastText = 'Morpheus 已在追踪室等候。走到椅子右侧按 G 坐下，Trinity 会接上电极。';
  }
  restoreAmbushSpace(): void {
    const center = FILM_SETS.film_ambush_house.center;
    const state = this.state;
    if (state?.scene === 'm1_dejavu' && !state.visiting && state.step === 0 && !state.ambush && !state.ambushEscape && state.ambushApproach?.stairCat)
      state.ambushApproach.doorwayCat = true;
    const migrate = (position?: AgentState['position'], owner?: string): boolean => {
      if (!position) return false;
      if (Math.abs(position.x - center.x) < 9 && position.z > center.z + 12 && position.z < center.z + 29
        && Math.abs(position.y - center.y) <= .1 && playerBlocked(position, true)) {
        position.x = center.x; position.z = center.z + 8; return true;
      }
      const x = position.x - center.x, z = position.z - center.z, y = position.y - center.y, radius = 1.1;
      const touches = (wall: typeof AMBUSH_CAT_WALLS[number]) => y < wall.height
        && Math.abs(x - wall.x) < wall.width / 2 + radius && Math.abs(z - wall.z) < wall.depth / 2 + radius;
      const covering = AMBUSH_CAT_WALLS.filter(touches);
      // Only the four added doorway walls can require this local recovery. Old
      // walls, rails, unsupported positions and the perimeter keep their rules.
      if (!covering.length || AMBUSH_WALLS.some(wall => !AMBUSH_CAT_WALLS.includes(wall) && touches(wall))
        || Math.abs(z) > FILM_SETS.film_ambush_house.depth / 2 - radius - .35
        || ambushStairsBlocked(x, z, y, radius) || Math.abs(groundHeight(position, true) - position.y) > .1) return false;
      const candidates = covering.flatMap(wall => [
        { ...position, x: center.x + wall.x - wall.width / 2 - radius - .01 },
        { ...position, x: center.x + wall.x + wall.width / 2 + radius + .01 },
        { ...position, z: center.z + wall.z - wall.depth / 2 - radius - .01 },
        { ...position, z: center.z + wall.z + wall.depth / 2 + radius + .01 },
      ]).filter(candidate => !playerBlocked(candidate, true, radius, this.sandbox().structures)
        && Math.abs(groundHeight(candidate, true, this.sandbox().structures) - position.y) < .01
        && [...this.world.agents.values()].every(other => other.id === owner || other.status !== 'alive'
          || other.currentLocation !== 'film_ambush_house' || distance(candidate, other.position) >= radius * 2))
        .sort((a, b) => distance(a, position) - distance(b, position));
      if (!candidates.length) return false;
      Object.assign(position, candidates[0]); return true;
    };
    for (const actor of this.world.agents.values()) if (actor.currentLocation === 'film_ambush_house' && migrate(actor.position, actor.id)) {
      actor.velocity = { x: 0, y: 0, z: 0 }; actor.targetPosition = null; actor.currentPath = [];
    }
    if (this.scene?.set === 'film_ambush_house') migrate(this.state?.checkpoint, state?.actor);
    migrate(this.state?.returnPosition, state?.actor);
    const actor = this.state && this.world.agents.get(this.state.actor);
    if (actor) { this.ambushFrame(actor, 0, this.world.simulationTick); this.ambushEscapeFrame(actor, 0, this.world.simulationTick); this.wetwall.frame(actor, { climb: 0, jump: false }, 0, this.world.simulationTick); this.sixth.frame(actor, { crouch: false, yaw: actor.rotation }, 0, this.world.simulationTick); this.basement.frame(actor, {}, 0, this.world.simulationTick); }
  }
  restoreOracleSpace(): void {
    const center = FILM_SETS.film_oracle_home.center;
    const journey = this.state, arrival = journey?.oracle?.arrival;
    const visitor = journey?.scene === 'm1_spoon' && !journey.visiting && arrival && arrival.phase !== 'done'
      ? this.world.agents.get(journey.actor) : undefined;
    const restoringArrival = visitor?.status === 'alive';
    const migrate = (position?: AgentState['position']): boolean => {
      if (!position || Math.abs(position.x - center.x) > 21 || position.z > center.z + 30 || position.y > center.y + 7.8) return false;
      if (position.z < center.z - 8) {
        if (!ORACLE_KITCHEN_CHAIRS.some(chair => Math.abs(position.x - center.x - chair.x) < chair.width / 2 + .65 && Math.abs(position.z - center.z - chair.z) < chair.depth / 2 + .65)) return false;
        position.x = center.x; return true;
      }
      const x = position.x - center.x;
      if (Math.abs(x) < 13 && !playerBlocked(position, true)) return false;
      position.x = center.x + Math.max(-8, Math.min(8, x)); position.z = Math.min(position.z, center.z + 28);
      if (playerBlocked(position, true)) position.x = center.x;
      return true;
    };
    for (const actor of this.world.agents.values()) if (actor.currentLocation === 'film_oracle_home'
      && !(actor.id === 'oracle' && (actor.currentAction?.parameters.oracleRequest || actor.currentAction?.parameters.oracleLast))) {
      const seat = ORACLE_WAITING_CAST[actor.id as keyof typeof ORACLE_WAITING_CAST];
      const waiting = this.state && !this.state.visiting && ['m1_spoon', 'm1_oracle'].includes(this.state.scene)
        && !actor.controller && actor.status === 'alive' && seat && actor.currentAction?.parameters.seated
        && (actor.currentAction.parameters.oracleWaiting as OracleWaitingGesture | undefined)?.kind === seat.kind
        && distance(actor.position, filmPosition('film_oracle_home', seat.x, seat.z)) < .001;
      const arriving = restoringArrival && !actor.controller && actor.status === 'alive' && (actor.id === 'morpheus' || actor.id === 'oracle_priestess');
      const request = actor.currentAction?.parameters.oracleRequest as OracleRequestGesture | undefined;
      const guiding = journey?.scene === 'm3_oracle_request' && !journey.visiting && journey.oracleRequest?.phase === 'guiding'
        && !actor.controller && actor.status === 'alive' && (actor.id === 'seraph' || actor.id === 'morpheus') && request?.role === actor.id;
      if (!arriving && !waiting && !guiding && migrate(actor.position)) {
        actor.velocity = { x: 0, y: 0, z: 0 }; actor.targetPosition = null; actor.currentPath = [];
      }
    }
    if (this.scene?.set === 'film_oracle_home') migrate(this.state?.checkpoint);
    migrate(this.state?.returnPosition);
    if (restoringArrival) this.oracleArrivalFrame(visitor, 0, this.world.simulationTick);
  }
  restoreApartmentSpace(): void {
    const center = FILM_SETS.film_anderson_flat.center;
    const life = this.sandbox().neoLife;
    const migrate = (position?: AgentState['position'] | null) => {
      if (!position || Math.abs(position.x - 5056) > 45 || Math.abs(position.z - 4096) > 48 || position.y < 0 || position.y >= 12) return;
      position.x += center.x - 5056; position.z += center.z - 4096;
    };
    for (const actor of this.world.agents.values()) if (actor.isInMatrix) {
      migrate(actor.position); migrate(actor.targetPosition); actor.currentPath.forEach(migrate);
      // Preserve scripted seated poses, but free a standing actor from newly solid furniture.
      const standingContact = life?.journey?.actor === actor.id && life.journey.scene === 'm1_wake_up' && !apartmentLocked(life.journey);
      if (['neo_apartment', 'film_anderson_flat'].includes(actor.currentLocation) && (life?.journey?.actor !== actor.id || standingContact) && insideLifeRoom(actor.position) === 'neo_apartment' && playerBlocked(actor.position, true)) {
        actor.position = standingContact ? filmPosition('film_anderson_flat', APARTMENT.computer.x, APARTMENT.computer.z) : lifeRoomCenter('neo_apartment')!;
        actor.velocity = { x: 0, y: 0, z: 0 };
        if (!standingContact) { actor.targetPosition = null; actor.currentPath = []; }
        if (standingContact && !life!.journey!.visiting) life!.journey!.checkpoint = { ...actor.position };
        if (actor.id === 'neo' && life?.activity) life.activity.position = { ...actor.position };
      }
    }
    for (const journey of [life?.journey, life?.deferredContact]) { migrate(journey?.checkpoint); migrate(journey?.returnPosition); }
    migrate(life?.lastStreetPosition); migrate(life?.activity?.position); migrate(life?.anomaly?.position);
    for (const item of [...this.sandbox().structures, ...this.sandbox().nodes, ...this.sandbox().threats]) if (item.matrix) migrate(item.position);
    for (const profile of Object.values(this.sandbox().profiles)) migrate(profile.job?.position);
    if (!life?.journey || life.journey.visiting || !['m1_wake_up', 'm1_wake_again'].includes(life.journey.scene))
      this.sandbox().structures = this.sandbox().structures.filter(s => s.id !== 'film:apartment:door');
  }
  restoreHotelSpace(): void {
    const actor = this.state && this.world.agents.get(this.state.actor);
    if (actor?.status === 'alive' && !actor.controller && this.state && lafayetteKnocking(this.state))
      this.hotelFrame(actor, 0, this.world.simulationTick);
    if (actor?.status === 'alive' && !actor.controller && this.world.agents.get('morpheus')?.status === 'alive') {
      this.pillFrame(actor, 0, this.world.simulationTick);
      if (this.state && lafayetteWelcomeLocked(this.state) && this.world.agents.get('trinity')?.status === 'alive')
        this.welcomeFrame(actor, 0, this.world.simulationTick);
    }
    if (this.state?.hotel) { this.sealHotelDoor(); return; }
    const center = FILM_SETS.film_lafayette.center;
    const migrate = (position?: AgentState['position']) => {
      if (position && Math.abs(position.x - center.x) < 24 && Math.abs(position.z - center.z) < 28 && position.y < 40) position.y += LAFAYETTE.upper;
    };
    for (const actor of this.world.agents.values()) if (actor.currentLocation === 'film_lafayette') migrate(actor.position);
    if (this.scene?.set === 'film_lafayette') migrate(this.state?.checkpoint);
    migrate(this.state?.returnPosition);
  }
  restoreAwakeningSpace(): void {
    const state = this.state; const scene = this.scene;
    if (!state || !scene || state.visiting) return;
    if (truthScene(state.scene)) {
      state.truthRecovery ??= { phase: state.scene === 'm1_truth_exit' ? 'ready' : state.step >= 2 ? 'question' : state.step === 1 ? 'rest' : 'unplug', elapsed: 0 };
      const actor = this.world.agents.get(state.actor);
      if (actor) this.truthFrame(actor, 0, this.world.simulationTick);
      return;
    }
    if (state.scene === 'm1_mirror' && state.awakening?.kind === 'mirror') {
      const trinity = this.world.agents.get('trinity');
      if (trinity && !trinity.controller) {
        trinity.position = filmPosition(scene.set, MIRROR_TRINITY.x, MIRROR_TRINITY.z);
        trinity.rotation = MIRROR_TRINITY.yaw;
        trinity.velocity = { x: 0, y: 0, z: 0 };
      }
    }
    if (state.scene === 'm1_mirror' && state.step >= scene.steps.length) {
      this.finishMirror(this.world.agents.get(state.actor)!, this.world.simulationTick);
      return;
    }
    if (state.scene === 'm1_mirror' && state.step === 0 && !state.awakening) {
      const actor = this.world.agents.get(state.actor);
      const oldTouch = filmPosition(scene.set, MIRROR_SEAT.x, MIRROR_SEAT.z);
      if (actor?.currentLocation === scene.set && distance(actor.position, oldTouch) < 1.35) {
        actor.position = filmStepPosition(scene, scene.steps[0]);
        state.checkpoint = { ...actor.position };
      }
      if (state.mirrorGuide && actor) {
        state.mirrorGuide.lastTick = this.world.simulationTick;
        this.mirrorGuideFrame(actor, this.world.simulationTick);
      }
    }
    if (state.scene === 'm1_pod' && state.awakening?.kind === 'rescue' && state.awakening.elapsed < AWAKENING_SECONDS.rescue && state.step >= scene.steps.length) {
      state.step = 1; state.completed = state.completed.filter(id => id !== 'm1_pod');
    }
    if (state.constructArrival && state.scene === 'm1_construct') {
      const actor = this.world.agents.get(state.actor);
      if (actor) this.awakeningFrame(actor, 0, this.world.simulationTick);
      return;
    }
    if (state.awakening || state.scene === 'm1_pod') {
      const actor = this.world.agents.get(state.actor);
      if (actor && awakeningLocked(state)) this.awakeningFrame(actor, 0, this.world.simulationTick);
      return;
    }
    const kind = state.scene === 'm1_recovery' && state.step === 0 ? 'recovery'
      : state.scene === 'm1_cabin' && state.step === 0 ? 'cabin'
      : state.scene === 'm1_cabin' && state.step === 2 ? 'core'
      : state.scene === 'm1_construct' && state.step === 0 ? 'construct'
      : state.scene === 'm1_desert' && state.step === 1 ? 'desert' : undefined;
    if (!kind) return;
    state.awakening = { kind, elapsed: 0, started: false };
    const actor = this.world.agents.get(state.actor);
    if (!actor) return;
    actor.currentLocation = scene.set; actor.isInMatrix = FILM_SETS[scene.set].world === 'matrix';
    this.stageCast();
    this.awakeningFrame(actor, 0, this.world.simulationTick);
  }
  restoreTrainingSpace(): void {
    const state = this.state; const scene = this.scene;
    if (!state || !scene || state.visiting) return;
    if (!state.training) {
      const kind = state.scene === 'm1_download' && state.step === 0 ? 'download'
        : state.scene === 'm1_jump' && state.step === 1 ? 'jump'
        : state.scene === 'm1_jump_return' ? 'jump_return'
        : state.scene === 'm1_red_dress' && state.step === 1 ? 'red_dress' : undefined;
      if (kind) state.training = { kind, elapsed: 0, started: false, ...(kind === 'jump' ? { jumpVersion: 2 } : {}) };
    }
    if (state.training?.kind === 'jump' && state.training.jumpVersion !== 2) {
      state.training.elapsed = Math.min(TRAINING_SECONDS.jump, state.training.elapsed * TRAINING_SECONDS.jump / 4);
      state.training.jumpVersion = 2;
      if (state.scene === 'm1_jump' && state.step === 1 && state.training.elapsed === TRAINING_SECONDS.jump) {
        const mentor = this.world.agents.get('morpheus');
        if (mentor?.status === 'alive' && mentor.health > 0 && !mentor.controller) {
          const pose = trainingRoot(state.training, 'morpheus');
          mentor.position = filmPosition(scene.set, pose.x, pose.z); mentor.rotation = pose.yaw;
          mentor.velocity = { x: 0, y: 0, z: 0 };
          mentor.currentAction = { type: 'idle', parameters: { resolved: true, training: { kind: 'jump', elapsed: state.training.elapsed, role: 'morpheus' } }, startedAt: this.world.simulationTick, duration: 1, progress: 0 };
        }
      }
    }
    if (state.scene === 'm1_jump' && state.step === 0) {
      const mentor = this.world.agents.get('morpheus');
      if (mentor?.status === 'alive' && mentor.health > 0 && !mentor.controller) {
        const pose = trainingRoot({ kind: 'jump', elapsed: 0, started: false }, 'morpheus');
        mentor.position = filmPosition(scene.set, pose.x, pose.z); mentor.rotation = pose.yaw;
        mentor.velocity = { x: 0, y: 0, z: 0 }; mentor.currentAction = null;
      }
    }
    if (state.scene === 'm1_dojo' && state.step === 0) {
      state.dojo ??= { dodged: false, combo: 0, hits: 0 };
      if (state.fighting && state.dojo.dodged && !state.dojo.complete && state.dojo.counterUntil === undefined)
        state.dojo.counterUntil = this.world.simulationTick + DOJO_COUNTER_TICKS;
    }
    const actor = this.world.agents.get(state.actor);
    if (actor && state.training && (trainingLocked(state) || state.downloadSetup || ['m1_download', 'm1_jump_return'].includes(state.scene) || state.training.kind === 'jump_fall')) this.trainingFrame(actor, 0, this.world.simulationTick);
  }
  meetingFrame(agent: AgentState, focus: boolean, dt: number, tick: number): void {
    const state = this.state;
    if (!state || !this.controls(agent) || !meetingLocked(state) || MEETING_CAST.some(id => this.world.agents.get(id)?.controller)) return;
    const encounter = state.meeting ??= { phase: state.step > 0 ? 'done' : 'ready', elapsed: 0, bugged: state.office?.bugged ?? state.office?.outcome !== 'escaped',
      approach: { ...MEETING_CAR.approach, yaw: -Math.PI / 2 } };
    if (encounter.phase === 'located' && focus) { encounter.phase = 'removing'; encounter.elapsed = 0; }
    const duration = MEETING_TIMING[encounter.phase as keyof typeof MEETING_TIMING];
    const step = Math.min(.1, dt);
    if (duration && (encounter.phase !== 'removing' || focus)) encounter.elapsed = Math.min(duration, encounter.elapsed + step);
    if (encounter.roadTime !== undefined) {
      if (encounter.phase === 'rolling') encounter.roadTime = meetingRollRoadTime(encounter.elapsed);
      else if (['scanning', 'located', 'removing', 'discarding', 'done', 'driving'].includes(encounter.phase)) {
        const ramp = Math.min(1, encounter.elapsed / 2);
        encounter.roadTime = Math.min(MEETING_DRIVE_SECONDS, encounter.roadTime + step * (encounter.phase === 'scanning' ? ramp * ramp * (3 - 2 * ramp) : 1));
      }
    }
    let finish = false;
    if (duration && encounter.elapsed >= duration) {
      if (encounter.phase === 'boarding') { encounter.phase = encounter.roadTime === 0 ? 'rolling' : 'choice'; encounter.elapsed = 0; }
      else if (encounter.phase === 'rolling') { encounter.phase = 'choice'; encounter.elapsed = 0; }
      else if (encounter.phase === 'reconsidering') { this.acceptMeeting(agent, tick); return; }
      else if (encounter.phase === 'scanning') { encounter.phase = encounter.bugged ? 'located' : 'done'; encounter.elapsed = 0; finish = !encounter.bugged; }
      else if (encounter.phase === 'removing') {
        if (state.office) state.office.bugged = false;
        encounter.phase = 'discarding'; encounter.elapsed = 0;
      } else if (encounter.phase === 'discarding') { encounter.phase = 'done'; encounter.elapsed = 0; finish = true; }
      else if (encounter.phase === 'driving') { encounter.phase = 'parked'; encounter.elapsed = 0; }
    }
    if (encounter.phase === 'driving' && encounter.roadTime !== undefined && encounter.roadTime >= MEETING_DRIVE_SECONDS) {
      encounter.phase = 'parked'; encounter.elapsed = 0;
    }
    this.stageMeetingCast(encounter, tick, false);
    if (encounter.phase === 'leaving' && encounter.elapsed >= MEETING_TIMING.leaving) {
      if (encounter.roadTime !== undefined) state.bridgeArrival = { phase: 'parked', elapsed: BRIDGE_ARRIVAL_SECONDS, parkedRoadTime: encounter.roadTime };
      state.checkpoint = { ...agent.position };
      delete state.meeting; agent.currentAction = null;
      state.lastText = '你回到了桥下。今晚还没有结束，可以走开，也可以再次上车。'; return;
    }
    if (encounter.phase === 'exiting' && encounter.elapsed >= MEETING_TIMING.exiting) {
      encounter.phase = 'outside'; encounter.elapsed = 0; agent.currentAction = null;
      state.checkpoint = { ...agent.position };
      state.lastText = '车停在旧楼的后巷。走到入口按 G，前往楼上的会面房间。'; return;
    }
    if (encounter.phase !== 'done') state.lastText = encounter.phase === 'boarding' ? '车门向后展开。你俯身跨过门槛，在 Trinity 身旁坐下。'
      : encounter.phase === 'rolling' ? encounter.elapsed < 3 ? 'Apoc 启动车辆，桥下的灯光从车窗旁掠过。Switch 举枪盯着 Neo。' : 'Neo 质疑这台仪器。Switch 让 Apoc 靠边停车，车轮在雨中的路缘缓缓停稳。'
      : encounter.phase === 'choice' ? 'SWITCH · 先接受检查。TRINITY · 你知道外面那条路会通向哪里。留下接受检查，或者现在下车；决定还在你手里。'
      : encounter.phase === 'hesitating' ? encounter.elapsed < 1.5 ? 'Neo 推开右后门，望向雨中的街道。Switch 的枪仍指着他。' : 'TRINITY · 你已经走过那条路，也知道它通向哪里。你可以关上门信任我，也可以真的离开。'
      : encounter.phase === 'reconsidering' ? 'Neo 看了 Trinity 一眼，把右后门关上。Switch 放低枪口；检查即将开始。'
      : encounter.phase === 'leaving' ? '你打开车门，退回雨中的桥下。Trinity 没有拉住你。'
      : encounter.phase === 'ready' ? 'Trinity 在身旁准备装置。按 G 开始检查。'
      : encounter.phase === 'driving' ? (encounter.roadTime ?? encounter.elapsed) >= MEETING_DRIVE_SECONDS - 8
        ? 'APOC · 前面就是 Lafayette。车辆转向旧楼后巷。'
        : encounter.elapsed < 8 ? 'APOC · 检查结束。我们继续去见 Morpheus。'
        : 'TRINITY · 他会回答你的问题。先想清楚：你愿意知道多少？雨中的街灯从车窗旁退去。'
      : encounter.phase === 'parked' ? '已经抵达 Lafayette。车完全停稳了，按 G 打开右后门下车。'
      : encounter.phase === 'exiting' ? '你打开车门，俯身走出后座，站到旧楼旁。'
      : encounter.phase === 'scanning' ? encounter.elapsed < 3 ? '车重新开动。你向后靠，露出腹部；Trinity 把扫描装置移到身体上方。' : '街灯掠过车窗。探头贴在腹部，微弱的脉冲出现在监视器上。'
      : encounter.phase === 'located' ? '扫描发现了移动的异物。按住 G 保持身体稳定，让 Trinity 抽出追踪器。'
      : encounter.phase === 'removing' ? focus ? '保持稳定。Trinity 拉动泵杆，透明收集筒里的压力正在改变。' : '你暂时停止配合。装置停在原处；继续按住 G 才会抽取。'
      : '追踪器已经离开身体。Trinity 把收集装置移到窗边，将它弹入雨中。';
    if (finish) this.advance(encounter.bugged ? this.step!.text! : '扫描完成，没有发现追踪装置。Trinity 收起仪器，确认接头安全。', agent, tick);
  }
  private stageMeetingCast(encounter: MeetingEncounter, tick: number, preserveActions: boolean): void {
    for (const role of ['neo', ...MEETING_CAST] as const) {
      const actor = this.world.agents.get(role)!; const pose = meetingRoot(encounter, role);
      actor.position = filmPosition(this.scene!.set, pose.x, pose.z); actor.rotation = pose.yaw;
      actor.velocity = { x: 0, y: 0, z: 0 }; actor.currentLocation = this.scene!.set; actor.isInMatrix = true;
      const saved = actor.currentAction?.parameters.meeting as MeetingGesture | undefined;
      if (preserveActions && actor.currentAction?.type === 'idle' && saved?.role === role && saved.phase === encounter.phase
        && saved.elapsed === encounter.elapsed && saved.bugged === encounter.bugged && saved.roadTime === encounter.roadTime) continue;
      actor.currentAction = { type: 'idle', parameters: { player: role === 'neo', resolved: true, meeting: { phase: encounter.phase, elapsed: encounter.elapsed, bugged: encounter.bugged, roadTime: encounter.roadTime, role } }, startedAt: tick, duration: 1, progress: 0 };
    }
  }
  restoreMeetingFrame(agent: AgentState, tick: number): boolean {
    const state = this.state;
    if (!state || !this.controls(agent) || !meetingLocked(state) || MEETING_CAST.some(id => this.world.agents.get(id)?.controller)) return false;
    if (state.meeting) this.stageMeetingCast(state.meeting, tick, true);
    else this.meetingFrame(agent, false, 0, tick);
    return true;
  }
  private acceptMeeting(agent: AgentState, tick: number): void {
    const state = this.state!; const encounter = state.meeting!;
    this.advance('Neo 关上车门，决定留下接受检查。', agent, tick);
    encounter.phase = 'scanning'; encounter.elapsed = 0; state.scene = 'm1_bug'; state.step = 0;
    this.enter(FILM_SCENE_BY_ID.m1_bug, tick, { ...agent.position });
    this.meetingFrame(agent, false, 0, tick);
  }
  bridgeArrivalFrame(agent: AgentState, dt: number, tick: number): void {
    const state = this.state;
    if (!state || state.scene !== 'm1_bridge' || state.visiting || state.meeting || !state.bridgeArrival || state.bridgeTail?.phase === 'failed') return;
    const arrival = state.bridgeArrival;
    if (!this.controls(agent) || MEETING_CAST.some(id => this.world.agents.get(id)?.controller)) return;
    if (arrival.phase === 'approaching') arrival.elapsed = Math.min(BRIDGE_ARRIVAL_SECONDS, arrival.elapsed + Math.min(.1, dt));
    if (arrival.elapsed >= BRIDGE_ARRIVAL_SECONDS && arrival.phase === 'approaching') {
      arrival.phase = 'parked'; state.lastText = '轿车从身后驶来，在桥下靠边停稳。Trinity 从后座示意你靠近右后门。';
    }
    const car = arrival.parkedRoadTime === undefined ? bridgeArrivalPose(arrival.elapsed) : meetingCarPose({ phase: 'ready', elapsed: 0, roadTime: arrival.parkedRoadTime });
    let body = this.sandbox().structures.find(structure => structure.id === 'film:bridge:car');
    if (!body) {
      body = { id: 'film:bridge:car', kind: 'barricade', owner: 'matrix', position: filmPosition(this.scene!.set, car.x, car.z), matrix: true,
        health: 1, film: { scene: 'm1_bridge', width: MEETING_CAR.width, depth: MEETING_CAR.depth, height: MEETING_CAR.height } };
      this.sandbox().structures.push(body);
    } else body.position = filmPosition(this.scene!.set, car.x, car.z);
    const seated: MeetingEncounter = { phase: 'ready', elapsed: 0, bugged: false, approach: { ...MEETING_CAR.approach, yaw: -Math.PI / 2 } };
    for (const role of MEETING_CAST) {
      const actor = this.world.agents.get(role)!; const pose = meetingRoot(seated, role, car);
      actor.position = filmPosition(this.scene!.set, pose.x, pose.z); actor.rotation = pose.yaw;
      actor.velocity = { x: 0, y: 0, z: 0 }; actor.currentLocation = this.scene!.set; actor.isInMatrix = true;
      actor.currentAction = { type: 'idle', parameters: { meeting: { phase: 'ready', elapsed: 0, bugged: false, roadTime: arrival.parkedRoadTime, role } }, startedAt: tick, duration: 1, progress: 0 };
    }
  }
  private bridgeTailFrame(agent: AgentState, tick: number): void {
    const state = this.state;
    if (!state || state.scene !== 'm1_bridge' || state.visiting || state.meeting || !(state.office?.bugged ?? state.office?.outcome === 'captured')) return;
    const tail = state.bridgeTail ??= { phase: 'tracking', alert: 0, lastTick: tick, attempts: 0, spawned: false };
    if (tail.phase !== 'tracking') {
      if (tail.phase === 'failed') this.restoreBridgeCapture(agent, tick);
      tail.lastTick = tick; return;
    }
    const threat = this.sandbox().threats.find(item => item.id === 'bridge:tail');
    if (!threat && tail.spawned) {
      tail.phase = 'evaded'; tail.lastTick = tick;
      state.lastText = '追踪特工失去了这次接头位置。体内的装置仍在；上车后还必须接受检查。';
      return;
    }
    if (!threat) {
      const position = filmPosition(this.scene!.set, BRIDGE_TAIL.spawnX, BRIDGE_TAIL.spawnZ);
      this.sandbox().threats.push({ id: 'bridge:tail', scene: state.scene, kind: 'agent', patrol: true, yaw: Math.PI,
        position, matrix: true, health: 80, maxHealth: 80, target: agent.id, stunUntil: tick, lastStrike: tick - 10 });
      tail.spawned = true;
    }
    const pursuit = threat ?? this.sandbox().threats.find(item => item.id === 'bridge:tail')!;
    const seconds = Math.min(1, Math.max(0, tick - tail.lastTick)) * .5; tail.lastTick = tick;
    if (!seconds) return;
    const dx = agent.position.x - pursuit.position.x; const dz = agent.position.z - pursuit.position.z;
    const gap = Math.hypot(dx, dz);
    if (tick >= pursuit.stunUntil && gap > .01) {
      const step = Math.min(gap, BRIDGE_TAIL.speed * seconds);
      const next = { ...pursuit.position, x: pursuit.position.x + dx / gap * step, z: pursuit.position.z + dz / gap * step };
      pursuit.yaw = Math.atan2(dx, dz);
      if (!playerBlocked(next, true, 1.1, this.sandbox().structures)) pursuit.position = next;
    }
    const range = distance(agent.position, pursuit.position); const previous = tail.alert;
    tail.alert = Math.max(0, Math.min(100, tail.alert + (range < BRIDGE_TAIL.noticeRange ? 14 : -10) * seconds));
    if (range <= BRIDGE_TAIL.captureRange && tail.alert >= BRIDGE_TAIL.captureAlert && tick >= pursuit.stunUntil) {
      tail.phase = 'failed'; agent.velocity = { x: 0, y: 0, z: 0 };
      this.stageBridgeCapture(agent, pursuit, tick);
      state.lastText = '追踪器把你的位置暴露给尾随的特工。他在桥下拦住了你。J 打开手记，从桥下入口重试。';
    } else if (previous < 35 && tail.alert >= 35) state.lastText = '后方的脚步正在逼近。追踪器仍在体内；赶到轿车右后门，别停在桥下。';
  }
  private stageBridgeCapture(agent: AgentState, threat: SandboxThreat, tick: number): void {
    agent.currentAction = { type: 'idle', parameters: { bridgeCaught: { x: threat.position.x, z: threat.position.z } },
      startedAt: tick, duration: 1, progress: 0 };
  }
  restoreBridgeCapture(agent: AgentState, tick: number): boolean {
    const state = this.state;
    if (state?.scene !== 'm1_bridge' || state.visiting || state.meeting || state.bridgeTail?.phase !== 'failed' || !this.controls(agent)) return false;
    if (agent.currentAction?.type === 'idle' && agent.currentAction.parameters.bridgeCaught) return true;
    const threat = this.sandbox().threats.find(item => item.id === 'bridge:tail');
    if (!threat) return false;
    this.stageBridgeCapture(agent, threat, tick);
    return true;
  }
  interrogationFrame(agent: AgentState, dt: number, tick: number): boolean {
    const state = this.state;
    if (!state || !this.controls(agent) || !interrogationLocked(state)) return false;
    if (INTERROGATION_CAST.some(id => this.world.agents.get(id)?.controller)) return false;
    const encounter = state.interrogation!;
    if (encounter.phase === 'file' || encounter.phase === 'coercion') encounter.elapsed = Math.min(INTERROGATION_TIMING[encounter.phase], encounter.elapsed + Math.min(.1, dt));
    for (const role of ['neo', ...INTERROGATION_CAST] as const) {
      const actor = this.world.agents.get(role)!; const pose = interrogationRoot(encounter, role);
      actor.position = filmPosition(this.scene!.set, pose.x, pose.z); actor.rotation = pose.yaw;
      actor.velocity = { x: 0, y: 0, z: 0 }; actor.currentLocation = this.scene!.set; actor.isInMatrix = true;
      const saved = actor.currentAction?.parameters.interrogation as InterrogationGesture | undefined;
      if (dt !== 0 || actor.currentAction?.type !== 'idle' || saved?.role !== role || saved.phase !== encounter.phase || saved.elapsed !== encounter.elapsed) {
        actor.currentAction = { type: 'idle', parameters: { player: role === 'neo', resolved: true, interrogation: { phase: encounter.phase, elapsed: encounter.elapsed, role } }, startedAt: tick, duration: 1, progress: 0 };
      }
    }
    const t = encounter.elapsed;
    state.lastText = encounter.phase === 'file' ? t < 2 ? '椅脚擦过地面。Smith 在桌子的另一侧打开文件夹。' : 'SMITH · 公司职员和名叫 Neo 的黑客。档案把你的两种生活摆在一起。'
      : encounter.phase === 'response' ? 'SMITH · 帮我们找到 Morpheus，这些记录就可以被清除。你还没有答应。按 G 拒绝合作，要求通话。'
      : encounter.phase === 'done' ? '房间消失了。追踪器仍在身体里。按 G 从公寓中醒来。'
      : t < 2.4 ? 'NEO · 我不会替你们找他。我要求打电话。'
      : t < 5.3 ? '嘴唇开始粘连。你想继续说话，却发不出声音。'
      : t < 9.8 ? '你摸向嘴边，退到墙旁。两名特工绕过桌子，封住去路。'
      : t < 13.8 ? '特工抓住双臂，把你按在金属桌上。身体已经不再完全听从你。'
      : t < 17.6 ? 'Smith 从盒子里拿出细长的装置。透明外壳开始弯曲，像活物一样伸展。'
      : t < 21.5 ? '装置落在腹部，弯曲的足肢抓住皮肤，向内钻入。'
      : '追踪器已经消失在皮肤下面。顶灯变得模糊，房间逐渐远去。';
    if (encounter.phase === 'coercion' && t >= INTERROGATION_TIMING.implanted) {
      state.office ??= { alert: 100, suspicion: [], waypoints: [], lastTick: tick, guide: '', outcome: 'captured' };
      state.office.bugged = true;
    }
    if (encounter.phase === 'file' && t >= INTERROGATION_TIMING.file) {
      encounter.phase = 'response'; encounter.elapsed = 0; this.advance(this.step!.text!, agent, tick); this.interrogationFrame(agent, 0, tick);
    } else if (encounter.phase === 'coercion' && t >= INTERROGATION_TIMING.coercion) {
      encounter.phase = 'done'; this.advance(this.step!.text!, agent, tick); this.interrogationFrame(agent, 0, tick);
    }
    return true;
  }
  pillFrame(agent: AgentState, dt: number, tick: number): void {
    const state = this.state;
    if (!state || !this.controls(agent) || !pillLocked(state)) return;
    if (this.world.agents.get('morpheus')?.controller) return;
    const pills = state.pills!; const life = this.sandbox().neoLife!;
    const previous = [agent.currentAction, this.world.agents.get('morpheus')!.currentAction];
    const duration = pills.phase === 'seating' ? PILL_TIMING.seat : pills.phase === 'talking' ? PILL_TALK_SECONDS[pills.conversation!.beat]
      : pills.phase === 'offering' ? PILL_TIMING.offer : PILL_TIMING.take;
    if (pills.phase !== 'choice') pills.elapsed = Math.min(duration, pills.elapsed + Math.min(.1, dt));
    const root = pillRoot(pills);
    agent.position = filmPosition(this.scene!.set, root.x, root.z); agent.rotation = root.yaw; agent.velocity = { x: 0, y: 0, z: 0 };
    agent.currentAction = { type: 'idle', parameters: { player: true, resolved: true, pills: { phase: pills.phase, elapsed: pills.elapsed, choice: pills.choice, conversation: pills.conversation, role: 'neo' } }, startedAt: tick, duration: 1, progress: 0 };
    const morpheus = this.world.agents.get('morpheus')!;
    morpheus.position = filmPosition(this.scene!.set, -PILL_ROOM.seat, PILL_ROOM.z); morpheus.rotation = Math.PI / 2; morpheus.velocity = { x: 0, y: 0, z: 0 };
    morpheus.currentAction = { type: 'idle', parameters: { seated: true, pills: { phase: pills.phase, elapsed: pills.elapsed, choice: pills.choice, conversation: pills.conversation, role: 'morpheus' } }, startedAt: tick, duration: 1, progress: 0 };
    if (dt === 0) for (const [index, actor] of [agent, morpheus].entries()) {
      const action = previous[index];
      if (action?.type === 'idle' && JSON.stringify(action.parameters) === JSON.stringify(actor.currentAction!.parameters)) actor.currentAction = action;
    }
    state.lastText = pills.phase === 'seating' ? '你在对面的皮椅上坐下。Morpheus 等你安静下来。'
      : pills.phase === 'talking' ? pillTalkCue(pills).text
      : pills.phase === 'offering' ? pills.conversation ? 'MORPHEUS · 蓝色让你回到熟悉的生活；红色让你继续追索真相。我不能替你承担这个选择。'
        : pills.elapsed < 2 ? '你在对面的皮椅上坐下。Morpheus 等你安静下来。' : 'MORPHEUS · 我能让你看见另一面，但是否继续，只能由你决定。'
      : pills.phase === 'choice' ? '两只手掌停在面前。红色，继续追问；蓝色，回到日常。你可以慢慢决定。'
      : pills.elapsed < 2.15 ? `你伸手拿取${pills.choice === 'red' ? '红色' : '蓝色'}药丸。`
      : pills.elapsed < 4.1 ? '你把药丸送入口中。Morpheus 收回双手，注视着你。'
      : pills.elapsed < 8.6 ? '拿起桌上的水杯，用一口水吞下药丸。'
      : '杯子放回桌上。你离开皮椅，这个决定已经发生。';
    if (pills.phase === 'seating' && pills.elapsed >= PILL_TIMING.seat) {
      pills.phase = 'talking'; pills.elapsed = 0; this.pillFrame(agent, 0, tick);
    } else if (pills.phase === 'offering' && pills.elapsed >= PILL_TIMING.offer) {
      pills.phase = 'choice'; pills.elapsed = 0;
      this.advance(this.step!.text!, agent, tick); this.pillFrame(agent, 0, tick);
    } else if (pills.phase === 'taking' && pills.elapsed >= PILL_TIMING.take) {
      pills.phase = 'done'; agent.currentAction = null;
      morpheus.currentAction.parameters.pills = { phase: 'done', elapsed: pills.elapsed, choice: pills.choice, role: 'morpheus' };
      life.choices.pill = pills.choice!;
      if (pills.choice === 'blue') { this.releaseCast(); delete life.journey; this.returnToLife(tick); }
      else {
        life.philosophy.agency++;
        this.advance('红色药丸已经吞下。Morpheus 起身穿过后门，带你前往追踪室。', agent, tick);
        this.command(agent, 'next', tick);
      }
    }
  }
  crossingFrame(agent: AgentState, dt: number, tick: number): boolean {
    const state = this.state;
    if (!state || !this.controls(agent) || !windowCrossing(state)) return false;
    const office = state.office!;
    if (dt === 0 && agent.currentAction?.parameters.crossing === office.crossing) return true;
    const from = officeRetreat(state)?.from, delta = Math.min(.1, dt);
    office.crossing = from ? Math.max(0, office.crossing! - delta) : Math.min(OFFICE_CROSSING_SECONDS, office.crossing! + delta);
    const pose = officeCrossingPose(office.crossing);
    agent.position = filmPosition('film_metacortex_floor', pose.x, pose.z); agent.position.y += pose.y;
    agent.rotation = pose.yaw; agent.velocity = { x: 0, y: 0, z: 0 };
    if (from) {
      // Fade the live starting position into the authored path before the sill contact.
      const t = Math.max(0, 1 - (OFFICE_CROSSING_SECONDS - office.crossing) / .8), remaining = t * t * (3 - 2 * t);
      agent.position.x += (from.x - OFFICE_RETREAT_WINDOW.x) * remaining;
      agent.position.y += (from.y - OFFICE_RETREAT_WINDOW.y) * remaining;
      agent.position.z += (from.z - OFFICE_RETREAT_WINDOW.z) * remaining;
      agent.rotation += Math.atan2(Math.sin(from.yaw), Math.cos(from.yaw)) * remaining;
    }
    agent.currentAction = { type: 'idle', parameters: { player: true, resolved: true, crossing: office.crossing, phone: heldPhone(state) }, startedAt: tick, duration: 1, progress: 0 };
    if (from) {
      state.lastText = 'Neo 扶住窗沿，从外侧窄台翻回办公室。';
      if (office.crossing <= 1e-6) this.capture(agent, tick, 'Neo 已经回到室内。特工正在走近，电话中的联系尚未结束。', true);
      return true;
    }
    state.lastText = office.crossing < 1.7 ? '左手撑住窗台。慢慢抬起左腿，手机仍贴在耳边。' : office.crossing < 3.5 ? '身体穿过窗口，先把左脚探向外沿。' : office.crossing < 5.4 ? '右腿越过窗沿。脚下踩稳后，再松开扶着窗台的手。' : '两脚已经落在窄台上。沿幕墙前往远端的维修架。';
    if (office.crossing >= OFFICE_CROSSING_SECONDS) {
      const position = { ...agent.position }; delete office.crossing;
      const next = FILM_SCENE_BY_ID.m1_ledge;
      state.scene = next.id; state.step = 0;
      this.enter(next, tick, position); agent.rotation = pose.yaw;
      this.restorePhoneFrame(agent, tick);
    }
    return true;
  }
  restoreOfficeSpace(): void {
    const center = FILM_SETS.film_metacortex_floor.center;
    const life = this.sandbox().neoLife;
    const migrate = (position?: AgentState['position'] | null): boolean => {
      if (!position || Math.abs(position.z - 4096) > 70) return false;
      const oldLedge = Math.abs(position.x - 6016) < 45;
      if (!oldLedge && Math.abs(position.x - 5696) > 75) return false;
      position.x = oldLedge ? center.x + OFFICE_LEDGE_OFFSET + (position.x - 6016) : center.x + (position.x - 5696);
      position.z = center.z + (oldLedge ? 4096 - position.z : position.z - 4096); position.y += center.y - 1;
      return oldLedge;
    };
    for (const actor of this.world.agents.values()) if (actor.isInMatrix) {
      if (migrate(actor.position)) actor.rotation = Math.PI - actor.rotation;
      migrate(actor.targetPosition); actor.currentPath.forEach(migrate);
    }
    for (const journey of [life?.journey, life?.deferredContact]) {
      migrate(journey?.checkpoint); migrate(journey?.returnPosition);
      journey?.office?.searches?.forEach(search => migrate(search?.position));
    }
    migrate(life?.activity?.position); migrate(life?.anomaly?.position); migrate(life?.lastStreetPosition);
    for (const item of [...this.sandbox().structures, ...this.sandbox().nodes, ...this.sandbox().threats]) if (item.matrix) migrate(item.position);
    OFFICE_PATROLS.forEach((route, i) => {
      const guard = this.sandbox().threats.find(t => t.id === `office:${i}` && t.patrol);
      if (guard && Math.abs(guard.position.x - center.x) < 4.4 && Math.abs(guard.position.y - center.y) < 2
        && guard.position.z - center.z < -24.5 && guard.position.z - center.z > -34) {
        guard.position = metacortexPosition(route[0].x, route[0].z, 1);
      }
    });
    for (const profile of Object.values(this.sandbox().profiles)) migrate(profile.job?.position);
    const neo = this.world.agents.get('neo');
    if (life?.activity && !life.journey && ['work', 'coworker'].includes(life.activity.id) && neo?.isInMatrix
      && neo.currentLocation === 'metacortex_office' && neo.position.y < 8 && distance(neo.position, metacortexPosition()) < 40) {
      const point = life.activity.id === 'work' ? metacortexPosition(14, 6.7, 1) : metacortexPosition(0, 17, 1);
      neo.position = { ...point }; life.activity.position = { ...point };
      life.lift = { floor: 1, target: 1, phase: 'idle', elapsed: 0 };
    }
    if (neo && life?.journey?.scene === 'm1_ledge' && !life.journey.visiting
      && life.journey.office?.outcome === 'captured' && !life.journey.office.custody) {
      this.returnToOfficeCustody(neo, this.world.simulationTick);
    }
  }
  windowFrame(agent: AgentState, dt: number, tick: number): boolean {
    const state = this.state;
    if (!state || !this.controls(agent) || !windowOpening(state)) return false;
    const office = state.office!;
    if (dt === 0 && agent.currentAction?.parameters.window === office.window) return true;
    office.window = Math.min(OFFICE_WINDOW.seconds, office.window! + Math.min(.1, dt));
    agent.position = filmPosition(this.scene!.set, OFFICE_WINDOW.approachX, OFFICE_WINDOW.approachZ); agent.rotation = -Math.PI / 2;
    agent.velocity = { x: 0, y: 0, z: 0 };
    agent.currentAction = { type: 'idle', parameters: { player: true, resolved: true, window: office.window, phone: heldPhone(state) }, startedAt: tick, duration: 1, progress: 0 };
    state.lastText = office.window < .7 ? '左手扶住窗上的把手，手机仍在耳边。' : office.window < 1.2 ? '转动把手，窗锁松开。' : '窗扇向外推开。风声涌入，街道远在脚下。';
    if (office.window >= OFFICE_WINDOW.seconds) this.advance(this.step!.text!, agent, tick);
    return true;
  }
  restorePhoneFrame(agent: AgentState, tick: number): boolean {
    const state = this.state;
    if (state?.scene === 'm1_phone_escape' && state.actor === agent.id) {
      this.restoreWellsSpace();
      const phone = state.openingPhone;
      if (!state.visiting && phone && (phone.phase === 'connected'
        || phone.phase === 'done' && phone.aftermath && phone.aftermath.elapsed < WELLS_AFTERMATH.bootShot))
        state.lastText = wellsConnectionCaption(phone);
    }
    if (this.openingPhoneFrame(agent, 0, tick)) return true;
    const phone = state && heldPhone(state);
    if (!state || !phone || !this.controls(agent) || windowOpening(state) || windowCrossing(state)) return false;
    const saved = agent.currentAction?.parameters.phone as typeof phone | undefined;
    if (agent.currentAction?.type !== 'idle' || saved?.phase !== phone.phase || saved.elapsed !== phone.elapsed) {
      agent.velocity = { x: 0, y: 0, z: 0 };
      agent.currentAction = { type: 'idle', parameters: { player: true, resolved: true, phone: { ...phone } }, startedAt: tick, duration: 1, progress: 0 };
    }
    return true;
  }
  phoneFrame(agent: AgentState, dt: number, tick: number): void {
    const state = this.state;
    if (!state || !this.controls(agent) || !phoneLocked(state)) return;
    const phone = state.phone!;
    if (phone.phase !== 'ready') phone.elapsed = Math.min(phone.phase === 'pickup' ? OFFICE_CONTACT.pickupSeconds : OFFICE_CONTACT.answerSeconds, phone.elapsed + Math.min(.1, dt));
    agent.position = filmPosition(this.scene!.set, OFFICE_CONTACT.x, OFFICE_CONTACT.z); agent.rotation = Math.PI;
    agent.velocity = { x: 0, y: 0, z: 0 };
    agent.currentAction = { type: 'idle', parameters: { player: true, resolved: true, phone: { ...phone } }, startedAt: tick, duration: 1, progress: 0 };
    if (phone.phase === 'pickup' && phone.elapsed >= OFFICE_CONTACT.pickupSeconds) { phone.phase = 'ready'; phone.elapsed = 0; }
    state.lastText = phone.phase === 'ready' ? '号码没有显示。手机仍在响，按 G 打开滑盖接听。'
      : phone.phase === 'pickup' ? '写着 Thomas Anderson 的快递里，装着一部正在响铃的手机。'
      : phone.elapsed < 2 ? '滑盖弹开，电话接通。'
      : phone.elapsed < 5 ? 'MORPHEUS · 我知道你一直在找我。现在先听清楚，有人正在找你。'
      : phone.elapsed < 8 ? 'MORPHEUS · 看一眼通道，特工已经到达这一层。留在原地会被带走。'
      : 'MORPHEUS · 保持通话。低下身体，借隔间挡住视线，换到对面的空隔间。';
    if (phone.phase === 'answering' && phone.elapsed >= OFFICE_CONTACT.answerSeconds) {
      phone.phase = 'connected'; this.advance(state.lastText, agent, tick);
    }
  }
  ambushFrame(agent: AgentState, dt: number, tick: number): void {
    const state = this.state;
    if (!state || !this.controls(agent) || state.visiting || state.scene !== 'm1_dejavu' || state.ambushEscape) return;
    const roles = Object.keys(AMBUSH_COMPANY) as AmbushCompanion[];
    const occupied = roles.some(id => this.world.agents.get(id)?.controller);
    const approach = state.ambushApproach, delta = Math.max(0, Math.min(.1, dt)), center = FILM_SETS[this.scene!.set].center;
    if (approach) {
      const progress = ambushRouteProgress(agent.position.x - center.x, agent.position.y - center.y, agent.position.z - center.z, approach.stairCat);
      const arrived = this.near(agent, this.scene!.steps[0]);
      for (const role of roles) {
        const actor = this.world.agents.get(role); if (!actor || actor.controller || this.unavailable(role)) continue;
        const before = { ...actor.position }, velocity = { ...actor.velocity }, length = ambushRouteLength(role, approach.stairCat);
        if (!occupied && !approach.ready && state.step === 0 && delta > 0) {
          const goal = arrived ? length : Math.min(length, progress + AMBUSH_COMPANY[role].offset);
          const next = Math.min(Math.max(approach.progress[role], goal), approach.progress[role] + Math.max(4.2, Math.hypot(agent.velocity.x, agent.velocity.z) * 1.08) * delta);
          const root = ambushRouteRoot(next, role, approach.stairCat), candidate = { ...filmPosition(this.scene!.set, root.x, root.z), y: center.y + root.y };
          const clear = distance(candidate, agent.position) >= 2.7 || distance(candidate, agent.position) >= distance(before, agent.position);
          if (clear && !playerBlocked(candidate, true, 1.1, this.sandbox().structures)
            && roles.every(other => other === role || distance(candidate, this.world.agents.get(other)!.position) >= (approach.stairCat ? 2.25 : 2.7))) approach.progress[role] = next;
        }
        const root = ambushRouteRoot(approach.progress[role], role, approach.stairCat), watching = (state.ambush?.elapsed ?? 0) >= (approach.doorwayCat ? AMBUSH_CAT_DOORWAY.repeat : approach.stairCat ? AMBUSH_CAT_STAIRS.repeat : 4.5);
        this.place(actor, this.scene!, { ...filmPosition(this.scene!.set, root.x, root.z), y: center.y + root.y });
        actor.rotation = watching ? Math.atan2(agent.position.x - actor.position.x, agent.position.z - actor.position.z) : root.yaw;
        actor.velocity = delta > 0 ? { x: (actor.position.x - before.x) / delta, y: (actor.position.y - before.y) / delta, z: (actor.position.z - before.z) / delta } : velocity;
        actor.currentAction = { type: 'idle', parameters: { resolved: true, ambushEscort: { role, progress: approach.progress[role], watching, stairCat: approach.stairCat } }, startedAt: tick, duration: 1, progress: 0 };
      }
      if (!approach.ready) {
        approach.ready = roles.every(role => approach.progress[role] >= ambushRouteLength(role, approach.stairCat) - .001);
        state.lastText = occupied ? '同行者正由另一位玩家控制，楼梯上的队伍与当前进度已保留。'
          : approach.ready ? approach.doorwayCat ? '同伴停在上层楼梯旁。望向右侧敞开的门洞，按 G 观察黑猫。'
            : approach.stairCat ? '同伴停在上层楼梯旁。留意走下楼的黑猫，按 G 开始观察。' : '六人来到上层走廊。留意门前的黑猫，靠近后按 G。'
            : arrived ? '同伴正在通过上层平台。留出通道，等他们到齐再观察黑猫。'
              : '跟随前面的同伴，沿电梯旁的两段楼梯上楼。到平台后向右让出楼梯口，停下时他们会等你。';
        state.checkpoint = { ...agent.position };
      }
    }
    if (approach?.stairCat && state.ambush) state.ambush.paused = occupied || !this.near(agent, this.scene!.steps[0]);
    if (occupied || approach && !approach.ready || state.step !== 0 || !state.ambush || !this.near(agent, this.step!)) return;
    const seconds = approach?.doorwayCat ? AMBUSH_CAT_DOORWAY.seconds : approach?.stairCat ? AMBUSH_CAT_STAIRS.seconds : AMBUSH_SECONDS;
    state.ambush.elapsed = Math.min(seconds, state.ambush.elapsed + Math.min(.1, dt));
    const time = state.ambush.elapsed;
    state.lastText = approach?.doorwayCat ? time < AMBUSH_CAT_DOORWAY.repeat ? '右侧门洞后，一只黑猫沿平整地板从右向左经过，消失在门框后。'
      : time < AMBUSH_CAT_DOORWAY.rewrite ? '同一只黑猫，又以同样的步伐经过门洞。Trinity 转向 Neo：既视感通常是 Matrix 的故障，说明有人改动了这里。'
        : '原来的门与窗被砖墙封死。Morpheus 示意离开楼梯，去检查走廊出口。'
      : approach?.stairCat ? time < AMBUSH_CAT_STAIRS.repeat ? '一只黑猫从平台经过，伸展身体，沿木楼梯走下去。'
      : time < AMBUSH_CAT_STAIRS.rewrite ? '同一只猫，又以同样的步伐走下楼梯。Trinity 转向 Neo：这里的系统被改动了。'
        : '原来的门与窗被砖墙封死。Morpheus 示意离开楼梯，去检查走廊出口。'
      : time < 4 ? '一只黑猫从门前经过，伸展身体，继续向右。' : time < 8.3 ? '同一只猫，又做了同样的动作。Trinity 突然停住：系统正在改变这里。' : '外面的光线消失了。门与窗被砖墙封死，原来的出口已经不在了。';
    this.sealAmbush();
    if (time >= seconds) this.advance(this.step!.text!, agent, tick);
  }
  ambushEscapeFrame(agent: AgentState, dt: number, tick: number): void {
    const state = this.state, escape = state?.ambushEscape;
    if (!state || !escape || state.scene !== 'm1_dejavu' || state.visiting || !this.controls(agent)) return;
    const roles = ['apoc', 'switch', 'morpheus', 'trinity', 'cypher'] as const;
    const occupied = [...roles, 'mouse'].some(id => this.world.agents.get(id)?.controller);
    escape.paused = occupied;
    const delta = occupied || !agent.controller || agent.status !== 'alive' || ['failed', 'done'].includes(escape.phase) ? 0 : Math.max(0, Math.min(.1, dt));
    const center = FILM_SETS.film_ambush_house.center;
    const alarmBefore = escape.phase === 'alarm' ? escape.elapsed : AMBUSH_ESCAPE.alarm;
    if (escape.phase === 'alarm') {
      escape.elapsed = Math.min(AMBUSH_ESCAPE.alarm, escape.elapsed + delta);
      const mouse = this.world.agents.get('mouse');
      if (mouse && !mouse.controller) {
        if (!escape.mouseDead) {
          this.place(mouse, this.scene!, filmPosition(this.scene!.set, -18, -15)); mouse.rotation = Math.PI / 2;
          mouse.currentAction = { type: 'idle', parameters: { resolved: true, armed: true }, startedAt: tick, duration: 1, progress: 0 };
        }
        if (escape.elapsed >= AMBUSH_ESCAPE.mouse) { escape.mouseDead = true; mouse.status = 'dead'; mouse.health = 0; mouse.currentAction = null; }
      }
      if (escape.elapsed >= AMBUSH_ESCAPE.alarm) { escape.phase = 'descending'; escape.elapsed = 0; }
    }
    const roomTime = escape.phase === 'alarm' ? escape.elapsed : AMBUSH_ESCAPE.alarm;
    escape.roomGuards ??= [{ health: 64 }, { health: 64 }];
    for (const [index, saved] of escape.roomGuards.entries()) {
      const id = `film:ambush:room:${index}`, root = mouseRoomGuard(index, roomTime);
      let guard = this.sandbox().threats.find(threat => threat.id === id);
      if (!guard && saved.spawned) { saved.health = 0; continue; }
      if (!guard && saved.health > 0) {
        guard = { id, scene: 'm1_dejavu', kind: 'soldier', patrol: true, position: { x: center.x + root.x, y: center.y, z: center.z + root.z },
          yaw: root.yaw, matrix: true, health: saved.health, maxHealth: 64, target: 'mouse', stunUntil: 0, lastStrike: 0 };
        this.sandbox().threats.push(guard); saved.spawned = true;
      }
      if (!guard) continue;
      saved.health = guard.health;
      guard.position = { x: center.x + root.x, y: center.y, z: center.z + root.z };
      guard.yaw = root.yaw; guard.mouseRoom = { index, time: roomTime };
    }
    // The same saved clock drives room bodies, muzzle recoil and crossed shot
    // beats. A restored/paused frame must not replay effects or damage.
    if (delta > 0 && alarmBefore < AMBUSH_ESCAPE.alarm) {
      const mouse = this.world.agents.get('mouse');
      const shot = (source: string, target: string, from: AgentState['position'], destination: AgentState['position'], damage: number, downed = false, hand?: number) => {
        const length = distance(from, destination);
        this.onImpact?.({ source, target, position: destination, direction: { x: (destination.x - from.x) / length, y: (destination.y - from.y) / length, z: (destination.z - from.z) / length },
          damage, combo: 0, matrix: true, downed, shot: { from, hand, surface: 'body' } }, tick);
      };
      if (mouse) {
        for (const [index, beat] of MOUSE_ROOM_SHOTS.entries()) if (alarmBefore < beat && roomTime >= beat) {
          const guard = this.sandbox().threats.find(threat => threat.id === `film:ambush:room:${index % 2}`);
          if (!guard) continue;
          guard.health = Math.max(1, guard.health - 6); escape.roomGuards[index % 2].health = guard.health;
          shot(mouse.id, guard.id, { x: mouse.position.x + 2.6, y: mouse.position.y + 2.6, z: mouse.position.z + (index % 2 ? -.43 : .43) },
            { ...guard.position, y: guard.position.y + 1.55 }, 6, false, index % 2);
        }
        for (const [index, beat] of MOUSE_ROOM_RETURN.entries()) if (alarmBefore < beat && roomTime >= beat) {
          const guard = this.sandbox().threats.find(threat => threat.id === `film:ambush:room:${index % 2}`);
          if (!guard) continue;
          shot(guard.id, mouse.id, { x: guard.position.x - 1.8, y: guard.position.y + 2.5, z: guard.position.z },
            { ...mouse.position, y: mouse.position.y + 2.3 }, 0, beat === AMBUSH_ESCAPE.mouse);
        }
      }
    }
    if (escape.phase === 'call') {
      const duration = escape.callPerformance ? AMBUSH_CALL.approach + AMBUSH_CALL.duration : AMBUSH_ESCAPE.call;
      const next = Math.min(duration, escape.elapsed + delta);
      let clear = true;
      if (escape.callPerformance && escape.callStart) {
        const t = Math.min(1, next / AMBUSH_CALL.approach), progress = escape.callStart.trinityProgress + AMBUSH_CALL.advance * t * t * (3 - 2 * t);
        const root = ambushRetreatRoot(progress, 'trinity'), candidate = { x: center.x + root.x, y: center.y + root.y, z: center.z + root.z };
        const trinity = this.world.agents.get('trinity')!;
        clear = !playerBlocked(candidate, true, 1.1, this.sandbox().structures)
          && !ambushCompanyBlocked(trinity.position, candidate, [agent.position, ...roles.filter(role => role !== 'trinity').map(role => this.world.agents.get(role)!.position)]);
        if (clear) escape.progress.trinity = progress;
      }
      if (clear) escape.elapsed = next;
      if (escape.callPerformance && escape.elapsed >= AMBUSH_CALL.approach + AMBUSH_CALL.connected) escape.traced = true;
      if (escape.elapsed >= duration) {
        escape.phase = 'forming'; escape.elapsed = 0;
        this.advance('Tank 找到八楼的主排水管线墙。手机追踪已经暴露这一层；队伍必须去 808 室。', agent, tick);
        this.ambushEscapeCheckpoint(agent, 8, 'forming');
      }
    }
    if (escape.phase === 'phone' && escape.doff && escape.doff.elapsed < AMBUSH_DOFF.duration && delta > 0) {
      const next = escape.doff.elapsed + delta;
      escape.doff.elapsed = AMBUSH_DOFF.duration - next < 1e-8 ? AMBUSH_DOFF.duration : next;
      if (escape.doff.elapsed === AMBUSH_DOFF.duration) {
        this.ambushEscapeCheckpoint(agent, 8, 'phone');
        this.beginAmbushCall();
      }
    }
    const neo = ambushRetreatProgress(agent.position.x - center.x, agent.position.y - center.y, agent.position.z - center.z);
    const wall = { x: center.x + AMBUSH_ESCAPE.wetwall.x, y: center.y + AMBUSH_ESCAPE.wetwall.y, z: center.z + AMBUSH_ESCAPE.wetwall.z };
    for (const role of roles) {
      const actor = this.world.agents.get(role); if (!actor || actor.controller || this.unavailable(role)) continue;
      const doffing = role === 'morpheus' && escape.doff && escape.doff.elapsed < AMBUSH_DOFF.duration;
      const before = { ...actor.position }, velocity = { ...actor.velocity }, waiting = doffing || ['alarm', 'call', 'failed', 'done'].includes(escape.phase);
      // The two companions on the left wait for the returning right-hand line
      // to enter its stair flight. Otherwise both lines block the narrow mouth.
      const predecessor = role === 'trinity' ? 'morpheus' : role === 'cypher' ? 'trinity' : undefined;
      const merged = !predecessor || escape.progress[predecessor] - ambushRetreatShift(predecessor) >= 8.5;
      if (!waiting && merged && delta > 0) {
        const goal = ['forming', 'wetwall'].includes(escape.phase) ? ambushRetreatLength(role) : ambushRetreatGoal(role, neo, escape.phase);
        const next = Math.min(Math.max(escape.progress[role], goal), escape.progress[role] + Math.max(4.2, Math.hypot(agent.velocity.x, agent.velocity.z) * 1.08) * delta);
        const root = ambushRetreatRoot(next, role), candidate = { x: center.x + root.x, y: center.y + root.y, z: center.z + root.z };
        const clear = !ambushCompanyBlocked(before, candidate, [agent.position]);
        if (clear && !playerBlocked(candidate, true, 1.1, this.sandbox().structures)
          && !ambushCompanyBlocked(before, candidate, roles.filter(other => other !== role).map(other => this.world.agents.get(other)!.position))) escape.progress[role] = next;
      }
      const root = ambushRetreatRoot(escape.progress[role], role);
      this.place(actor, this.scene!, { x: center.x + root.x, y: center.y + root.y, z: center.z + root.z });
      const watching = ['window', 'phone', 'call'].includes(escape.phase) || escape.progress[role] >= ambushRetreatLength(role) - .001;
      actor.rotation = watching ? Math.atan2(agent.position.x - actor.position.x, agent.position.z - actor.position.z) : root.yaw;
      if (doffing) actor.rotation = escape.doff!.yaw;
      const calling = escape.callPerformance && escape.phase === 'call' && (role === 'morpheus' || role === 'trinity');
      const carrying = escape.callPerformance && role === 'morpheus' && ['forming', 'wetwall', 'done'].includes(escape.phase);
      if (calling && escape.callStart) {
        const start = role === 'morpheus' ? escape.callStart.morpheusYaw : escape.callStart.trinityYaw;
        const target = role === 'morpheus' ? Math.PI / 2 : -Math.PI / 2, t = Math.min(1, escape.elapsed / AMBUSH_CALL.approach);
        actor.rotation = start + Math.atan2(Math.sin(target - start), Math.cos(target - start)) * t * t * (3 - 2 * t);
        const leaving = Math.max(0, Math.min(1, (escape.elapsed - AMBUSH_CALL.approach - AMBUSH_CALL.lower) / (AMBUSH_CALL.duration - AMBUSH_CALL.lower)));
        actor.rotation += Math.atan2(Math.sin(root.yaw - actor.rotation), Math.cos(root.yaw - actor.rotation)) * leaving * leaving * (3 - 2 * leaving);
      }
      actor.velocity = delta > 0 ? { x: (actor.position.x - before.x) / delta, y: (actor.position.y - before.y) / delta, z: (actor.position.z - before.z) / delta } : velocity;
      actor.currentAction = { type: 'idle', parameters: { resolved: true, armed: !doffing && !calling && !carrying && (role !== 'morpheus' || escape.phase !== 'call'),
        ambushEscort: { role, progress: escape.progress[role], watching, retreat: true },
        ...(role === 'morpheus' && escape.doff ? { ambushDoff: { ...escape.doff } } : {}),
        ...(calling ? { ambushCall: { role, elapsed: escape.elapsed < AMBUSH_CALL.approach ? escape.elapsed : Math.min(AMBUSH_CALL.lower, escape.elapsed - AMBUSH_CALL.approach),
          ...(escape.elapsed < AMBUSH_CALL.approach ? { ready: true } : {}) } } : carrying ? { ambushCall: { role, elapsed: AMBUSH_CALL.lower } }
          : role === 'morpheus' && escape.phase === 'call' ? { phone: { phase: 'connected', elapsed: escape.elapsed } } : {}) }, startedAt: tick, duration: 1, progress: 0 };
    }
    const companyAt = (phase: 'window' | 'wetwall') => roles.every(role => escape.progress[role] >= (phase === 'wetwall'
      ? ambushRetreatLength(role) : ambushRetreatGoal(role, AMBUSH_WINDOW_PROGRESS, phase)) - .001);
    if (escape.phase === 'descending' && neo >= AMBUSH_WINDOW_PROGRESS - 4 && Math.abs(agent.position.y - center.y - AMBUSH_ESCAPE.window.y) < .3 && companyAt('window')) escape.phase = 'window';
    if (escape.phase === 'forming' && companyAt('wetwall')) escape.phase = 'wetwall';
    for (const [i, pursuer] of escape.pursuers.entries()) {
      const id = `film:ambush:pursuer:${i}`;
      let threat = this.sandbox().threats.find(t => t.id === id);
      if (!threat && pursuer.spawned) { pursuer.health = 0; continue; }
      if (!threat && pursuer.health > 0) {
        const root = ambushRetreatRoot(pursuer.progress);
        threat = { id, scene: 'm1_dejavu', kind: 'soldier', patrol: true, position: { x: center.x + root.x, y: center.y + root.y, z: center.z + root.z },
          yaw: root.yaw, matrix: true, health: pursuer.health, maxHealth: 64, target: agent.id, stunUntil: tick, lastStrike: tick };
        this.sandbox().threats.push(threat); pursuer.spawned = true;
      }
      if (!threat) continue;
      pursuer.health = threat.health;
      if (tick < threat.stunUntil) {
        const root = ambushRetreatRoot(pursuer.progress);
        if (distance(threat.position, { x: center.x + root.x, y: center.y + root.y, z: center.z + root.z }) > .001)
          pursuer.progress = pursuer.progress < 0 ? threat.position.z - center.z - 31.8
            : ambushRetreatProgress(threat.position.x - center.x, threat.position.y - center.y, threat.position.z - center.z);
        delete threat.ambushPursuit; continue;
      }
      if (delta > 0 && !['alarm', 'failed', 'done'].includes(escape.phase) && tick >= threat.stunUntil) {
        const before = ambushRetreatRoot(pursuer.progress), dx = center.x + before.x - threat.position.x, dz = center.z + before.z - threat.position.z, gap = Math.hypot(dx, dz);
        if (gap > .08) {
          const position = combatDisplace(threat.position, { x: dx / gap, y: 0, z: dz / gap }, Math.min(gap, AMBUSH_ESCAPE.speed * delta), true, this.sandbox().structures);
          position.y = groundHeight(position, true);
          if (!playerBlocked(position, true, 1.1, this.sandbox().structures)) threat.position = position;
          delete threat.ambushPursuit; continue;
        }
        const next = Math.min(ambushRetreatLength(), pursuer.progress + (escape.traced ? AMBUSH_ESCAPE.tracedSpeed : AMBUSH_ESCAPE.speed) * delta);
        const root = ambushRetreatRoot(next), candidate = { x: center.x + root.x, y: center.y + root.y, z: center.z + root.z };
        if (!playerBlocked(candidate, true, 1.1, this.sandbox().structures)
          && !ambushCompanyBlocked(threat.position, candidate, [agent.position, ...roles.map(role => this.world.agents.get(role)!.position)])
          && escape.pursuers.every((other, index) => index === i || other.health <= 0 || next <= other.progress - 3 || next >= other.progress + 3)) {
          pursuer.progress = next; threat.position = candidate; threat.yaw = root.yaw;
        }
      }
      threat.ambushPursuit = pursuer.progress;
    }
    const cutOff = escape.pursuers.some((pursuer, i) => {
      const threat = this.sandbox().threats.find(t => t.id === `film:ambush:pursuer:${i}`);
      if (!threat || pursuer.health <= 0 || tick < threat.stunUntil) return false;
      return [agent, ...roles.map(role => this.world.agents.get(role)!)].some(actor => meleeReach(threat.position, threat.yaw ?? 0, actor.position, 3, true, this.sandbox().structures));
    });
    if (delta > 0) escape.caught = cutOff ? escape.caught + delta : 0;
    if (escape.caught >= .8 && !['alarm', 'failed', 'done'].includes(escape.phase)) {
      escape.phase = 'failed'; agent.health = 0; agent.status = 'dead'; agent.velocity = { x: 0, y: 0, z: 0 }; agent.currentAction = null;
    }
    if (delta > 0 && escape.phase === 'descending') for (const landing of AMBUSH_RETREAT_LANDINGS) {
      if (landing.floor < escape.checkpoint.floor && neo >= landing.progress - .5 && Math.abs(agent.position.y - center.y - landing.point.y) < .15)
        this.ambushEscapeCheckpoint(agent, landing.floor, 'descending');
    }
    this.sealAmbush(); this.wetwall.seal(); state.lastText = ambushEscapeText(escape);
    if (escape.phase === 'wetwall' && companyAt('wetwall') && distance(agent.position, wall) < 3) {
      escape.phase = 'done'; this.advance(ambushEscapeText(escape), agent, tick);
    }
  }
  private ambushEscapeCheckpoint(agent: AgentState, floor: number, phase: 'descending' | 'phone' | 'forming' | 'wetwall'): void {
    const state = this.state!, escape = state.ambushEscape!;
    state.checkpoint = { ...agent.position };
    escape.checkpoint = { floor, phase, progress: { ...escape.progress }, pursuers: escape.pursuers.map(p => ({ ...p })), traced: escape.traced,
      ...(escape.doff ? { doff: { ...escape.doff } } : {}) };
  }
  private beginAmbushCall(): void {
    const escape = this.state!.ambushEscape!;
    escape.phase = 'call'; escape.elapsed = 0;
    if (escape.callPerformance) escape.callStart = { trinityProgress: escape.progress.trinity,
      trinityYaw: this.world.agents.get('trinity')!.rotation, morpheusYaw: this.world.agents.get('morpheus')!.rotation };
    else escape.traced = true;
  }
  private ambushEscapeAct(agent: AgentState, tick: number): string {
    const escape = this.state!.ambushEscape!, center = FILM_SETS.film_ambush_house.center;
    if ([...Object.keys(AMBUSH_COMPANY), 'mouse'].some(id => this.world.agents.get(id)?.controller)) escape.paused = true;
    if (escape.paused || ['alarm', 'descending', 'call', 'forming', 'wetwall', 'failed', 'done'].includes(escape.phase)) return ambushEscapeText(escape);
    if (escape.phase === 'window') {
      const point = AMBUSH_ESCAPE.window;
      if (distance(agent.position, { x: center.x + point.x, y: center.y + point.y, z: center.z + point.z }) > 4) return '走到八楼左侧被砖墙封死的窗前，再按 G。';
      escape.phase = 'phone'; this.ambushEscapeCheckpoint(agent, 8, 'phone');
    } else {
      const morpheus = this.world.agents.get('morpheus')!;
      if (distance(agent.position, morpheus.position) > 4) return '靠近 Morpheus，再按 G 决定冒险使用手机。';
      if (escape.doffPerformance && !escape.doff) escape.doff = { elapsed: 0, progress: escape.progress.morpheus, yaw: morpheus.rotation };
      else if (!escape.doff || escape.doff.elapsed >= AMBUSH_DOFF.duration) this.beginAmbushCall();
    }
    this.ambushEscapeFrame(agent, 0, tick); return this.state!.lastText;
  }
  ambushMovementPosition(agent: AgentState, before: AgentState['position'], after: AgentState['position']): AgentState['position'] {
    if (this.basement.active(agent)) return this.basement.movement(agent, before, after);
    if (!this.controls(agent) || this.state?.scene !== 'm1_dejavu' || !this.state.ambushEscape || this.state.visiting) return after;
    const position = ambushCompanyStep(before, after, Object.keys(AMBUSH_COMPANY).map(id => this.world.agents.get(id)!).filter(actor => actor.status === 'alive').map(actor => actor.position));
    return playerBlocked(position, true, 1.1, this.sandbox().structures) ? before : position;
  }
  private ensureBetrayal(kind: BetrayalEncounter['kind']): BetrayalEncounter {
    const state = this.state!;
    if (state.betrayal?.kind !== kind) {
      const done = state.completed.includes(state.scene) || state.step >= this.scene!.steps.length;
      const clearedBathroom = kind === 'bathroom' && state.step > 0;
      state.betrayal = { kind, phase: done ? 'done' : clearedBathroom ? 'sacrifice_ready' : 'ready', elapsed: 0, attempt: 0,
        repels: clearedBathroom || done && kind === 'bathroom' ? BETRAYAL.bathroom.requiredRepels : 0, rescued: done && kind === 'unplugged' ? 2 : 0,
        sixth: kind === 'bathroom' && state.wallExposure?.phase === 'done' ? true : undefined };
      if (state.betrayal.sixth && !done && !clearedBathroom) state.betrayal.fight = newBathroomFight();
    }
    return state.betrayal;
  }
  private betrayalOccupied(encounter: BetrayalEncounter): AgentState | undefined {
    const roles = encounter.kind === 'bathroom' ? ['smith', ...BATHROOM_ROLES, ...(encounter.sixth ? ['cypher'] : [])] : UNPLUGGED_ROLES.filter(role => role !== 'tank');
    return roles.map(id => this.world.agents.get(id)).find(actor => actor?.controller);
  }
  private stageBetrayalActor(role: BetrayalRole, encounter: BetrayalEncounter, dt: number, tick: number): void {
    const actor = this.world.agents.get(role); if (!actor || actor.controller && actor.id !== this.state!.actor) return;
    if (encounter.sixth && WETWALL_ROLES.includes(role as typeof WETWALL_ROLES[number]) && role !== 'morpheus') {
      const wall = this.state!.wetwall!, start = this.state!.wallExposure!.starts[role as typeof WETWALL_ROLES[number]], center = FILM_SETS.film_ambush_house.center;
      const elapsed = encounter.fight ? encounter.elapsed : encounter.phase === 'ready' ? 0 : encounter.phase === 'defending' ? encounter.elapsed : BETRAYAL.bathroom.hold;
      const spacing = role === 'neo' || role === 'trinity' ? 5.4 : 0;
      const y = Math.max(WETWALL_SHAFT.low + spacing, start.y - Math.min(elapsed, BETRAYAL.bathroom.hold) * 1.35), before = actor.position;
      actor.position = { x: center.x + start.x, y: center.y + y, z: center.z + start.z }; actor.rotation = Math.PI;
      actor.velocity = dt ? { x: 0, y: (actor.position.y - before.y) / dt, z: 0 } : { x: 0, y: 0, z: 0 };
      const pipeRole = role as typeof WETWALL_ROLES[number];
      actor.currentAction = { type: 'idle', parameters: { resolved: true, wetwall: { role: pipeRole, phase: 'done', elapsed: 0, start: wall.starts[pipeRole],
        entry: wetwallEntry(wall, pipeRole), progress: wetwallEntry(wall, pipeRole) + WETWALL_SHAFT.top - y, hanging: true, freed: true } }, startedAt: tick, duration: 1e9, progress: 0 };
      return;
    }
    if (encounter.kind === 'bathroom' && encounter.phase === 'defending' && role === 'smith' && !encounter.fight) return;
    const root = betrayalRoot(encounter, role); const before = { ...actor.position };
    actor.position = filmPosition(this.scene!.set, root.x, root.z); actor.rotation = root.yaw;
    if (encounter.sixth) actor.position.y += WETWALL_SHAFT.sixth;
    actor.velocity = dt > 0 ? { x: (actor.position.x - before.x) / dt, y: 0, z: (actor.position.z - before.z) / dt } : { x: 0, y: 0, z: 0 };
    actor.currentLocation = this.scene!.set; actor.isInMatrix = FILM_SETS[this.scene!.set].world === 'matrix';
    const connected = encounter.kind === 'unplugged' && ['neo', 'trinity', 'apoc', 'switch'].includes(role);
    const armed = encounter.kind === 'unplugged' && (role === 'cypher' && !['countering', 'reconnect', 'done'].includes(encounter.phase)
      || role === 'tank' && encounter.phase === 'countering');
    actor.currentAction = { type: 'idle', parameters: { player: role === this.state!.actor, resolved: true, seated: connected,
      floorSeated: role === 'dozer' || role === 'tank' && ['unplugging', 'aiming', 'window'].includes(encounter.phase), armed,
      betrayal: { ...encounter, role } }, startedAt: tick, duration: 1, progress: 0 };
    if (encounter.fight && (role === 'morpheus' || role === 'smith')) actor.currentAction.parameters.bathroom = { ...encounter.fight, role };
  }
  private clearBetrayalActions(): void {
    for (const actor of this.world.agents.values()) if (actor.currentAction?.parameters.betrayal) {
      actor.currentAction = null; actor.velocity = { x: 0, y: 0, z: 0 };
    }
  }
  betrayalFrame(agent: AgentState, dt: number, tick: number, gripping = false): boolean {
    const state = this.state;
    if (!state || !this.controls(agent) || state.visiting || !['m1_bathroom', 'm1_unplugged'].includes(state.scene)) return false;
    if (state.scene === 'm1_unplugged' && state.tvExit?.crosscut) return false;
    const encounter = this.ensureBetrayal(state.scene === 'm1_bathroom' ? 'bathroom' : 'unplugged');
    if (encounter.fight) return this.bathroomFightFrame(agent, encounter, gripping, dt, tick);
    if (encounter.phase === 'done') {
      this.clearBetrayalActions(); state.lastText = betrayalText(encounter); return false;
    }
    const occupied = this.betrayalOccupied(encounter);
    if (occupied && encounter.phase !== 'ready' && encounter.phase !== 'failed') {
      state.lastText = `${occupied.name} 正由另一位玩家控制，当前动作停在保存的位置。`;
      return betrayalLocked(state);
    }
    const delta = Math.max(0, Math.min(.1, dt));
    if (encounter.kind === 'bathroom') {
      const crew = encounter.sixth ? [...BATHROOM_ROLES, 'cypher' as const] : BATHROOM_ROLES;
      if (encounter.phase === 'defending') {
        encounter.elapsed = Math.min(BETRAYAL.bathroom.hold, encounter.elapsed + delta);
        for (const role of crew) this.stageBetrayalActor(role, encounter, dt, tick);
        if (encounter.elapsed >= BETRAYAL.bathroom.hold && (encounter.repels ?? 0) >= BETRAYAL.bathroom.requiredRepels) {
          this.clearThreats(); encounter.phase = 'sacrifice_ready'; encounter.elapsed = 0;
          this.advance('撤离通道已经争取到。Morpheus 仍要亲自把 Smith 从入口带开。', agent, tick);
          const smith = this.world.agents.get('smith'); if (smith && !smith.controller) this.stageBetrayalActor('smith', encounter, 0, tick);
        }
      } else if (encounter.phase === 'sacrifice') {
        encounter.elapsed = Math.min(BETRAYAL.bathroom.sacrifice, encounter.elapsed + delta);
        for (const role of ['morpheus', 'smith', ...crew] as BetrayalRole[]) this.stageBetrayalActor(role, encounter, dt, tick);
        state.checkpoint = { ...agent.position };
        if (encounter.elapsed >= BETRAYAL.bathroom.sacrifice) {
          encounter.phase = 'done'; this.sandbox().neoLife!.choices.morpheus_captured = 'sacrifice';
          this.clearBetrayalActions(); this.advance(this.step!.text!, agent, tick);
        }
      } else {
        for (const role of crew) this.stageBetrayalActor(role, encounter, 0, tick);
        if (encounter.phase === 'sacrifice_ready') this.stageBetrayalActor('smith', encounter, 0, tick);
      }
      state.lastText = betrayalText(encounter); return betrayalLocked(state);
    }

    const timed = ['unplugging', 'aiming', 'window', 'countering'].includes(encounter.phase);
    if (timed) encounter.elapsed = Math.min(betrayalDuration(encounter), encounter.elapsed + delta);
    if (encounter.phase === 'unplugging' && encounter.elapsed >= BETRAYAL.unplugged.unplugging) { encounter.phase = 'aiming'; encounter.elapsed = 0; }
    else if (encounter.phase === 'aiming' && encounter.elapsed >= BETRAYAL.unplugged.aiming) { encounter.phase = 'window'; encounter.elapsed = 0; }
    else if (encounter.phase === 'window' && encounter.elapsed >= BETRAYAL.unplugged.window) {
      encounter.phase = 'failed'; encounter.elapsed = BETRAYAL.unplugged.window; agent.health = 0; agent.status = 'dead'; agent.currentAction = null;
    } else if (encounter.phase === 'countering' && encounter.elapsed >= BETRAYAL.unplugged.countering) { encounter.phase = 'reconnect'; encounter.elapsed = 0; }
    for (const role of UNPLUGGED_ROLES) if (role !== 'tank' || encounter.phase !== 'ready') this.stageBetrayalActor(role, encounter, dt, tick);
    if (encounter.phase === 'failed') agent.currentAction = null;
    else if (betrayalLocked(state)) state.checkpoint = { ...agent.position };
    state.lastText = betrayalText(encounter); return betrayalLocked(state);
  }
  private bathroomFightFrame(agent: AgentState, encounter: BetrayalEncounter, gripping: boolean, dt: number, tick: number): boolean {
    const state = this.state!, fight = encounter.fight!;
    fight.paused = Boolean(this.betrayalOccupied(encounter));
    const delta = fight.paused || !agent.controller || agent.status !== 'alive' ? 0 : Math.max(0, Math.min(.1, dt));
    const before = fight.phase, damage = stepBathroomFight(fight, gripping, delta);
    agent.health = Math.max(0, agent.health - damage);
    if (agent.health <= 0) { agent.status = 'dead'; fight.phase = 'failed'; }
    if (delta > 0 && !['ready', 'failed', 'capture_ready', 'done'].includes(before)) encounter.elapsed = Math.min(BETRAYAL.bathroom.hold, encounter.elapsed + delta);
    encounter.phase = fight.phase === 'ready' ? 'ready' : fight.phase === 'failed' ? 'failed' : fight.phase === 'capture_ready' ? 'sacrifice_ready'
      : fight.phase === 'capturing' ? 'sacrifice' : fight.phase === 'done' ? 'done' : 'defending';
    if (!fight.paused) {
      for (const role of ['morpheus', 'smith', ...BATHROOM_ROLES, 'cypher'] as BetrayalRole[]) this.stageBetrayalActor(role, encounter, delta, tick);
      state.checkpoint = { ...agent.position };
    }
    if (damage > 0) this.onImpact?.({ source: 'smith', target: 'morpheus', position: { ...agent.position, y: agent.position.y + 2.5 },
      direction: { x: 0, y: 0, z: -1 }, damage, combo: 0, matrix: true, downed: agent.health === 0 }, tick);
    if (before !== 'capture_ready' && fight.phase === 'capture_ready') { this.advance('Morpheus 的反击使五名同伴离开六楼视线，Smith 仍挡在浴室里。', agent, tick); }
    if (before !== 'done' && fight.phase === 'done') {
      this.sandbox().neoLife!.choices.morpheus_captured = 'sacrifice';
      this.advance(this.step!.text!, agent, tick);
    }
    state.lastText = betrayalText(encounter); return true;
  }
  bathroomAction(agent: AgentState, kind: string, tick: number): string | undefined {
    const state = this.state, encounter = state?.betrayal, fight = encounter?.fight;
    if (!state || state.scene !== 'm1_bathroom' || state.visiting || !this.controls(agent) || !fight || !['attack', 'dodge', 'shoot', 'ability', 'ability2'].includes(kind)) return;
    fight.paused = Boolean(this.betrayalOccupied(encounter!));
    const result = bathroomFightAction(fight, kind);
    agent.health = Math.max(0, agent.health - result.damage);
    if (agent.health === 0) { agent.status = 'dead'; fight.phase = 'failed'; }
    if (result.impact) this.onImpact?.({ source: 'morpheus', target: 'smith', position: { ...this.world.agents.get('smith')!.position, y: agent.position.y + 2.5 },
      direction: { x: 0, y: 0, z: 1 }, damage: 0, combo: fight.counters % 3, matrix: true, downed: false }, tick);
    this.bathroomFightFrame(agent, encounter!, false, 0, tick); return state.lastText;
  }
  bathroomHit(agent: AgentState, threat: SandboxThreat): boolean {
    const state = this.state; const encounter = state?.betrayal;
    if (!state || state.scene !== 'm1_bathroom' || encounter?.kind !== 'bathroom' || encounter.phase !== 'defending'
      || threat.scene !== state.scene || threat.character !== 'smith' || agent.id !== 'morpheus') return false;
    encounter.repels = Math.min(BETRAYAL.bathroom.requiredRepels, (encounter.repels ?? 0) + 1);
    state.lastText = betrayalText(encounter); return true;
  }
  private betrayalAct(agent: AgentState, target: string, tick: number): string {
    const state = this.state!; const encounter = this.ensureBetrayal(state.scene === 'm1_bathroom' ? 'bathroom' : 'unplugged');
    this.betrayalFrame(agent, 0, tick);
    if (target !== 'act') return state.lastText;
    const occupied = this.betrayalOccupied(encounter);
    if (occupied) return `${occupied.name} 正由另一位玩家控制，等待对方结束后再继续。`;
    if (encounter.fight) {
      const fight = encounter.fight;
      if (fight.phase === 'ready') { fight.phase = 'pinning'; fight.elapsed = 0; encounter.elapsed = 0; this.clearThreats(); }
      else if (fight.phase === 'capture_ready') { fight.phase = 'capturing'; fight.elapsed = 0; }
      this.bathroomFightFrame(agent, encounter, false, 0, tick); return state.lastText;
    }
    if (encounter.kind === 'bathroom') {
      if (!this.near(agent, this.step!)) return '先走到浴室门线前，再按 G 挡住 Smith。';
      if (encounter.phase === 'ready') {
        encounter.phase = 'defending'; encounter.elapsed = 0; encounter.repels = 0; state.checkpoint = { ...agent.position };
        this.clearThreats(); this.spawn(agent, this.step!, tick); state.fighting = true;
      } else if (encounter.phase === 'sacrifice_ready') { encounter.phase = 'sacrifice'; encounter.elapsed = 0; this.clearThreats(); }
      this.betrayalFrame(agent, 0, tick); return state.lastText;
    }
    if (!this.near(agent, this.step!)) return '先回到备用控制台旁，再处理飞船上的背叛。';
    if (encounter.phase === 'ready') { encounter.phase = 'unplugging'; encounter.elapsed = 0; encounter.rescued = 0; state.checkpoint = { ...agent.position }; }
    else if (encounter.phase === 'window') { encounter.phase = 'countering'; encounter.elapsed = 0; }
    else if (encounter.phase === 'reconnect') {
      encounter.rescued = Math.min(2, (encounter.rescued ?? 0) + 1);
      if (encounter.rescued >= 2) {
        encounter.phase = 'done'; this.sandbox().neoLife!.choices.cypher_stopped = 'tank';
        this.clearBetrayalActions(); this.advance(this.step!.text!, agent, tick); return state.lastText;
      }
    }
    this.betrayalFrame(agent, 0, tick); return state.lastText;
  }
  private ensureRescue(): RescuePreparation {
    const state = this.state!;
    if (!state.rescue) {
      if (state.scene === 'm1_rescue_decision') {
        const done = state.completed.includes(state.scene) || state.step >= this.scene!.steps.length;
        state.rescue = { phase: done ? 'briefing_done' : 'briefing_ready', elapsed: 0 };
      } else {
        const done = state.completed.includes('m1_guns') || state.scene !== 'm1_guns' || state.step > 0;
        state.rescue = { phase: done ? 'equipped' : 'racks_ready', elapsed: 0, loadout: done ? 'rifle' : undefined };
      }
    }
    return state.rescue;
  }
  private rescueOccupied(preparation: RescuePreparation): AgentState | undefined {
    const roles = ['briefing_ready', 'briefing', 'briefing_done'].includes(preparation.phase) ? ['trinity', 'tank'] : ['trinity'];
    return roles.map(id => this.world.agents.get(id)).find(actor => actor?.controller);
  }
  private stageRescueActor(role: RescueRole, preparation: RescuePreparation, dt: number, tick: number): void {
    const actor = this.world.agents.get(role); if (!actor || actor.controller && actor.id !== this.state!.actor) return;
    const root = rescueRoot(preparation, role); const before = { ...actor.position };
    actor.position = filmPosition(this.scene!.set, root.x, root.z); actor.rotation = root.yaw;
    actor.velocity = dt > 0 ? { x: (actor.position.x - before.x) / dt, y: 0, z: (actor.position.z - before.z) / dt } : { x: 0, y: 0, z: 0 };
    actor.currentLocation = this.scene!.set; actor.isInMatrix = FILM_SETS[this.scene!.set].world === 'matrix';
    const armed = preparation.phase === 'equipping' && Boolean(preparation.loadout) && role !== 'tank';
    actor.currentAction = { type: 'idle', parameters: { player: role === this.state!.actor, resolved: true, armed,
      weaponStyle: preparation.loadout, rescue: { ...preparation, role } }, startedAt: tick, duration: 1, progress: 0 };
  }
  private clearRescueActions(): void {
    for (const actor of this.world.agents.values()) if (actor.currentAction?.parameters.rescue) {
      actor.currentAction = null; actor.velocity = { x: 0, y: 0, z: 0 };
    }
  }
  rescueFrame(agent: AgentState, dt: number, tick: number): boolean {
    const state = this.state;
    if (!state || !this.controls(agent) || state.visiting || !['m1_rescue_decision', 'm1_guns'].includes(state.scene)) return false;
    const preparation = this.ensureRescue(); const locked = rescueLocked(state);
    if (preparation.phase === 'briefing' || preparation.phase === 'racks_arriving' || preparation.phase === 'equipping') {
      const occupied = this.rescueOccupied(preparation);
      if (occupied) { state.lastText = `${occupied.name} 正由另一位玩家控制，营救准备停在保存的位置。`; return locked; }
      preparation.elapsed = Math.min(rescueDuration(preparation), preparation.elapsed + Math.max(0, Math.min(.1, dt)));
      const roles: RescueRole[] = preparation.phase === 'briefing' ? ['neo', 'trinity', 'tank'] : ['neo', 'trinity'];
      for (const role of roles) this.stageRescueActor(role, preparation, dt, tick);
      state.checkpoint = { ...agent.position };
      if (preparation.elapsed >= rescueDuration(preparation)) {
        if (preparation.phase === 'briefing') {
          preparation.phase = 'briefing_done'; preparation.elapsed = 0; this.clearRescueActions();
          this.advance(this.step!.text!, agent, tick);
        } else if (preparation.phase === 'racks_arriving') {
          preparation.phase = 'selecting'; preparation.elapsed = 0; this.clearRescueActions();
        } else {
          preparation.phase = 'equipped'; preparation.elapsed = 0; this.clearRescueActions();
          this.sandbox().neoLife!.choices.rescue_loadout = preparation.loadout ?? 'rifle';
          this.advance(this.step!.text!, agent, tick);
        }
      }
    } else this.clearRescueActions();
    state.lastText = rescueText(preparation); return rescueLocked(state);
  }
  private rescueAct(agent: AgentState, target: string, tick: number): string {
    const state = this.state!; const preparation = this.ensureRescue();
    if (target !== 'act') return state.lastText;
    const occupied = this.rescueOccupied(preparation);
    if (occupied) return `${occupied.name} 正由另一位玩家控制，等待对方结束后再继续。`;
    if (state.scene === 'm1_rescue_decision') {
      if (state.step !== 1 || preparation.phase !== 'briefing_ready') return state.lastText;
      if (!this.near(agent, this.step!)) return '先走到核心投影旁，再按 G 核对营救方案。';
      preparation.phase = 'briefing'; preparation.elapsed = 0; state.checkpoint = { ...agent.position };
      this.rescueFrame(agent, 0, tick); return state.lastText;
    }
    if (preparation.phase === 'racks_ready') {
      if (!this.near(agent, this.step!)) return '先走到构造体的装载标记旁，再按 G 载入武器架。';
      preparation.phase = 'racks_arriving'; preparation.elapsed = 0; state.checkpoint = { ...agent.position };
      this.rescueFrame(agent, 0, tick); return state.lastText;
    }
    if (preparation.phase === 'selecting') {
      const options = Object.entries(RESCUE.loadoutRoots) as [RescueLoadout, { x: number; z: number; yaw: number }][];
      const nearest = options.map(([loadout, root]) => ({ loadout, distance: distance(agent.position, filmPosition(this.scene!.set, root.x, root.z)) }))
        .sort((a, b) => a.distance - b.distance)[0];
      if (!nearest || nearest.distance > 4) return '走近左、中、右其中一套武器，进入 4 米内再按 G。';
      preparation.loadout = nearest.loadout; preparation.phase = 'equipping'; preparation.elapsed = 0; state.checkpoint = { ...agent.position };
      this.rescueFrame(agent, 0, tick); return state.lastText;
    }
    return state.lastText;
  }
  private ensureGovernment(): GovernmentRescueEncounter {
    const state = this.state!;
    if (!state.government) {
      const kind = state.scene === 'm1_smith_question' ? 'questioning' : 'rooftop';
      const done = state.completed.includes(state.scene) || state.step >= this.scene!.steps.length;
      state.government = kind === 'questioning'
        ? { kind, phase: done ? 'done' : state.step ? 'alarm_ready' : 'ready', elapsed: 0, attempt: 0, resolve: 1 }
        : { kind, phase: done ? 'done' : state.step ? 'download_ready' : 'ready', elapsed: 0, attempt: 0, dodges: 0, wounds: 0, resolved: [] };
    }
    return state.government;
  }
  private governmentOccupied(encounter: GovernmentRescueEncounter): AgentState | undefined {
    const ids = encounter.kind === 'questioning' ? ['smith', 'agent_brown', 'agent_jones'] : ['trinity', 'agent_jones', 'citizen_11'];
    return ids.map(id => this.world.agents.get(id)).find(actor => actor?.controller);
  }
  private stageGovernmentActor(role: GovernmentRescueRole, encounter: GovernmentRescueEncounter, dt: number, tick: number): void {
    const id = role === 'pilot' ? 'citizen_11' : role; const actor = this.world.agents.get(id);
    if (!actor || actor.controller && actor.id !== this.state!.actor) return;
    const root = governmentRoot(encounter, role); const before = { ...actor.position };
    actor.position = filmPosition(this.scene!.set, root.x, root.z); actor.rotation = root.yaw;
    actor.velocity = dt > 0 ? { x: (actor.position.x - before.x) / dt, y: 0, z: (actor.position.z - before.z) / dt } : { x: 0, y: 0, z: 0 };
    actor.currentLocation = this.scene!.set; actor.isInMatrix = true;
    const armed = encounter.kind === 'rooftop' && (role === 'neo' && ['opening', 'bullet_time'].includes(encounter.phase)
      || role === 'agent_jones' && encounter.phase === 'bullet_time' || role === 'trinity' && encounter.phase === 'trinity');
    actor.currentAction = { type: 'idle', parameters: { player: actor.id === this.state!.actor, resolved: true,
      seated: encounter.kind === 'questioning' && role === 'morpheus', armed,
      government: { ...encounter, resolved: encounter.resolved ? [...encounter.resolved] : undefined, role } }, startedAt: tick, duration: 1, progress: 0 };
  }
  private stageGovernmentRooftopBody(encounter: GovernmentRescueEncounter, tick: number): void {
    const returned = encounter.phase === 'trinity' && encounter.elapsed >= 2.4
      || ['download_ready', 'downloading', 'done'].includes(encounter.phase);
    const pilot = encounter.phase === 'ready' || returned;
    const inactive = this.world.agents.get(pilot ? 'agent_jones' : 'citizen_11');
    if (inactive && !inactive.controller && inactive.currentLocation === this.scene!.set) {
      inactive.currentLocation = CHARACTERS[inactive.id].initialLocation;
      inactive.position = locationEntrance(inactive.currentLocation);
      inactive.currentAction = null; inactive.targetPosition = null; inactive.currentPath = [];
      inactive.velocity = { x: 0, y: 0, z: 0 };
    }
    const pose = returned && encounter.phase !== 'trinity'
      ? { ...encounter, phase: 'trinity' as const, elapsed: GOVERNMENT_RESCUE.rooftop.trinity } : encounter;
    this.stageGovernmentActor(pilot ? 'pilot' : 'agent_jones', pose, 0, tick);
  }
  private clearGovernmentActions(): void {
    for (const actor of this.world.agents.values()) if (actor.currentAction?.parameters.government) {
      actor.currentAction = null; actor.velocity = { x: 0, y: 0, z: 0 };
    }
  }
  private governmentFailure(agent: AgentState, encounter: GovernmentRescueEncounter): void {
    encounter.phase = 'failed'; agent.health = 0; agent.status = 'dead'; agent.currentAction = null; agent.velocity = { x: 0, y: 0, z: 0 };
    agent.activeEffects = agent.activeEffects.filter(effect => effect.visualEffect !== 'slow_motion');
    this.clearGovernmentActions(); this.state!.lastText = governmentText(encounter);
  }
  private governmentShot(encounter: GovernmentRescueEncounter, source: 'neo' | 'trinity' | 'agent_jones', target: 'neo' | 'agent_jones' | undefined, damage: number, tick: number, offset = 0): void {
    const fromRoot = governmentRoot(encounter, source); const toRoot = governmentRoot(encounter, target ?? 'neo');
    const from = filmPosition(this.scene!.set, fromRoot.x, fromRoot.z); from.y += 2.25;
    const position = filmPosition(this.scene!.set, toRoot.x + (target ? 0 : offset), toRoot.z - (target ? 0 : 1.5)); position.y += target ? 1.8 : .15;
    const length = Math.max(.001, distance(from, position)); const direction = { x: (position.x - from.x) / length, y: (position.y - from.y) / length, z: (position.z - from.z) / length };
    this.onImpact?.({ source, target: target ?? 'government-roof', position, direction, damage, combo: 0, matrix: true,
      downed: source === 'trinity' && target === 'agent_jones', shot: { from, surface: target ? 'body' : 'stone' } }, tick);
  }
  governmentFrame(agent: AgentState, focus: boolean, dt: number, tick: number): boolean {
    const state = this.state;
    if (!state || !this.controls(agent) || state.visiting || !['m1_smith_question', 'm1_bullet_dodge'].includes(state.scene)) return false;
    const encounter = this.ensureGovernment();
    if (encounter.phase === 'done') {
      const roles: GovernmentRescueRole[] = encounter.kind === 'questioning'
        ? ['morpheus', 'smith', 'agent_brown', 'agent_jones'] : ['neo', 'trinity'];
      for (const role of roles) this.stageGovernmentActor(role, encounter, 0, tick);
      if (encounter.kind === 'rooftop') this.stageGovernmentRooftopBody(encounter, tick);
      state.checkpoint = { ...agent.position }; state.lastText = governmentText(encounter); return true;
    }
    if (encounter.phase === 'failed' || encounter.phase === 'download_ready') {
      this.clearGovernmentActions();
      if (encounter.kind === 'rooftop') this.stageGovernmentRooftopBody(encounter, tick);
      state.lastText = governmentText(encounter); return false;
    }
    const occupied = this.governmentOccupied(encounter);
    if (occupied) {
      state.lastText = `${occupied.name} 正由另一位玩家控制，当前片段停在保存的位置。`;
      return governmentLocked(state);
    }
    const delta = Math.max(0, Math.min(.1, dt));
    if (encounter.kind === 'questioning') {
      if (encounter.phase === 'monologue') {
        encounter.elapsed = Math.min(GOVERNMENT_RESCUE.questioning.monologue, encounter.elapsed + delta);
        encounter.resolve = Math.max(0, Math.min(1, (encounter.resolve ?? 1) + delta * (focus ? .12 : -1 / GOVERNMENT_RESCUE.questioning.failure)));
        if ((encounter.resolve ?? 0) <= 0) { this.governmentFailure(agent, encounter); return false; }
        if (encounter.elapsed >= GOVERNMENT_RESCUE.questioning.monologue) {
          encounter.phase = 'alarm_ready'; encounter.elapsed = 0;
          this.advance('Morpheus 没有交出锡安接入密码。远处的枪声打断了 Smith 的逼问。', agent, tick);
        }
      } else if (encounter.phase === 'alarm') {
        encounter.elapsed = Math.min(GOVERNMENT_RESCUE.questioning.alarm, encounter.elapsed + delta);
        if (encounter.elapsed >= GOVERNMENT_RESCUE.questioning.alarm) {
          encounter.phase = 'done'; this.clearGovernmentActions();
          this.advance(this.step!.text ?? '特工中断审讯，转向楼内的营救者。', agent, tick);
          this.governmentFrame(agent, false, 0, tick); return false;
        }
      }
      for (const role of ['morpheus', 'smith', 'agent_brown', 'agent_jones'] as GovernmentRescueRole[]) this.stageGovernmentActor(role, encounter, dt, tick);
      state.checkpoint = { ...agent.position }; state.lastText = governmentText(encounter); return governmentLocked(state);
    }

    if (encounter.phase === 'opening') {
      encounter.elapsed = Math.min(GOVERNMENT_RESCUE.rooftop.opening, encounter.elapsed + delta);
      if (encounter.elapsed >= GOVERNMENT_RESCUE.rooftop.opening) {
        encounter.phase = 'bullet_time'; encounter.elapsed = 0; encounter.resolved = []; encounter.dodges = 0; encounter.wounds = 0;
      }
    } else if (encounter.phase === 'bullet_time') {
      encounter.elapsed = Math.min(GOVERNMENT_RESCUE.rooftop.finish, encounter.elapsed + delta);
      encounter.resolved ??= [];
      for (const [index, beat] of GOVERNMENT_RESCUE.rooftop.beats.entries()) {
        if (encounter.resolved.includes(index) || encounter.elapsed <= beat + GOVERNMENT_RESCUE.rooftop.window) continue;
        encounter.resolved.push(index); encounter.wounds = (encounter.wounds ?? 0) + 1; agent.health = Math.max(1, agent.health - 28);
        this.governmentShot(encounter, 'agent_jones', 'neo', 28, tick);
        if ((encounter.wounds ?? 0) >= 2) { this.governmentFailure(agent, encounter); return false; }
      }
      if (encounter.elapsed >= GOVERNMENT_RESCUE.rooftop.finish) {
        if ((encounter.dodges ?? 0) < 2) { this.governmentFailure(agent, encounter); return false; }
        encounter.phase = 'trinity'; encounter.elapsed = 0;
        agent.activeEffects = agent.activeEffects.filter(effect => effect.visualEffect !== 'slow_motion');
      }
    } else if (encounter.phase === 'trinity') {
      encounter.elapsed = Math.min(GOVERNMENT_RESCUE.rooftop.trinity, encounter.elapsed + delta);
      if (!encounter.trinityShot && encounter.elapsed >= 1.35) { encounter.trinityShot = true; this.governmentShot(encounter, 'trinity', 'agent_jones', 100, tick); }
      if (encounter.elapsed >= GOVERNMENT_RESCUE.rooftop.trinity) {
        encounter.phase = 'download_ready'; encounter.elapsed = 0; this.clearGovernmentActions();
        this.advance('Trinity 在 Jones 身后近距离开火。特工代码退出飞行员身体，她随后把 Neo 拉起来。', agent, tick);
        this.stageGovernmentRooftopBody(encounter, tick);
        state.lastText = governmentText(encounter); return false;
      }
    } else if (encounter.phase === 'downloading') {
      encounter.elapsed = Math.min(GOVERNMENT_RESCUE.rooftop.download, encounter.elapsed + delta);
      if (encounter.elapsed >= GOVERNMENT_RESCUE.rooftop.download) {
        encounter.phase = 'done'; this.clearGovernmentActions();
        this.advance(this.step!.text ?? 'Trinity 完成 B-212 驾驶程序下载。', agent, tick);
        this.governmentFrame(agent, false, 0, tick); return false;
      }
    }
    if (encounter.phase === 'bullet_time' && agent.controller) {
      // Rebuild the transient effect from the same clock that owns the dodge windows.
      const remainingSeconds = GOVERNMENT_RESCUE.rooftop.finish - encounter.elapsed + .5;
      const slowMotion = agent.activeEffects.find(effect => effect.abilityId === 'film:bullet-dodge');
      if (slowMotion) slowMotion.remainingSeconds = remainingSeconds;
      else {
        agent.activeEffects = agent.activeEffects.filter(effect => effect.visualEffect !== 'slow_motion');
        agent.activeEffects.push({ abilityId: 'film:bullet-dodge', visualEffect: 'slow_motion', remainingTicks: 1, remainingSeconds });
      }
    }
    for (const role of ['neo', 'trinity'] as const) this.stageGovernmentActor(role, encounter, dt, tick);
    this.stageGovernmentRooftopBody(encounter, tick);
    state.checkpoint = { ...agent.position }; state.lastText = governmentText(encounter); return governmentLocked(state);
  }
  governmentDodge(agent: AgentState, tick: number): string | undefined {
    const state = this.state; const encounter = state?.government;
    if (!state || state.scene !== 'm1_bullet_dodge' || !this.controls(agent) || encounter?.kind !== 'rooftop' || encounter.phase !== 'bullet_time') return undefined;
    encounter.resolved ??= [];
    const match = GOVERNMENT_RESCUE.rooftop.beats.map((beat, index) => ({ beat, index, distance: Math.abs(encounter.elapsed - beat) }))
      .filter(candidate => !encounter.resolved!.includes(candidate.index) && candidate.distance <= GOVERNMENT_RESCUE.rooftop.window)
      .sort((a, b) => a.distance - b.distance)[0];
    if (!match) return '弹道尚未进入闪避窗口。观察时间收缩，在子弹贴近时按 X。';
    encounter.resolved.push(match.index); encounter.dodges = (encounter.dodges ?? 0) + 1;
    this.governmentShot(encounter, 'agent_jones', undefined, 0, tick, [-2.4, 2.1, -1.4][match.index] ?? 0);
    this.governmentFrame(agent, false, 0, tick); return match.distance < GOVERNMENT_RESCUE.rooftop.window * .45
      ? 'Neo 在弹道闭合前折身闪过。' : '子弹贴身掠过，闪避仍然有效。';
  }
  private retryGovernment(agent: AgentState, tick: number): string {
    const state = this.state!; const previous = this.ensureGovernment(); const attempt = previous.attempt + 1;
    this.clearGovernmentActions(); agent.status = 'alive'; agent.health = agent.maxHealth; agent.activeEffects = [];
    agent.position = { ...state.checkpoint }; agent.velocity = { x: 0, y: 0, z: 0 }; agent.currentAction = null;
    state.government = previous.kind === 'questioning'
      ? { kind: 'questioning', phase: 'ready', elapsed: 0, attempt, resolve: 1, answer: previous.answer }
      : { kind: 'rooftop', phase: 'ready', elapsed: 0, attempt, dodges: 0, wounds: 0, resolved: [] };
    delete state.fighting; delete state.started; this.governmentFrame(agent, false, 0, tick);
    return previous.kind === 'questioning'
      ? '已从审讯椅重试；你的反思仍被保留，重新在手记中确认后按住 G 抵抗。'
      : '已从屋顶交火检查点重试；按 G 重新开火，再在弹道贴近时按 X。';
  }
  private governmentAct(agent: AgentState, target: string, tick: number): string {
    const state = this.state!; const encounter = this.ensureGovernment(); const occupied = this.governmentOccupied(encounter);
    if (occupied) return `${occupied.name} 正由另一位玩家控制，等待对方结束后再继续。`;
    if (encounter.phase === 'failed' && target === 'act') return this.retryGovernment(agent, tick);
    if (encounter.kind === 'questioning') {
      if (encounter.phase === 'ready' && target.startsWith('reflect:')) {
        const choice = filmReflections(state.scene).find(candidate => candidate.id === target.slice(8));
        if (!choice) return '请在手记中选择一种具体回应。';
        const life = this.sandbox().neoLife!; const key = `${state.scene}:${state.step}`;
        if (!state.reflections[key]) {
          state.reflections[key] = choice.id; life.choices[key] = choice.id; life.philosophy[choice.id]++;
          life.journal.unshift({ day: life.day, time: this.world.timeOfDay, title: `${this.scene!.title} · ${choice.label}`, text: choice.response });
        }
        encounter.answer = choice.id; encounter.phase = 'monologue'; encounter.elapsed = 0; encounter.resolve = 1;
        this.governmentFrame(agent, false, 0, tick); return `${choice.response} 现在按住 G，让 Morpheus 在 Smith 的逼问中保持清醒。`;
      }
      if (encounter.phase === 'alarm_ready' && target === 'act') {
        const step = this.step;
        if (!step || !this.near(agent, step)) return governmentText(encounter);
        encounter.phase = 'alarm'; encounter.elapsed = 0; this.governmentFrame(agent, false, 0, tick); return state.lastText;
      }
      return governmentText(encounter);
    }
    if (encounter.phase === 'ready' && target === 'act') {
      encounter.phase = 'opening'; encounter.elapsed = 0; this.governmentShot(encounter, 'neo', 'agent_jones', 0, tick);
      this.governmentFrame(agent, false, 0, tick); return 'Neo 举枪开火。Jones 接管飞行员并开始避开弹道。';
    }
    if (encounter.phase === 'download_ready' && target === 'act') {
      if (!this.near(agent, this.step!)) return '先走到屋顶直升机驾驶舱旁，再按 G 请求驾驶程序。';
      encounter.phase = 'downloading'; encounter.elapsed = 0; this.governmentFrame(agent, false, 0, tick); return state.lastText;
    }
    return governmentText(encounter);
  }
  private ensureAirRescue(): AirRescueEncounter {
    const state = this.state!;
    if (!state.airRescue) {
      const kind = state.scene === 'm1_helicopter' ? 'office' : 'roof';
      const done = state.completed.includes(state.scene) || state.step >= this.scene!.steps.length;
      state.airRescue = kind === 'office'
        ? { kind, phase: done ? 'done' : 'ready', elapsed: 0, attempt: 0, suppression: done ? 1 : 0, bursts: done ? 4 : 0 }
        : { kind, phase: done ? 'done' : 'ready', elapsed: 0, attempt: 0, grip: 1, braces: done ? 3 : 0, misses: 0, resolved: done ? [0, 1, 2] : [] };
    }
    return state.airRescue;
  }
  private airRescueOccupied(encounter: AirRescueEncounter): AgentState | undefined {
    const ids = encounter.kind === 'office' ? ['trinity', 'morpheus', 'smith', 'agent_brown', 'agent_jones'] : ['trinity', 'morpheus'];
    return ids.map(id => this.world.agents.get(id)).find(actor => actor?.controller);
  }
  private stageAirRescueActor(role: AirRescueRole, encounter: AirRescueEncounter, dt: number, tick: number): void {
    const actor = this.world.agents.get(role); if (!actor || actor.controller && actor.id !== this.state!.actor) return;
    const root = airRescueRoot(encounter, role); const before = { ...actor.position };
    actor.position = filmPosition(this.scene!.set, root.x, root.z); actor.position.y += root.y; actor.rotation = root.yaw;
    actor.velocity = dt > 0 ? { x: (actor.position.x - before.x) / dt, y: (actor.position.y - before.y) / dt, z: (actor.position.z - before.z) / dt } : { x: 0, y: 0, z: 0 };
    actor.currentLocation = this.scene!.set; actor.isInMatrix = true;
    const armed = encounter.kind === 'office' && (role === 'neo' && encounter.phase === 'firing'
      || ['smith', 'agent_brown', 'agent_jones'].includes(role) && ['firing', 'leap_window'].includes(encounter.phase));
    actor.currentAction = { type: 'idle', parameters: { player: actor.id === this.state!.actor, resolved: true, armed,
      airRescue: { ...encounter, resolved: encounter.resolved ? [...encounter.resolved] : undefined, role } }, startedAt: tick, duration: 1, progress: 0 };
  }
  private clearAirRescueActions(): void {
    for (const actor of this.world.agents.values()) if (actor.currentAction?.parameters.airRescue) {
      actor.currentAction = null; actor.velocity = { x: 0, y: 0, z: 0 };
    }
  }
  private airRescueImpact(source: string, target: string, encounter: AirRescueEncounter, tick: number, damage = 0): void {
    const sourceRole: AirRescueRole = source === 'helicopter' ? 'trinity' : source as AirRescueRole;
    const root = airRescueRoot(encounter, sourceRole); const from = filmPosition(this.scene!.set, root.x, root.z); from.y += root.y + 2;
    const destination = encounter.kind === 'office'
      ? filmPosition(this.scene!.set, 0, -26.2)
      : filmPosition(this.scene!.set, -2.4, -38);
    destination.y += encounter.kind === 'office' ? 5 : 7;
    const length = Math.max(.001, distance(from, destination));
    this.onImpact?.({ source, target, position: destination, direction: { x: (destination.x - from.x) / length, y: (destination.y - from.y) / length, z: (destination.z - from.z) / length },
      damage, combo: 0, matrix: true, downed: false, shot: { from, surface: target.includes('glass') ? 'stone' : 'body' } }, tick);
  }
  private failAirRescue(agent: AgentState, encounter: AirRescueEncounter): void {
    encounter.phase = 'failed'; agent.health = 0; agent.status = 'dead'; agent.currentAction = null; agent.velocity = { x: 0, y: 0, z: 0 };
    this.clearAirRescueActions(); this.state!.lastText = airRescueText(encounter);
  }
  airRescueFrame(agent: AgentState, focus: boolean, dt: number, tick: number): boolean {
    const state = this.state;
    if (!state || !this.controls(agent) || state.visiting || !['m1_helicopter', 'm1_rooftop_rescue'].includes(state.scene)) return false;
    const encounter = this.ensureAirRescue();
    if (encounter.phase === 'failed') { this.clearAirRescueActions(); state.lastText = airRescueText(encounter); return false; }
    const occupied = this.airRescueOccupied(encounter);
    if (occupied) { state.lastText = `${occupied.name} 正由另一位玩家控制，直升机营救停在当前动作。`; return airRescueLocked(state); }
    const delta = Math.max(0, Math.min(.1, dt));
    if (encounter.kind === 'office') {
      if (encounter.phase === 'approach') {
        encounter.elapsed = Math.min(AIR_RESCUE.office.approach, encounter.elapsed + delta);
        if (encounter.elapsed >= AIR_RESCUE.office.approach) { encounter.phase = 'firing'; encounter.elapsed = 0; }
      } else if (encounter.phase === 'firing') {
        encounter.elapsed += delta; encounter.suppression = Math.max(0, Math.min(1, (encounter.suppression ?? 0) + delta * (focus ? 1 / AIR_RESCUE.office.fire : -.15)));
        const bursts = Math.floor((encounter.suppression ?? 0) * 4 + .0001);
        while ((encounter.bursts ?? 0) < bursts) { encounter.bursts = (encounter.bursts ?? 0) + 1; this.airRescueImpact('neo', 'government-glass', encounter, tick); }
        if ((encounter.suppression ?? 0) >= 1) { encounter.phase = 'leap_window'; encounter.elapsed = 0; }
      } else if (encounter.phase === 'leap_window') {
        encounter.elapsed = Math.min(AIR_RESCUE.office.leapWindow, encounter.elapsed + delta);
        if (encounter.elapsed >= AIR_RESCUE.office.leapWindow) { this.failAirRescue(agent, encounter); return false; }
      } else if (encounter.phase === 'catching') {
        encounter.elapsed = Math.min(AIR_RESCUE.office.catching, encounter.elapsed + delta);
        if (encounter.elapsed >= AIR_RESCUE.office.catching) {
          encounter.phase = 'done'; this.clearAirRescueActions();
          this.advance(this.step!.text ?? 'Neo 抓住下坠的 Morpheus。', agent, tick);
          this.airRescueFrame(agent, false, 0, tick); return false;
        }
      }
      const roles: AirRescueRole[] = encounter.phase === 'done' ? ['neo', 'trinity', 'morpheus']
        : ['neo', 'trinity', 'morpheus', 'smith', 'agent_brown', 'agent_jones'];
      for (const role of roles) this.stageAirRescueActor(role, encounter, dt, tick);
    } else {
      if (encounter.phase === 'impact') {
        encounter.elapsed = Math.min(AIR_RESCUE.roof.impact, encounter.elapsed + delta);
        if (encounter.elapsed >= AIR_RESCUE.roof.impact) { encounter.phase = 'bracing'; encounter.elapsed = 0; encounter.resolved = []; encounter.grip = 1; encounter.braces = 0; encounter.misses = 0; }
      } else if (encounter.phase === 'bracing') {
        encounter.elapsed = Math.min(AIR_RESCUE.roof.duration, encounter.elapsed + delta);
        encounter.grip = Math.max(0, Math.min(1, (encounter.grip ?? 1) + delta * (focus ? .08 : -.42)));
        encounter.resolved ??= [];
        for (const [index, beat] of AIR_RESCUE.roof.beats.entries()) {
          if (encounter.resolved.includes(index) || encounter.elapsed <= beat + AIR_RESCUE.roof.window) continue;
          encounter.resolved.push(index); encounter.misses = (encounter.misses ?? 0) + 1; encounter.grip = Math.max(0, (encounter.grip ?? 0) - .34);
          if ((encounter.misses ?? 0) >= 2) { this.failAirRescue(agent, encounter); return false; }
        }
        if ((encounter.grip ?? 0) <= 0) { this.failAirRescue(agent, encounter); return false; }
        if (encounter.elapsed >= AIR_RESCUE.roof.duration) {
          if ((encounter.braces ?? 0) < 2) { this.failAirRescue(agent, encounter); return false; }
          encounter.phase = 'pulling'; encounter.elapsed = 0;
        }
      } else if (encounter.phase === 'pulling') {
        const before = encounter.elapsed; encounter.elapsed = Math.min(AIR_RESCUE.roof.pulling, encounter.elapsed + delta);
        if (!encounter.ropeCut && before < .9 && encounter.elapsed >= .9) { encounter.ropeCut = true; this.airRescueImpact('trinity', 'helicopter-rope', encounter, tick); }
        if (!encounter.crash && before < 2.65 && encounter.elapsed >= 2.65) { encounter.crash = true; this.airRescueImpact('helicopter', 'glass-facade', encounter, tick); }
        if (encounter.elapsed >= AIR_RESCUE.roof.pulling) {
          encounter.phase = 'done'; this.clearAirRescueActions();
          this.advance(this.step!.text ?? 'Neo 把 Trinity 拉回屋顶。', agent, tick);
          this.airRescueFrame(agent, false, 0, tick); return false;
        }
      }
      for (const role of ['neo', 'trinity', 'morpheus'] as AirRescueRole[]) this.stageAirRescueActor(role, encounter, dt, tick);
    }
    state.checkpoint = { ...agent.position }; state.lastText = airRescueText(encounter); return airRescueLocked(state);
  }
  airRescueBrace(agent: AgentState, tick: number): string | undefined {
    const state = this.state; const encounter = state?.airRescue;
    if (!state || !this.controls(agent) || !encounter) return undefined;
    if (encounter.kind === 'office' && encounter.phase === 'leap_window') {
      const distanceToCatch = Math.abs(encounter.elapsed - AIR_RESCUE.office.leapAt);
      if (distanceToCatch > .62) return encounter.elapsed < AIR_RESCUE.office.leapAt ? '救援绳还没有摆到 Morpheus 上方。' : '绳索已经越过最佳接应线。';
      encounter.phase = 'catching'; encounter.elapsed = 0; this.airRescueFrame(agent, false, 0, tick); return 'Neo 跃出侧舱，抓住了下坠的 Morpheus。';
    }
    if (encounter.kind !== 'roof' || encounter.phase !== 'bracing') return undefined;
    encounter.resolved ??= [];
    const match = AIR_RESCUE.roof.beats.map((beat, index) => ({ beat, index, distance: Math.abs(encounter.elapsed - beat) }))
      .filter(candidate => !encounter.resolved!.includes(candidate.index) && candidate.distance <= AIR_RESCUE.roof.window)
      .sort((a, b) => a.distance - b.distance)[0];
    if (!match) return '绳索尚未突然绷紧。持续按住 G，在冲击抵达时按 X。';
    encounter.resolved.push(match.index); encounter.braces = (encounter.braces ?? 0) + 1; encounter.grip = Math.min(1, (encounter.grip ?? 0) + .12);
    this.airRescueFrame(agent, false, 0, tick); return match.distance < AIR_RESCUE.roof.window * .45
      ? 'Neo 借女儿墙卸掉冲击，稳住绳索。' : '绳索从手套中滑过一截，但 Neo 仍抓住了。';
  }
  private retryAirRescue(agent: AgentState, tick: number): string {
    const state = this.state!; const previous = this.ensureAirRescue(); const attempt = previous.attempt + 1;
    this.clearAirRescueActions(); agent.status = 'alive'; agent.health = agent.maxHealth; agent.activeEffects = [];
    agent.position = { ...state.checkpoint }; agent.velocity = { x: 0, y: 0, z: 0 }; agent.currentAction = null;
    state.airRescue = previous.kind === 'office'
      ? { kind: 'office', phase: 'ready', elapsed: 0, attempt, suppression: 0, bursts: 0 }
      : { kind: 'roof', phase: 'ready', elapsed: 0, attempt, grip: 1, braces: 0, misses: 0, resolved: [] };
    this.airRescueFrame(agent, false, 0, tick);
    return previous.kind === 'office' ? '已从 B-212 侧舱重试；按住 G 重新接近并压制审讯层。' : '已从屋顶接应点重试；按住 G 抓绳，在冲击抵达时按 X。';
  }
  private airRescueAct(agent: AgentState, target: string, tick: number): string {
    const encounter = this.ensureAirRescue(); const occupied = this.airRescueOccupied(encounter);
    if (occupied) return `${occupied.name} 正由另一位玩家控制，等待对方结束后再继续。`;
    if (encounter.phase === 'failed' && target === 'act') return this.retryAirRescue(agent, tick);
    if (encounter.phase !== 'ready' || target !== 'act') return airRescueText(encounter);
    encounter.phase = encounter.kind === 'office' ? 'approach' : 'impact'; encounter.elapsed = 0;
    this.airRescueFrame(agent, true, 0, tick);
    return encounter.kind === 'office' ? 'Trinity 把 B-212 贴向审讯层；持续按住 G 操作侧舱机枪。' : 'Neo 抓紧连接 Trinity 的绳索；持续按住 G，冲击到来时按 X。';
  }
  private ensureMatrixEscape(): MatrixEscapeEncounter {
    const state = this.state!; const kind = state.scene === 'm1_subway' ? 'subway' : 'city';
    if (!state.matrixEscape || state.matrixEscape.kind !== kind) {
      const done = state.completed.includes(state.scene) || state.step >= this.scene!.steps.length;
      const checkpoint = kind === 'subway' ? state.step > 0 ? 'tracks' : 'duel' : 'street';
      state.matrixEscape = { kind, phase: done ? 'done' : kind === 'subway' ? state.step > 0 ? 'tracks' : 'ready' : state.step > 0 ? 'running' : 'ready',
        elapsed: 0, attempt: 0, checkpoint, hits: 0, dodges: 0, pursuit: 0, segment: state.step, possessions: 0, resolved: [] };
    }
    const encounter = state.matrixEscape;
    encounter.checkpoint ??= encounter.kind === 'subway' && state.step > 0 ? 'tracks' : encounter.kind === 'subway' ? 'duel' : 'street';
    encounter.hits ??= 0; encounter.dodges ??= 0; encounter.pursuit ??= 0; encounter.segment ??= state.step;
    encounter.possessions ??= 0; encounter.resolved ??= [];
    // Earlier duel retries kept the destroyed phone but asked Neo to answer it again.
    if (kind === 'subway' && encounter.phase === 'ready' && encounter.phoneBroken) { encounter.phase = 'stance'; encounter.elapsed = 0; }
    // Old ready saves also need the missing physical exits. Later fight saves
    // retain their checkpoint; the corrected route starts before the phone.
    if (kind === 'subway' && encounter.phase === 'ready' && !encounter.crewExit && state.step === 0) {
      const roles = (['morpheus', 'trinity'] as const).filter(id => {
        const actor = this.world.agents.get(id);
        return actor?.status === 'alive' && actor.health > 0 && actor.isInMatrix
          && ['film_government_roof', 'film_subway_platform'].includes(actor.currentLocation);
      });
      if (roles.length) { encounter.crewExit = { roles, index: 0, elapsed: 0 }; encounter.phase = 'crew_exit'; encounter.elapsed = 0; }
    }
    return encounter;
  }
  private matrixEscapeOccupied(encounter: MatrixEscapeEncounter): AgentState | undefined {
    const ids = encounter.kind === 'subway' ? ['smith', 'citizen_13'] : ['smith', 'citizen_13', 'citizen_14'];
    if (encounter.phase === 'crew_exit') ids.push(...encounter.crewExit!.roles.slice(encounter.crewExit!.index));
    return ids.map(id => this.world.agents.get(id)).find(actor => actor?.controller);
  }
  private stageSubwayCrew(encounter: MatrixEscapeEncounter, dt: number, tick: number): void {
    const exit = encounter.crewExit!;
    for (let index = exit.index; index < exit.roles.length; index++) {
      const role = exit.roles[index], actor = this.world.agents.get(role)!;
      if (actor.controller || actor.status !== 'alive' || actor.health <= 0) continue;
      const elapsed = index === exit.index ? exit.elapsed : 0, root = subwayCrewRoot(role, elapsed), before = actor.position;
      actor.position = filmPosition('film_subway_platform', root.x, root.z); actor.rotation = root.yaw;
      actor.currentLocation = 'film_subway_platform'; actor.isInMatrix = true; actor.targetPosition = null; actor.currentPath = [];
      actor.velocity = dt > 0 ? { x: (actor.position.x - before.x) / dt, y: 0, z: (actor.position.z - before.z) / dt } : { x: 0, y: 0, z: 0 };
      actor.currentAction = { type: 'idle', parameters: { resolved: true, subwayExit: true,
        tvExit: { phase: elapsed < MATRIX_ESCAPE.subway.crewApproach ? 'ready' : 'pickup',
          elapsed: Math.max(0, elapsed - MATRIX_ESCAPE.subway.crewApproach), role, subway: true } }, startedAt: tick, duration: 1, progress: 0 };
    }
  }
  private subwayCrewFrame(encounter: MatrixEscapeEncounter, dt: number, tick: number): void {
    const exit = encounter.crewExit!, role = exit.roles[exit.index], actor = this.world.agents.get(role);
    if (actor?.status === 'alive' && actor.health > 0) {
      exit.elapsed = Math.min(MATRIX_ESCAPE.subway.crewApproach + MATRIX_ESCAPE.subway.crewPickup, exit.elapsed + dt);
      this.stageSubwayCrew(encounter, dt, tick);
      if (exit.elapsed < MATRIX_ESCAPE.subway.crewApproach + MATRIX_ESCAPE.subway.crewPickup) { encounter.elapsed = exit.elapsed; return; }
      // The avatar disappears only after walking to and holding the real line.
      const root = role === 'morpheus' ? { x: -1.2, z: -8, yaw: .65 } : { x: 2.8, z: -5, yaw: Math.PI / 2 };
      actor.position = filmPosition('film_neb_deck', root.x, root.z); actor.rotation = root.yaw;
      actor.currentLocation = 'film_neb_deck'; actor.isInMatrix = false; actor.velocity = { x: 0, y: 0, z: 0 };
      actor.currentAction = { type: 'idle', parameters: { resolved: true }, startedAt: tick, duration: 1e9, progress: 0 };
    }
    exit.index++; exit.elapsed = 0; encounter.elapsed = 0;
    if (exit.index === exit.roles.length) { encounter.phase = 'ready'; this.clearMatrixEscapeActions(); }
    else this.stageSubwayCrew(encounter, 0, tick);
  }
  private clearMatrixEscapeActions(): void {
    for (const actor of this.world.agents.values()) if (actor.currentAction?.parameters.matrixEscape) {
      actor.currentAction = null; actor.velocity = { x: 0, y: 0, z: 0 };
    }
  }
  private stageMatrixEscapeActor(role: MatrixEscapeRole, encounter: MatrixEscapeEncounter, dt: number, tick: number): void {
    const actor = this.world.agents.get(role); if (!actor || actor.controller && actor.id !== this.state!.actor) return;
    const root = matrixEscapeRoot(encounter, role); const before = { ...actor.position };
    actor.position = filmPosition(this.scene!.set, root.x, root.z); actor.position.y += root.y; actor.rotation = root.yaw;
    actor.velocity = dt > 0 ? { x: (actor.position.x - before.x) / dt, y: (actor.position.y - before.y) / dt, z: (actor.position.z - before.z) / dt } : { x: 0, y: 0, z: 0 };
    actor.currentLocation = this.scene!.set; actor.isInMatrix = true;
    const armed = role === 'smith' && encounter.phase === 'phone_shot';
    actor.currentAction = { type: 'idle', parameters: { player: actor.id === this.state!.actor, resolved: true, armed,
      matrixEscape: { ...encounter, resolved: [...encounter.resolved], role } }, startedAt: tick, duration: 1, progress: 0 };
  }
  matrixEscapeAction(agent: AgentState, tick: number): void {
    const state = this.state; const encounter = state?.matrixEscape;
    if (!state || !encounter || !this.controls(agent) || state.visiting || !['m1_subway', 'm1_city_chase'].includes(state.scene)
      || matrixEscapeLocked(state) || encounter.phase === 'failed') return;
    agent.currentAction ??= { type: 'idle', parameters: { player: true, resolved: true }, startedAt: tick, duration: 1, progress: 0 };
    agent.currentAction.parameters.matrixEscape = { ...encounter, resolved: [...encounter.resolved], role: 'neo' };
  }
  private spawnMatrixEscapeThreat(agent: AgentState, tick: number): void {
    const state = this.state!; const encounter = this.ensureMatrixEscape();
    if (this.sandbox().threats.some(threat => threat.scene === state.scene)) return;
    const position = encounter.kind === 'subway' ? filmPosition(this.scene!.set, 0, 2)
      : { ...agent.position, x: agent.position.x + Math.sin(agent.rotation + Math.PI) * 12, z: agent.position.z + Math.cos(agent.rotation + Math.PI) * 12 };
    this.sandbox().threats.push({ id: `film:${++this.sandbox().serial}`, scene: state.scene, kind: 'smith', character: 'smith', position,
      matrix: true, health: 999, maxHealth: 999, target: agent.id, stunUntil: tick + (encounter.kind === 'subway' ? 3 : 8), lastStrike: tick });
    const smith = this.world.agents.get('smith');
    if (smith && !smith.controller) smith.currentAction = { type: 'idle', parameters: { filmDuel: true }, startedAt: tick, duration: 100000, progress: 0 };
  }
  private matrixEscapeImpact(source: string, target: string, encounter: MatrixEscapeEncounter, tick: number, downed = false): void {
    const root = target === 'city-phone' ? { x: -7, y: .35, z: 16.46 } : matrixEscapeRoot(encounter, target === 'smith' ? 'smith' : 'neo');
    const position = filmPosition(this.scene!.set, root.x, root.z); position.y += root.y + 2;
    const from = encounter.kind === 'subway' ? filmPosition(this.scene!.set, 16.4, 18) : filmPosition(this.scene!.set, 7, 18);
    from.y += 2; const length = Math.max(.001, distance(from, position));
    this.onImpact?.({ source, target, position, direction: { x: (position.x - from.x) / length, y: (position.y - from.y) / length, z: (position.z - from.z) / length },
      damage: 0, combo: 0, matrix: true, downed, shot: source === 'smith' ? { from, surface: 'stone' } : undefined }, tick);
  }
  private finishSubwayExchange(agent: AgentState, encounter: MatrixEscapeEncounter, tick: number): void {
    if (encounter.phase !== 'duel' || encounter.hits < MATRIX_ESCAPE.subway.requiredHits || encounter.dodges < MATRIX_ESCAPE.subway.requiredDodges) return;
    encounter.phase = 'wall_break'; encounter.elapsed = 0; this.clearThreats();
    this.matrixEscapeFrame(agent, { movement: 0, sprint: false }, 0, tick);
  }
  matrixEscapeHit(agent: AgentState, threat: SandboxThreat, _combo: number, tick: number): boolean {
    const state = this.state; const encounter = state?.matrixEscape;
    if (!state || !encounter || !this.controls(agent) || threat.scene !== state.scene) return false;
    if (encounter.kind === 'subway' && encounter.phase === 'duel') {
      encounter.hits = Math.min(MATRIX_ESCAPE.subway.requiredHits, encounter.hits + 1); threat.health = threat.maxHealth;
      state.lastText = matrixEscapeText(encounter); this.finishSubwayExchange(agent, encounter, tick); return true;
    }
    if (encounter.kind === 'city' && encounter.phase === 'running') {
      encounter.pursuit = Math.max(0, encounter.pursuit - .08); threat.health = threat.maxHealth;
      state.lastText = `Neo 击退当前身体，但 Smith 会继续换体。${matrixEscapeText(encounter)}`; return true;
    }
    return false;
  }
  matrixEscapeCombatDodge(agent: AgentState, threat: SandboxThreat, tick: number): boolean {
    const state = this.state; const encounter = state?.matrixEscape;
    if (!state || !encounter || !this.controls(agent) || threat.scene !== state.scene) return false;
    if (encounter.kind === 'subway' && encounter.phase === 'duel') {
      encounter.dodges = Math.min(MATRIX_ESCAPE.subway.requiredDodges, encounter.dodges + 1); state.lastText = matrixEscapeText(encounter);
      this.finishSubwayExchange(agent, encounter, tick); return true;
    }
    if (encounter.kind === 'city' && encounter.phase === 'running') {
      encounter.dodges++; encounter.pursuit = Math.max(0, encounter.pursuit - .12); state.lastText = matrixEscapeText(encounter); return true;
    }
    return false;
  }
  matrixEscapeEvade(agent: AgentState, tick: number): string | undefined {
    const state = this.state; const encounter = state?.matrixEscape;
    if (!state || !encounter || !this.controls(agent)) return undefined;
    if (encounter.kind === 'subway' && encounter.phase === 'train_window') {
      const offset = Math.abs(encounter.elapsed - MATRIX_ESCAPE.subway.trainBeat);
      if (offset > MATRIX_ESCAPE.subway.trainWindow) return encounter.elapsed < MATRIX_ESCAPE.subway.trainBeat ? '列车还没到翻身线，盯住头灯越过立柱的瞬间。' : '已经错过最安全的起身点，继续寻找列车侧面的空隙。';
      encounter.phase = 'train_escape'; encounter.elapsed = 0; encounter.dodges++; this.matrixEscapeFrame(agent, { movement: 0, sprint: false }, 0, tick);
      return 'Neo 蹬开 Smith，翻上站台边缘。列车已经进入轨道。';
    }
    if (encounter.kind === 'city' && encounter.phase === 'truck_window') {
      const offset = Math.abs(encounter.elapsed - MATRIX_ESCAPE.city.truckBeat);
      if (offset > MATRIX_ESCAPE.city.truckWindow) return encounter.elapsed < MATRIX_ESCAPE.city.truckBeat ? '垃圾车还没封死路口，保持重心等待侧面的缺口。' : '车身已经压过最佳线，沿墙寻找最后的侧翻空间。';
      encounter.phase = 'possession'; encounter.elapsed = 0; encounter.dodges++; encounter.truckHit = true;
      this.matrixEscapeFrame(agent, { movement: 0, sprint: false }, 0, tick); return 'Neo 侧翻穿过垃圾车与墙面的窄缝，追来的身体被撞倒。';
    }
    return undefined;
  }
  private failMatrixEscape(agent: AgentState, encounter: MatrixEscapeEncounter): void {
    encounter.phase = 'failed'; this.clearThreats(); this.clearMatrixEscapeActions();
    agent.health = 0; agent.status = 'dead'; agent.currentAction = null; agent.velocity = { x: 0, y: 0, z: 0 };
    this.state!.lastText = matrixEscapeText(encounter);
  }
  matrixEscapeDefeated(agent: AgentState): boolean {
    const state = this.state; const encounter = state?.matrixEscape;
    if (!state || !encounter || !this.controls(agent) || encounter.phase === 'failed' || encounter.phase === 'done') return false;
    this.failMatrixEscape(agent, encounter); return true;
  }
  matrixEscapeFrame(agent: AgentState, input: { movement: number; sprint: boolean }, dt: number, tick: number): boolean {
    const state = this.state;
    if (!state || !this.controls(agent) || state.visiting || !['m1_subway', 'm1_city_chase'].includes(state.scene)) return false;
    const encounter = this.ensureMatrixEscape();
    if (encounter.phase === 'failed') { this.clearMatrixEscapeActions(); state.lastText = matrixEscapeText(encounter); return false; }
    if (agent.status !== 'alive') { this.failMatrixEscape(agent, encounter); return false; }
    const occupied = this.matrixEscapeOccupied(encounter);
    if (occupied) { state.lastText = `${occupied.name} 正由另一位玩家控制，地铁撤离停在当前进度。`; return matrixEscapeLocked(state); }
    const delta = Math.max(0, Math.min(.1, dt));
    if (encounter.kind === 'subway') {
      // Keep the later possession host at its authored waiting position. Scene
      // entry otherwise leaves it near the track camera before the body swap.
      this.stageMatrixEscapeActor('citizen_13', encounter, dt, tick);
      if (encounter.phase === 'crew_exit') {
        this.stageMatrixEscapeActor('neo', encounter, delta, tick); this.stageMatrixEscapeActor('smith', encounter, delta, tick);
        this.subwayCrewFrame(encounter, delta, tick);
        if (encounter.crewExit!.index === encounter.crewExit!.roles.length) this.matrixEscapeAction(agent, tick);
      } else if (encounter.phase === 'phone_shot') {
        const before = encounter.elapsed; encounter.elapsed = Math.min(MATRIX_ESCAPE.subway.phoneShot, encounter.elapsed + delta);
        if (!encounter.phoneBroken && before < .62 && encounter.elapsed >= .62) { encounter.phoneBroken = true; this.matrixEscapeImpact('smith', 'subway-phone', encounter, tick); }
        for (const role of ['neo', 'smith'] as MatrixEscapeRole[]) this.stageMatrixEscapeActor(role, encounter, dt, tick);
        if (encounter.elapsed >= MATRIX_ESCAPE.subway.phoneShot) { encounter.phase = 'stance'; encounter.elapsed = 0; }
      } else if (encounter.phase === 'stance') {
        encounter.elapsed = Math.min(MATRIX_ESCAPE.subway.stance, encounter.elapsed + delta);
        for (const role of ['neo', 'smith'] as MatrixEscapeRole[]) this.stageMatrixEscapeActor(role, encounter, dt, tick);
        if (encounter.elapsed >= MATRIX_ESCAPE.subway.stance) {
          const root = matrixEscapeRoot(encounter, 'neo'); agent.position = filmPosition(this.scene!.set, root.x, root.z); agent.rotation = root.yaw;
          encounter.phase = 'duel'; encounter.elapsed = 0; this.clearMatrixEscapeActions(); this.spawnMatrixEscapeThreat(agent, tick); state.checkpoint = { ...agent.position };
        }
      } else if (encounter.phase === 'duel') {
        this.spawnMatrixEscapeThreat(agent, tick); this.matrixEscapeAction(agent, tick);
      } else if (encounter.phase === 'wall_break') {
        const before = encounter.elapsed; encounter.elapsed = Math.min(MATRIX_ESCAPE.subway.wallBreak, encounter.elapsed + delta);
        if (!encounter.wallBroken && before < 1.05 && encounter.elapsed >= 1.05) { encounter.wallBroken = true; this.matrixEscapeImpact('neo', 'subway-wall', encounter, tick); }
        for (const role of ['neo', 'smith'] as MatrixEscapeRole[]) this.stageMatrixEscapeActor(role, encounter, dt, tick);
        if (encounter.elapsed >= MATRIX_ESCAPE.subway.wallBreak) {
          this.advance(this.step!.text ?? 'Neo 把 Smith 撞穿站台墙面。', agent, tick); encounter.phase = 'tracks'; encounter.elapsed = 0; encounter.checkpoint = 'tracks';
          for (const role of ['neo', 'smith'] as MatrixEscapeRole[]) this.stageMatrixEscapeActor(role, encounter, 0, tick);
          state.checkpoint = { ...agent.position };
        }
      } else if (encounter.phase === 'tracks') {
        encounter.elapsed = Math.min(MATRIX_ESCAPE.subway.tracks, encounter.elapsed + delta);
        for (const role of ['neo', 'smith'] as MatrixEscapeRole[]) this.stageMatrixEscapeActor(role, encounter, dt, tick);
        if (encounter.elapsed >= MATRIX_ESCAPE.subway.tracks) { encounter.phase = 'train_window'; encounter.elapsed = 0; }
      } else if (encounter.phase === 'train_window') {
        encounter.elapsed = Math.min(MATRIX_ESCAPE.subway.trainDuration, encounter.elapsed + delta);
        for (const role of ['neo', 'smith'] as MatrixEscapeRole[]) this.stageMatrixEscapeActor(role, encounter, dt, tick);
        if (encounter.elapsed >= MATRIX_ESCAPE.subway.trainDuration) { this.failMatrixEscape(agent, encounter); return false; }
      } else if (encounter.phase === 'train_escape') {
        const before = encounter.elapsed; encounter.elapsed = Math.min(MATRIX_ESCAPE.subway.escape, encounter.elapsed + delta);
        if (!encounter.trainHit && before < 1.45 && encounter.elapsed >= 1.45) { encounter.trainHit = true; this.matrixEscapeImpact('subway-train', 'smith', encounter, tick, true); }
        for (const role of ['neo', 'smith'] as MatrixEscapeRole[]) this.stageMatrixEscapeActor(role, encounter, dt, tick);
        if (encounter.elapsed >= MATRIX_ESCAPE.subway.escape) { encounter.phase = 'body_swap'; encounter.elapsed = 0; encounter.possessions = 1; encounter.host = 'citizen_13'; }
      } else if (encounter.phase === 'body_swap') {
        encounter.elapsed = Math.min(MATRIX_ESCAPE.subway.bodySwap, encounter.elapsed + delta);
        for (const role of ['neo', 'smith'] as MatrixEscapeRole[]) this.stageMatrixEscapeActor(role, encounter, dt, tick);
        if (encounter.elapsed >= MATRIX_ESCAPE.subway.bodySwap) {
          encounter.phase = 'done'; this.clearMatrixEscapeActions(); this.advance(this.step!.text ?? 'Smith 通过新的身体继续追踪。', agent, tick);
        }
      }
    } else {
      if (encounter.phase === 'briefing') {
        encounter.elapsed = Math.min(MATRIX_ESCAPE.city.briefing, encounter.elapsed + delta); this.stageMatrixEscapeActor('neo', encounter, dt, tick);
        if (encounter.elapsed >= MATRIX_ESCAPE.city.briefing) { encounter.phase = 'running'; encounter.elapsed = 0; this.clearMatrixEscapeActions(); this.spawnMatrixEscapeThreat(agent, tick); state.checkpoint = { ...agent.position }; }
      } else if (encounter.phase === 'running') {
        const moving = input.movement > .12;
        encounter.pursuit = Math.max(0, Math.min(1, encounter.pursuit + delta * (input.sprint && moving ? -MATRIX_ESCAPE.city.pursuitSprint : moving ? MATRIX_ESCAPE.city.pursuitMoving : MATRIX_ESCAPE.city.pursuitIdle)));
        this.spawnMatrixEscapeThreat(agent, tick);
        const pursuer = this.sandbox().threats.find(threat => threat.scene === state.scene);
        if (pursuer && distance(agent.position, pursuer.position) < 6) encounter.pursuit = Math.min(1, encounter.pursuit + delta * .18);
        if (encounter.pursuit >= 1) { this.failMatrixEscape(agent, encounter); return false; }
        if (this.step && this.near(agent, this.step)) {
          this.clearThreats(); state.checkpoint = filmPosition(this.scene!.set, this.step.x, this.step.z + 7);
          encounter.phase = state.step === 0 ? 'phone_failure' : state.step === 1 ? 'truck_warning' : 'door_ready'; encounter.elapsed = 0;
          if (encounter.phase !== 'door_ready') this.matrixEscapeFrame(agent, { movement: 0, sprint: false }, 0, tick);
        } else this.matrixEscapeAction(agent, tick);
      } else if (encounter.phase === 'phone_failure') {
        const before = encounter.elapsed; encounter.elapsed = Math.min(MATRIX_ESCAPE.city.phoneFailure, encounter.elapsed + delta);
        if (!encounter.phoneBroken && before < .55 && encounter.elapsed >= .55) { encounter.phoneBroken = true; this.matrixEscapeImpact('smith', 'city-phone', encounter, tick); }
        for (const role of ['neo', 'citizen_13'] as MatrixEscapeRole[]) this.stageMatrixEscapeActor(role, encounter, dt, tick);
        if (encounter.elapsed >= MATRIX_ESCAPE.city.phoneFailure) {
          encounter.possessions = 1; encounter.host = 'citizen_13'; this.advance(this.step!.text ?? '第一部出口电话失效。', agent, tick);
          encounter.segment = 1; encounter.phase = 'running'; encounter.elapsed = 0; encounter.pursuit = .12; this.clearMatrixEscapeActions(); this.spawnMatrixEscapeThreat(agent, tick);
        }
      } else if (encounter.phase === 'truck_warning') {
        encounter.elapsed = Math.min(MATRIX_ESCAPE.city.truckWarning, encounter.elapsed + delta); this.stageMatrixEscapeActor('neo', encounter, dt, tick);
        if (encounter.elapsed >= MATRIX_ESCAPE.city.truckWarning) { encounter.phase = 'truck_window'; encounter.elapsed = 0; }
      } else if (encounter.phase === 'truck_window') {
        encounter.elapsed = Math.min(MATRIX_ESCAPE.city.truckDuration, encounter.elapsed + delta); this.stageMatrixEscapeActor('neo', encounter, dt, tick);
        if (encounter.elapsed >= MATRIX_ESCAPE.city.truckDuration) { this.failMatrixEscape(agent, encounter); return false; }
      } else if (encounter.phase === 'possession') {
        encounter.elapsed = Math.min(MATRIX_ESCAPE.city.possession, encounter.elapsed + delta);
        for (const role of ['neo', 'citizen_14'] as MatrixEscapeRole[]) this.stageMatrixEscapeActor(role, encounter, dt, tick);
        if (encounter.elapsed >= MATRIX_ESCAPE.city.possession) {
          encounter.possessions = 2; encounter.host = 'citizen_14'; this.advance(this.step!.text ?? 'Neo 穿过封锁路口。', agent, tick);
          encounter.segment = 2; encounter.phase = 'running'; encounter.elapsed = 0; encounter.pursuit = .18; this.clearMatrixEscapeActions(); this.spawnMatrixEscapeThreat(agent, tick);
        }
      } else if (encounter.phase === 'door_ready') this.matrixEscapeAction(agent, tick);
      else if (encounter.phase === 'door') {
        encounter.elapsed = Math.min(MATRIX_ESCAPE.city.door, encounter.elapsed + delta);
        for (const role of ['neo', encounter.host ?? 'citizen_14'] as MatrixEscapeRole[]) this.stageMatrixEscapeActor(role, encounter, dt, tick);
        if (encounter.elapsed >= MATRIX_ESCAPE.city.door) {
          encounter.phase = 'done'; this.clearThreats(); this.clearMatrixEscapeActions(); this.advance(this.step!.text ?? 'Neo 进入 303 房间的撤离楼梯。', agent, tick);
          this.stageMatrixEscapeActor('neo', encounter, 0, tick);
        }
      } else if (encounter.phase === 'done') this.stageMatrixEscapeActor('neo', encounter, 0, tick);
    }
    state.lastText = matrixEscapeText(encounter); return matrixEscapeLocked(state);
  }
  private retryMatrixEscape(agent: AgentState, tick: number): string {
    const state = this.state!; const previous = this.ensureMatrixEscape(); const attempt = previous.attempt + 1;
    this.clearThreats(); this.clearMatrixEscapeActions(); agent.status = 'alive'; agent.health = agent.maxHealth; agent.activeEffects = [];
    agent.position = { ...state.checkpoint }; agent.velocity = { x: 0, y: 0, z: 0 }; agent.currentAction = null;
    if (previous.kind === 'subway') {
      const tracks = previous.checkpoint === 'tracks' || state.step > 0; state.step = tracks ? 1 : 0;
      state.matrixEscape = { kind: 'subway', phase: tracks ? 'tracks' : previous.phoneBroken ? 'stance' : 'ready', elapsed: 0, attempt, checkpoint: tracks ? 'tracks' : 'duel',
        hits: 0, dodges: 0, pursuit: 0, segment: state.step, possessions: tracks ? previous.possessions : 0, resolved: [], phoneBroken: tracks || previous.phoneBroken, wallBroken: tracks,
        crewExit: previous.crewExit };
      if (previous.crewExit && previous.crewExit.index < previous.crewExit.roles.length) state.matrixEscape.phase = 'crew_exit';
    } else {
      state.matrixEscape = { ...previous, phase: 'running', elapsed: 0, attempt, checkpoint: 'street', pursuit: .12, segment: state.step,
        hits: 0, dodges: previous.dodges, resolved: [...previous.resolved] };
      this.spawnMatrixEscapeThreat(agent, tick);
    }
    this.matrixEscapeFrame(agent, { movement: 0, sprint: false }, 0, tick);
    return previous.kind === 'subway' ? state.step ? '已从轨道挣扎前重试；列车仍会按保存的时序接近。' : '已从站台交锋前重试；重新面对 Smith。'
      : '已从最近的街巷检查点重试；继续沿 Tank 的路线奔跑。';
  }
  private matrixEscapeAct(agent: AgentState, target: string, tick: number): string {
    const encounter = this.ensureMatrixEscape(); const occupied = this.matrixEscapeOccupied(encounter);
    if (occupied) return `${occupied.name} 正由另一位玩家控制，等待对方结束后再继续。`;
    if (encounter.phase === 'failed' && target === 'act') return this.retryMatrixEscape(agent, tick);
    if (target !== 'act') return matrixEscapeText(encounter);
    if (encounter.kind === 'subway' && encounter.phase === 'ready') {
      encounter.phase = 'phone_shot'; encounter.elapsed = 0; this.matrixEscapeFrame(agent, { movement: 0, sprint: false }, 0, tick);
      return 'Neo 刚碰到听筒，Smith 的子弹击碎了出口电话。';
    }
    if (encounter.kind === 'city' && encounter.phase === 'ready') {
      encounter.phase = 'briefing'; encounter.elapsed = 0; this.matrixEscapeFrame(agent, { movement: 0, sprint: false }, 0, tick);
      return 'Tank 接通耳机，把市场、后巷和 303 房间分成三段路线。';
    }
    if (encounter.kind === 'city' && encounter.phase === 'door_ready') {
      encounter.phase = 'door'; encounter.elapsed = 0; this.matrixEscapeFrame(agent, { movement: 0, sprint: false }, 0, tick);
      return 'Neo 推开旅馆楼梯门，向 303 房间冲去。';
    }
    return matrixEscapeText(encounter);
  }
  private ensureTheOne(): TheOneEncounter {
    const state = this.state!;
    const kind = state.scene === 'm1_death' ? 'death' : state.scene === 'm1_return' ? 'return' : 'flight';
    if (!state.theOne || state.theOne.kind !== kind) {
      const done = state.completed.includes(state.scene) || state.step >= this.scene!.steps.length;
      const phase = done ? 'done' : kind === 'return' ? state.step >= 2 ? 'exit_run' : state.step === 1 ? 'counter' : 'ready'
        : kind === 'flight' && state.step > 0 ? 'call_ready' : 'ready';
      state.theOne = { kind, phase, elapsed: 0, attempt: 0, checkpoint: kind === 'death' ? 'door' : kind === 'return' ? state.step >= 2 ? 'exit' : 'bullets' : 'phone',
        signal: 0, hits: 0, blocks: 0, deadline: 0, altitude: 0, flightX: 0, flightZ: 0, resolved: [] };
    }
    const encounter = state.theOne;
    encounter.signal ??= 0; encounter.hits ??= 0; encounter.blocks ??= 0; encounter.deadline ??= 0;
    encounter.altitude ??= 0; encounter.flightX ??= 0; encounter.flightZ ??= 0; encounter.resolved ??= [];
    return encounter;
  }
  private theOneOccupied(encounter: TheOneEncounter): AgentState | undefined {
    const roles = encounter.kind === 'death' ? ['smith', 'agent_brown', 'trinity', 'morpheus', 'tank']
      : encounter.kind === 'return' ? ['smith', 'agent_brown', 'agent_jones', 'trinity', 'morpheus', 'tank'] : [];
    return roles.map(id => this.world.agents.get(id)).find(actor => actor?.controller);
  }
  private clearTheOneActions(): void {
    for (const actor of this.world.agents.values()) if (actor.currentAction?.parameters.theOne) {
      actor.currentAction = null; actor.velocity = { x: 0, y: 0, z: 0 };
    }
  }
  private stageTheOneActor(role: TheOneRole, encounter: TheOneEncounter, dt: number, tick: number): void {
    const actor = this.world.agents.get(role); if (!actor || actor.controller && actor.id !== this.state!.actor) return;
    const root = theOneRoot(encounter, role); const before = { ...actor.position }; const position = filmPosition(root.set, root.x, root.z); position.y += root.y;
    actor.position = position; actor.rotation = root.yaw; actor.currentLocation = root.set; actor.isInMatrix = FILM_SETS[root.set].world === 'matrix';
    actor.velocity = dt > 0 ? { x: (position.x - before.x) / dt, y: (position.y - before.y) / dt, z: (position.z - before.z) / dt } : { x: 0, y: 0, z: 0 };
    actor.currentAction = { type: 'idle', parameters: { player: actor.id === this.state!.actor, resolved: true,
      finaleComa: role === 'neo' && (encounter.phase === 'flatline' || encounter.phase === 'listening') || undefined,
      armed: role === 'smith' && ['ambush', 'gunfire'].includes(encounter.phase), theOne: { ...encounter, resolved: [...encounter.resolved], role } },
      startedAt: tick, duration: 1, progress: 0 };
  }
  theOneAction(agent: AgentState, tick: number): void {
    const state = this.state; const encounter = state?.theOne;
    if (!state || !encounter || !this.controls(agent) || state.visiting || !['m1_death', 'm1_return', 'm1_final_call'].includes(state.scene)
      || theOneLocked(state) || encounter.phase === 'failed') return;
    agent.currentAction ??= { type: 'idle', parameters: { player: true, resolved: true }, startedAt: tick, duration: 1, progress: 0 };
    agent.currentAction.parameters.theOne = { ...encounter, resolved: [...encounter.resolved], role: 'neo' };
  }
  private spawnTheOneThreat(agent: AgentState, tick: number): void {
    const state = this.state!; const encounter = this.ensureTheOne();
    if (encounter.kind !== 'return' || encounter.phase !== 'counter' || this.sandbox().threats.some(threat => threat.scene === state.scene)) return;
    const root = theOneRoot(encounter, 'smith'); const position = filmPosition(root.set, root.x, root.z);
    this.sandbox().threats.push({ id: `film:${++this.sandbox().serial}`, scene: state.scene, kind: 'smith', character: 'smith', position,
      matrix: true, health: 999, maxHealth: 999, target: agent.id, stunUntil: tick + 2.5, lastStrike: tick });
    const smith = this.world.agents.get('smith');
    if (smith && !smith.controller) smith.currentAction = { type: 'idle', parameters: { filmDuel: true }, startedAt: tick, duration: 100000, progress: 0 };
  }
  private theOneImpact(source: string, target: string, tick: number, downed = false): void {
    const encounter = this.ensureTheOne(); const root = theOneRoot(encounter, target === 'smith' ? 'smith' : 'neo');
    const position = filmPosition(root.set, root.x, root.z); position.y += root.y + 2;
    const fromRoot = theOneRoot(encounter, source === 'smith' ? 'smith' : 'neo'); const from = filmPosition(fromRoot.set, fromRoot.x, fromRoot.z); from.y += fromRoot.y + 2;
    const length = Math.max(.001, distance(from, position));
    this.onImpact?.({ source, target, position, direction: { x: (position.x - from.x) / length, y: (position.y - from.y) / length, z: (position.z - from.z) / length },
      damage: 0, combo: 0, matrix: encounter.phase !== 'emp', downed, shot: source === 'smith' ? { from, surface: 'stone', sceneLight: true } : undefined }, tick);
  }
  theOneHit(agent: AgentState, threat: SandboxThreat, _combo: number, tick: number): boolean {
    const state = this.state; const encounter = state?.theOne;
    if (!state || !encounter || !this.controls(agent) || encounter.kind !== 'return' || encounter.phase !== 'counter'
      || threat.scene !== state.scene || threat.character !== 'smith') return false;
    encounter.hits = Math.min(THE_ONE.return.requiredHits, encounter.hits + 1); threat.health = threat.maxHealth;
    state.lastText = theOneText(encounter);
    if (encounter.hits >= THE_ONE.return.requiredHits && encounter.blocks >= THE_ONE.return.requiredBlocks) {
      encounter.phase = 'dive'; encounter.elapsed = 0; this.clearThreats(); this.theOneFrame(agent, { x: 0, z: 0, sprint: false, jump: false, focus: false }, 0, tick);
    }
    return true;
  }
  theOneEvade(agent: AgentState, tick: number): string | undefined {
    const state = this.state; const encounter = state?.theOne;
    if (!state || !encounter || !this.controls(agent)) return undefined;
    if (encounter.kind === 'return' && encounter.phase === 'bullet_window') {
      const offset = Math.abs(encounter.elapsed - THE_ONE.return.bulletBeat);
      if (offset > THE_ONE.return.bulletWindow) return encounter.elapsed < THE_ONE.return.bulletBeat
        ? '弹群仍在高速接近；等它们进入代码视野中心再按 X。' : '停弹拍点已经掠过；保持观察，失败后可从代码视野检查点重试。';
      encounter.phase = 'bullet_stop'; encounter.elapsed = 0; encounter.bulletStopped = true;
      this.theOneFrame(agent, { x: 0, z: 0, sprint: false, jump: false, focus: false }, 0, tick);
      return 'Neo 抬手，整片弹群停在走廊中央。';
    }
    if (encounter.kind === 'return' && encounter.phase === 'counter') {
      const threat = this.sandbox().threats.find(candidate => candidate.scene === state.scene && candidate.character === 'smith');
      if (!threat?.attackAt || threat.attackAt <= tick) return '先看清 Smith 的红色起手，再在命中前按 X 格挡。';
      encounter.blocks = Math.min(THE_ONE.return.requiredBlocks, encounter.blocks + 1); delete threat.attackAt; threat.stunUntil = Math.max(threat.stunUntil, tick + 2.2);
      state.lastText = theOneText(encounter);
      if (encounter.hits >= THE_ONE.return.requiredHits) {
        encounter.phase = 'dive'; encounter.elapsed = 0; this.clearThreats(); this.theOneFrame(agent, { x: 0, z: 0, sprint: false, jump: false, focus: false }, 0, tick);
      }
      return 'Neo 单手截住 Smith 的拳路。程序的速度已经不再构成优势。';
    }
    return undefined;
  }
  private failTheOne(agent: AgentState, encounter: TheOneEncounter): void {
    encounter.phase = 'failed'; this.clearThreats(); this.clearTheOneActions();
    agent.health = 0; agent.status = 'dead'; agent.currentAction = null; agent.velocity = { x: 0, y: 0, z: 0 };
    this.state!.lastText = theOneText(encounter);
  }
  theOneDefeated(agent: AgentState): boolean {
    const state = this.state; const encounter = state?.theOne;
    if (!state || !encounter || !this.controls(agent) || encounter.phase === 'failed' || encounter.phase === 'done'
      || encounter.kind === 'death') return false;
    this.failTheOne(agent, encounter); return true;
  }
  theOneFrame(agent: AgentState, input: { x: number; z: number; sprint: boolean; jump: boolean; focus: boolean }, dt: number, tick: number): boolean {
    const state = this.state;
    if (!state || !this.controls(agent) || state.visiting || !['m1_death', 'm1_return', 'm1_final_call'].includes(state.scene)) return false;
    const encounter = this.ensureTheOne();
    if (encounter.phase === 'failed') { this.clearTheOneActions(); state.lastText = theOneText(encounter); return false; }
    if (encounter.kind === 'flight' && encounter.phase === 'done') {
      this.stageTheOneActor('neo', encounter, 0, tick); state.lastText = theOneText(encounter); return true;
    }
    if (agent.status !== 'alive') { this.failTheOne(agent, encounter); return false; }
    const occupied = this.theOneOccupied(encounter);
    if (occupied) { state.lastText = `${occupied.name} 正由另一位玩家控制，觉醒片段停在当前进度。`; return theOneLocked(state); }
    const delta = Math.max(0, Math.min(.1, dt));
    if (encounter.kind === 'death') {
      if (encounter.phase === 'ready') {
        if (state.step === 0 && this.near(agent, this.step!)) this.advance(this.step!.label, agent, tick);
        this.theOneAction(agent, tick);
      } else if (encounter.phase === 'ambush') {
        encounter.elapsed = Math.min(THE_ONE.death.ambush, encounter.elapsed + delta);
        for (const role of ['neo', 'smith', 'agent_brown'] as TheOneRole[]) this.stageTheOneActor(role, encounter, dt, tick);
        if (encounter.elapsed >= THE_ONE.death.ambush) { encounter.phase = 'gunfire'; encounter.elapsed = 0; }
      } else if (encounter.phase === 'gunfire') {
        const before = encounter.elapsed; encounter.elapsed = Math.min(THE_ONE.death.gunfire, encounter.elapsed + delta);
        for (const beat of THE_ONE.death.shots) if (!encounter.resolved.includes(beat) && before < beat && encounter.elapsed >= beat) {
          encounter.resolved.push(beat); this.theOneImpact('smith', 'neo', tick, beat === 1.22);
        }
        for (const role of ['neo', 'smith', 'agent_brown'] as TheOneRole[]) this.stageTheOneActor(role, encounter, dt, tick);
        if (encounter.elapsed >= THE_ONE.death.gunfire) { encounter.phase = 'flatline'; encounter.elapsed = 0; encounter.resolved = []; }
      } else if (encounter.phase === 'flatline') {
        encounter.elapsed = Math.min(THE_ONE.death.flatline, encounter.elapsed + delta);
        for (const role of ['neo', 'trinity', 'morpheus', 'tank'] as TheOneRole[]) this.stageTheOneActor(role, encounter, dt, tick);
        if (encounter.elapsed >= THE_ONE.death.flatline) { encounter.phase = 'listening'; encounter.elapsed = 0; }
      } else if (encounter.phase === 'listening') {
        if (input.focus) encounter.signal = Math.min(1, encounter.signal + delta / THE_ONE.death.listen);
        for (const role of ['neo', 'trinity', 'morpheus', 'tank'] as TheOneRole[]) this.stageTheOneActor(role, encounter, dt, tick);
        if (encounter.signal >= 1) { encounter.phase = 'kiss'; encounter.elapsed = 0; }
      } else if (encounter.phase === 'kiss') {
        encounter.elapsed = Math.min(THE_ONE.death.kiss, encounter.elapsed + delta);
        for (const role of ['neo', 'trinity', 'morpheus', 'tank'] as TheOneRole[]) this.stageTheOneActor(role, encounter, dt, tick);
        if (encounter.elapsed >= THE_ONE.death.kiss) { encounter.phase = 'revive'; encounter.elapsed = 0; }
      } else if (encounter.phase === 'revive') {
        encounter.elapsed = Math.min(THE_ONE.death.revive, encounter.elapsed + delta);
        for (const role of ['neo', 'smith', 'agent_brown', 'trinity', 'morpheus', 'tank'] as TheOneRole[]) this.stageTheOneActor(role, encounter, dt, tick);
        if (encounter.elapsed >= THE_ONE.death.revive) {
          agent.health = agent.maxHealth; encounter.phase = 'done'; this.clearTheOneActions(); this.stageTheOneActor('neo', encounter, 0, tick);
          this.advance(this.step!.text ?? 'Neo 在旅馆走廊恢复心跳。', agent, tick);
        }
      }
    } else if (encounter.kind === 'return') {
      if (encounter.phase === 'ready') this.theOneAction(agent, tick);
      else if (encounter.phase === 'code_reveal') {
        encounter.elapsed = Math.min(THE_ONE.return.reveal, encounter.elapsed + delta);
        for (const role of ['neo', 'smith', 'agent_brown', 'agent_jones'] as TheOneRole[]) this.stageTheOneActor(role, encounter, dt, tick);
        if (encounter.elapsed >= THE_ONE.return.reveal) { encounter.phase = 'bullet_window'; encounter.elapsed = 0; }
      } else if (encounter.phase === 'bullet_window') {
        encounter.elapsed = Math.min(THE_ONE.return.bulletDuration, encounter.elapsed + delta);
        for (const role of ['neo', 'smith', 'agent_brown', 'agent_jones'] as TheOneRole[]) this.stageTheOneActor(role, encounter, dt, tick);
        if (encounter.elapsed >= THE_ONE.return.bulletDuration) { this.failTheOne(agent, encounter); return false; }
      } else if (encounter.phase === 'bullet_stop') {
        encounter.elapsed = Math.min(THE_ONE.return.bulletStop, encounter.elapsed + delta);
        for (const role of ['neo', 'smith', 'agent_brown', 'agent_jones'] as TheOneRole[]) this.stageTheOneActor(role, encounter, dt, tick);
        if (encounter.elapsed >= THE_ONE.return.bulletStop) {
          this.advance(this.step!.text ?? 'Neo 停住并放下整片弹群。', agent, tick); encounter.phase = 'counter'; encounter.elapsed = 0;
          this.clearTheOneActions(); this.spawnTheOneThreat(agent, tick); state.checkpoint = { ...agent.position };
        }
      } else if (encounter.phase === 'counter') {
        this.spawnTheOneThreat(agent, tick); this.theOneAction(agent, tick);
      } else if (encounter.phase === 'dive') {
        encounter.elapsed = Math.min(THE_ONE.return.dive, encounter.elapsed + delta);
        for (const role of ['neo', 'smith', 'agent_brown', 'agent_jones'] as TheOneRole[]) this.stageTheOneActor(role, encounter, dt, tick);
        if (encounter.elapsed >= THE_ONE.return.dive) { encounter.phase = 'burst'; encounter.elapsed = 0; }
      } else if (encounter.phase === 'burst') {
        const before = encounter.elapsed; encounter.elapsed = Math.min(THE_ONE.return.burst, encounter.elapsed + delta);
        if (!encounter.smithBurst && before < 1.15 && encounter.elapsed >= 1.15) {
          encounter.smithBurst = true; this.theOneImpact('neo-code', 'smith', tick, true);
        }
        for (const role of ['neo', 'smith', 'agent_brown', 'agent_jones'] as TheOneRole[]) this.stageTheOneActor(role, encounter, dt, tick);
        if (encounter.elapsed >= THE_ONE.return.burst) {
          this.advance(this.step!.text ?? 'Neo 从内部撕开 Smith 的程序外壳。', agent, tick); encounter.phase = 'exit_run'; encounter.elapsed = 0;
          encounter.checkpoint = 'exit'; encounter.deadline = 0; this.clearTheOneActions();
          state.checkpoint = { ...agent.position };
        }
      } else if (encounter.phase === 'exit_run') {
        encounter.deadline = Math.min(THE_ONE.return.exitDeadline, encounter.deadline + delta);
        if (encounter.deadline >= THE_ONE.return.exitDeadline) { this.failTheOne(agent, encounter); return false; }
        if (this.step && this.near(agent, this.step)) { encounter.phase = 'exit_ready'; encounter.elapsed = 0; }
        this.theOneAction(agent, tick);
      } else if (encounter.phase === 'exit_ready') this.theOneAction(agent, tick);
      else if (encounter.phase === 'exit_phone') {
        encounter.elapsed = Math.min(THE_ONE.return.exitPhone, encounter.elapsed + delta); this.stageTheOneActor('neo', encounter, dt, tick);
        if (encounter.elapsed >= THE_ONE.return.exitPhone) { encounter.phase = 'emp'; encounter.elapsed = 0; }
      } else if (encounter.phase === 'emp') {
        const before = encounter.elapsed; encounter.elapsed = Math.min(THE_ONE.return.emp, encounter.elapsed + delta);
        for (const role of ['neo', 'trinity', 'morpheus', 'tank'] as TheOneRole[]) this.stageTheOneActor(role, encounter, dt, tick);
        if (!encounter.empFired && before < THE_ONE.return.empFireAt && encounter.elapsed >= THE_ONE.return.empFireAt) encounter.empFired = true;
        if (encounter.elapsed >= THE_ONE.return.emp) {
          encounter.phase = 'done'; this.clearTheOneActions(); this.stageTheOneActor('neo', encounter, 0, tick);
          this.advance(this.step!.text ?? 'Neo 离线后，Morpheus 启动 EMP。', agent, tick);
        }
      }
    } else {
      if (encounter.phase === 'ready' && state.step > 0) { encounter.phase = 'call_ready'; encounter.elapsed = 0; }
      if (encounter.phase === 'ready' || encounter.phase === 'call_ready') this.theOneAction(agent, tick);
      else if (encounter.phase === 'call') {
        encounter.elapsed = Math.min(THE_ONE.flight.call, encounter.elapsed + delta); this.stageTheOneActor('neo', encounter, dt, tick);
        if (encounter.elapsed >= THE_ONE.flight.call) { encounter.phase = 'takeoff_ready'; encounter.elapsed = 0; }
      } else if (encounter.phase === 'takeoff_ready') {
        this.theOneAction(agent, tick);
        if (input.jump) {
          const { launch, boothZ } = THE_ONE.flight;
          const center = FILM_SETS.film_final_phone.center;
          const point = filmPosition('film_final_phone', launch.x, launch.z);
          if (distance(agent.position, point) <= launch.radius) {
            encounter.phase = 'takeoff'; encounter.elapsed = 0; encounter.clearedBooth = true;
            encounter.flightX = agent.position.x - center.x;
            encounter.flightZ = agent.position.z - center.z - boothZ;
            this.stageTheOneActor('neo', encounter, 0, tick);
          }
          state.lastText = theOneText(encounter);
          return true;
        }
      } else if (encounter.phase === 'takeoff') {
        encounter.elapsed = Math.min(THE_ONE.flight.takeoff, encounter.elapsed + delta);
        const progress = encounter.elapsed / THE_ONE.flight.takeoff; encounter.altitude = THE_ONE.flight.maxAltitude * progress * progress * (3 - 2 * progress);
        const speed = THE_ONE.flight.speed * (input.sprint ? 1.35 : 1); encounter.flightX += input.x * speed * delta; encounter.flightZ += input.z * speed * delta;
        const minX = encounter.clearedBooth && encounter.altitude <= THE_ONE.flight.boothHeight ? 3 : -18;
        encounter.flightX = Math.max(minX, Math.min(18, encounter.flightX));
        encounter.flightZ = Math.max(-THE_ONE.flight.driftZ, Math.min(THE_ONE.flight.driftZ, encounter.flightZ));
        this.stageTheOneActor('neo', encounter, dt, tick);
        if (encounter.elapsed >= THE_ONE.flight.takeoff) {
          encounter.phase = 'done'; this.clearTheOneActions(); this.stageTheOneActor('neo', encounter, 0, tick);
          this.advance(this.step!.text ?? 'Neo 飞向城市上空。', agent, tick);
        }
      }
    }
    state.lastText = theOneText(encounter);
    return theOneLocked(state) || encounter.kind === 'flight' && encounter.phase === 'done';
  }
  private retryTheOne(agent: AgentState, tick: number): string {
    const state = this.state!; const previous = this.ensureTheOne(); const attempt = previous.attempt + 1;
    this.clearThreats(); this.clearTheOneActions(); agent.status = 'alive'; agent.health = agent.maxHealth; agent.activeEffects = [];
    if (previous.kind === 'return') {
      const exit = previous.checkpoint === 'exit' || state.step >= 2; state.step = exit ? 2 : 0;
      state.theOne = { kind: 'return', phase: exit ? 'exit_run' : 'code_reveal', elapsed: 0, attempt, checkpoint: exit ? 'exit' : 'bullets',
        signal: 0, hits: exit ? THE_ONE.return.requiredHits : 0, blocks: exit ? THE_ONE.return.requiredBlocks : 0, deadline: 0,
        altitude: 0, flightX: 0, flightZ: 0, resolved: [], bulletStopped: exit || previous.bulletStopped, smithBurst: exit || previous.smithBurst };
      agent.position = exit ? { ...state.checkpoint } : filmPosition(this.scene!.set, 0, THE_ONE.death.revivalZ);
      agent.isInMatrix = true; agent.currentLocation = this.scene!.set;
    } else {
      state.theOne = { kind: previous.kind, phase: 'ready', elapsed: 0, attempt, checkpoint: previous.checkpoint,
        signal: 0, hits: 0, blocks: 0, deadline: 0, altitude: 0, flightX: 0, flightZ: 0, resolved: [] };
      agent.position = { ...state.checkpoint };
    }
    agent.velocity = { x: 0, y: 0, z: 0 }; agent.currentAction = null;
    this.theOneFrame(agent, { x: 0, z: 0, sprint: false, jump: false, focus: false }, 0, tick);
    return previous.kind === 'return' && state.step >= 2 ? '已从 Smith 消失后的走廊重试；出口电话与 EMP 倒计时重新开始。'
      : previous.kind === 'return' ? '已从代码视野检查点重试；重新面对三名特工的子弹。' : '已恢复当前觉醒片段的检查点。';
  }
  private theOneAct(agent: AgentState, target: string, tick: number): string {
    const state = this.state!; const encounter = this.ensureTheOne(); const occupied = this.theOneOccupied(encounter);
    if (occupied) return `${occupied.name} 正由另一位玩家控制，等待对方结束后再继续。`;
    if (encounter.phase === 'failed' && target === 'act') return this.retryTheOne(agent, tick);
    if (target !== 'act') return theOneText(encounter);
    if (encounter.kind === 'death' && encounter.phase === 'ready' && state.step === 1) {
      encounter.phase = 'ambush'; encounter.elapsed = 0; this.theOneFrame(agent, { x: 0, z: 0, sprint: false, jump: false, focus: false }, 0, tick);
      return 'Neo 推开 303 房门，Smith 从黑暗里举起手枪。';
    }
    if (encounter.kind === 'return' && encounter.phase === 'ready') {
      encounter.phase = 'code_reveal'; encounter.elapsed = 0; this.theOneFrame(agent, { x: 0, z: 0, sprint: false, jump: false, focus: false }, 0, tick);
      return 'Neo 看见走廊、特工与子弹背后的 Matrix 代码。';
    }
    if (encounter.kind === 'return' && encounter.phase === 'exit_ready') {
      encounter.phase = 'exit_phone'; encounter.elapsed = 0; this.theOneFrame(agent, { x: 0, z: 0, sprint: false, jump: false, focus: false }, 0, tick);
      return 'Neo 接起出口电话。Morpheus 等到信号确认离线后再启动 EMP。';
    }
    if (encounter.kind === 'flight' && encounter.phase === 'call_ready') {
      if (!this.near(agent, this.step!)) return '走近街角电话亭，再接通系统线路。';
      encounter.phase = 'call'; encounter.elapsed = 0; this.theOneFrame(agent, { x: 0, z: 0, sprint: false, jump: false, focus: false }, 0, tick);
      return 'Neo 接通电话，追踪程序重新运行。';
    }
    return theOneText(encounter);
  }
  private sealAmbush(): void {
    const state = this.state;
    if (state?.scene === 'm1_dejavu' && !state.visiting) {
      const escape = state.ambushEscape, door = mouseRoomDoor(escape?.phase === 'alarm' ? escape.elapsed : escape ? AMBUSH_ESCAPE.alarm : 0);
      const id = 'film:ambush:room-door', center = FILM_SETS.film_ambush_house.center;
      let barrier = this.sandbox().structures.find(structure => structure.id === id);
      if (!barrier) {
        barrier = { id, kind: 'barricade', owner: 'matrix', position: { x: center.x, y: center.y, z: center.z }, matrix: true, health: 1 };
        this.sandbox().structures.push(barrier);
      }
      barrier.position = { x: center.x + door.x, y: center.y, z: center.z + door.z };
      barrier.film = { scene: 'm1_dejavu', width: door.width, depth: door.depth, height: door.height };
    }
    const sealed = (state?.ambush?.elapsed ?? 0) >= (state?.ambushApproach?.doorwayCat ? AMBUSH_CAT_DOORWAY.rewrite : state?.ambushApproach?.stairCat ? AMBUSH_CAT_STAIRS.rewrite : AMBUSH_REWRITE) || state?.completed.includes('m1_dejavu') || state?.scene === 'm1_dejavu' && state.step > 0;
    if (!sealed) return;
    for (const floor of state?.ambushEscape ? [0, AMBUSH_ESCAPE.window.y] : [0]) for (const [i, wall] of AMBUSH_SEALS.entries()) {
      const id = `film:ambush:seal:${floor}:${i}`; if (this.sandbox().structures.some(s => s.id === id || floor === 0 && s.id === `film:ambush:seal:${i}`)) continue;
      const position = filmPosition('film_ambush_house', wall.x, wall.z); position.y += floor;
      this.sandbox().structures.push({ id, kind: 'barricade', owner: 'matrix', position, matrix: true, health: 1,
        film: { scene: 'm1_dejavu', width: wall.width, depth: wall.depth, height: floor === 0 ? wall.height : 7.4 } });
    }
  }
  oracleFrame(agent: AgentState, focus: boolean, dt: number, tick: number): void {
    this.oracleReceptionFrame(agent, 0, tick);
    const state = this.state;
    if (state?.scene === 'm1_spoon') { this.spoonFrame(agent, focus, dt, tick); return; }
    if (!state || !this.controls(agent) || state.visiting || !state.oracle) return;
    const oracle = state.oracle;
    if (state.scene === 'm1_oracle' && state.step === 0 && oracle.vase !== undefined) {
      oracle.vase = Math.min(4.5, oracle.vase + Math.min(.1, dt));
      const turn = Math.max(0, Math.min(1, (oracle.vase - .4) / .8));
      agent.position = filmPosition(this.scene!.set, 7, -14); agent.rotation = Math.PI - turn * turn * (3 - 2 * turn) * 2.72; agent.velocity = { x: 0, y: 0, z: 0 };
      agent.currentAction = { type: 'idle', parameters: { player: true, resolved: true, vase: oracle.vase }, startedAt: tick, duration: 1, progress: 0 };
      state.lastText = oracle.vase < 1.2 ? '先知看着烤箱，随口提醒你留意身后的花瓶。' : oracle.vase < 2.5 ? '你回头寻找花瓶，衣袖擦过它。' : '碎片落在脚边。先知说，真正值得想的是那句提醒如何改变了你的动作。';
      if (agent.currentAction) agent.currentAction.parameters.vase = oracle.vase;
      if (oracle.vase >= 4.5) {
        this.sandbox().neoLife!.choices.oracle_vase = 'broken';
        oracle.consultation ??= { phase: 'waiting', elapsed: 0 };
        this.advance(this.step!.text!, agent, tick); agent.currentAction = null;
      }
      return;
    }
    const encounter = oracle.consultation;
    if (state.scene === 'm1_oracle' && state.step >= 2 && encounter?.phase === 'done') { this.oracleDepartureFrame(agent, dt, tick); return; }
    if (state.scene !== 'm1_oracle' || state.step !== 1 || !encounter) return;
    const oracleActor = this.world.agents.get('oracle')!;
    const occupied = Boolean(oracleActor.controller);
    const playing = oracleVisitLocked(state) && !occupied && ['examining', 'responding'].includes(encounter.phase);
    if (playing) encounter.elapsed = Math.min(oracleVisitDuration(encounter), encounter.elapsed + Math.max(0, Math.min(.1, dt)));
    for (const role of ['neo', 'oracle'] as const) {
      const actor = role === 'neo' ? agent : oracleActor;
      if (role === 'oracle' && actor.controller || role === 'neo' && !oracleVisitLocked(state)) continue;
      const pose = oracleVisitRoot(encounter, role);
      const before = { ...actor.position };
      this.place(actor, this.scene!, filmPosition(this.scene!.set, pose.x, pose.z)); actor.rotation = pose.yaw;
      actor.velocity = dt > 0 ? { x: (actor.position.x - before.x) / dt, y: 0, z: (actor.position.z - before.z) / dt } : { x: 0, y: 0, z: 0 };
      actor.currentAction = { type: 'idle', parameters: { player: role === 'neo', resolved: true,
        oracleVisit: { ...encounter, role } }, startedAt: tick, duration: 1, progress: 0 };
    }
    if (!oracleVisitLocked(state) && agent.currentAction?.parameters.oracleVisit) agent.currentAction = null;
    if (oracleVisitLocked(state)) state.checkpoint = { ...agent.position };
    state.lastText = occupied && oracleVisitLocked(state) ? '先知正由另一位玩家控制，检查和谈话停在当前动作。' : oracleVisitText(encounter);
    if (playing && encounter.elapsed >= oracleVisitDuration(encounter)) {
      if (encounter.phase === 'examining') { encounter.phase = 'question'; encounter.elapsed = 0; }
      else {
        const response = oracleVisitText(encounter); encounter.phase = 'done'; encounter.elapsed = ORACLE_VISIT.response;
        this.advance(`${this.step!.text} ${response}`, agent, tick); agent.currentAction = null; oracleActor.currentAction = null;
      }
      this.oracleFrame(agent, false, 0, tick);
    }
  }

  oracleReceptionFrame(agent: AgentState, dt: number, tick: number): void {
    const state = this.state;
    if (!state || !['m1_spoon', 'm1_oracle'].includes(state.scene) || !this.controls(agent) || state.visiting || agent.status !== 'alive') return;
    const oracle = state.oracle ??= {}, lesson = oracle.spoonLesson;
    if (!oracle.arrival) this.sandbox().structures = this.sandbox().structures.filter(item => item.id !== 'film:oracle:door');
    const reception = oracle.reception ??= { phase: state.scene === 'm1_oracle' || state.step > 0 ? 'ready' : 'waiting', progress: 0, elapsed: 0 };
    const elapsed = Math.max(0, Math.min(.1, dt));
    oracle.waitingTime = (oracle.waitingTime ?? 0) + elapsed;
    const arriving = this.oracleArrivalFrame(agent, elapsed, tick);
    const hostess = this.world.agents.get('oracle_priestess')!, occupied = Boolean(hostess.controller);
    if (!occupied && !arriving) {
      if (reception.phase === 'waiting' && lesson?.phase === 'understood') { reception.phase = 'approaching'; reception.progress = 0; }
      if (reception.phase === 'inviting') {
        reception.elapsed = Math.min(ORACLE_RECEPTION.invitation, reception.elapsed + elapsed);
        if (lesson?.phase === 'done') { reception.phase = 'guiding'; reception.progress = 0; }
      }
      if (reception.phase === 'approaching' || reception.phase === 'guiding' || reception.phase === 'returning') {
        const point = oracleReceptionRoot(reception), length = oracleReceptionLength(reception.phase);
        if (reception.phase === 'approaching' || distance(agent.position, filmPosition(this.scene!.set, point.x, point.z)) < 4.5)
          reception.progress = Math.min(length, reception.progress + ORACLE_RECEPTION.speed * elapsed);
        if (reception.progress >= length) { reception.phase = reception.phase === 'approaching' ? 'inviting' : reception.phase === 'returning' ? 'returned' : 'ready'; reception.elapsed = 0; }
      }
      const pose = oracleReceptionRoot(reception), before = hostess.position;
      this.place(hostess, this.scene!, filmPosition(this.scene!.set, pose.x, pose.z)); hostess.rotation = pose.yaw;
      if (elapsed > 0) hostess.velocity = { x: (hostess.position.x - before.x) / elapsed, y: 0, z: (hostess.position.z - before.z) / elapsed };
      hostess.currentAction = { type: 'idle', parameters: { resolved: true, oracleReception: { ...reception,
        seated: lesson?.phase === 'understood', rising: lesson?.phase === 'rising' ? lesson.elapsed : undefined } }, startedAt: tick, duration: 1, progress: 0 };
    }
    for (const [id, pose] of Object.entries(ORACLE_WAITING_CAST)) {
      if (id === 'morpheus' && arriving) continue;
      if (id === 'morpheus' && oracle.departure && oracle.departure.phase !== 'waiting') continue;
      const actor = this.world.agents.get(id); if (!actor || actor.controller || this.unavailable(id)) continue;
      this.place(actor, this.scene!, filmPosition(this.scene!.set, pose.x, pose.z)); actor.rotation = pose.yaw;
      actor.currentAction = { type: 'idle', parameters: { resolved: true, seated: true, floorSeated: pose.kind !== 'watching',
        oracleWaiting: { kind: pose.kind, elapsed: oracle.waitingTime } }, startedAt: tick, duration: 1, progress: 0 };
    }
    const boy = this.world.agents.get('spoon_boy');
    if ((state.scene === 'm1_oracle' || oracleArrivalPending(oracle.arrival)) && boy && !boy.controller) {
      this.place(boy, this.scene!, filmPosition(this.scene!.set, SPOON_LESSON.boy.x, SPOON_LESSON.boy.z)); boy.rotation = SPOON_LESSON.boy.yaw;
      boy.currentAction = { type: 'idle', parameters: { resolved: true, seated: true, floorSeated: true,
        oracleWaiting: { kind: 'meditating', elapsed: oracle.waitingTime } }, startedAt: tick, duration: 1, progress: 0 };
    }
    if (oracleArrivalPending(oracle.arrival)) return;
    if (state.scene !== 'm1_spoon' || reception.phase === 'waiting') return;
    if (lesson?.phase === 'understood' || state.step > 0) state.lastText = occupied ? '接待者正由另一位玩家控制，邀请与带路进度保留。' : oracleReceptionText(reception);
    if (elapsed > 0 && !occupied && reception.phase === 'ready' && state.step === 1
      && agent.position.z <= FILM_SETS[this.scene!.set].center.z - 8 && this.near(agent, this.step!)) {
      this.advance('你跟随接待者走进厨房，身后的孩子们仍在继续练习。', agent, tick);
      this.command(agent, 'next', tick);
    }
  }

  private oracleArrivalFrame(agent: AgentState, dt: number, tick: number): boolean {
    const state = this.state!, arrival = state.oracle?.arrival;
    if (state.scene !== 'm1_spoon' || !arrival || arrival.phase === 'done') return false;
    const morpheus = this.world.agents.get('morpheus')!, hostess = this.world.agents.get('oracle_priestess')!;
    const occupied = Boolean(morpheus.controller || hostess.controller);
    if (!occupied && dt > 0) {
      if (arrival.phase === 'hallway') {
        const point = oracleArrivalRoot(arrival, 'morpheus');
        if (distance(agent.position, filmPosition(this.scene!.set, point.x, point.z)) < 5)
          arrival.morpheus = Math.min(oracleArrivalLength('hall'), arrival.morpheus + ORACLE_ENTRANCE.speed * dt);
        if (arrival.morpheus >= oracleArrivalLength('hall')) arrival.phase = 'waiting';
      } else if (arrival.phase === 'opening' || arrival.phase === 'welcome') {
        const duration = arrival.phase === 'opening' ? ORACLE_ENTRANCE.opening : ORACLE_ENTRANCE.welcome;
        arrival.elapsed = Math.min(duration, arrival.elapsed + dt);
        if (arrival.elapsed >= duration) {
          arrival.phase = arrival.phase === 'opening' ? 'welcome' : 'guiding'; arrival.elapsed = 0;
          if (arrival.phase === 'guiding') { arrival.hostess = 0; arrival.morpheus = 0; }
        }
      } else {
        const guiding = arrival.phase === 'guiding', point = oracleArrivalRoot(arrival, 'hostess');
        if (!guiding || distance(agent.position, filmPosition(this.scene!.set, point.x, point.z)) < 5)
          arrival.hostess = Math.min(oracleArrivalLength(guiding ? 'guide' : 'return'), arrival.hostess + ORACLE_ENTRANCE.speed * dt);
        if (agent.position.z < FILM_SETS[this.scene!.set].center.z + 30)
          arrival.morpheus = Math.min(oracleArrivalLength('morpheus'), arrival.morpheus + ORACLE_ENTRANCE.speed * dt);
        if (arrival.morpheus >= oracleArrivalLength('morpheus')) arrival.seating = Math.min(2.2, arrival.seating + dt);
        if (guiding && arrival.hostess >= oracleArrivalLength('guide') && agent.position.z < FILM_SETS[this.scene!.set].center.z + 21) {
          arrival.phase = 'settling'; arrival.hostess = 0;
          this.sandbox().neoLife!.choices.oracle_arrival = 'entered';
        } else if (!guiding && arrival.hostess >= oracleArrivalLength('return') && arrival.seating >= 2.2) arrival.phase = 'done';
      }
    }
    for (const [role, actor] of [['hostess', hostess], ['morpheus', morpheus]] as const) {
      if (actor.controller || this.unavailable(actor.id)) continue;
      const pose = oracleArrivalRoot(arrival, role), before = { ...actor.position };
      const position = filmPosition(this.scene!.set, pose.x, pose.z);
      const saved = actor.currentAction?.parameters.oracleArrival as OracleArrivalGesture | undefined;
      if (dt === 0 && saved?.role === role && saved.phase === arrival.phase && saved.elapsed === arrival.elapsed
        && saved.hostess === arrival.hostess && saved.morpheus === arrival.morpheus && saved.seating === arrival.seating
        && actor.currentLocation === this.scene!.set && distance(before, position) < .001 && actor.rotation === pose.yaw) continue;
      this.place(actor, this.scene!, position); actor.rotation = pose.yaw;
      actor.velocity = dt > 0 ? { x: (actor.position.x - before.x) / dt, y: 0, z: (actor.position.z - before.z) / dt } : { x: 0, y: 0, z: 0 };
      actor.currentAction = { type: 'idle', parameters: { resolved: true, oracleArrival: { ...arrival, role } }, startedAt: tick, duration: 1, progress: 0 };
    }
    const angle = oracleArrivalDoor(arrival), door = ORACLE_ENTRANCE.door;
    const leaf = { id: 'film:oracle:door', kind: 'barricade' as const, owner: 'matrix', matrix: true, health: 1,
      position: filmPosition(this.scene!.set, door.x + door.width / 2 * Math.cos(angle), door.z - door.width / 2 * Math.sin(angle)),
      film: { scene: 'm1_spoon', width: door.width * Math.cos(angle) + door.depth * Math.sin(angle), depth: door.width * Math.sin(angle) + door.depth * Math.cos(angle), height: door.height } };
    const index = this.sandbox().structures.findIndex(item => item.id === leaf.id);
    if (index < 0) this.sandbox().structures.push(leaf); else this.sandbox().structures[index] = leaf;
    if (oracleArrivalPending(arrival)) state.lastText = occupied ? '陪同者或接待者正由另一位玩家控制，到访进度与门的位置已保留。' : oracleArrivalText(arrival);
    state.checkpoint = { ...agent.position };
    return true;
  }

  private oracleArrivalAct(agent: AgentState, target: string, tick: number): string {
    this.oracleReceptionFrame(agent, 0, tick);
    const arrival = this.state!.oracle!.arrival!;
    if (target === 'act' && arrival.phase === 'waiting'
      && !this.world.agents.get('morpheus')?.controller && !this.world.agents.get('oracle_priestess')?.controller
      && distance(agent.position, filmPosition(this.scene!.set, ORACLE_ENTRANCE.threshold.x, ORACLE_ENTRANCE.threshold.z)) <= 1.5) {
      arrival.phase = 'opening'; arrival.elapsed = 0; this.oracleReceptionFrame(agent, 0, tick);
    }
    return this.state!.lastText;
  }

  private oracleDepartureFrame(agent: AgentState, dt: number, tick: number): void {
    if (agent.status !== 'alive') return;
    const state = this.state!, oracle = state.oracle!;
    const departure = oracle.departure ??= { phase: 'waiting', elapsed: 0, rise: 0 };
    if (state.step === 2 && departure.phase !== 'done') state.completed = state.completed.filter(id => id !== 'm1_oracle');
    const reception = oracle.reception!, morpheus = this.world.agents.get('morpheus')!;
    const occupied = Boolean(morpheus.controller), elapsed = Math.max(0, Math.min(.1, dt));
    if (departure.phase === 'guiding' && reception.phase === 'returned') departure.phase = 'ready';
    if (departure.phase !== 'waiting' && !occupied && (departure.phase !== 'guiding' || reception.progress > 20)) departure.rise = Math.min(3.8, departure.rise + elapsed);
    if (departure.phase === 'talking' && !occupied) {
      departure.elapsed = Math.min(ORACLE_DEPARTURE.talking, departure.elapsed + elapsed);
      if (departure.elapsed >= ORACLE_DEPARTURE.talking) { departure.phase = 'bite_ready'; departure.elapsed = 0; }
    } else if (departure.phase === 'biting') {
      departure.elapsed = Math.min(ORACLE_DEPARTURE.biting, departure.elapsed + elapsed);
      if (departure.elapsed >= ORACLE_DEPARTURE.biting) { departure.phase = 'leaving'; departure.elapsed = 0; }
    }
    if (oracleDepartureLocked(departure)) {
      const pose = oracleDepartureRoot(departure, 'neo');
      this.place(agent, this.scene!, filmPosition(this.scene!.set, pose.x, pose.z)); agent.rotation = pose.yaw;
      agent.velocity = { x: 0, y: 0, z: 0 };
    }
    agent.currentAction ??= { type: 'idle', parameters: { player: true, resolved: true }, startedAt: tick, duration: 1, progress: 0 };
    delete agent.currentAction.parameters.oracleVisit;
    agent.currentAction.parameters.oracleDeparture = { ...departure, role: 'neo' };
    if (departure.phase !== 'waiting' && !occupied) {
      const pose = oracleDepartureRoot(departure, 'morpheus');
      const previous = { ...morpheus.position };
      this.place(morpheus, this.scene!, filmPosition(this.scene!.set, pose.x, pose.z)); morpheus.rotation = pose.yaw;
      morpheus.velocity = elapsed ? { x: (morpheus.position.x - previous.x) / elapsed, y: 0, z: (morpheus.position.z - previous.z) / elapsed } : { x: 0, y: 0, z: 0 };
      morpheus.currentAction = { type: 'idle', parameters: { resolved: true, oracleDeparture: { ...departure, role: 'morpheus' } }, startedAt: tick, duration: 1, progress: 0 };
    }
    state.checkpoint = { ...agent.position };
    state.lastText = occupied && ['ready', 'talking'].includes(departure.phase) ? 'Morpheus 正由另一位玩家控制，私下谈话与当前位置已保留。' : oracleDepartureText(departure);
  }

  private oracleDepartureAct(agent: AgentState, target: string, tick: number): string {
    this.oracleFrame(agent, false, 0, tick);
    const state = this.state!, departure = state.oracle!.departure!, reception = state.oracle!.reception!;
    if (target !== 'act') return state.lastText;
    const goal = oracleDepartureTarget(departure, reception), position = filmPosition(this.scene!.set, goal.x, goal.z);
    if (departure.phase !== 'bite_ready' && distance(agent.position, position) > (departure.phase === 'waiting' ? 2.4 : 1.5)) return state.lastText;
    if (departure.phase === 'waiting') {
      if (this.world.agents.get('oracle_priestess')?.controller) return '接待者正由另一位玩家控制，送别进度保留。';
      departure.phase = 'guiding'; reception.phase = 'returning'; reception.progress = 0; reception.elapsed = 0;
    } else if (departure.phase === 'ready') {
      if (this.world.agents.get('morpheus')?.controller) return state.lastText;
      if (departure.rise < 3.8) return '等 Morpheus 从沙发起身，走到你面前。';
      const center = FILM_SETS[this.scene!.set].center;
      departure.approach = { x: agent.position.x - center.x, z: agent.position.z - center.z, yaw: agent.rotation };
      departure.phase = 'talking'; departure.elapsed = 0;
    } else if (departure.phase === 'bite_ready') {
      const center = FILM_SETS[this.scene!.set].center;
      departure.approach = { x: agent.position.x - center.x, z: agent.position.z - center.z, yaw: agent.rotation };
      departure.phase = 'biting'; departure.elapsed = 0;
    }
    else if (departure.phase === 'leaving') {
      departure.phase = 'done'; this.advance(this.step!.text!, agent, tick);
      this.sandbox().neoLife!.choices.oracle_departure = 'private';
    }
    this.oracleFrame(agent, false, 0, tick); return state.lastText;
  }

  spoonFrame(agent: AgentState, focus: boolean, dt: number, tick: number): boolean {
    const state = this.state;
    if (!state || state.scene !== 'm1_spoon' || !this.controls(agent) || state.visiting) return false;
    const oracle = state.oracle ??= {};
    if (oracleArrivalPending(oracle.arrival)) return false;
    const lesson = oracle.spoonLesson ??= { phase: oracle.spoon === undefined ? 'waiting' : state.step > 0 ? 'done' : 'focus', elapsed: 0 };
    const boy = this.world.agents.get('spoon_boy')!, occupied = Boolean(boy.controller);
    const locked = spoonLessonLocked(lesson), elapsed = Math.max(0, Math.min(.1, dt));
    if (!occupied && locked) {
      if (['sitting', 'demonstrating', 'receiving', 'rising'].includes(lesson.phase)) {
        const duration = SPOON_LESSON[lesson.phase as 'sitting' | 'demonstrating' | 'receiving' | 'rising'];
        lesson.elapsed = Math.min(duration, lesson.elapsed + elapsed);
        if (lesson.elapsed >= duration) {
          const next = { sitting: 'demonstrating', demonstrating: 'offered', receiving: 'focus', rising: 'done' } as const;
          lesson.phase = next[lesson.phase as keyof typeof next]; lesson.elapsed = 0;
          if (lesson.phase === 'done') this.advance(this.step!.text!, agent, tick);
        }
      } else if (lesson.phase === 'focus') {
        oracle.spoon = Math.max(0, Math.min(1, (oracle.spoon ?? 0) + elapsed * (focus ? 1 / 5 : -.5)));
        if (oracle.spoon >= 1) { this.sandbox().neoLife!.choices.spoon = 'bent'; lesson.phase = 'understood'; lesson.elapsed = 0; }
      }
    }
    for (const role of ['neo', 'boy'] as const) {
      const actor = role === 'neo' ? agent : boy;
      if (role === 'boy' && occupied) continue;
      const posing = role === 'boy' || spoonLessonLocked(lesson);
      if (posing) {
        const pose = spoonLessonRoot(lesson, role), before = { ...actor.position };
        this.place(actor, this.scene!, filmPosition(this.scene!.set, pose.x, pose.z)); actor.rotation = pose.yaw;
        actor.velocity = dt > 0 ? { x: (actor.position.x - before.x) / dt, y: 0, z: (actor.position.z - before.z) / dt } : { x: 0, y: 0, z: 0 };
      }
      if (posing || actor.currentAction?.parameters.spoonLesson) actor.currentAction = { type: 'idle', parameters: { player: role === 'neo', resolved: true }, startedAt: tick, duration: 1, progress: 0 };
      if (!actor.currentAction) continue;
      actor.currentAction.parameters.spoon = spoonLessonBend(lesson, role, oracle.spoon ?? 0);
      if (posing) actor.currentAction.parameters.spoonLesson = { ...lesson, role };
      if (role === 'boy') { actor.currentAction.parameters.seated = true; actor.currentAction.parameters.floorSeated = true; }
    }
    if (spoonLessonLocked(lesson)) state.checkpoint = { ...agent.position };
    state.lastText = occupied ? '孩子正由另一位玩家控制，示范与递勺停在当前动作。'
      : lesson.phase === 'understood' || lesson.phase === 'done' ? this.world.agents.get('oracle_priestess')?.controller ? '接待者正由另一位玩家控制，邀请与带路进度保留。'
        : oracleReceptionText(oracle.reception ?? { phase: 'waiting', progress: 0, elapsed: 0 }) || spoonLessonText(lesson) : spoonLessonText(lesson);
    return locked || spoonLessonLocked(lesson);
  }

  private spoonAct(agent: AgentState, target: string, tick: number): string {
    this.spoonFrame(agent, false, 0, tick);
    const state = this.state!, lesson = state.oracle!.spoonLesson!;
    if (this.world.agents.get('spoon_boy')!.controller) return '孩子正由另一位玩家控制，请等对方结束后再继续。';
    if (target !== 'act') return state.lastText;
    if (lesson.phase === 'waiting') {
      const point = filmPosition('film_oracle_home', SPOON_LESSON.neo.x, SPOON_LESSON.neo.z);
      if (distance(agent.position, point) > 1.35) return '再走近孩子右前方的空地，站到地毯中央的提示旁按 G。';
      const center = FILM_SETS.film_oracle_home.center;
      lesson.approach = { x: agent.position.x - center.x, z: agent.position.z - center.z, yaw: agent.rotation };
      lesson.phase = 'sitting'; lesson.elapsed = 0; state.oracle!.spoon = 0;
    } else if (lesson.phase === 'offered') { lesson.phase = 'receiving'; lesson.elapsed = 0; }
    else if (lesson.phase === 'understood') {
      this.oracleReceptionFrame(agent, 0, tick);
      if (this.world.agents.get('oracle_priestess')!.controller) return '接待者正由另一位玩家控制，邀请进度保留。';
      if (state.oracle!.reception?.phase !== 'inviting' || state.oracle!.reception.elapsed < ORACLE_RECEPTION.invitation) return oracleReceptionText(state.oracle!.reception!);
      lesson.phase = 'rising'; lesson.elapsed = 0;
    }
    this.spoonFrame(agent, false, 0, tick); return state.lastText;
  }

  private oracleAct(agent: AgentState, target: string, tick: number): string {
    const state = this.state!; const encounter = state.oracle!.consultation!;
    this.oracleFrame(agent, false, 0, tick);
    const oracleActor = this.world.agents.get('oracle')!;
    if (oracleActor.controller) return '先知正由另一位玩家控制，等待对方结束后再继续谈话。';
    if (encounter.phase === 'waiting') {
      if (target !== 'act') return oracleVisitText(encounter);
      if (!this.near(agent, this.step!)) return '走到厨房操作台旁，靠近先知后再按 G。';
      const center = FILM_SETS[this.scene!.set].center;
      encounter.approach = { x: agent.position.x - center.x, z: agent.position.z - center.z, yaw: agent.rotation };
      encounter.phase = 'examining'; encounter.elapsed = 0; state.checkpoint = { ...agent.position };
      this.oracleFrame(agent, false, 0, tick); return state.lastText;
    }
    if (encounter.phase === 'question') {
      if (!target.startsWith('reflect:')) return '打开手记，选择你要如何回应先知。';
      const choice = filmReflections(state.scene).find(item => item.id === target.slice(8));
      if (!choice) return '请选择手记中的一种具体回答。';
      const life = this.sandbox().neoLife!; const key = `${state.scene}:${state.step}`;
      if (!state.reflections[key]) {
        state.reflections[key] = choice.id; life.choices[key] = choice.id; life.philosophy[choice.id]++;
        life.choices.oracle_first = oracleLegacyChoice(choice.id);
        life.journal.unshift({ day: life.day, time: this.world.timeOfDay, title: `${this.scene!.title} · ${choice.label}`, text: choice.response });
      }
      encounter.answer = choice.id; encounter.phase = 'responding'; encounter.elapsed = 0;
      this.oracleFrame(agent, false, 0, tick); return choice.response;
    }
    if (oracleVisitLocked(state)) return '谈话进行中。可以转动视角观察；暂停、断线与重新载入会保留当前动作。';
    return state.lastText;
  }
  truthFrame(agent: AgentState, dt: number, tick: number): boolean {
    const state = this.state, scene = this.scene, truth = state?.truthRecovery;
    if (!state || !scene || !truth || !truthScene(state.scene) || !this.controls(agent)) return false;
    const roles: TruthRole[] = state.scene === 'm1_truth_exit' || truthRest(truth) ? ['neo', 'morpheus'] : ['neo', 'morpheus', 'trinity', 'dozer'];
    const occupied = roles.find(id => id !== agent.id && this.world.agents.get(id)?.controller);
    const duration = truth.phase === 'ready' || truth.phase === 'question' ? undefined : TRUTH_SECONDS[truth.phase];
    if (!occupied && duration) truth.elapsed = Math.min(duration, truth.elapsed + Math.min(.1, dt));
    for (const role of roles) {
      const actor = this.world.agents.get(role); if (!actor || actor.controller && actor !== agent) continue;
      const saved = actor.currentAction?.parameters.truth as TruthGesture | undefined;
      if (dt === 0 && saved?.role === role && saved.phase === truth.phase && saved.elapsed === truth.elapsed) continue;
      const root = truthRoot(truth, role), before = actor.position;
      actor.position = filmPosition(scene.set, root.x, root.z); actor.position.y += root.y; actor.rotation = root.yaw;
      actor.currentLocation = scene.set; actor.isInMatrix = FILM_SETS[scene.set].world === 'matrix';
      actor.velocity = dt > 0 ? { x: (actor.position.x - before.x) / dt, y: 0, z: (actor.position.z - before.z) / dt } : { x: 0, y: 0, z: 0 };
      actor.currentAction = { type: Math.hypot(actor.velocity.x, actor.velocity.z) > .05 ? 'move_to' : 'idle', parameters: {
        player: role === agent.id, resolved: true, seated: root.seated > 0,
        truth: { ...truth, role }, recovery: role === 'neo' && truthRest(truth) ? 0 : undefined,
        filmPose: role === 'neo' && truthRest(truth) ? 'cabin' : undefined,
      }, startedAt: tick, duration: 1, progress: 0 };
    }
    state.checkpoint = { ...agent.position };
    state.lastText = occupied ? `${this.world.agents.get(occupied)?.name ?? occupied} 正由另一位玩家控制。退出与恢复进度保留。` : truthText(truth);
    if (!occupied && duration && truth.elapsed >= duration && dt > 0) {
      this.advance(this.step!.text!, agent, tick);
      if (truth.phase === 'exit') this.command(agent, 'next', tick);
      else {
        truth.phase = truth.phase === 'unplug' ? 'rest' : 'question'; truth.elapsed = 0;
        this.truthFrame(agent, 0, tick);
      }
    }
    return true;
  }
  awakeningFrame(agent: AgentState, dt: number, tick: number, focus = false): boolean {
    if (this.truthFrame(agent, dt, tick)) return true;
    if (this.controls(agent) && this.state?.scene === 'm1_construct' && this.state.constructArrival) {
      const state = this.state, arrival = state.constructArrival!, guide = this.world.agents.get('morpheus')!;
      if (arrival.phase !== 'ready' && !guide.controller) arrival.elapsed = Math.min(CONSTRUCT.guideSeconds, arrival.elapsed + Math.min(.1, dt));
      if (arrival.phase === 'image' && arrival.elapsed >= CONSTRUCT.imageSeconds) { arrival.phase = 'approach'; agent.currentAction = null; }
      const savedGuide = guide.currentAction?.parameters.construct as ConstructGesture | undefined;
      const keepSavedGuide = dt === 0 && savedGuide?.role === 'morpheus' && savedGuide.phase === arrival.phase && savedGuide.elapsed === arrival.elapsed;
      if (!guide.controller && !keepSavedGuide) {
        const root = constructGuidePose(arrival.elapsed), before = guide.position;
        guide.position = filmPosition('film_white_construct', root.x, root.z); guide.rotation = root.yaw;
        guide.velocity = dt > 0 ? { x: (guide.position.x - before.x) / dt, y: 0, z: (guide.position.z - before.z) / dt } : { x: 0, y: 0, z: 0 };
        guide.currentAction = { type: root.speed > 0 ? 'move_to' : 'idle', parameters: { resolved: true,
          construct: { ...arrival, role: 'morpheus' }, seated: root.seated > 0 }, startedAt: tick, duration: 1, progress: 0 };
      }
      if (arrival.phase !== 'approach') {
        const savedAction = dt === 0 ? agent.currentAction : undefined;
        agent.position = filmPosition('film_white_construct', CONSTRUCT.arrival.x, CONSTRUCT.arrival.z); agent.rotation = CONSTRUCT.arrival.yaw;
        agent.velocity = { x: 0, y: 0, z: 0 };
        agent.currentAction = { type: 'idle', parameters: { player: true, resolved: true, seated: false,
          construct: { ...arrival, role: 'neo' } }, startedAt: tick, duration: 1, progress: 0 };
        if (savedAction?.type === agent.currentAction.type && JSON.stringify(savedAction.parameters) === JSON.stringify(agent.currentAction.parameters))
          agent.currentAction = savedAction;
      }
      state.lastText = guide.controller ? 'Morpheus 正由另一位玩家控制。观察与引路进度会保留。' : constructArrivalText(arrival);
      return arrival.phase !== 'approach';
    }
    if (this.controls(agent) && this.state?.scene === 'm1_cabin' && this.state.step === 1) {
      const state = this.state, guide = this.world.agents.get('morpheus')!;
      // Rejoining or leaving while paused must keep the saved guide's stride and cue.
      if (dt === 0 && state.cabinEscort && !guide.controller && guide.currentAction?.parameters.cabinGuide) return false;
      const escort = state.cabinEscort ??= { progress: 0 };
      const root = cabinGuidePose(escort.progress), position = filmPosition(this.scene!.set, root.x, root.z);
      const waiting = guide.controller || distance(agent.position, position) > 10;
      if (!waiting) escort.progress = Math.min(CABIN_ROUTE_LENGTH, escort.progress + Math.min(.1, dt) * 3.1);
      if (!guide.controller) {
        const next = cabinGuidePose(escort.progress); const before = guide.position;
        guide.position = filmPosition(this.scene!.set, next.x, next.z); guide.rotation = next.yaw;
        guide.velocity = dt > 0 ? { x: (guide.position.x - before.x) / dt, y: 0, z: (guide.position.z - before.z) / dt } : { x: 0, y: 0, z: 0 };
        guide.currentAction = { type: Math.hypot(guide.velocity.x, guide.velocity.z) > .1 ? 'move_to' : 'idle',
          parameters: { resolved: true, cabinGuide: true }, startedAt: tick, duration: 1, progress: 0 };
      }
      state.lastText = guide.controller ? 'Morpheus 正由另一位玩家控制。船舱路线与已走过的进度会保留。'
        : waiting ? 'Morpheus 停下来等你。沿舱门和中央通道跟上他。'
          : escort.progress < CABIN_ROUTE_LENGTH ? 'Morpheus：这艘飞船是我们在现实中的家。前面的核心区负责广播信号。'
            : 'Morpheus 已在连接椅后等候。走到椅子前，亲自决定是否接入。';
      if (dt > 0 && escort.progress >= CABIN_ROUTE_LENGTH && this.near(agent, this.step!)) this.advance(this.step!.label, agent, tick);
      return false;
    }
    if (!this.controls(agent) || !awakeningLocked(this.state!)) return false;
    const state = this.state!; const beat = state.awakening;
    const reveal = beat?.kind === 'construct' || beat?.kind === 'desert';
    const cabin = beat?.kind === 'cabin' || beat?.kind === 'core';
    const morpheus = reveal || cabin ? this.world.agents.get('morpheus') : undefined;
    const trinity = beat?.kind === 'mirror' ? this.world.agents.get('trinity') : undefined;
    const bedside = beat?.kind === 'rescue' ? ['morpheus', 'trinity'] as const : beat?.kind === 'recovery' ? ['morpheus', 'dozer'] as const : [];
    const occupied = bedside.find(id => this.world.agents.get(id)?.controller);
    const wasPlaying = beat && beat.elapsed < awakeningDuration(beat) && beat.started !== false && !morpheus?.controller && !trinity?.controller && !occupied;
    if (wasPlaying && (beat.kind !== 'emerge' || focus)) beat.elapsed = Math.min(awakeningDuration(beat), beat.elapsed + Math.min(.1, dt));
    const doorId = 'film:cabin:door';
    if (beat?.kind === 'cabin') {
      const opening = Math.max(0, Math.min(1, (beat.elapsed - 10) / 1.6)); const slide = opening * opening * (3 - 2 * opening);
      const door = { id: doorId, kind: 'barricade' as const, owner: 'matrix', position: filmPosition('film_neb_deck', CABIN.door.x, CABIN.door.z - slide * 4.7), matrix: false, health: 1,
        film: { scene: 'm1_cabin', width: .22, depth: CABIN.door.width, height: 5.8 } };
      const index = this.sandbox().structures.findIndex(item => item.id === doorId);
      if (index < 0) this.sandbox().structures.push(door); else this.sandbox().structures[index] = door;
    }
    const savedActions = dt === 0 ? [agent, trinity, morpheus, ...bedside.map(id => this.world.agents.get(id))]
      .filter((actor): actor is AgentState => Boolean(actor)).map(actor => ({ actor, action: actor.currentAction })) : undefined;
    const pose = awakeningPose(beat); const previous = agent.position, previousVelocity = agent.velocity;
    agent.position = filmPosition(this.scene!.set, pose.x, pose.z); agent.position.y += pose.y;
    agent.rotation = pose.yaw ?? (beat?.kind === 'cabin' ? cabinBodyPose(beat.elapsed).yaw : beat?.kind === 'core' ? CABIN.chair.yaw
      : beat?.kind === 'construct' ? CONSTRUCT_REVEAL.neo.yaw : beat?.kind === 'desert' ? DESERT_REVEAL.neo.yaw : Math.PI);
    agent.velocity = dt > 0 ? { x: beat?.kind === 'mirror' || beat?.kind === 'core' ? (agent.position.x - previous.x) / dt : 0,
      y: (agent.position.y - previous.y) / dt, z: beat?.kind === 'mirror' || beat?.kind === 'core' ? (agent.position.z - previous.z) / dt : 0 } : { x: 0, y: 0, z: 0 };
    agent.currentAction = { type: 'idle', parameters: { player: true, resolved: true, filmPose: pose.pose,
      mirror: beat?.kind === 'mirror' ? mirrorSilver(mirrorTime(beat)) : 0, mirrorBeat: beat?.kind === 'mirror' ? mirrorTime(beat) : undefined,
      mirrorEntry: beat?.kind === 'mirror' && beat.chairMotion === 'stepping' ? { ...beat } : undefined,
      recovery: beat?.kind === 'recovery' ? Math.min(6.8, beat.elapsed) : beat?.kind === 'cabin' ? cabinBodyPose(beat.elapsed).clock : undefined,
      podRescue: beat?.kind === 'rescue' ? beat.elapsed : undefined,
      cabin: cabin ? { kind: beat.kind === 'cabin' ? 'wake' : 'core', elapsed: beat.elapsed, role: 'neo' } : undefined,
      seated: beat?.kind === 'core' && beat.elapsed >= 1.8 || beat?.kind === 'mirror' && mirrorTime(beat) >= MIRROR_TIMING.sit,
      reveal: reveal ? { kind: beat.kind, elapsed: beat.elapsed, role: 'neo' } : undefined }, startedAt: tick, duration: 1, progress: 0 };
    if (beat?.kind === 'mirror' && trinity && !trinity.controller)
      trinity.currentAction = { type: 'idle', parameters: { mirrorCrew: mirrorTime(beat) }, startedAt: tick, duration: 1, progress: 0 };
    if (beat?.kind === 'rescue') for (const role of ['morpheus', 'trinity'] as const) {
      const crew = this.world.agents.get(role); if (!crew || crew.controller) continue;
      const gesture = { elapsed: beat.elapsed, role, boarding: true };
      const root = recoveryCrewPose(gesture); const before = crew.position;
      crew.position = filmPosition(this.scene!.set, root.x, root.z); crew.rotation = root.yaw;
      const savedMotion = dt === 0 && isDeepStrictEqual(crew.currentAction?.parameters.recoveryCrew, gesture) && isDeepStrictEqual(crew.position, before);
      if (!savedMotion) crew.velocity = dt > 0 ? { x: (crew.position.x - before.x) / dt, y: 0, z: (crew.position.z - before.z) / dt } : { x: 0, y: 0, z: 0 };
      crew.currentLocation = this.scene!.set; crew.isInMatrix = false;
      crew.currentAction = { type: root.support > 0 || Math.hypot(crew.velocity.x, crew.velocity.z) < .1 ? 'idle' : 'move_to',
        parameters: { resolved: true, recoveryCrew: gesture }, startedAt: tick, duration: 1, progress: 0 };
    }
    if (beat?.kind === 'recovery') for (const role of ['morpheus', 'dozer'] as const) {
      const crew = this.world.agents.get(role); if (!crew || crew.controller) continue;
      const root = role === 'dozer' ? MEDICAL_OPERATOR : { x: -3.8, z: -20, yaw: -2.15 };
      crew.position = filmPosition(this.scene!.set, root.x, root.z); crew.rotation = root.yaw; crew.velocity = { x: 0, y: 0, z: 0 };
      crew.currentAction = { type: 'idle', parameters: { resolved: true, medical: role === 'dozer' ? beat.elapsed : undefined }, startedAt: tick, duration: 1, progress: 0 };
    }
    if (cabin && morpheus && !morpheus.controller) {
      const root = beat.kind === 'cabin' ? CABIN.morpheus : CABIN.connector;
      morpheus.position = filmPosition(this.scene!.set, root.x, root.z); morpheus.rotation = root.yaw; morpheus.velocity = { x: 0, y: 0, z: 0 };
      morpheus.currentAction = { type: 'idle', parameters: { resolved: true,
        cabin: { kind: beat.kind === 'cabin' ? 'wake' : 'core', elapsed: beat.elapsed, role: 'morpheus' } }, startedAt: tick, duration: 1, progress: 0 };
    }
    if (reveal && morpheus && !morpheus.controller) {
      const root = beat.kind === 'construct' ? CONSTRUCT_REVEAL.morpheus : DESERT_REVEAL.morpheus;
      const before = morpheus.position; morpheus.position = filmPosition(this.scene!.set, root.x, root.z); morpheus.rotation = root.yaw;
      morpheus.velocity = dt > 0 ? { x: (morpheus.position.x - before.x) / dt, y: 0, z: (morpheus.position.z - before.z) / dt } : { x: 0, y: 0, z: 0 };
      morpheus.currentLocation = this.scene!.set; morpheus.isInMatrix = FILM_SETS[this.scene!.set].world === 'matrix';
      morpheus.currentAction = { type: 'idle', parameters: { resolved: true, filmPose: pose.pose, seated: true,
        reveal: { kind: beat.kind, elapsed: beat.elapsed, role: 'morpheus' } }, startedAt: tick, duration: 1, progress: 0 };
    }
    if (savedActions) for (const { actor, action } of savedActions) {
      if (actor.currentAction && action?.type === actor.currentAction.type
        && JSON.stringify(action.parameters) === JSON.stringify(actor.currentAction.parameters)) {
        actor.currentAction = action;
        if (beat?.kind === 'rescue' && actor === agent && isDeepStrictEqual(agent.position, previous)) agent.velocity = previousVelocity;
      }
    }
    state.lastText = occupied ? `${beat?.kind === 'rescue' ? '救援' : '恢复'}暂停在当前动作：${this.world.agents.get(occupied)?.name ?? occupied} 正由另一位玩家控制。`
      : morpheus?.controller ? '揭示暂停在当前画面：Morpheus 正由另一位玩家控制。'
        : trinity?.controller ? '追踪暂停在当前画面：Trinity 正由另一位玩家控制。' : pose.text;
    if (wasPlaying && beat.elapsed >= awakeningDuration(beat)) {
      if (beat.kind === 'emerge' || beat.kind === 'breather') beat.started = false;
      else if (beat.kind === 'mirror') this.finishMirror(agent, tick);
      else if (beat.kind === 'rescue') {
        this.advance(this.step!.text!, agent, tick);
        const recovery = FILM_SCENE_BY_ID.m1_recovery;
        state.scene = recovery.id; state.actor = recovery.actor; state.step = 0; state.lastText = recovery.context;
        this.enter(recovery, tick);
      } else if (beat.kind === 'recovery' || beat.kind === 'core') {
        this.advance(this.step!.text!, agent, tick);
        const next = FILM_SCENE_BY_ID[beat.kind === 'recovery' ? 'm1_cabin' : 'm1_construct'];
        state.scene = next.id; state.actor = next.actor; state.step = 0; state.lastText = next.context;
        this.enter(next, tick);
      } else {
        this.advance(this.step!.text!, agent, tick);
        if (beat.kind === 'desert') this.command(agent, 'next', tick);
      }
    }
    return true;
  }
  private finishMirror(agent: AgentState, tick: number): void {
    const state = this.state!;
    if (!state.completed.includes('m1_mirror')) {
      state.step = 0; // Old saves may be waiting at the removed connection-chair objective.
      this.advance(FILM_SCENE_BY_ID.m1_mirror.steps[0].text!, agent, tick);
    }
    const pod = FILM_SCENE_BY_ID.m1_pod;
    state.scene = pod.id; state.actor = pod.actor; state.step = 0; state.lastText = pod.context;
    this.enter(pod, tick);
  }
  trainingFrame(agent: AgentState, dt: number, tick: number, input?: { yaw: number; pitch?: number; focus?: boolean } | 'confirm'): boolean {
    const state = this.state; let training = state?.training;
    if (state?.scene === 'm1_jump' && state.step === 1 && !state.visiting && this.controls(agent)
      && training?.kind === 'jump' && training.elapsed >= TRAINING_SECONDS.jump && agent.position.y < FILM_SETS[this.scene!.set].center.y - .7) {
      const center = FILM_SETS[this.scene!.set].center;
      training = state.training = { kind: 'jump_fall', elapsed: 0, started: true, fall: {
        origin: { x: agent.position.x - center.x, y: agent.position.y - center.y, z: agent.position.z - center.z },
        velocity: { ...agent.velocity }, yaw: agent.rotation,
      } };
    }
    if (state?.scene === 'm1_download' && this.controls(agent) && !state.visiting) {
      const operator = downloadRoot({ phase: 'connecting', elapsed: 0, progress: 0 }, 'tank');
      const workstation = filmPosition(this.scene!.set, operator.x, operator.z);
      // The previous unplugging scene leaves these crew beside the same chair.
      // Clear its work area on entry and when an older checkpoint is restored.
      for (const [id, x] of [['trinity', -12], ['dozer', 12]] as const) {
        const crew = this.world.agents.get(id);
        if (!crew || crew.controller || crew.status !== 'alive' || crew.health <= 0 || crew.currentLocation !== this.scene!.set
          || distance(crew.position, workstation) >= 5.2) continue;
        this.place(crew, this.scene!, filmPosition(this.scene!.set, x, 2)); crew.rotation = x < 0 ? Math.PI / 2 : -Math.PI / 2;
      }
    }
    if (state?.scene === 'm1_download' && this.controls(agent) && !state.visiting && !this.sandbox().structures.some(item => item.id === 'film:download:desk')) {
      const desk = DOWNLOAD_OPERATOR.desk;
      this.sandbox().structures.push({ id: 'film:download:desk', kind: 'barricade', owner: 'matrix', matrix: false, health: 1,
        position: filmPosition('film_neb_deck', desk.x, desk.z), film: { scene: state.scene, width: desk.width, depth: desk.depth, height: desk.height } });
    }
    if (state?.downloadSetup && state.downloadSetup.phase !== 'ready' && this.controls(agent) && !state.visiting)
      return this.downloadSetupFrame(agent, dt, tick);
    const holdingDownload = !state?.visiting && (state?.scene === 'm1_download' && training?.kind === 'download'
      || state?.scene === 'm1_jump_return' && training?.kind === 'jump_return' || state?.scene === 'm1_jump' && training?.kind === 'jump_fall');
    if (training?.kind === 'red_dress') training.attention ??= redDressAttention(training.elapsed, agent.rotation);
    if (!state || !training || !this.controls(agent) || !trainingLocked(state) && !holdingDownload) return false;
    const roles: TrainingRole[] = training.kind === 'jump_fall' ? ['neo'] : ['download', 'jump_return'].includes(training.kind) ? ['neo', 'tank', 'morpheus']
      : training.kind === 'jump' ? ['neo', 'morpheus']
      : ['neo', 'morpheus', 'citizen_1', 'citizen_2', 'smith'];
    const occupied = roles.find(id => id !== agent.id && this.world.agents.get(id)?.controller);
    const unavailable = (training.kind === 'red_dress' ? ['morpheus'] : roles).find(id => id !== agent.id && (this.world.agents.get(id)?.status !== 'alive' || this.world.agents.get(id)!.health <= 0));
    const ready = training.started && !occupied && !unavailable && trainingLocked(state);
    const playing = ready && dt > 0;
    if (input === 'confirm') {
      if (!ready || training.kind !== 'red_dress' || !confirmRedDress(training)) return false;
    } else if (playing) {
      if (training.kind === 'red_dress') stepRedDress(training, input, Math.min(.1, dt));
      else training.elapsed = Math.min(TRAINING_SECONDS[training.kind], training.elapsed + Math.min(.1, dt));
    }
    if (training.kind === 'jump_fall' && !training.fall!.hurt && jumpImpactPose(training.fall!, training.elapsed).landed) {
      agent.health = Math.max(1, agent.health - 12); training.fall!.hurt = true;
    }
    for (const role of roles) {
      const actor = this.world.agents.get(role);
      if (!actor || actor.controller && actor !== agent || (training.kind !== 'red_dress' || role === 'morpheus') && (actor.status !== 'alive' || actor.health <= 0)) continue;
      const before = { ...actor.position }; const root = trainingRoot(training, role);
      actor.position = filmPosition(this.scene!.set, root.x, root.z); actor.position.y += root.y; actor.rotation = root.yaw;
      actor.velocity = dt > 0 ? { x: (actor.position.x - before.x) / dt, y: (actor.position.y - before.y) / dt, z: (actor.position.z - before.z) / dt } : { x: 0, y: 0, z: 0 };
      actor.currentLocation = this.scene!.set; actor.isInMatrix = FILM_SETS[this.scene!.set].world === 'matrix';
      const revealed = training.kind === 'red_dress' && training.attention!.phase !== 'walking';
      if (training.kind === 'red_dress' && role === 'citizen_2') actor.status = revealed ? 'disconnected' : 'alive';
      else if (training.kind === 'red_dress' && role === 'smith') actor.status = revealed ? 'alive' : 'disconnected';
      else actor.status = 'alive';
      actor.currentAction = { type: actor.velocity.x || actor.velocity.y || actor.velocity.z ? 'move_to' : 'idle', parameters: {
        player: role === agent.id, resolved: true, seated: ['download', 'jump_return'].includes(training.kind) && role === 'neo', armed: revealed && role === 'smith',
        ...(revealed && role === 'smith' ? { weaponStyle: 'hel_pistol' } : {}),
        training: { ...training, role },
      }, startedAt: tick, duration: 1, progress: 0 };
    }
    state.checkpoint = { ...agent.position };
    state.lastText = occupied ? `训练暂停在当前动作：${this.world.agents.get(occupied)?.name ?? occupied} 正由另一位玩家控制。`
      : unavailable ? `${this.world.agents.get(unavailable)?.name ?? unavailable} 无法参与训练，${training.kind === 'jump' ? '演示' : '上传'}进度已保留。` : trainingText(training);
    if ((playing || input === 'confirm') && !trainingLocked(state)) {
      if (training.kind === 'jump') {
        agent.currentAction = null; agent.velocity = { x: 0, y: 0, z: 0 };
        state.lastText = trainingText(training);
      } else this.advance(training.kind === 'jump_fall' ? '第一次跳跃失败。Neo 落到街面、回弹后趴下；按 G 回到连接椅上的身体。' : this.step!.text!, agent, tick);
    }
    return true;
  }
  private downloadSetupFrame(agent: AgentState, dt: number, tick: number): boolean {
    const state = this.state!, setup = state.downloadSetup!, tank = this.world.agents.get('tank')!;
    const delta = Math.min(.1, dt), occupied = Boolean(tank.controller);
    if (!occupied && (setup.phase === 'waking' || setup.phase === 'connecting'))
      setup.elapsed = Math.min(DOWNLOAD_SETUP_SECONDS[setup.phase], setup.elapsed + delta);
    if (setup.phase === 'walk' && !occupied) {
      const guide = downloadRoot(setup, 'tank');
      if (distance(agent.position, filmPosition(this.scene!.set, guide.x, guide.z)) < 10)
        setup.progress = Math.min(CABIN_ROUTE_LENGTH, setup.progress + delta * 3.1);
    }
    for (const role of ['neo', 'tank', 'morpheus'] as const) {
      const actor = role === 'neo' ? agent : this.world.agents.get(role)!;
      if (role === 'tank' && occupied || role === 'neo' && setup.phase === 'walk' || role === 'morpheus' && (actor.controller || actor.status !== 'alive')) continue;
      const root = role === 'morpheus' ? trainingRoot({ kind: 'download', elapsed: 0, started: false }, role) : downloadRoot(setup, role), previous = actor.position;
      actor.position = filmPosition(this.scene!.set, root.x, root.z); actor.position.y += root.y; actor.rotation = root.yaw;
      actor.currentLocation = this.scene!.set; actor.isInMatrix = false;
      actor.velocity = dt > 0 ? { x: (actor.position.x - previous.x) / dt, y: 0, z: (actor.position.z - previous.z) / dt } : { x: 0, y: 0, z: 0 };
      const waking = role === 'neo' && (setup.phase === 'greeting' || setup.phase === 'waking');
      const connecting = role === 'neo' && setup.phase === 'connecting';
      actor.currentAction = { type: Math.hypot(actor.velocity.x, actor.velocity.z) > .05 ? 'move_to' : 'idle', parameters: {
        player: role === 'neo', resolved: true,
        ...(role === 'morpheus' ? { training: { kind: 'download', elapsed: 0, role } } : { download: { ...setup, role } }),
        recovery: waking ? cabinBodyPose(setup.phase === 'greeting' ? 0 : setup.elapsed).clock : undefined,
        filmPose: waking ? 'cabin' : connecting ? 'core' : undefined,
        cabin: waking ? { kind: 'wake', elapsed: setup.phase === 'greeting' ? 0 : setup.elapsed, role: 'neo' }
          : connecting ? { kind: 'core', elapsed: setup.elapsed, role: 'neo' } : undefined,
        seated: connecting && setup.elapsed >= 1.8,
      }, startedAt: tick, duration: 1, progress: 0 };
    }
    state.checkpoint = { ...agent.position };
    state.lastText = occupied ? 'Tank 正由另一位玩家控制。起身、引路和接线进度保留。' : downloadSetupText(setup);
    if (!occupied && setup.phase === 'waking' && setup.elapsed >= DOWNLOAD_SETUP_SECONDS.waking) {
      setup.phase = 'walk'; setup.elapsed = 0; agent.currentAction = null; agent.velocity = { x: 0, y: 0, z: 0 };
      state.lastText = downloadSetupText(setup);
    } else if (!occupied && setup.phase === 'connecting' && setup.elapsed >= DOWNLOAD_SETUP_SECONDS.connecting) {
      setup.phase = 'ready'; setup.elapsed = 0; this.trainingFrame(agent, 0, tick); state.lastText = downloadSetupText(setup);
    }
    return setup.phase !== 'walk';
  }
  sentinelFrame(agent: AgentState, input: { movement: number; sprint: boolean; jump: boolean }, dt: number, tick: number): boolean {
    const state = this.state;
    if (!state || state.scene !== 'm1_sentinels' || state.visiting || !this.controls(agent)) return false;
    this.sealSentinelControls();
    const encounter = state.sentinel ??= { phase: state.step >= 2 ? 'done' : state.step === 1 ? 'verify' : 'ready', elapsed: 0, noise: 0, attempt: 0 };
    const occupied = SENTINEL_CAST.find(id => this.world.agents.get(id)?.controller);
    const active = sentinelActive(state) && encounter.phase !== 'ready';
    const delta = Math.max(0, Math.min(.1, dt));
    if (!occupied || !active) {
      if (encounter.phase === 'shutdown') {
        encounter.elapsed = Math.min(SENTINEL_TIMING.shutdown, encounter.elapsed + delta);
        if (encounter.elapsed >= SENTINEL_TIMING.shutdown) { encounter.phase = encounter.empBriefed === false ? 'briefing' : 'sweep'; encounter.elapsed = 0; agent.currentAction = null; }
      } else if (encounter.phase === 'sweep') {
        encounter.elapsed = Math.min(SENTINEL_TIMING.sweep, encounter.elapsed + delta);
        const danger = sentinelDanger(encounter.elapsed);
        const moving = Math.max(0, Math.min(1, input.movement));
        const added = moving * delta * (.3 + danger * 1.25) * (input.sprint ? 1.7 : 1) + (input.jump ? .32 : 0);
        encounter.noise = Math.max(0, Math.min(1, encounter.noise + added - (moving < .05 && !input.jump ? delta * .11 : 0)));
        if (encounter.noise >= 1) {
          const center = FILM_SETS[this.scene!.set].center;
          encounter.phase = 'detected'; encounter.elapsed = 0;
          encounter.caughtAt = { x: agent.position.x - center.x, z: agent.position.z - center.z, yaw: agent.rotation };
        } else if (encounter.elapsed >= SENTINEL_TIMING.sweep) { encounter.phase = 'clear'; encounter.elapsed = 0; }
      } else if (encounter.phase === 'detected') {
        encounter.elapsed = Math.min(SENTINEL_TIMING.detected, encounter.elapsed + delta);
        if (encounter.elapsed >= SENTINEL_TIMING.detected) { encounter.phase = 'failed'; encounter.elapsed = 0; }
      } else if (encounter.phase === 'clear') {
        encounter.elapsed = Math.min(SENTINEL_TIMING.clear, encounter.elapsed + delta);
        if (encounter.elapsed >= SENTINEL_TIMING.clear) {
          encounter.phase = 'verify'; encounter.elapsed = 0; encounter.noise = 0;
          this.advance(this.scene!.steps[0].text!, agent, tick);
        }
      } else if (encounter.phase === 'confirming') {
        encounter.elapsed = Math.min(SENTINEL_TIMING.confirming, encounter.elapsed + delta);
        if (encounter.elapsed >= SENTINEL_TIMING.confirming) {
          encounter.phase = 'done'; encounter.elapsed = SENTINEL_TIMING.confirming;
          this.advance(this.scene!.steps[1].text!, agent, tick);
        }
      }
    }
    if (encounter.phase !== 'done') for (const role of ['neo', ...SENTINEL_CAST] as SentinelRole[]) {
      const actor = this.world.agents.get(role);
      if (!actor || actor.controller && actor !== agent || role === 'neo' && !sentinelLocked(state)) continue;
      const before = { ...actor.position }; const pose = sentinelRoot(encounter, role);
      if (role !== 'neo' || encounter.phase !== 'clear') {
        this.place(actor, this.scene!, filmPosition(this.scene!.set, pose.x, pose.z)); actor.rotation = pose.yaw;
      }
      actor.velocity = delta > 0 ? { x: (actor.position.x - before.x) / delta, y: 0, z: (actor.position.z - before.z) / delta } : { x: 0, y: 0, z: 0 };
      actor.currentAction = { type: 'idle', parameters: { player: role === 'neo', resolved: true, sentinel: { ...encounter, role } }, startedAt: tick, duration: 1, progress: 0 };
    }
    if (!sentinelLocked(state) && agent.currentAction?.parameters.sentinel) agent.currentAction = null;
    if (sentinelLocked(state) && encounter.phase !== 'detected' && encounter.phase !== 'failed') state.checkpoint = { ...agent.position };
    state.lastText = occupied && active ? `${this.world.agents.get(occupied)?.name ?? occupied} 正由另一位玩家控制，静默场景停在当前画面。` : sentinelText(encounter);
    return sentinelLocked(state);
  }
  private sentinelAct(agent: AgentState, target: string, tick: number): string {
    const state = this.state!; this.sentinelFrame(agent, { movement: 0, sprint: false, jump: false }, 0, tick);
    const encounter = state.sentinel!;
    if (target !== 'act' && target !== 'retry') return state.lastText;
    if (encounter.phase === 'failed') {
      encounter.phase = 'shutdown'; encounter.elapsed = 0; encounter.noise = 0; encounter.attempt++;
      delete encounter.caughtAt; agent.status = 'alive'; agent.health = encounter.startHealth ?? (agent.health > 0 ? agent.health : agent.maxHealth);
      agent.position = { ...state.checkpoint }; agent.velocity = { x: 0, y: 0, z: 0 };
      this.sentinelFrame(agent, { movement: 0, sprint: false, jump: false }, 0, tick); return state.lastText;
    }
    if (encounter.phase === 'briefing') {
      const at = SENTINEL_POWER.inspect;
      if (distance(agent.position, filmPosition(this.scene!.set, at.x, at.z)) > at.radius) return '先走近 Morpheus 身旁的 EMP 控制台，再按 G 听取说明。';
    } else if (!this.near(agent, this.step!)) return '先走到前舱当前目标旁，再按 G。';
    if (SENTINEL_CAST.some(id => this.world.agents.get(id)?.controller)) return '一名船员正由另一位玩家控制，静默停机暂时无法开始。';
    if (encounter.phase === 'ready') {
      encounter.phase = 'shutdown'; encounter.elapsed = 0; encounter.noise = 0;
      encounter.empBriefed = false; encounter.startHealth = agent.health;
      state.checkpoint = { ...agent.position };
    } else if (encounter.phase === 'briefing') {
      encounter.empBriefed = true; encounter.phase = 'sweep'; encounter.elapsed = 0;
    } else if (encounter.phase === 'verify') { encounter.phase = 'confirming'; encounter.elapsed = 0; }
    this.sentinelFrame(agent, { movement: 0, sprint: false, jump: false }, 0, tick); return state.lastText;
  }
  interludeFrame(agent: AgentState, dt: number, tick: number): boolean {
    const state = this.state; const kind = state && interludeKind(state.scene);
    if (!state || !kind || state.visiting || !this.controls(agent)) return false;
    const completed = state.step >= this.scene!.steps.length;
    const fallback: InterludeEncounter = { kind, phase: completed ? 'done' : kind === 'console' && state.step > 0 ? 'choice' : kind === 'meal' && state.step > 0 ? 'done' : 'ready', elapsed: 0 };
    const encounter = state.interlude?.kind === kind ? state.interlude : (state.interlude = fallback);
    const roles = INTERLUDE_CAST[kind];
    const occupied = roles.find(id => id !== agent.id && this.world.agents.get(id)?.controller);
    const locked = interludeLocked(state);
    // The console answer is still a composed exchange: keep Neo at the station
    // while the journal prompt is open so its shot does not fall back through
    // the operator-chair geometry.
    // Smith also stays seated until the explicit handoff; standing at the
    // dining seat would leave his ordinary movement capsule inside the table.
    const framed = locked || kind === 'console' && encounter.phase === 'choice' || kind === 'steak' && encounter.phase === 'done';
    const playing = locked && !occupied && !interludeWaiting(encounter);
    if (playing) encounter.elapsed = Math.min(interludeDuration(encounter), encounter.elapsed + Math.max(0, Math.min(.1, dt)));

    for (const role of roles) {
      const actor = this.world.agents.get(role);
      if (!actor || actor.controller && actor !== agent || role === agent.id && !framed) continue;
      const pose = interludeRoot(kind, role as InterludeRole, encounter); if (!pose) continue;
      const before = { ...actor.position };
      this.place(actor, this.scene!, filmPosition(this.scene!.set, pose.x, pose.z)); actor.rotation = pose.yaw;
      actor.velocity = dt > 0 ? { x: (actor.position.x - before.x) / dt, y: 0, z: (actor.position.z - before.z) / dt } : { x: 0, y: 0, z: 0 };
      const gesture = { ...encounter, role: role as InterludeRole };
      actor.currentAction = { type: 'idle', parameters: { player: role === agent.id, resolved: true, seated: interludeSeated(gesture), interlude: gesture }, startedAt: tick, duration: 1, progress: 0 };
    }
    if (!framed && agent.currentAction?.parameters.interlude) agent.currentAction = null;
    if (framed) state.checkpoint = { ...agent.position };
    if (occupied && locked) state.lastText = `${this.world.agents.get(occupied)?.name ?? occupied} 正由另一位玩家控制，这段表演停在当前动作。`;
    else if (encounter.phase !== 'responding') state.lastText = interludeText(encounter);

    if (playing && encounter.elapsed >= interludeDuration(encounter)) {
      if (kind === 'meal' && encounter.physicalMeal && encounter.phase === 'performing') {
        encounter.phase = 'accept_ready'; encounter.elapsed = 0; this.interludeFrame(agent, 0, tick); return true;
      }
      if (kind === 'console' && encounter.physicalConsole && ['performing', 'accepting', 'sipping'].includes(encounter.phase)) {
        encounter.phase = encounter.phase === 'performing' ? 'accept_ready' : encounter.phase === 'accepting' ? 'sip_ready' : 'returning';
        encounter.elapsed = 0; this.interludeFrame(agent, 0, tick); return true;
      }
      if (kind === 'console' && (encounter.phase === 'performing' || encounter.phase === 'returning')) {
        encounter.phase = 'choice'; encounter.elapsed = 0;
        this.advance(this.scene!.steps[0].text!, agent, tick);
      } else if (kind === 'console' && encounter.phase === 'responding') {
        const response = state.lastText; const duration = interludeDuration(encounter); encounter.phase = 'done'; encounter.elapsed = duration;
        this.advance(`${this.scene!.steps[1].text} ${response}`, agent, tick);
      } else if (kind === 'steak') {
        const duration = interludeDuration(encounter); encounter.phase = 'done'; encounter.elapsed = duration;
        this.advance(this.scene!.steps[1].text!, agent, tick);
      } else {
        const duration = interludeDuration(encounter); encounter.phase = 'done'; encounter.elapsed = duration;
        this.advance(this.scene!.steps[0].text!, agent, tick);
      }
      agent.currentAction = null; agent.velocity = { x: 0, y: 0, z: 0 };
      if (kind === 'steak') this.interludeFrame(agent, 0, tick);
    }
    return framed;
  }
  private interludeAct(agent: AgentState, target: string, tick: number): string {
    const state = this.state!; const kind = interludeKind(state.scene)!;
    this.interludeFrame(agent, 0, tick); const encounter = state.interlude!;
    if (interludeLocked(state) && !interludeWaiting(encounter)) return '演出进行中。可以转动视角观察；暂停、断线与重新载入会保留当前动作。';
    const occupied = INTERLUDE_CAST[kind].find(id => id !== agent.id && this.world.agents.get(id)?.controller);
    if (occupied) return `${this.world.agents.get(occupied)?.name ?? occupied} 正由另一位玩家控制，当前片段无法开始。`;
    if (kind === 'steak' && state.step === 0) {
      if (!this.near(agent, this.step!)) return '先走近窗边餐桌的空座。';
      this.advance(this.step!.label, agent, tick); return 'Smith 在 Cypher 对面落座。按 G 见证这场既定交易。';
    }
    if (!this.near(agent, this.step!)) return kind === 'meal' ? '先走到餐桌侧边，靠近 Tank 递来的食物。' : '先走到滚动代码或窗边餐桌旁。';
    if (interludeWaiting(encounter)) {
      if (kind === 'meal') {
        if (target !== 'act') return '先按 G 拿起碗勺尝一口，再离开餐桌。';
        encounter.phase = 'accepting'; encounter.elapsed = 0; this.interludeFrame(agent, 0, tick); return state.lastText;
      }
      if (target !== 'act') return encounter.phase === 'accept_ready' ? '先按 G 接过金属杯，再回应 Cypher。' : '先按 G 品尝这一口，再回应 Cypher。';
      encounter.phase = encounter.phase === 'accept_ready' ? 'accepting' : 'sipping'; encounter.elapsed = 0;
      this.interludeFrame(agent, 0, tick); return state.lastText;
    }
    if (kind === 'console' && encounter.phase === 'choice') {
      if (!target.startsWith('reflect:')) return '打开手记，选择你要如何回应 Cypher。';
      const choice = filmReflections(state.scene).find(item => item.id === target.slice(8));
      if (!choice) return '请选择手记中的一种具体回应。';
      const life = this.sandbox().neoLife!; const key = `${state.scene}:${state.step}`;
      if (!state.reflections[key]) {
        state.reflections[key] = choice.id; life.choices[key] = choice.id; life.philosophy[choice.id]++;
        life.journal.unshift({ day: life.day, time: this.world.timeOfDay, title: `${this.scene!.title} · ${choice.label}`, text: choice.response });
      }
      encounter.answer = choice.id; encounter.phase = 'responding'; encounter.elapsed = 0; state.lastText = choice.response;
      this.interludeFrame(agent, 0, tick); return state.lastText;
    }
    if (target !== 'act') return state.lastText;
    if (encounter.phase !== 'ready') return state.lastText;
    if (kind === 'console') { encounter.physicalConsole = true; encounter.physicalPour = true; }
    if (kind === 'steak') encounter.physicalSteak = true;
    if (kind === 'meal') encounter.physicalMeal = true;
    encounter.phase = 'performing'; encounter.elapsed = 0; state.checkpoint = { ...agent.position };
    this.interludeFrame(agent, 0, tick); return state.lastText;
  }
  trainingDodge(agent: AgentState, threat: SandboxThreat, tick: number): boolean {
    const state = this.state;
    if (state?.scene === 'm2_seraph' && state.step === 0 && threat.scene === state.scene && threat.character === 'seraph' && agent.id === state.actor) {
      const trial = state.seraph ??= { dodges: 0, counters: 0, attempts: 0 };
      if (threat.attackAt === undefined || trial.counterUntil && trial.counterUntil >= tick) return false;
      trial.dodges++; trial.counterUntil = tick + 10;
      threat.stunUntil = tick + 8;
      state.lastText = `你避开了 Seraph 的第 ${trial.dodges} 次攻势。趁他重心尚未恢复，靠近按 F 反击。`;
      agent.currentAction = { type: 'defend', parameters: { player: true, resolved: true }, startedAt: tick, duration: 1, progress: 0 };
      return true;
    }
    if (!state || state.scene !== 'm1_dojo' || state.step !== 0 || threat.scene !== state.scene || threat.character !== 'morpheus') return false;
    const dojo = state.dojo ??= { dodged: false, combo: 0, hits: 0 };
    if (dojo.dodged || threat.attackAt === undefined || threat.attackAt <= tick) return false;
    dojo.dodged = true; dojo.combo = 0; dojo.counterUntil = tick + DOJO_COUNTER_TICKS;
    threat.stunUntil = dojo.counterUntil;
    state.lastText = '你看见了 Morpheus 的起手并闪到攻击线外。八秒内按 F 完成刺拳、直拳、正蹬三段反击。';
    agent.currentAction = { type: 'defend', parameters: { player: true, resolved: true }, startedAt: tick, duration: 1, progress: 0 };
    return true;
  }
  trainingHit(agent: AgentState, threat: SandboxThreat, combo: number, tick: number): boolean {
    const state = this.state;
    if (state?.scene === 'm2_seraph' && state.step === 0 && threat.scene === state.scene && threat.character === 'seraph') {
      const trial = state.seraph ??= { dodges: 0, counters: 0, attempts: 0 };
      if (agent.id !== state.actor || !trial.counterUntil || trial.counterUntil < tick) {
        state.lastText = 'Seraph 轻易挡开了正面攻击。看见起手提示后按 X，避开再反击。';
        return true;
      }
      trial.counters++; delete trial.counterUntil;
      if (trial.counters < 2) {
        threat.stunUntil = tick + 3;
        state.lastText = 'Seraph 接下这一击，后退半步又重新摆好架势。还要读懂一次不同的进攻。';
        return true;
      }
      threat.health = 0; this.sandbox().threats = this.sandbox().threats.filter(item => item !== threat);
      const seraph = this.world.agents.get('seraph');
      if (seraph && !seraph.controller) {
        seraph.position = { ...threat.position };
        seraph.rotation = Math.atan2(agent.position.x - threat.position.x, agent.position.z - threat.position.z);
        seraph.currentAction = null;
      }
      state.lastText = '第二次攻防结束。Seraph 收手，取下钥匙，示意 Neo 跟他去茶馆后门。';
      return true;
    }
    if (!state || state.scene !== 'm1_dojo' || state.step !== 0 || threat.scene !== state.scene || threat.character !== 'morpheus') return false;
    const dojo = state.dojo ??= { dodged: false, combo: 0, hits: 0 };
    if (!dojo.dodged) {
      dojo.combo = 0; state.lastText = 'Morpheus 挡开了进攻。先等红色起手提示出现，用 X 闪避一次，再组织反击。'; return true;
    }
    if (dojo.counterUntil !== undefined && dojo.counterUntil < tick) {
      dojo.dodged = false; dojo.combo = 0; delete dojo.counterUntil; dojo.resets = (dojo.resets ?? 0) + 1;
      threat.stunUntil = tick + 2; threat.lastStrike = tick - 5;
      state.lastText = '反击窗口已经过去。Morpheus 后撤半步，重新摆好架势；等下一次红色起手再闪避。';
      return true;
    }
    const expected = dojo.combo;
    if (combo !== expected) dojo.combo = combo === 0 ? 1 : 0;
    else dojo.combo++;
    dojo.hits++; dojo.counterUntil = tick + DOJO_COUNTER_TICKS; threat.stunUntil = dojo.counterUntil;
    if (dojo.combo < 3) {
      state.lastText = dojo.combo === 1 ? '刺拳命中。保持距离，在连击窗口内继续第二击。'
        : dojo.combo === 2 ? '直拳接上。最后用正蹬结束这一组反击。'
        : '节奏断开了。从刺拳重新开始三段连击。';
      return true;
    }
    dojo.complete = true; delete dojo.counterUntil; threat.health = 0;
    this.sandbox().threats = this.sandbox().threats.filter(item => item !== threat);
    const morpheus = this.world.agents.get('morpheus'); if (morpheus && !morpheus.controller) morpheus.currentAction = null;
    state.lastText = '闪避与三段反击完成。Morpheus 收起架势：下载的知识终于变成了你自己的动作。';
    return true;
  }
  private dojoFrame(agent: AgentState, tick: number): void {
    const state = this.state; const dojo = state?.dojo;
    if (!state || state.scene !== 'm1_dojo' || state.step !== 0 || !state.fighting || !dojo?.dodged || dojo.complete || dojo.counterUntil === undefined || tick <= dojo.counterUntil) return;
    dojo.dodged = false; dojo.combo = 0; delete dojo.counterUntil; dojo.resets = (dojo.resets ?? 0) + 1;
    const threat = this.sandbox().threats.find(candidate => candidate.scene === state.scene && candidate.character === 'morpheus' && candidate.target === agent.id);
    if (threat) {
      threat.stunUntil = tick + 2; threat.lastStrike = tick - 5; delete threat.attackAt;
    }
    state.lastText = '八秒反击窗口结束。Morpheus 收回脚步重新架势；观察下一次红色起手再闪避。';
  }
  seraphFailed(agent: AgentState): void {
    const state = this.state;
    if (!state || state.scene !== 'm2_seraph' || state.step !== 0 || agent.id !== state.actor) return;
    const attempts = (state.seraph?.attempts ?? 0) + 1;
    this.clearThreats(); state.seraph = { dodges: 0, counters: 0, attempts }; delete state.fighting;
    agent.health = agent.maxHealth; agent.position = filmStepPosition(this.scene!, this.scene!.steps[0]);
    agent.velocity = { x: 0, y: 0, z: 0 }; agent.activeEffects = [];
    state.checkpoint = { ...agent.position }; state.lastText = 'Seraph 在最后一击前收手，让 Neo 重新站稳。观察起手，按 G 再次开始考验。';
    this.stageCast();
  }
  private burlyEncounter(tick: number): BurlyEncounter {
    return this.state!.burly ??= { phase: 'ready', elapsed: 0, attempt: 0, repelled: 0, staffSwings: 0, assimilation: 0, nextCopyAt: tick };
  }
  burlyFrame(agent: AgentState, dt: number, tick: number): boolean {
    const state = this.state;
    if (state?.scene !== 'm2_burly' || state.visiting || !this.controls(agent)) return false;
    const encounter = this.burlyEncounter(tick);
    if (!burlyLocked(state)) return false;
    encounter.elapsed += Math.max(0, Math.min(.1, dt));
    if (encounter.phase === 'approaching' && encounter.elapsed >= BURLY.approach) {
      encounter.phase = 'grapple'; encounter.elapsed = 0;
    }
    if (encounter.phase === 'approaching' || encounter.phase === 'grapple') {
      const set = this.scene!.set;
      const neo = encounter.faceoff?.neo ?? filmPosition(set, 0, 0);
      const from = encounter.faceoff?.smith ?? filmPosition(set, 0, -8);
      const dx = neo.x - from.x, dz = neo.z - from.z;
      const progress = encounter.phase === 'approaching' ? encounter.elapsed / BURLY.approach : 1;
      const approach = progress * (1 - 2 / Math.max(2, Math.hypot(dx, dz)));
      const smith = this.world.agents.get('smith');
      if (smith && !smith.controller) {
        smith.position = { x: from.x + dx * approach, y: from.y, z: from.z + dz * approach };
        smith.rotation = Math.atan2(dx, dz);
        smith.currentAction = { type: 'move_to', parameters: { resolved: true, burly: { ...encounter, role: 'smith' } }, startedAt: tick, duration: 1, progress: 0 };
      }
      agent.position = { ...neo }; agent.rotation = Math.atan2(from.x - neo.x, from.z - neo.z);
      if (encounter.phase === 'grapple' && encounter.elapsed >= BURLY.grapple) { this.burlyFailed(agent, tick); return true; }
    } else if (encounter.phase === 'flight') {
      const from = encounter.flightFrom!; const progress = Math.min(1, encounter.elapsed / BURLY.flight); const drift = progress * progress * (3 - 2 * progress);
      agent.position = { x: from.x, y: from.y + 50 * Math.sin(Math.min(1, progress * 1.1) * Math.PI / 2), z: from.z - 14 * drift };
      agent.rotation = Math.PI;
      if (progress >= 1) {
        encounter.phase = 'done'; this.clearThreats(); this.advance(burlyText(encounter), agent, tick);
        this.command(agent, 'next', tick); return true;
      }
    }
    agent.velocity = { x: 0, y: 0, z: 0 };
    agent.currentAction = { type: 'idle', parameters: { player: true, resolved: true, burly: { ...encounter, role: 'neo' } }, startedAt: tick, duration: 1, progress: 0 };
    state.checkpoint = { ...agent.position };
    state.lastText = burlyText(encounter);
    return true;
  }
  restoreBurlyPose(agent: AgentState, tick: number): boolean {
    const state = this.state, encounter = state?.burly;
    if (state?.scene !== 'm2_burly' || state.visiting || !this.controls(agent) || !encounter) return false;
    if (burlyLocked(state)) return this.burlyFrame(agent, 0, tick);
    if (encounter.phase === 'ready') return savedBurlyReadyIdle(state, agent.currentAction);
    if (encounter.phase === 'failed') return savedBurlyFailedIdle(state, agent.currentAction);
    if (!['staff', 'flight_ready'].includes(encounter.phase) && !(encounter.assimilation > 0 && ['swarm', 'staff_ready'].includes(encounter.phase))) return false;
    agent.velocity = { x: 0, y: 0, z: 0 };
    agent.currentAction = { type: 'idle', parameters: { player: true, resolved: true, crouching: false }, startedAt: tick, duration: 1, progress: 0 };
    this.burlyAction(agent);
    return true;
  }
  burlyAction(agent: AgentState): void {
    if (this.state?.scene !== 'm2_burly' || this.state.visiting || !this.controls(agent) || !agent.currentAction) return;
    agent.currentAction.parameters.burly = { ...this.burlyEncounter(this.world.simulationTick), role: 'neo' };
  }
  private spawnBurlyCopies(agent: AgentState, tick: number, count: number): void {
    const state = this.state!; const encounter = this.burlyEncounter(tick);
    const sandbox = this.sandbox();
    const positions = [[-14, -10], [14, -10], [-14, 10], [14, 10], [0, -26], [-18, 25], [18, 25], [0, 20]];
    for (let i = 0; i < count; i++) {
      const index = (encounter.repelled + sandbox.serial + i) % positions.length;
      const position = [...positions.slice(index), ...positions.slice(0, index), [0, -12 - i * 3]]
        .map(([x, z]) => filmPosition(this.scene!.set, x, z))
        .find(point => distance(point, agent.position) >= 2.7 && !burlyCopyOccupied(point, sandbox.threats)
          && !playerBlocked(point, true, 1.1, sandbox.structures));
      if (!position) continue;
      sandbox.threats.push({ id: `film:${++sandbox.serial}`, scene: state.scene, kind: 'smith', position, matrix: true,
        health: 64, maxHealth: 64, target: agent.id, stunUntil: tick + 2, lastStrike: tick + i * 2 });
    }
  }
  private burlyTick(agent: AgentState, tick: number): void {
    const state = this.state!; const encounter = this.burlyEncounter(tick);
    if (!['swarm', 'staff_ready', 'staff', 'flight_ready'].includes(encounter.phase)) return;
    encounter.assimilation = Math.max(0, encounter.assimilation - 1);
    const copies = this.sandbox().threats.filter(threat => threat.scene === state.scene);
    if (tick >= encounter.nextCopyAt && copies.length < BURLY.maxCopies) {
      this.spawnBurlyCopies(agent, tick, Math.min(2, BURLY.maxCopies - copies.length));
      encounter.nextCopyAt = tick + BURLY.copyInterval;
    }
  }
  private burlyAct(agent: AgentState, target: string, tick: number): string {
    const state = this.state!; const encounter = this.burlyEncounter(tick);
    if (target !== 'act') return burlyText(encounter, state.step);
    if (encounter.phase === 'failed') return this.retryBurly(agent, tick);
    if (encounter.phase === 'ready') {
      if (!this.near(agent, this.scene!.steps[0])) return '站到长椅前的标记旁，再按 G 面对 Smith。';
      const smith = this.world.agents.get('smith'), set = this.scene!.set;
      if (smith?.controller) return 'Smith 正由另一位玩家控制，庭院对峙停在这里。';
      encounter.faceoff = { neo: { ...agent.position }, smith: smith?.currentLocation === set ? { ...smith.position } : filmPosition(set, 0, -8) };
      encounter.phase = 'approaching'; encounter.elapsed = 0; state.fighting = true;
      this.burlyFrame(agent, 0, tick); return state.lastText;
    }
    if (encounter.phase === 'staff_ready') {
      if (distance(agent.position, filmPosition(this.scene!.set, BURLY.staff.x, BURLY.staff.z)) > 4) return '先冲到庭院右侧松动的金属栏杆旁。';
      encounter.phase = 'staff'; encounter.elapsed = 0; state.lastText = burlyText(encounter); return state.lastText;
    }
    if (encounter.phase === 'flight_ready') {
      if (!this.near(agent, this.scene!.steps[1])) return '先冲到庭院北侧的空地，摆脱围住出口的复制体。';
      encounter.phase = 'flight'; encounter.elapsed = 0; encounter.flightFrom = { ...agent.position };
      this.clearThreats(); this.burlyFrame(agent, 0, tick); return state.lastText;
    }
    return burlyText(encounter);
  }
  burlyDodge(agent: AgentState, tick: number): string | undefined {
    const state = this.state;
    if (state?.scene !== 'm2_burly' || !this.controls(agent) || state.visiting || state.burly?.phase !== 'grapple') return undefined;
    const encounter = state.burly; encounter.phase = 'swarm'; encounter.elapsed = 0; encounter.assimilation = 0; encounter.nextCopyAt = tick + BURLY.copyInterval;
    delete encounter.faceoff;
    const smith = this.world.agents.get('smith'); if (smith && !smith.controller) smith.currentAction = { type: 'idle', parameters: { filmDuel: true }, startedAt: tick, duration: 100000, progress: 0 };
    this.spawnBurlyCopies(agent, tick, BURLY.initialCopies);
    state.lastText = 'Neo 挣脱了按进胸口的手；黑色代码退去，四周的 Smith 却继续复制。';
    return state.lastText;
  }
  burlyContact(agent: AgentState, tick: number): boolean {
    const encounter = this.state?.scene === 'm2_burly' && this.controls(agent) ? this.state.burly : undefined;
    if (!encounter || !['swarm', 'staff_ready', 'staff', 'flight_ready'].includes(encounter.phase)) return false;
    encounter.assimilation = Math.min(100, encounter.assimilation + 12);
    if (encounter.assimilation >= 100) return this.burlyFailed(agent, tick);
    this.state!.lastText = `Smith 的手掌碰到你，代码试图重写身体。同化 ${encounter.assimilation}%；用 X 闪避，别停在包围中心。`;
    return false;
  }
  burlyRepelled(agent: AgentState, tick: number): void {
    const encounter = this.state?.scene === 'm2_burly' && this.controls(agent) ? this.state.burly : undefined;
    if (!encounter || !['swarm', 'staff_ready', 'staff'].includes(encounter.phase)) return;
    encounter.repelled++;
    if (encounter.phase === 'swarm' && encounter.repelled >= BURLY.staffAfterRepels) encounter.phase = 'staff_ready';
    encounter.nextCopyAt = Math.min(encounter.nextCopyAt, tick + 2);
    this.state!.lastText = burlyText(encounter);
  }
  burlyStaffStrike(agent: AgentState, tick: number): void {
    const encounter = this.state?.scene === 'm2_burly' && this.controls(agent) ? this.state.burly : undefined;
    if (encounter?.phase !== 'staff') return;
    encounter.staffSwings++;
    if (encounter.staffSwings >= BURLY.escapeAfterSwings) {
      encounter.phase = 'flight_ready'; this.advance(burlyText(encounter), agent, tick);
    } else this.state!.lastText = burlyText(encounter);
  }
  burlyFailed(agent: AgentState, tick: number): boolean {
    const state = this.state;
    if (state?.scene !== 'm2_burly' || !this.controls(agent) || !state.burly || state.burly.phase === 'done') return false;
    const encounter = state.burly; encounter.phase = 'failed'; encounter.elapsed = 0; encounter.attempt++;
    delete encounter.faceoff;
    this.clearThreats(); delete state.fighting;
    agent.status = 'alive'; agent.health = agent.maxHealth; agent.activeEffects = [];
    agent.position = filmPosition(this.scene!.set, 0, state.step === 1 ? BURLY.retryZ.escape : BURLY.retryZ.entrance);
    agent.velocity = { x: 0, y: 0, z: 0 }; agent.currentAction = null;
    state.checkpoint = { ...agent.position }; state.lastText = burlyText(encounter, state.step); this.stageCast();
    return true;
  }
  private retryBurly(agent: AgentState, tick: number): string {
    const state = this.state!; const old = this.burlyEncounter(tick);
    const escape = state.step === 1 || old.phase === 'flight' || old.phase === 'flight_ready';
    this.clearThreats(); agent.status = 'alive'; agent.health = agent.maxHealth; agent.activeEffects = [];
    agent.position = filmPosition(this.scene!.set, 0, escape ? BURLY.retryZ.escape : BURLY.retryZ.entrance); agent.velocity = { x: 0, y: 0, z: 0 }; agent.currentAction = null;
    state.step = escape ? 1 : 0; state.burly = { phase: escape ? 'flight_ready' : 'ready', elapsed: 0, attempt: old.attempt + 1,
      repelled: escape ? old.repelled : 0, staffSwings: escape ? old.staffSwings : 0, assimilation: 0, nextCopyAt: tick + BURLY.copyInterval };
    state.checkpoint = { ...agent.position }; state.lastText = burlyText(state.burly); delete state.fighting;
    this.stageCast(); return state.lastText;
  }
  private chateauEncounter(): ChateauEncounter {
    return this.state!.chateau ??= { phase: 'ready', wave: 1, parries: 0, disarms: 0, attempts: 0, wounded: false };
  }
  restoreChateauSpace(): void {
    const state = this.state;
    if (state?.scene !== 'm2_chateau') return;
    const actor = this.world.agents.get(state.actor);
    if (state.chateau) {
      if (!actor || state.visiting || actor.currentLocation !== 'film_chateau_hall') return;
      const { center } = FILM_SETS.film_chateau_hall;
      const x = actor.position.x - center.x, z = actor.position.z - center.z;
      const stand = CHATEAU.rackStand;
      const rack = Object.values(CHATEAU.racks).find(rack => Math.abs(x - rack.x) < stand.width / 2 + 1.1
        && Math.abs(z - rack.z) < stand.depth / 2 + 1.1 && actor.position.y < center.y + stand.height);
      if (rack) {
        const before = actor.position, side = z < rack.z ? -1 : 1;
        for (const direction of [side, -side]) {
          const position = { ...before, z: center.z + rack.z + direction * (stand.depth / 2 + 1.1 + .05) };
          if (playerBlocked(position, true, 1.1, this.sandbox().structures)) continue;
          actor.position = position;
          if (distance(state.checkpoint, before) < 1e-8) state.checkpoint = { ...position };
          break;
        }
        return;
      }
      if (!chateauRailBlocked(x, actor.position.y - center.y, z, 1.1)) return;
      // Keep older saves on the same tread when a newly solid baluster overlaps the player.
      const inward = Math.sign(x) * chateauStairTreadAt(z).x - x;
      for (let offset = .25; offset < Math.abs(inward) + .25; offset += .25) {
        const position = { ...actor.position, x: actor.position.x + Math.sign(inward) * Math.min(offset, Math.abs(inward)) };
        if (!playerBlocked(position, true, 1.1, this.sandbox().structures)) { actor.position = position; break; }
      }
      return;
    }
    state.chateau = { phase: state.step === 0 ? 'ready' : 'cleared', wave: state.step === 0 ? 1 : 2,
      parries: 0, disarms: 0, attempts: 0, wounded: false };
    this.sandbox().threats = this.sandbox().threats.filter(threat => threat.scene !== 'm2_chateau');
    if (state.step !== 0) return;
    if (!actor) return;
    actor.position = filmPosition('film_chateau_hall', 0, 10); actor.velocity = { x: 0, y: 0, z: 0 }; actor.currentAction = null;
    actor.status = 'alive'; actor.health = actor.maxHealth; state.checkpoint = { ...actor.position };
    delete state.started; delete state.fighting;
    state.lastText = '已从旧存档接回城堡大厅。走到中央重新迎战，墙上兵器可以取用。';
  }
  private spawnChateau(agent: AgentState, tick: number): void {
    const encounter = this.chateauEncounter();
    for (const guard of CHATEAU.waves[encounter.wave - 1]) {
      const position = filmPosition(this.scene!.set, guard.x, guard.z);
      position.y = groundHeight(position, true);
      this.sandbox().threats.push({ id: `film:${++this.sandbox().serial}`, scene: 'm2_chateau', kind: 'agent', weapon: guard.weapon,
        position, matrix: true, health: 88, maxHealth: 88, target: agent.id, stunUntil: tick + 2, lastStrike: tick });
    }
    encounter.phase = 'duel'; this.state!.fighting = true;
  }
  private chateauAct(agent: AgentState, target: string, tick: number): string {
    const state = this.state!; const encounter = this.chateauEncounter();
    if (target !== 'act') return state.lastText;
    if (encounter.phase === 'failed') return this.retryChateau(agent, tick);
    if (encounter.phase === 'ready') {
      if (!this.near(agent, this.scene!.steps[0])) return '走到大厅中央，掩护钥匙匠一行离开。';
      this.spawnChateau(agent, tick); encounter.volleyAt = tick;
      state.lastText = 'Merovingian 的人开枪。Neo 伸手截住子弹；守卫拔出墙上的古兵器。两侧武器架可以按 G 取剑或长矛。';
      return state.lastText;
    }
    for (const weapon of ['sword', 'spear'] as const) {
      const rack = CHATEAU.racks[weapon];
      if (distance(agent.position, filmPosition(this.scene!.set, rack.x, rack.z)) > 4) continue;
      encounter.weapon = weapon; this.chateauAction(agent);
      state.lastText = weapon === 'sword' ? '从左墙取下长剑。X 在敌人起手时格挡，F 趁破绽缴械。' : '换上右墙长矛。保持正面距离，X 格挡后用 F 反击。';
      return state.lastText;
    }
    return encounter.phase === 'landing' ? '沿左或右楼梯上到二层平台，挡住最后两名守卫。' : '先靠近两侧墙上的兵器架取剑或长矛；看见红色起手时按 X 格挡。';
  }
  chateauAction(agent: AgentState): void {
    const encounter = this.state?.scene === 'm2_chateau' && !this.state.visiting && this.controls(agent) ? this.state.chateau : undefined;
    if (encounter && agent.currentAction) agent.currentAction.parameters.chateauWeapon = encounter.weapon;
  }
  restoreChateauPose(agent: AgentState, tick: number, preserve = true): boolean {
    const state = this.state, weapon = state?.chateau?.weapon;
    if (state?.scene !== 'm2_chateau' || state.visiting || !this.controls(agent) || !weapon || agent.status !== 'alive') return false;
    if (preserve && savedChateauAction(state, agent)) return true;
    agent.velocity = { x: 0, y: 0, z: 0 };
    if (agent.currentAction?.type !== 'idle' || agent.currentAction.parameters.chateauWeapon !== weapon) {
      agent.currentAction = { type: 'idle', parameters: { player: true, resolved: true, crouching: false, chateauWeapon: weapon },
        startedAt: tick, duration: 1, progress: 0 };
    }
    return true;
  }
  chateauParry(agent: AgentState, tick: number): string | undefined {
    const encounter = this.state?.scene === 'm2_chateau' && this.controls(agent) && !this.state.visiting ? this.state.chateau : undefined;
    if (encounter?.phase !== 'duel') return undefined;
    const guard = this.sandbox().threats.find(threat => threat.scene === 'm2_chateau' && threat.attackAt !== undefined && threat.weapon
      && meleeReach(agent.position, agent.rotation, threat.position, 4.4, true, this.sandbox().structures));
    if (!guard) return undefined;
    guard.attackAt = undefined; guard.stunUntil = tick + 5; guard.openingUntil = tick + 5; encounter.parries++;
    this.state!.lastText = `${guard.weapon === 'mace' ? '重锤' : guard.weapon === 'axe' ? '战斧' : guard.weapon === 'spear' ? '长矛' : '长剑'}被格开。现在按 F 反击；持械守卫会挡下贸然出拳。`;
    return this.state!.lastText;
  }
  chateauStrike(agent: AgentState, guard: SandboxThreat, tick: number): number | undefined {
    const encounter = this.state?.scene === 'm2_chateau' && this.controls(agent) && !this.state.visiting ? this.state.chateau : undefined;
    if (!encounter || guard.scene !== 'm2_chateau') return undefined;
    if (!encounter.weapon) { this.state!.lastText = '徒手无法拆开这群守卫的兵器防线。先从墙上取一件兵器。'; return 0; }
    if (guard.weapon && (guard.openingUntil ?? -1) < tick) { this.state!.lastText = '守卫架住了正面攻击。等红色起手出现，按 X 格挡再用 F 反击。'; return 0; }
    const damage = encounter.weapon === 'sword' ? 52 : 44;
    if (guard.weapon) { guard.weapon = undefined; encounter.disarms++; this.state!.lastText = '兵刃相撞，守卫的武器脱手。趁他失去防线继续进攻。'; }
    else this.state!.lastText = '守卫退向大厅边缘。保持朝向，继续压制。';
    return damage;
  }
  private chateauTick(agent: AgentState, tick: number): void {
    const state = this.state!; const encounter = this.chateauEncounter();
    if (state.step !== 0) return;
    if (encounter.phase === 'duel' && !this.sandbox().threats.some(threat => threat.scene === 'm2_chateau')) {
      if (encounter.wave === 1) {
        encounter.phase = 'landing'; state.fighting = false;
        state.lastText = '大厅下层已清开。Merovingian 退向楼上；沿双楼梯追到二层平台。';
        state.checkpoint = { ...agent.position };
      } else {
        encounter.phase = 'cleared'; state.fighting = false;
        this.advance('最后的守卫倒下。Merovingian 穿过二层门扉；Neo 追上去，却看见门后空间开始错位。', agent, tick);
      }
    }
    if (encounter.phase === 'landing' && distance(agent.position, filmStepPosition(this.scene!, this.scene!.steps[1])) <= 5) {
      encounter.wave = 2; this.spawnChateau(agent, tick); state.checkpoint = { ...agent.position };
      state.lastText = '二层平台的两名守卫从雕花门旁包抄。利用楼梯和长兵器挡住他们。';
    }
  }
  chateauFailed(agent: AgentState, tick: number): boolean {
    const state = this.state;
    if (state?.scene !== 'm2_chateau' || !this.controls(agent) || state.step !== 0 || !state.chateau) return false;
    const encounter = state.chateau; encounter.phase = 'failed'; encounter.attempts++;
    this.clearThreats(); delete state.fighting;
    agent.status = 'alive'; agent.health = agent.maxHealth; agent.activeEffects = [];
    agent.position = encounter.wave === 1 ? filmPosition(this.scene!.set, 0, 10) : filmStepPosition(this.scene!, this.scene!.steps[1]);
    agent.velocity = { x: 0, y: 0, z: 0 }; agent.currentAction = null;
    state.checkpoint = { ...agent.position }; state.lastText = '守卫合围，Neo 暂时退回安全位置。按 G 重试当前楼层，已夺取的兵器保留。';
    this.restoreChateauPose(agent, tick);
    return true;
  }
  private retryChateau(agent: AgentState, tick: number): string {
    const state = this.state!; const encounter = this.chateauEncounter();
    this.clearThreats(); agent.status = 'alive'; agent.health = agent.maxHealth; agent.activeEffects = [];
    agent.position = encounter.wave === 1 ? filmPosition(this.scene!.set, 0, 10) : filmStepPosition(this.scene!, this.scene!.steps[1]);
    agent.velocity = { x: 0, y: 0, z: 0 }; agent.currentAction = null;
    encounter.phase = encounter.wave === 1 ? 'ready' : 'landing'; delete state.fighting;
    state.checkpoint = { ...agent.position }; state.lastText = encounter.wave === 1 ? '再走进大厅中央迎战；兵器架仍在两侧。' : '再上二层平台迎战剩余守卫。';
    this.restoreChateauPose(agent, tick);
    return state.lastText;
  }
  mountainFrame(agent: AgentState, input: Pick<PlayerInput, 'x' | 'z' | 'yaw' | 'jump' | 'sprint'>, dt: number, tick: number): boolean {
    const state = this.state;
    if (state?.scene !== 'm2_mountain' || state.visiting || !this.controls(agent)) return false;
    const flight = state.mountain;
    if (!flight || state.step !== 2 && flight.phase !== 'arrived') return false;
    if (dt <= 0) {
      if (!['takeoff', 'flying', 'arrived'].includes(flight.phase)) return false;
      if (savedMountainAction(state, agent)) return true;
      agent.position = { ...filmPosition(this.scene!.set, flight.x, flight.z), y: FILM_SETS[this.scene!.set].center.y + flight.altitude };
      agent.velocity = { x: 0, y: 0, z: 0 };
      agent.currentAction = { type: 'move_to', parameters: { player: true, resolved: true, mountainFlight: { ...flight } }, startedAt: tick, duration: 1, progress: 0 };
      return true;
    }
    if (flight.phase === 'ready') {
      if (!input.jump || !this.near(agent, this.scene!.steps[2])) return false;
      flight.phase = 'takeoff'; flight.elapsed = 0;
      flight.x = agent.position.x - FILM_SETS[this.scene!.set].center.x;
      flight.z = agent.position.z - FILM_SETS[this.scene!.set].center.z;
      flight.altitude = 0;
      state.lastText = 'Neo 冲离雪地。按住 W 向南飞，A / D 调整航线，Shift 加速。';
    }
    const delta = Math.max(0, Math.min(.1, dt));
    if (flight.phase === 'takeoff') {
      flight.elapsed += delta;
      const rise = Math.min(1, flight.elapsed / MOUNTAIN.ascent);
      flight.altitude = MOUNTAIN.altitude * rise * rise * (3 - 2 * rise);
      flight.z -= delta * 8;
      if (rise >= 1) { flight.phase = 'flying'; flight.elapsed = 0; }
    } else if (flight.phase === 'flying') {
      flight.elapsed += delta;
      flight.x = Math.max(-115, Math.min(115, flight.x + input.x * 25 * delta));
      flight.z = Math.max(MOUNTAIN.destinationZ, Math.min(MOUNTAIN.launch.z, flight.z + input.z * MOUNTAIN.speed * (input.sprint ? 1.4 : 1) * delta));
      flight.altitude = MOUNTAIN.altitude + Math.sin(flight.elapsed * 2.6) * .45;
      if (flight.z <= MOUNTAIN.destinationZ) {
        flight.phase = 'arrived'; this.advance('雪山退到身后。Neo 已锁定城市方向，继续追赶高速公路上的同伴。', agent, tick);
      } else if (flight.elapsed >= MOUNTAIN.deadline) {
        flight.phase = 'failed'; flight.attempt++;
        agent.position = filmPosition(this.scene!.set, MOUNTAIN.launch.x, MOUNTAIN.launch.z);
        agent.velocity = { x: 0, y: 0, z: 0 }; agent.currentAction = null;
        state.lastText = '航线失去方向。Neo 回到城堡外的起飞点；Link 的方位仍记得。按 G 重试。';
        return true;
      }
    }
    if (flight.phase === 'failed') return false;
    agent.position = { ...filmPosition(this.scene!.set, flight.x, flight.z), y: FILM_SETS[this.scene!.set].center.y + flight.altitude };
    agent.velocity = { x: input.x * 25, y: 0, z: input.z * MOUNTAIN.speed };
    if (Math.hypot(input.x, input.z) > .1) agent.rotation = Math.atan2(input.x, input.z);
    agent.currentAction = { type: 'move_to', parameters: { player: true, resolved: true, mountainFlight: { ...flight } }, startedAt: tick, duration: 1, progress: 0 };
    if (flight.phase === 'flying') state.lastText = `向南飞往城市 · 已离开山口 ${Math.round(MOUNTAIN.launch.z - flight.z)} / ${MOUNTAIN.launch.z - MOUNTAIN.destinationZ} 米 · 剩余 ${Math.max(0, Math.ceil(MOUNTAIN.deadline - flight.elapsed))} 秒`;
    return true;
  }
  private retryMountain(agent: AgentState): string {
    const state = this.state!; const flight = state.mountain!;
    flight.phase = 'ready'; flight.elapsed = 0; flight.x = MOUNTAIN.launch.x; flight.z = MOUNTAIN.launch.z; flight.altitude = 0;
    agent.position = filmPosition(this.scene!.set, flight.x, flight.z);
    agent.velocity = { x: 0, y: 0, z: 0 }; agent.currentAction = null;
    state.checkpoint = { ...agent.position }; state.lastText = 'Link 的方位仍在：城市位于正南。站在山崖边按 Space 再次起飞。';
    return state.lastText;
  }
  climbing(agent: AgentState): boolean { return this.controls(agent) && !this.state?.visiting && this.state?.scene === 'm1_ledge' && this.state.step === 1 && this.state.office?.climbed !== undefined; }
  climbFrame(agent: AgentState, direction: number, dt: number, tick: number): boolean {
    if (this.openingHotel.climbFrame(agent, direction, dt, tick)) return true;
    if (!this.climbing(agent)) return false;
    const state = this.state!; const office = state.office!;
    const retreat = officeRetreat(state);
    const contact = agent.currentAction?.parameters.officeLadder as { depth: number; exit?: number } | undefined;
    if (dt === 0 && agent.currentAction?.parameters.climbing === true && contact?.depth === office.climbed && contact?.exit === retreat?.ladderExit) return true;
    if (retreat && (retreat.ladderExit !== undefined || office.climbed === 0 && direction < 0)) {
      const exit = retreat.ladderExit = Math.min(1, (retreat.ladderExit ?? 0) + Math.max(0, -direction) * Math.min(.1, dt) / .9);
      const step = exit * exit * (3 - 2 * exit);
      agent.position = filmPosition(this.scene!.set, OFFICE_LADDER.x + OFFICE_LADDER.stepOff * step, OFFICE_LADDER.z);
      agent.rotation = Math.PI / 2; agent.velocity = { x: 0, y: 0, z: 0 };
      agent.currentAction = { type: 'move_to', parameters: { player: true, resolved: true, climbing: true, climbDirection: 0, officeLadder: { depth: 0, exit } }, startedAt: tick, duration: 1, progress: 0 };
      if (exit === 1) {
        delete retreat.ladderExit; delete office.climbed; agent.currentAction = null;
        state.lastText = '双脚已回到上层窄台。沿幕墙回到开启的窗口。';
      }
      return true;
    }
    if (retreat) direction = Math.min(0, direction);
    office.climbed = Math.max(0, Math.min(OFFICE_LADDER.depth, office.climbed! + direction * Math.min(.1, dt) * OFFICE_LADDER.speed));
    agent.position = filmPosition(this.scene!.set, OFFICE_LADDER.x, OFFICE_LADDER.z); agent.position.y -= office.climbed;
    agent.rotation = Math.PI / 2; agent.velocity = { x: 0, y: -direction * OFFICE_LADDER.speed, z: 0 };
    agent.currentAction = { type: 'move_to', parameters: { player: true, resolved: true, climbing: true, climbDirection: direction, officeLadder: { depth: office.climbed } }, startedAt: tick, duration: 1, progress: 0 };
    if (office.climbed >= OFFICE_LADDER.depth) {
      office.outcome = 'escaped'; office.bugged = false; delete office.climbed;
      // The lower platform extends under the climber on this side of the rungs.
      agent.velocity = { x: 0, y: 0, z: 0 }; agent.currentAction = null;
      this.sandbox().neoLife!.choices.office_escape = 'escaped';
      this.advance('你沿维修梯抵达安全楼层，摆脱搜索。Morpheus 会再次联系，安排桥下接头。', agent, tick);
    }
    return true;
  }
  truckFrame(agent: AgentState, dt: number, tick: number): boolean {
    const state = this.state;
    if (state?.scene !== 'm2_trucks' || state.visiting || !this.controls(agent) || state.trucks?.phase !== 'rescue') return false;
    const rescue = state.trucks;
    const base = FILM_SETS[this.scene!.set].center;
    const passengers = [
      [agent, 'morpheus'], [this.world.agents.get('keymaker'), 'keymaker'], [this.world.agents.get('neo'), 'neo'],
    ] as const;
    if (passengers.some(([passenger]) => !passenger || passenger.status !== 'alive')) {
      rescue.phase = 'failed'; agent.status = 'dead'; agent.health = 0; delete state.started;
      state.lastText = '接应中有同伴倒下。按 J 从车顶检查点重试。'; return true;
    }
    if (dt > 0 && !agent.controller || passengers.some(([passenger, role]) => role !== 'morpheus' && passenger!.controller)) return true;
    if (!rescue.starts) {
      rescue.starts = Object.fromEntries(passengers.map(([passenger, role]) => [role, {
        x: passenger!.position.x - base.x, y: passenger!.position.y - base.y, z: passenger!.position.z - base.z, yaw: passenger!.rotation,
      }])) as NonNullable<typeof rescue.starts>;
      rescue.startElapsed = rescue.rescueElapsed ?? 0;
    }
    rescue.rescueElapsed = Math.min(TRUCKS.rescueSeconds, (rescue.rescueElapsed ?? 0) + Math.max(0, Math.min(.1, dt)));
    const t = rescue.rescueElapsed / TRUCKS.rescueSeconds;
    for (const [passenger, role] of passengers) {
      if (!passenger) continue;
      const pose = truckRescuePose(rescue, role);
      const before = { ...passenger.position };
      passenger.position = { x: base.x + pose.x, y: base.y + pose.y, z: base.z + pose.z };
      passenger.velocity = dt > 0 ? { x: (passenger.position.x - before.x) / dt, y: (passenger.position.y - before.y) / dt, z: (passenger.position.z - before.z) / dt } : { x: 0, y: 0, z: 0 };
      passenger.rotation = pose.yaw; passenger.currentLocation = this.scene!.set; passenger.isInMatrix = true;
      passenger.targetPosition = null; passenger.currentPath = [];
      passenger.currentAction = { type: 'move_to', parameters: { resolved: true, player: role === 'morpheus', truckFlight: role === 'neo', truckPassenger: role !== 'neo', truckRescue: { ...rescue, role } }, startedAt: tick, duration: 100000, progress: t };
    }
    state.checkpoint = { ...agent.position };
    state.lastText = rescue.rescueElapsed < TRUCKS.catchSeconds ? '两人在撞击前跃离车顶，Neo 正从后上方赶来。' : 'Neo 抓住两人的肩领，带他们离开爆炸，再降落到路肩。';
    if (t >= 1) {
      rescue.phase = 'rescued';
      for (const [passenger] of passengers) if (passenger) { passenger.velocity = { x: 0, y: 0, z: 0 }; passenger.currentAction = null; }
      this.advance('两辆卡车迎面相撞；Neo 在爆炸前接住 Morpheus 与钥匙匠，三人安全落地。', agent, tick);
    }
    return true;
  }
  driving(agent: AgentState): boolean { return this.controls(agent) && !this.state?.visiting && ((this.state?.scene === 'm2_freeway' && this.state.ride?.phase === 'riding') || (this.state?.scene === 'm2_garage' && (this.state.garage?.phase === 'riding' || this.state.garage?.phase === 'arrived')) || (this.state?.scene === 'm3_hammer_tunnels' && this.state.hammer?.phase === 'riding') || (['m3_defense', 'm3_sun'].includes(this.state?.scene ?? '') && this.state?.logos?.phase === 'riding') || (this.state?.scene === 'm3_gate' && this.state.apu?.phase === 'riding')); }

  private placeGarageDriver(agent: AgentState, car: GarageCarPose, tick: number): void {
    const seat = garageRiderPose(car, 'trinity');
    agent.position = filmPosition(this.scene!.set, seat.x, seat.z);
    agent.rotation = seat.yaw;
    agent.currentAction = { type: 'move_to', parameters: { player: Boolean(agent.controller), resolved: true, riding: true, seated: true },
      startedAt: tick, duration: 1, progress: 0 };
  }
  restoreGaragePose(agent: AgentState, tick: number): boolean {
    const state = this.state;
    if (state?.scene !== 'm2_garage' || state.visiting || agent.status !== 'alive' || !this.controls(agent)) return false;
    if (!state.garage) {
      const { center } = FILM_SETS.film_chateau_garage, body = GARAGE.car;
      const clear = (position: AgentState['position']): AgentState['position'] => {
        const x = position.x - center.x, z = position.z - center.z;
        const car = [GARAGE.start, ...GARAGE.parked].find(car => Math.abs(x - car.x) < body.width / 2 + 1.1
          && Math.abs(z - car.z) < body.depth / 2 + 1.1 && position.y < center.y + body.height);
        if (!car) return position;
        const side = x > car.x ? 1 : -1;
        const next = { ...position, x: center.x + car.x + side * (body.width / 2 + 1.1 + .05) };
        return playerBlocked(next, true, 1.1, this.sandbox().structures) ? position : next;
      };
      agent.position = clear(agent.position); state.checkpoint = clear(state.checkpoint);
      return false;
    }
    if (!this.driving(agent)) return false;
    this.placeGarageDriver(agent, garageCarPose(state.garage), savedGarageDriveTick(agent.currentAction) ?? tick);
    return true;
  }

  hammerFrame(agent: AgentState, tick: number): void {
    const state = this.state;
    if (state?.scene !== 'm3_hammer_tunnels' || state.visiting || agent.id !== state.actor) return;
    this.ensureHammerRoute();
    this.hammerHandoverFrame(agent, 0, tick);
    const flight = state.hammer; if (!flight) return;
    state.hammerHandover ??= { phase: 'ready', elapsed: HAMMER_HANDOVER_SECONDS };
    const center = FILM_SETS[this.scene!.set].center;
    for (const id of ['niobe', 'morpheus', 'roland', 'ghost'] as const) {
      const crew = this.world.agents.get(id); if (!crew || crew.status !== 'alive' || crew.health <= 0 || crew.controller && crew !== agent) continue;
      const handover = id === 'ghost' && !flight.gunnery ? state.hammerHandover : undefined;
      const point = hammerCrewRoot(flight, id, handover);
      crew.position = { x: center.x + point.x, y: center.y + point.y, z: center.z + point.z };
      crew.currentLocation = this.scene!.set; crew.isInMatrix = false;
      let velocity = { x: flight.lateral, y: 0, z: -flight.speed };
      if (flight.maneuver) {
        const frame = hammerRouteFrame(175 - flight.z), vector = hammerRoutePoint(175 - flight.z, { x: flight.lateral, y: flight.maneuver.vertical, z: -flight.speed });
        velocity = { x: vector.x - frame.x, y: vector.y - frame.y, z: vector.z - frame.z };
      }
      crew.velocity = crew.controller ? velocity : { x: 0, y: 0, z: 0 }; crew.rotation = point.yaw;
      crew.currentAction = { type: 'idle', parameters: { riding: true, passenger: id !== 'niobe', seated: id !== 'roland' && (id !== 'ghost' || Boolean(flight.gunnery)), hammerPilot: { role: id, flight: { ...flight }, handover } }, startedAt: state.enteredAt, duration: 1e9, progress: 0 };
    }
  }
  logosFrame(agent: AgentState): boolean {
    const state = this.state;
    if (!state || !['m3_defense', 'm3_sun'].includes(state.scene) || state.visiting || agent.id !== state.actor) return false;
    const flight = state.logos ?? state.logosEntry ?? newLogosFlight(state.scene === 'm3_defense' ? 'defense' : 'sun');
    const center = FILM_SETS[this.scene!.set].center;
    for (const role of ['trinity', 'neo'] as const) {
      const crew = this.world.agents.get(role);
      if (!crew || crew.status !== 'alive' || crew.health <= 0 || crew.controller && crew !== agent) continue;
      const point = logosCrewRoot(flight, role);
      crew.position = { x: center.x + point.x, y: center.y + point.y, z: center.z + point.z };
      crew.rotation = point.yaw; crew.currentLocation = this.scene!.set; crew.isInMatrix = false;
      crew.targetPosition = null; crew.currentPath = [];
      crew.velocity = crew.controller && state.logos?.phase === 'riding'
        ? { x: flight.lateral, y: flight.vertical, z: -flight.speed } : { x: 0, y: 0, z: 0 };
      crew.currentAction = { type: 'idle', parameters: { resolved: true, riding: true, passenger: role === 'neo', seated: true,
        logosPilot: { role, flight: { ...flight }, waiting: !state.logos } }, startedAt: state.enteredAt, duration: 1e9, progress: 0 };
    }
    return true;
  }
  hammerGunnerFrame(agent: AgentState, input: { yaw: number; pitch?: number }, dt: number, tick: number): boolean {
    const state = this.state;
    if (state?.scene !== 'm3_hammer_tunnels' || state.visiting || !this.controls(agent) || agent.id !== 'ghost' || !state.hammer?.gunnery) return false;
    const pilot = this.world.agents.get('niobe');
    if (!pilot || pilot.status !== 'alive' || pilot.health <= 0 || pilot.controller) {
      state.lastText = 'Niobe 当前无法继续驾驶，航程与炮位进度保留。'; return true;
    }
    if (state.hammer.phase === 'riding' && dt > 0 && Number.isFinite(input.yaw) && Number.isFinite(input.pitch ?? 0)) Object.assign(state.hammer.gunnery, hammerGunneryAngles(input.yaw, input.pitch ?? 0));
    this.driveFrame(agent, hammerNiobeInput(state.hammer), dt, tick); return true;
  }
  hammerGunnerAction(agent: AgentState, kind: string, yaw: number, pitch: number, tick: number, running: boolean): string | undefined {
    const state = this.state;
    if (state?.scene !== 'm3_hammer_tunnels' || state.visiting || !this.controls(agent) || agent.id !== 'ghost' || !state.hammer?.gunnery || kind === 'interact') return;
    if (!running) return '时间已暂停；继续时间后开火。';
    const pilot = this.world.agents.get('niobe');
    if (!pilot || pilot.status !== 'alive' || pilot.health <= 0 || pilot.controller) return 'Niobe 当前无法继续驾驶，航程与炮位进度保留。';
    if (kind === 'shoot') {
      if (fireHammerGunnery(state.hammer, yaw, pitch)) this.hammerFrame(agent, tick);
      return state.hammer.gunnery.ammo ? '炮口跟随战术屏准星。优先击落靠近船尾的哨兵。' : '炮位弹药耗尽，J 可以接回 Niobe 驾驶。';
    }
    return '鼠标控制炮塔，左键或 T 射击；V 观察炮位，J 切换驾驶。';
  }
  hammerHandoverFrame(agent: AgentState, dt: number, tick: number): void {
    const state = this.state;
    if (state?.scene !== 'm3_hammer_tunnels' || state.visiting || state.actor !== agent.id || state.hammer || state.step > 2) return;
    const handover = state.hammerHandover ??= { phase: state.step >= 2 ? 'ready' : 'waiting', elapsed: state.step >= 2 ? HAMMER_HANDOVER_SECONDS : 0 };
    const occupied = HAMMER_HANDOVER_CAST.find(id => this.world.agents.get(id)?.controller);
    const unavailable = HAMMER_HANDOVER_CAST.find(id => { const crew = this.world.agents.get(id); return !crew || crew.status !== 'alive' || crew.health <= 0; });
    handover.blocked = occupied ? `${this.world.agents.get(occupied)!.name} 正由另一位玩家控制，换位进度保留。`
      : unavailable ? `${this.world.agents.get(unavailable)?.name ?? unavailable} 无法参与换位，当前进度保留。` : undefined;
    if (state.step === 1) delete state.started;
    const elapsed = !handover.blocked && agent.controller && agent.status === 'alive' && agent.health > 0 ? Math.max(0, Math.min(.1, dt)) : 0;
    if (handover.phase === 'moving' && elapsed) {
      const next = { ...handover, elapsed: Math.min(hammerHandoverDuration(handover), handover.elapsed + elapsed) };
      const blocked = ['ghost', 'morpheus'].some(id => {
        const point = hammerCrewRoot(newHammerFlight(), id as 'ghost' | 'morpheus', next), center = FILM_SETS[this.scene!.set].center;
        return Math.hypot(agent.position.x - center.x - point.x, agent.position.z - center.z - point.z) < 1.25;
      });
      if (blocked) handover.blocked = '请让开船员通道。Ghost 与 Morpheus 会等你让路，再继续换位。';
      else handover.elapsed = next.elapsed;
    }
    if (handover.elapsed >= hammerHandoverDuration(handover)) handover.phase = 'ready';
    const flight = newHammerFlight(), center = FILM_SETS[this.scene!.set].center;
    for (const role of HAMMER_HANDOVER_CAST) {
      const crew = this.world.agents.get(role); if (!crew || crew.controller || crew.status !== 'alive' || crew.health <= 0) continue;
      const point = hammerCrewRoot(flight, role, handover);
      crew.position = { x: center.x + point.x, y: center.y + point.y, z: center.z + point.z }; crew.rotation = point.yaw;
      crew.currentLocation = this.scene!.set; crew.isInMatrix = false; crew.velocity = { x: 0, y: 0, z: 0 }; crew.targetPosition = null; crew.currentPath = [];
      crew.currentAction = { type: 'idle', parameters: { resolved: true, seated: role !== 'roland' && hammerHandoverPose(handover, role).sitting > .99,
        hammerPilot: { role, flight, handover: { ...handover } } }, startedAt: state.enteredAt, duration: 1e9, progress: 0 };
    }
    if (state.step === 1) {
      state.lastText = hammerHandoverText(handover);
      if (handover.phase === 'ready') this.advance(state.lastText, agent, tick);
    }
  }
  private ensureHammerRoute(): void {
    const state = this.state;
    if (state?.scene !== 'm3_hammer_tunnels' || state.visiting || state.step >= this.scene!.steps.length) return;
    const actor = this.world.agents.get(state.actor);
    if (actor?.currentLocation !== 'film_service_tunnels') {
      if (!state.hammer && actor?.currentLocation === this.scene!.set) {
        const center = FILM_SETS[this.scene!.set].center;
        for (const position of [actor.position, state.checkpoint]) {
          const z = position.z - center.z;
          if (z >= HAMMER_COCKPIT.walk.front && z <= HAMMER_COCKPIT.walk.back
            && Math.abs(position.y - (center.y + hammerHeight(z) + HAMMER_COCKPIT.floor + 1)) < .0001)
            position.y = center.y + hammerHeight(HAMMER_ROUTE.start) + HAMMER_COCKPIT.floor + 1;
        }
      }
      if (!state.hammer && this.scene!.cast.some(id => {
        const crew = this.world.agents.get(id);
        return crew?.status === 'alive' && !crew.controller && !crew.currentAction?.parameters.hammerPilot;
      })) this.stageCast();
      return;
    }
    const position = filmStepPosition(this.scene!, this.scene!.steps[state.step]);
    if (state.step === 0) position.z += 3;
    this.place(actor, this.scene!, position); state.checkpoint = { ...position };
    delete state.started; delete state.hammer; this.stageCast();
    state.lastText = '旧版隧道检查点已接回 Hammer 驾驶航路；已完成的剧情保留，请继续当前目标。';
  }
  private ensureApuGate(): void {
    const state = this.state;
    if (state?.scene !== 'm3_gate' || state.visiting) return;
    if (state.step === 0 && state.fighting) {
      this.sandbox().threats = this.sandbox().threats.filter(t => t.scene !== state.scene);
      delete state.fighting; delete state.started;
      state.lastText = '队长的交代已经记下。绕到 APU 左侧接管机甲，赶往三号闸门。';
    }
    if (state.step === 2 && state.completed.includes('m3_gate')) { state.step = this.scene!.steps.length; return; }
    const actor = this.world.agents.get(state.actor);
    if (state.step !== 1 || state.apu || actor?.currentLocation !== this.scene!.set
      || actor.position.z > FILM_SETS[this.scene!.set].center.z - 25) return;
    const position = filmStepPosition(this.scene!, this.scene!.steps[1]);
    this.place(actor, this.scene!, position); state.checkpoint = { ...position }; delete state.started;
    state.lastText = '旧版门控检查点已接回 Kid 的 APU 冲刺；已完成的船坞战保留。';
  }
  private ensureTempleSeal(tick: number): void {
    const actor = this.state && this.world.agents.get(this.state.actor);
    if (actor) this.templeDefense.frame(actor, 0, tick);
  }
  private ensureDockGunnery(tick: number): void {
    const state = this.state;
    if (state?.scene !== 'm3_dock_battle' || state.completed.includes(state.scene) || state.dockGunnery) return;
    state.dockGunnery = newDockGunnery(tick);
    if (state.step > 0) {
      state.step = 0; delete state.fighting; delete state.started; this.clearThreats();
      state.checkpoint = filmStepPosition(this.scene!, this.scene!.steps[0]);
      const actor = this.world.agents.get(state.actor);
      if (actor) this.place(actor, this.scene!, state.checkpoint);
      state.lastText = '旧版船坞交战检查点已接回 APU 炮位。Mifune 需要亲自掩护 Kid 送弹。';
    }
  }
  dockGunneryFrame(agent: AgentState, tick: number, input?: PlayerInput): boolean {
    const state = this.state;
    if (state?.scene !== 'm3_dock_battle' || !this.controls(agent) || state.visiting || state.dockGunnery?.phase !== 'firing') return false;
    agent.position = { ...filmPosition(this.scene!.set, 0, DOCK_GUNNERY.apuZ), y: FILM_SETS[this.scene!.set].center.y + APU_RIG.floor + APU_RIG.pilot.y };
    const encounter = state.dockGunnery;
    if (input) Object.assign(encounter, dockGunneryAngles(input.yaw, input.pitch ?? 0), { firstPerson: input.firstPerson === true });
    agent.velocity = { x: 0, y: 0, z: 0 }; agent.rotation = Math.PI;
    agent.currentAction = { type: 'idle', parameters: { player: true, resolved: true, riding: true, seated: true,
      dockGunnery: { yaw: encounter.yaw ?? Math.PI, pitch: encounter.pitch ?? -.16 } }, startedAt: tick, duration: 1, progress: 0 };
    return true;
  }
  dockShoot(agent: AgentState, yaw: number, pitch: number, tick: number, firstPerson = true): string {
    const state = this.state, encounter = state?.dockGunnery;
    if (state?.scene !== 'm3_dock_battle' || !this.controls(agent) || !encounter || encounter.phase !== 'firing') return '';
    if (!Number.isFinite(pitch)) return '';
    const hit = fireDockGunnery(encounter, yaw, tick, pitch, firstPerson); this.dockGunneryFrame(agent, tick);
    if (!encounter.ammo && encounter.kills < encounter.targets.length) {
      agent.health = 0; agent.status = 'dead';
      state.lastText = 'APU 弹箱耗尽，Kid 仍暴露在哨兵面前。按 J 从炮位重试。';
    }
    else if (hit) state.lastText = `机炮击中哨兵 · 击落 ${encounter.kills}/${encounter.targets.length} · 剩余 ${encounter.ammo} 发`;
    return hit ? 'APU 机炮击中哨兵。' : '机炮弹幕掠过船坞。';
  }
  dockReunionFrame(agent: AgentState, dt: number, tick: number, focus = false): boolean {
    const state = this.state;
    if (!this.controls(agent) || state?.scene !== 'm3_dock_reunion' || state.visiting) return false;
    const reunion = state.dockReunion ??= { phase: state.step ? 'walking' : 'ready', elapsed: 0, floor: state.diggers ? 1 : 0 };
    if (!this.sandbox().structures.some(s => s.id === 'film:reunion:hull')) this.sandbox().structures.push({
      id: 'film:reunion:hull', kind: 'barricade', owner: 'matrix', position: filmPosition(this.scene!.set, 20, 38), matrix: false, health: 1,
      film: { scene: state.scene, width: 15.6, depth: 34.4, height: 14 },
    });
    const zee = this.world.agents.get('zee')!;
    const paired = !['ready', 'disembarking', 'exiting', 'walking', 'done'].includes(reunion.phase);
    const unavailable = paired && (zee.controller || zee.status !== 'alive');
    const crewOccupied = reunion.departure !== undefined && DOCK_REUNION.crew.some(id => {
      const member = this.world.agents.get(id)!;
      return member.status === 'alive' && member.controller && !dockDepartureFinished(reunion.departure!, id);
    });
    dt = agent.controller && agent.status === 'alive' && !unavailable && !crewOccupied ? Math.max(0, Math.min(.1, dt)) : 0;
    const departing = reunion.phase === 'disembarking';
    if (reunion.departure !== undefined && reunion.phase !== 'ready') {
      // Colt waits beside the opening until Link has passed; released input cannot make them walk into him.
      if (departing || reunion.phase !== 'exiting' || focus && reunion.elapsed >= 2.6)
        reunion.departure = Math.min(departing ? DOCK_REUNION.departure.prelude : DOCK_REUNION.departure.seconds, reunion.departure + dt);
      if (departing && reunion.departure + 1e-6 >= DOCK_REUNION.departure.prelude) { reunion.phase = 'exiting'; reunion.elapsed = 0; }
    }
    if (!departing && (reunion.phase === 'exiting' && focus || ['approaching', 'embrace', 'kiss', 'charm', 'parting'].includes(reunion.phase))) reunion.elapsed += dt;
    if (reunion.phase === 'exiting' && reunion.elapsed + 1e-6 >= DOCK_REUNION.exitSeconds) {
      reunion.elapsed = DOCK_REUNION.exitSeconds;
      const pose = dockReunionRoot(reunion, 'link'), center = FILM_SETS[this.scene!.set].center;
      agent.position = { x: center.x + pose.x, y: center.y + pose.y, z: center.z + pose.z };
      reunion.phase = 'walking'; this.advance(this.scene!.steps[0].text!, agent, tick);
    } else {
      const seconds = DOCK_REUNION.seconds[reunion.phase as keyof typeof DOCK_REUNION.seconds];
      if (seconds !== undefined && reunion.elapsed + 1e-6 >= seconds) {
        const next = { approaching: 'embrace', embrace: 'kiss', kiss: 'promise', charm: 'parting', parting: 'done' } as const;
        reunion.phase = next[reunion.phase as keyof typeof next]; reunion.elapsed = 0;
        if (reunion.phase === 'done') {
          this.sandbox().neoLife!.choices.link_zee_reunion = 'promise_kept';
          this.advance(this.scene!.steps[2].text!, agent, tick);
        }
      }
    }
    const locked = dockReunionLocked(reunion);
    for (const member of [agent, zee]) {
      if (member === zee && (member.controller || member.status !== 'alive')) continue;
      if (member === zee || locked) {
        const pose = dockReunionRoot(reunion, member === zee ? 'zee' : 'link'), center = FILM_SETS[this.scene!.set].center;
        member.position = { x: center.x + pose.x, y: center.y + pose.y, z: center.z + pose.z };
        member.rotation = pose.yaw; member.currentLocation = this.scene!.set; member.isInMatrix = false;
        member.velocity = { x: 0, y: 0, z: 0 }; member.targetPosition = null; member.currentPath = [];
      }
      member.currentAction = { type: member === agent && !locked && Math.hypot(member.velocity.x, member.velocity.z) > .05 ? 'move_to' : 'idle',
        parameters: { player: member === agent, resolved: true, dockReunion: { ...reunion, approach: reunion.approach && { ...reunion.approach }, role: member === zee ? 'zee' : 'link' } },
        startedAt: tick, duration: 1e9, progress: 0 };
    }
    if (reunion.departure !== undefined) for (const role of DOCK_REUNION.crew) {
      const member = this.world.agents.get(role)!;
      if (member.status !== 'alive' || member.controller) continue;
      const gesture = { role, elapsed: reunion.departure, floor: reunion.floor, forward: reunion.forward,
        assisted: ['colt', 'roland'].every(id => this.world.agents.get(id)?.status === 'alive') };
      const pose = dockDepartureRoot(gesture), center = FILM_SETS[this.scene!.set].center;
      member.position = { x: center.x + pose.x, y: center.y + pose.y, z: center.z + pose.z };
      member.rotation = pose.yaw; member.currentLocation = this.scene!.set; member.isInMatrix = false;
      member.velocity = { x: 0, y: 0, z: 0 }; member.targetPosition = null; member.currentPath = [];
      member.currentAction = { type: 'idle', parameters: { resolved: true, dockDeparture: gesture }, startedAt: tick, duration: 1e9, progress: 0 };
    }
    state.lastText = crewOccupied ? '出舱船员正由另一位玩家控制。动作进度已保留，等待通道让开。'
      : unavailable ? 'Zee 正由另一位玩家控制或无法参与。动作进度已保留，等待她回来。' : dockReunionText(reunion);
    return locked;
  }
  empFrame(agent: AgentState, dt: number, tick: number, focus = false): boolean {
    const state = this.state;
    if (!this.controls(agent) || state?.scene !== 'm3_emp' || state.visiting) return false;
    if (!state.empOperator && !state.emp && state.step === 0) {
      const center = FILM_SETS[this.scene!.set].center;
      if (Math.abs(agent.position.x - center.x) < 1.3 && Math.abs(agent.position.z - center.z + 15.8) < 1.2) {
        agent.position = filmPosition(this.scene!.set, EMP_OPERATOR.entry.x, EMP_OPERATOR.entry.z);
        state.checkpoint = { ...agent.position }; delete state.started;
      }
    }
    const housing = EMP_OPERATOR.console;
    for (const [id, x, z, width, depth, height] of [['chair', 0, -15.8, 2.1, 1.8, 3.8], ['console', housing.x, housing.z, housing.width, housing.depth, housing.height]] as const) {
      const existing = this.sandbox().structures.find(s => s.id === `film:emp:${id}`);
      const position = filmPosition(this.scene!.set, x, z), film = { scene: state.scene, width, depth, height };
      if (existing) Object.assign(existing, { position, film });
      else this.sandbox().structures.push({ id: `film:emp:${id}`, kind: 'barricade', owner: 'matrix', position, matrix: false, health: 1, film });
    }
    if (!dockEmpLocked(state)) return false;
    dt = agent.controller && agent.status === 'alive' ? Math.max(0, Math.min(.1, dt)) : 0;
    const operator = state.empOperator;
    if (operator && operator.phase !== 'done') {
      if (operator.phase === 'ready' && focus && dt > 0) { operator.phase = 'turning'; operator.elapsed = 0; }
      if (operator.phase === 'seating' || operator.phase === 'rising' || operator.phase === 'turning' && focus) operator.elapsed += dt;
      if (operator.phase === 'seating' && operator.elapsed >= EMP_OPERATOR.seating) { operator.phase = 'ready'; operator.elapsed = 0; }
      else if (operator.phase === 'turning' && operator.elapsed >= EMP_OPERATOR.reaching + EMP_OPERATOR.turning) {
        operator.phase = 'fired'; operator.elapsed = 0;
        this.advance(this.scene!.steps[0].text!, agent, tick);
      } else if (operator.phase === 'rising' && operator.elapsed >= EMP_OPERATOR.rising) { operator.phase = 'done'; operator.elapsed = EMP_OPERATOR.rising; }
      const pose = empOperatorPose(operator);
      agent.position = filmPosition(this.scene!.set, pose.x, pose.z); agent.rotation = Math.PI;
    }
    const emp = state.emp;
    if (emp?.elapsed !== undefined && emp.elapsed < DOCK_EMP.seconds) {
      emp.elapsed = Math.min(DOCK_EMP.seconds, emp.elapsed + dt);
      if (emp.elapsed === DOCK_EMP.seconds && operator?.phase === 'fired') { operator.phase = 'rising'; operator.elapsed = 0; }
    }
    agent.velocity = { x: 0, y: 0, z: 0 }; agent.targetPosition = null; agent.currentPath = [];
    agent.currentAction = dockEmpLocked(state)
      ? { type: 'idle', parameters: { player: true, resolved: true,
        ...(emp?.elapsed !== undefined && emp.elapsed < DOCK_EMP.seconds ? { dockEmp: emp.elapsed } : {}),
        ...(operator ? { empOperator: { ...operator, approach: { ...operator.approach } } } : {}) }, startedAt: tick, duration: 1e9, progress: 0 } : null;
    if (operator) state.lastText = empOperatorText(operator);
    else if (emp?.elapsed === DOCK_EMP.seconds) state.lastText = '哨兵落地，船坞陷入停电。援军争取了时间，但 APU 和自动防御也已失效。J 记录这次选择的代价。';
    return true;
  }
  driveFrame(agent: AgentState, input: DriveInput, dt: number, tick: number, focus: boolean | null = false): boolean {
    const journey = this.state;
    if (journey?.scene === 'm3_hammer_tunnels' && journey.hammer?.phase === 'arrived' && !journey.visiting && this.controls(agent)) {
      this.hammerFrame(agent, tick); return true;
    }
    const waitingAtGate = this.controls(agent) && !this.state?.visiting && this.state?.scene === 'm3_gate'
      && this.state.apu?.phase === 'arrived' && !this.state.dockGate;
    if (!this.driving(agent) && !waitingAtGate) return false;
    if (this.state!.scene === 'm3_defense' || this.state!.scene === 'm3_sun') {
      const state = this.state!; const before = state.logos!;
      const flight = state.logos = stepLogosFlight(before, input, dt, focus);
      this.logosFrame(agent);
      if (flight.destroyed > before.destroyed) state.lastText = `Neo 击碎来袭机器；金色感知剩余 ${Math.ceil(flight.neo)}%。继续手动避开其余浮雷。`;
      else if (flight.hits > before.hits) state.lastText = 'Logos 撞上浮雷，船壳正在解体。A / D 横移，W 爬升、S 俯冲；按住 G 让 Neo 摧毁一次迫近目标。';
      else if (flight.crash && (!before.crash || before.crash.elapsed < before.crash.approach && flight.crash.elapsed >= flight.crash.approach)) state.lastText = logosIgnitionText(flight);
      else if (flight.ignition && (flight.ignition.phase !== before.ignition?.phase || flight.stage !== before.stage)) state.lastText = logosIgnitionText(flight);
      else if (flight.stage !== before.stage) state.lastText = flight.stage === 'clouds'
        ? 'Trinity 把船首拉向乌云。保持爬升，只有穿过云层才能越过机器群。'
        : flight.stage === 'sun' ? 'Logos 冲出云海。Trinity 第一次看见真实的蓝天与太阳。'
          : '引擎在阳光中熄灭。Logos 失速，重新坠向机器城。';
      if (flight.phase === 'wrecked') {
        agent.health = 0; agent.status = 'dead'; agent.velocity = { x: 0, y: 0, z: 0 };
        state.lastText = flight.mode === 'defense'
          ? 'Logos 没能穿过机器城防线。按 J 从接近航路的检查点重试。'
          : flight.stage === 'clouds' ? '受损的 Logos 未能爬出云层。按 J 从云海下方重试。'
            : 'Logos 在动力恢复之前撞毁。按 J 重试；下坠时按住 G 蓄压，听到提示后松开点火。';
      }
      return true;
    }
    if (this.state!.scene === 'm3_gate') {
      const state = this.state!; const before = state.apu!;
      const run = state.apu = stepApuRun(before, input, dt);
      agent.position = { ...filmPosition(this.scene!.set, run.x, run.z), y: FILM_SETS[this.scene!.set].center.y + APU_RIG.floor + APU_RIG.pilot.y };
      agent.velocity = { x: run.lateral, y: 0, z: -run.speed };
      agent.rotation = Math.PI;
      agent.currentAction = { type: 'idle', parameters: { riding: true, seated: true, apuDriving: true }, startedAt: tick, duration: 1, progress: 0 };
      if (run.hits > before.hits) state.lastText = '哨兵撞上 APU 装甲。Kid 稳住机器，绕开下一次俯冲，闸门就在前方。';
      if (run.phase === 'wrecked') { agent.health = 0; agent.status = 'dead'; agent.velocity = { x: 0, y: 0, z: 0 }; state.lastText = '受损 APU 没能抵达三号闸门。按 J 从接管机甲的检查点重试。'; }
      return true;
    }
    if (this.state!.scene === 'm3_hammer_tunnels') {
      const state = this.state!; const before = state.hammer!;
      if (before.gunnery && ['niobe', 'ghost'].some(id => id !== agent.id && this.world.agents.get(id)?.controller)) {
        state.lastText = '驾驶员或炮手正由另一位玩家控制，当前航程等待交接。'; return true;
      }
      const flight = state.hammer = stepHammerFlight(before, input, dt);
      if (before.gunnery) {
        flight.gunnery = structuredClone(before.gunnery);
        stepHammerGunnery(flight, agent.id === 'niobe' && this.world.agents.get('ghost')?.status === 'alive', dt);
      }
      this.hammerFrame(agent, tick);
      if (flight.hits > before.hits) state.lastText = 'Hammer 擦过管壁或横梁！Morpheus 校准侧向推进器；减速并修正航线，别让哨兵追近。';
      else if (flight.antennaLost && !before.antennaLost) state.lastText = '一道哨兵掠过船顶，通讯天线被扯断。锡安无法收到开门请求，只能靠目视发现 Hammer。';
      if (flight.phase === 'wrecked') { agent.health = 0; agent.status = 'dead'; agent.velocity = { x: 0, y: 0, z: 0 }; state.lastText = 'Hammer 在管线中失去推进或被哨兵追上。按 J 从驾驶检查点重试。'; }
      return true;
    }
    if (this.state!.scene === 'm2_garage') {
      const state = this.state!; const before = state.garage!;
      const escape = state.garage = stepGarageEscape(before, input, dt);
      const car = garageCarPose(escape);
      this.placeGarageDriver(agent, car, tick);
      agent.velocity = { x: escape.lateral, y: 0, z: -escape.speed };
      for (const id of ['morpheus', 'keymaker'] as const) {
        const passenger = this.world.agents.get(id); if (!passenger || passenger.controller) continue;
        const seat = garageRiderPose(car, id);
        passenger.position = filmPosition(this.scene!.set, seat.x, seat.z);
        passenger.velocity = { ...agent.velocity }; passenger.rotation = seat.yaw;
        passenger.currentAction = { type: 'idle', parameters: { riding: true, passenger: true, seated: true }, startedAt: tick, duration: 1, progress: 0 };
      }
      for (let index = 0; index < 2; index++) {
        const twin = this.world.agents.get(`twin${index + 1}`);
        if (twin && !twin.controller) twin.currentAction = { type: 'idle', parameters: { ghostPhase: escape.phase === 'riding' && escape.elapsed < escape.ghostUntil[index] }, startedAt: tick, duration: 1, progress: 0 };
      }
      if (escape.twins !== before.twins) state.lastText = escape.hits === before.hits ? '双子在车头前化为白色残影，轿车直接穿过。保持速度，冲向出口。' : '车速太慢，双子的剃刀擦过车厢。加速或者绕开下一个拦截点。';
      else if (escape.hits > before.hits) state.lastText = '车身擦上混凝土护栏。稳住方向，别让钥匙匠受到第二次冲击。';
      if (escape.phase === 'wrecked') { agent.health = 0; agent.status = 'dead'; agent.velocity = { x: 0, y: 0, z: 0 }; state.lastText = '双子追上了车队。按 J 从轿车旁重试，之前的剧情仍会保留。'; }
      return true;
    }
    const state = this.state!; const before = state.ride!;
    const passenger = this.world.agents.get('keymaker');
    if (!passenger || passenger.controller || passenger.status !== 'alive') {
      state.lastText = passenger?.controller ? '钥匙匠正由另一位玩家控制，护送进度已保留。' : '钥匙匠无法继续护送，当前进度已保留。';
      agent.velocity = { x: 0, y: 0, z: 0 }; return true;
    }
    const ride = state.ride = stepFreeway(before, input, dt);
    if (ride.startedAt === undefined && dt > 0) ride.startedAt = tick;
    for (const [member, role] of [[agent, 'trinity'], [passenger, 'keymaker']] as const) {
      const root = freewayRideRoot(ride, role), center = FILM_SETS[this.scene!.set].center;
      if (dt <= 0 && member.currentAction?.type === 'idle' && member.currentAction.parameters.resolved === true
        && member.currentAction.parameters.player === (member === agent && Boolean(member.controller))
        && member.currentAction.parameters.seated === true && member.currentAction.parameters.riding === true
        && isDeepStrictEqual(member.currentAction.parameters.freewayRide, { ...ride, role })
        && member.currentLocation === this.scene!.set && member.isInMatrix && member.rotation === root.yaw
        && Math.hypot(member.position.x - center.x - root.x, member.position.y - center.y - root.y, member.position.z - center.z - root.z) < 1e-8) continue;
      member.position = { x: center.x + root.x, y: center.y + root.y, z: center.z + root.z };
      member.currentLocation = this.scene!.set; member.isInMatrix = true; member.targetPosition = null; member.currentPath = [];
      member.velocity = { x: ride.lateral, y: 0, z: -ride.speed }; member.rotation = root.yaw;
      member.currentAction = { type: 'idle', parameters: { player: member === agent && Boolean(member.controller), resolved: true, riding: true, seated: true,
        passenger: member !== agent, freewayRide: { ...ride, role } }, startedAt: ride.startedAt ?? tick, duration: 1e9, progress: 0 };
    }
    if (ride.hits > before.hits) state.lastText = '车身受到撞击。先松开油门或按 S 刹车，寻找下一条车道；钥匙匠仍在后座。';
    if (ride.phase === 'wrecked') { agent.health = 0; agent.status = 'dead'; agent.velocity = { x: 0, y: 0, z: 0 }; state.lastText = '摩托车无法继续。J 从护送开始处重试，之前的剧情仍然保留。'; }
    return true;
  }

  unavailable(id: string): boolean {
    if (id === 'oracle' && this.world.agents.get(id)?.currentAction?.parameters.oracleRestored) return true;
    if (id === 'neo' && this.state && (['m3_ceasefire', 'm3_neo_carried', 'm3_reset', 'm3_dawn'].includes(this.state.scene)
      || this.state.completed.includes('m3_surrender'))) return true;
    const fate = this.state && filmCharacterFates(this.state)[id];
    // Bane remains active as Smith's host, unlike the programs consumed inside the Matrix.
    return Boolean(fate && fate !== 'alive' && !(id === 'bane' && fate === 'assimilated'));
  }
  private sealZionMessageDoor(): void {
    this.zionMessage.seal();
  }
  private sealZionBoarding(): void {
    const prefix = 'film:zion:boarding:';
    const sandbox = this.sandbox();
    if (this.state?.scene !== 'm2_departure' || this.state.visiting) {
      sandbox.structures = sandbox.structures.filter(s => !s.id.startsWith(prefix));
      return;
    }
    [...ZION_BOARDING_RAILS, ...ZION_BOARDING_BAY_WALLS].forEach((wall, index) => {
      const id = prefix + index;
      if (!sandbox.structures.some(s => s.id === id)) sandbox.structures.push({ id, kind: 'barricade', owner: 'zion', matrix: false, health: 1,
        position: filmPosition('film_zion_hangar', wall.x, wall.z),
        film: { scene: 'm2_departure', width: wall.width, depth: wall.depth, height: wall.height } });
    });
  }
  private sealResetFacade(): void {
    const id = 'film:reset:facade';
    if ((this.state?.visiting ?? this.state?.scene) === 'm3_reset') {
      const wall = STREET_RESET.facade;
      for (const side of [1, -1]) {
        const key = side === 1 ? id : `${id}:opposite`;
        if (!this.sandbox().structures.some(s => s.id === key)) this.sandbox().structures.push({ id: key, kind: 'barricade', owner: 'matrix',
          position: filmPosition('film_escape_streets', wall.x, wall.z * side), matrix: true, health: 1,
          film: { scene: 'm3_reset', width: wall.width, depth: wall.depth, height: wall.height } });
      }
    } else this.sandbox().structures = this.sandbox().structures.filter(s => !s.id.startsWith(id));
  }
  reconcileCast(): void {
    if (!this.state) return;
    if (!this.state.visiting && ['m1_club', 'm1_morning'].includes(this.state.scene) && this.state.completed.includes('m1_wake_up')) {
      const exit = locationEntrance('nightclub');
      for (const id of ['choi', 'dujour'] as const) {
        const guest = this.world.agents.get(id), mark = APARTMENT[id];
        if (guest?.status !== 'alive' || guest.controller || guest.currentLocation !== 'film_anderson_flat'
          || distance(guest.position, filmPosition('film_anderson_flat', mark.x, mark.z)) > .35) continue;
        guest.currentLocation = 'nightclub'; guest.position = { ...exit, x: exit.x + (id === 'choi' ? -1.5 : 1.5) };
        guest.rotation = Math.PI; guest.currentAction = null; guest.targetPosition = null; guest.currentPath = []; guest.velocity = { x: 0, y: 0, z: 0 };
      }
    }
    if (!this.state.visiting && ['m3_oracle_last', 'm3_oracle_absorbed'].includes(this.state.scene)
      && this.state.completed.includes('m3_mobil_release')) {
      const hammer = FILM_SCENE_BY_ID.m3_logos_plan;
      for (const { id, source } of MOBIL_RESCUERS) {
        const member = this.world.agents.get(id);
        if (member?.status !== 'alive' || member.health <= 0 || member.controller || member.currentLocation !== source || !member.isInMatrix) continue;
        const { x, z, yaw } = HAMMER_BRIEFING.roots[id];
        this.place(member, hammer, filmPosition(hammer.set, x, z)); member.rotation = yaw;
      }
    }
    const child = this.scene?.film === 3 ? this.world.agents.get('spoon_boy') : undefined;
    if (child?.currentLocation === 'film_oracle_home' && !child.controller) {
      const home = CHARACTERS.spoon_boy.initialLocation;
      child.currentLocation = home; child.position = locationEntrance(home); child.isInMatrix = LOCATIONS[home].world === 'matrix';
      child.currentAction = null; child.targetPosition = null; child.currentPath = []; child.velocity = { x: 0, y: 0, z: 0 };
    }
    this.diggers.stage(this.world.simulationTick);
    this.dockReload.stage(this.world.simulationTick);
    this.sealResetFacade();
    this.nebEscape.seal(); this.sealSentinelControls(); this.sealSignal(); this.sealMedical(); this.sealMobil();
    this.ensureHelDanceDoor(this.world.simulationTick);
    this.seraphDoor.seal(); this.bookDoor.stage();
    this.sealAmbush(); this.wetwall.seal(); this.sixth.seal(); this.sealZionMessageDoor(); this.sealArchitectDoors(); this.sealHelElevator(); this.sealHelDanceDoor();
    this.sealZionBoarding();
    if (this.state.scene === 'm2_departure' && !this.state.visiting && this.state.step === 0) {
      for (const [id, x] of [['link', 3], ['zee', -3]] as const) {
        const actor = this.world.agents.get(id);
        if (actor?.status !== 'alive' || actor.controller || actor.currentAction || actor.isInMatrix || actor.currentLocation !== 'film_zion_hangar'
          || distance(actor.position, filmPosition('film_zion_hangar', x, 32)) > .01) continue;
        const mark = ZION_CAST.m2_departure[id];
        actor.position = filmPosition('film_zion_hangar', mark.x, mark.z); actor.rotation = mark.yaw;
      }
    }
    if (!this.state.visiting && ['m2_room', 'm2_oracle_message'].includes(this.state.scene)) {
      const neo = this.world.agents.get('neo');
      const door = filmPosition('film_zion_bedroom', 0, ZION_BEDROOM_DOOR.z);
      const sealed = this.state.scene === 'm2_oracle_message' && this.state.step === 0;
      if (neo?.currentLocation === 'film_zion_bedroom' && !neo.controller && !neo.isInMatrix
        && (sealed && neo.position.z >= door.z || neo.position.z >= door.z - 3 && playerBlocked(neo.position, false, 1.1, this.sandbox().structures))) {
        this.place(neo, this.scene!, filmPosition('film_zion_bedroom', 0, this.state.scene === 'm2_oracle_message' ? ZION_MESSAGE.neo.z : 13));
        neo.rotation = 0; this.state.checkpoint = { ...neo.position };
      }
    }
    if (this.state.scene === 'm3_hel_entry' && !this.state.visiting && this.state.step >= 4) {
      for (const id of HEL_TRIO) {
        const member = this.world.agents.get(id);
        if (member?.status === 'alive' && !member.controller && member.currentLocation === 'film_club_hel')
          member.position.y = groundHeight(member.position, true);
      }
      this.state.checkpoint.y = groundHeight(this.state.checkpoint, true);
    }
    if (this.state.scene === 'm2_bane_copy' && this.state.step === 2 && this.state.started === undefined && this.state.baneCopy)
      this.state.baneCopy.progress = 0;
    const loft = this.state.scene === 'm2_bane_copy' ? this.state : undefined;
    const loftDone = this.state.completed.includes('m2_bane_copy');
    const malachi = this.world.agents.get('malachi');
    if (!this.state.visiting && (loftDone || (loft?.step ?? 0) > 1) && malachi && !malachi.controller
      && malachi.currentLocation === 'film_industrial_loft') this.returnFromBaneLoft(malachi);
    const bane = this.world.agents.get('bane');
    if (bane) {
      if (!this.state.visiting && loftDone && (!loft || this.sandbox().neoLife?.choices.bane_returned === 'yes')
        && !bane.controller && bane.currentLocation === 'film_industrial_loft') {
        this.returnFromBaneLoft(bane);
        if (loft) loft.checkpoint = { ...bane.position };
      }
      const infected = Boolean(this.sandbox().neoLife?.choices.bane_infected || loftDone);
      bane.faction = infected ? 'machines' : 'zion';
      bane.currentGoal = infected ? 'Find Neo without revealing Smith' : 'Return to Zion';
      bane.alertness = infected ? 8 : 3;
    }
    for (const [id, fate] of Object.entries(filmCharacterFates(this.state))) {
      const actor = this.world.agents.get(id);
      if (!actor || actor.controller || id === 'bane' && fate === 'assimilated') continue;
      actor.status = fate === 'alive' ? 'alive' : fate === 'dead' ? 'dead' : 'disconnected';
      actor.health = fate === 'alive' ? actor.maxHealth : 0;
      if (id === 'neo' && actor.currentAction?.parameters.finaleComa
        && (actor.currentAction.parameters.epilogue as TrilogyEpilogueEncounter | undefined)?.kind === 'neo_carried') continue;
      if (id === 'oracle' && fate === 'alive' && this.state.scene !== 'm3_dawn' && actor.currentAction?.parameters.oracleRestored) continue;
      if (actor.currentAction?.parameters.crosscut && ['m1_tv_exit', 'm1_unplugged'].includes(this.state.scene)) continue;
      if (id === 'charra' && this.state.upperDigger?.charraDead && actor.currentAction?.parameters.upperDigger) continue;
      if (id === 'mifune' && !this.state.visiting && ['m3_dock_battle', 'm3_gate'].includes(this.state.scene)
        && this.state.dockLastStand?.phase === 'done' && actor.currentAction?.parameters.dockLastStand) continue;
      actor.currentAction = null; actor.targetPosition = null; actor.currentPath = []; actor.velocity = { x: 0, y: 0, z: 0 };
    }
    const pickupActor = this.world.agents.get(this.state.actor);
    if (pickupActor) this.restoreGaragePose(pickupActor, this.world.simulationTick);
    if (pickupActor) this.engineering.frame(pickupActor, 0, this.world.simulationTick);
    if (pickupActor) this.zionMessage.frame(pickupActor, 0, this.world.simulationTick);
    if (pickupActor) { this.seraphDoor.frame(pickupActor, 0, this.world.simulationTick); this.bookDoor.frame(pickupActor,0,this.world.simulationTick); }
    if (this.state.scene === 'm1_bullet_dodge' && !this.state.visiting) {
      const encounter = this.ensureGovernment();
      if (!this.governmentOccupied(encounter)) this.stageGovernmentRooftopBody(encounter, this.world.simulationTick);
    }
    if (pickupActor) this.sentinelFrame(pickupActor, { movement: 0, sprint: false, jump: false }, 0, this.world.simulationTick);
    if (pickupActor) this.interludeFrame(pickupActor, 0, this.world.simulationTick);
    this.oracleRequest.restoreSeat(this.world.simulationTick);
    if (pickupActor) this.oracleRequest.frame(pickupActor, 0, this.world.simulationTick);
    if (pickupActor) this.oracleLast.frame(pickupActor, 0, this.world.simulationTick);
    if (pickupActor) this.baneInquiry.frame(pickupActor, 0, this.world.simulationTick);
    if (pickupActor) this.hammerBriefing.frame(pickupActor, 0, this.world.simulationTick);
    if (pickupActor) this.hammerHandoverFrame(pickupActor, 0, this.world.simulationTick);
    if (pickupActor) this.zionDeployment.frame(pickupActor, 0, this.world.simulationTick);
    if (pickupActor) this.maggieDiscovery.frame(pickupActor, 0, this.world.simulationTick);
    if (pickupActor) this.oracleAbsorption.frame(pickupActor, 0, this.world.simulationTick);
    if (pickupActor) this.trainmanChase.frame(pickupActor, 0, this.world.simulationTick);
    if (pickupActor) this.helGarage.frame(pickupActor, 0, this.world.simulationTick);
    if (pickupActor) this.helElevatorFrame(pickupActor, 0, this.world.simulationTick);
    if (pickupActor) this.helDanceDoorFrame(pickupActor, 0, this.world.simulationTick);
    if (pickupActor) { this.freewayPickup.frame(pickupActor, {}, 0, this.world.simulationTick); this.freewayHandoff.frame(pickupActor, {}, 0, this.world.simulationTick); this.primaryDemolition.frame(pickupActor, 0, this.world.simulationTick); this.trinityRelay.frame(pickupActor, 0, this.world.simulationTick); this.trinityTerminal.frame(pickupActor, 0, this.world.simulationTick); this.sourcePortal.frame(pickupActor, 0, this.world.simulationTick); }
    if (pickupActor && ['m3_family', 'm3_trainman', 'm3_mobil_release'].includes(this.state.scene)) this.mobilFrame(pickupActor, 0, this.world.simulationTick);
    const templeActor = this.world.agents.get(this.state.actor);
    if (templeActor) this.templeDefense.frame(templeActor, 0, this.world.simulationTick);
    this.upperDigger.stage(this.world.simulationTick);
    this.dockLastStand.stage(this.world.simulationTick);
    if (dockGateActive(this.state)) this.dockGate.stage(this.world.agents.get(this.state.actor)!, this.world.simulationTick);
    if (this.state.scene === 'm2_trucks' && this.state.trucks?.road) this.truckRoad.frame(this.world.agents.get(this.state.actor)!, 0, this.world.simulationTick);
    if (this.state.scene === 'm2_trucks' && this.state.trucks?.phase === 'rescue') {
      const actor = this.world.agents.get(this.state.actor);
      if (actor?.currentLocation === this.scene!.set) this.truckFrame(actor, 0, this.world.simulationTick);
    }
    if (this.state.scene === 'm3_farewell' && !this.state.visiting) {
      const actor = this.world.agents.get(this.state.actor);
      if (actor?.currentLocation === this.scene!.set) this.placeFarewell(actor, this.world.simulationTick);
    }
    if (this.state.scene === 'm3_deus' && !this.state.visiting) {
      const actor = this.world.agents.get(this.state.actor);
      if (actor?.currentLocation === this.scene!.set) this.placeDeus(actor, this.world.simulationTick);
    }
    if (['m3_rain', 'm3_surrender'].includes(this.state.scene) && !this.state.visiting) {
      const actor = this.world.agents.get(this.state.actor);
      if (actor?.currentLocation === this.scene!.set) this.placeSmithFinale(actor, this.world.simulationTick);
    }
    if (this.epilogueKind() && !this.state.visiting && pickupActor?.currentLocation === this.scene!.set)
      this.placeEpilogue(pickupActor, this.world.simulationTick);
    if (['m3_ceasefire', 'm3_neo_carried', 'm3_reset'].includes(this.state.scene)) this.placeRestoredOracle(this.world.simulationTick);
    const neo = this.world.agents.get('neo');
    if (neo && !neo.controller && (['m3_ceasefire', 'm3_neo_carried', 'm3_reset', 'm3_dawn'].includes(this.state.scene)
      || this.state.completed.includes('m3_neo_carried'))) {
      const saved = neo.currentAction?.parameters.epilogue as TrilogyEpilogueEncounter | undefined;
      const phase = this.state.scene === 'm3_dawn' || this.state.completed.includes('m3_neo_carried') ? 'done' as const : 'ready' as const;
      const encounter = this.state.scene === 'm3_neo_carried' ? this.state.epilogue ?? newTrilogyEpilogue('neo_carried')
        : saved?.kind === 'neo_carried' && saved.phase === phase ? saved : { ...newTrilogyEpilogue('neo_carried'), phase };
      this.placeNeoBody(neo, encounter, this.world.simulationTick);
    }
  }
  releaseCast(reset = false): void {
    if (reset) this.sandbox().structures = this.sandbox().structures.filter(s => !s.film || s.id.startsWith('traffic:'));
    for (const id of FILM_CAST) {
      const actor = this.world.agents.get(id);
      if (!actor || actor.controller || !reset && !FILM_SETS[actor.currentLocation]) continue;
      actor.currentLocation = CHARACTERS[id].initialLocation; actor.position = locationEntrance(actor.currentLocation);
      actor.isInMatrix = LOCATIONS[actor.currentLocation].world === 'matrix'; actor.status = 'alive'; actor.health = actor.maxHealth;
      actor.currentAction = null; actor.targetPosition = null; actor.currentPath = []; actor.velocity = { x: 0, y: 0, z: 0 }; actor.activeEffects = [];
      if (reset && id === 'bane') { actor.faction = 'zion'; actor.currentGoal = 'Return to Zion'; actor.alertness = 3; }
    }
    if (!reset) this.reconcileCast();
  }

  persephoneFrame(agent: AgentState, dt: number, tick: number): boolean {
    const state = this.state;
    if (state?.scene !== 'm2_persephone' || state.visiting || !this.controls(agent) || state.persephone?.phase !== 'enacting') return false;
    const encounter = state.persephone;
    if (['persephone', 'trinity'].some(id => this.world.agents.get(id)?.controller)) {
      state.lastText = '另一位玩家正在控制这段交谈中的人物。动作停在当前一拍。'; return true;
    }
    encounter.elapsed = Math.min(EXILES.exchangeSeconds, encounter.elapsed + Math.max(0, Math.min(.1, dt)));
    const memory = encounter.route === 'memory';
    const neo = filmPosition(this.scene!.set, 22.1, 21.8);
    const persephone = this.world.agents.get('persephone')!;
    if (dt <= 0 && savedPersephoneAction(state,agent) && savedPersephoneAction(state,persephone)) return true;
    agent.position = neo; agent.rotation = memory ? .9 : 1.5; agent.velocity = { x: 0, y: 0, z: 0 };
    agent.currentAction = { type: 'idle', parameters: { player: true, resolved: true, persephone: { ...encounter, role: 'neo' } }, startedAt: tick, duration: 1, progress: 0 };
    if (!persephone.controller) {
      persephone.position = filmPosition(this.scene!.set, 23.4, 22.5); persephone.rotation = -.9;
      persephone.currentAction = { type: 'idle', parameters: { resolved: true, persephone: { ...encounter, role: 'persephone' } }, startedAt: tick, duration: 1, progress: 0 };
    }
    state.checkpoint = { ...agent.position };
    if (encounter.elapsed < EXILES.exchangeSeconds) return true;
    agent.currentAction = null; persephone.currentAction = null;
    if (memory && encounter.attempts === 0) {
      encounter.phase = 'reconsider'; encounter.attempts = 1; encounter.elapsed = 0;
      state.lastText = '第一次只是敷衍的交换。Persephone 后退，Trinity 仍在旁边看着你；认真回应，或重新提出自己的条件。';
      return true;
    }
    encounter.phase = 'agreed'; encounter.elapsed = 0;
    const choice = memory ? 'memory' : 'appeal';
    this.sandbox().neoLife!.choices.persephone_route = choice;
    const response = memory ? 'Neo 想起 Trinity，第二次没有把这当成手续。Trinity 明显不悦，但 Persephone 决定带路。'
      : 'Neo 拒绝把亲密变成赎金，承认 Persephone 有权自己决定。她听见有人第一次问她想做什么，选择背离丈夫。';
    this.advance(response, agent, tick);
    return true;
  }
  private persephoneAct(agent: AgentState, target: string, tick: number): string {
    const state = this.state!; const encounter = state.persephone!;
    if (!this.near(agent, this.step!)) return '先走近 Persephone，在盥洗室里回应。';
    if (encounter.phase === 'enacting') return state.lastText;
    if (target !== 'persephone:memory' && target !== 'persephone:appeal') return '打开 J 手记，亲自回应她提出的条件。';
    if (['persephone', 'trinity'].some(id => this.world.agents.get(id)?.controller)) return '这段交谈中的人物正由另一位玩家控制，等待对方离开再继续。';
    if (target === 'persephone:appeal' && this.sandbox().neoLife!.choices['m2_merovingian:2'] !== 'care') {
      encounter.phase = 'reconsider';
      return state.lastText = '你试着请求她自行带路，但刚才在餐桌上没有正面回应她被当成工具的处境。她不接受这套说辞；可以重新考虑电影中的条件。';
    }
    encounter.phase = 'enacting'; encounter.route = target === 'persephone:memory' ? 'memory' : 'appeal'; encounter.elapsed = 0;
    state.lastText = encounter.route === 'memory' ? 'Neo 走近她，Trinity 抬眼看着两人。' : 'Neo 停下，先把选择还给 Persephone。';
    this.persephoneFrame(agent, 0, tick); return state.lastText;
  }
  private keymakerAvailable(): boolean {
    const captive = this.world.agents.get('keymaker');
    return Boolean(captive && !captive.controller && captive.status === 'alive' && captive.health > 0 && captive.currentLocation === this.scene?.set && captive.isInMatrix);
  }
  private keymakerAtExit(): boolean {
    return this.keymakerAvailable() && distance(this.world.agents.get('keymaker')!.position,
      filmPosition(this.scene!.set, EXILES.escape.x, EXILES.escape.z)) <= EXILES.escapeRange;
  }
  keymakerFrame(agent: AgentState, dt: number, tick: number): void {
    const state = this.state;
    if (state?.scene !== 'm2_library' || state.visiting || !this.controls(agent) || !state.keymaker) return;
    this.sealKeymakerDoor();
    const encounter = state.keymaker; const captive = this.world.agents.get('keymaker')!;
    if (!this.keymakerAvailable()) { state.lastText = '钥匙匠目前无法同行；已打开的暗门和营救进度保留。'; return; }
    if (dt <= 0 && encounter.phase === 'hidden') return;
    const center = FILM_SETS[this.scene!.set].center;
    if (dt <= 0 && captive.currentAction?.parameters.keymakerEscort === encounter.phase
      && Math.hypot(captive.position.x-center.x-encounter.x,captive.position.z-center.z-encounter.z)<1e-8) return;
    if (dt > 0 && !captive.currentAction?.parameters.keymakerEscort) { encounter.x = captive.position.x-center.x; encounter.z = captive.position.z-center.z; }
    const previous = captive.position; dt = Math.max(0,Math.min(.1,dt));
    if (encounter.phase === 'following' && dt > 0) {
      const x = agent.position.x - FILM_SETS[this.scene!.set].center.x;
      const z = agent.position.z - FILM_SETS[this.scene!.set].center.z;
      const gap = Math.hypot(x - encounter.x, z - encounter.z);
      if (gap > EXILES.followRange) encounter.separated += Math.min(.1, dt);
      else encounter.separated = Math.max(0, encounter.separated - dt * 2);
      if (encounter.separated >= 7) {
        encounter.phase = 'revealed'; encounter.x = EXILES.keymaker.x; encounter.z = EXILES.keymaker.z;
        encounter.separated = 0; encounter.setbacks++; state.step = 3;
        agent.position = filmPosition(this.scene!.set, EXILES.bookshelf.x, EXILES.bookshelf.z + 3);
        agent.velocity = { x: 0, y: 0, z: 0 }; state.checkpoint = { ...agent.position };
        state.lastText = '你走得太远。看守把钥匙匠重新带回工作台；从已打开的暗门再次接应他。';
      } else if (gap > 2.7 && gap <= EXILES.followRange) {
        const length = Math.min(gap - 2.7, EXILES.followSpeed * Math.min(.1, dt));
        const shelf = EXILES.bookshelf, side = encounter.z <= shelf.z ? -1 : 1, destination = z <= shelf.z ? -1 : 1;
        const crossing = side !== destination || Math.abs(encounter.z-shelf.z)<1.6 && Math.abs(encounter.x-shelf.x)<2.5;
        const aligned = Math.abs(encounter.x-shelf.x)<.1 || Math.abs(encounter.z-shelf.z)<1.6;
        const goalX = crossing ? shelf.x : x;
        const goalZ = crossing ? shelf.z + (aligned ? destination : side)*1.6 : z;
        const toGoal = Math.hypot(goalX - encounter.x, goalZ - encounter.z);
        const stride = Math.min(length, toGoal);
        if (toGoal > 0) {
          const nextX = encounter.x + (goalX-encounter.x)/toGoal*stride, nextZ = encounter.z + (goalZ-encounter.z)/toGoal*stride;
          if (!playerBlocked(filmPosition(this.scene!.set,nextX,nextZ),true,.8,this.sandbox().structures)) {
            encounter.x = nextX; encounter.z = nextZ; captive.rotation = Math.atan2(goalX-previous.x+center.x,goalZ-previous.z+center.z);
          }
        }
      }
    }
    captive.position = filmPosition(this.scene!.set, encounter.x, encounter.z);
    captive.targetPosition = null; captive.currentPath = [];
    captive.velocity = dt && encounter.phase === 'following' ? { x:(captive.position.x-previous.x)/dt,y:0,z:(captive.position.z-previous.z)/dt } : { x:0,y:0,z:0 };
    captive.currentAction = { type: Math.hypot(captive.velocity.x,captive.velocity.z)>.01 ? 'move_to' : 'idle', parameters: { resolved: true, keymakerEscort: encounter.phase }, startedAt: state.enteredAt, duration: 1, progress: 0 };
  }
  private sealKeymakerDoor(): void { this.bookDoor.seal(); }
  private sourceCorridorPosition(position: AgentState['position']): AgentState['position'] {
    const center = FILM_SETS.film_source_corridor.center, wall = SOURCE_PORTAL.walls[0];
    // Keep a character radius and a small clearance inside the two long walls.
    const limit = Math.abs(wall.x) - wall.width / 2 - 1.2, x = position.x - center.x;
    if (Math.abs(position.z - center.z - wall.z) > wall.depth / 2 || Math.abs(x) <= limit) return position;
    return { ...position, x: center.x + Math.max(-limit, Math.min(limit, x)) };
  }
  private sourceDoor(): void {
    const state = this.state!;
    const former = FILM_SETS.film_backdoor_hall.center; const current = FILM_SETS.film_source_corridor.center;
    const inFormer = (position: typeof state.checkpoint) => Math.abs(position.x - former.x) < 60 && Math.abs(position.z - former.z) < 100;
    const migrate = (position: typeof state.checkpoint) => ({ x: position.x + current.x - former.x, y: position.y + current.y - former.y, z: position.z + current.z - former.z });
    for (const id of [state.actor, ...this.scene!.cast]) {
      const agent = this.world.agents.get(id);
      if (!agent || agent.currentLocation !== 'film_backdoor_hall' && (agent.currentLocation !== 'film_source_corridor' || !inFormer(agent.position))) continue;
      agent.position = migrate(agent.position); agent.currentLocation = 'film_source_corridor';
    }
    if (inFormer(state.checkpoint)) state.checkpoint = migrate(state.checkpoint);
    if (state.returnPosition && inFormer(state.returnPosition)) state.returnPosition = migrate(state.returnPosition);
    if (!state.keyDoor) {
      // The old two-step hallway save had already reached its only door at step 1.
      if (state.step >= 2) state.step = FILM_SCENE_BY_ID.m2_key_door.steps.length;
      else if (state.step === 1) { state.step = 3; delete state.started; }
      state.keyDoor = { portalOpened: state.step >= 4, keyTaken: state.step >= 5 };
    }
    if (state.step === 1 && state.fighting) for (const threat of this.sandbox().threats) {
      if (threat.scene !== state.scene || threat.target !== state.actor || !threat.matrix || threat.health <= 0) continue;
      threat.position = this.sourceCorridorPosition(threat.position);
    }
    this.sealSourceDoor();
    if (state.keyDoor.keyTaken) {
      const keymaker = this.world.agents.get('keymaker');
      if (keymaker && !keymaker.controller) { keymaker.status = 'dead'; keymaker.health = 0; if (!state.keyDoor.performance) keymaker.currentAction = null; }
    }
  }
  private sealSourceDoor(): void {
    const state = this.state; const prefix = 'film:keydoor:';
    if (state?.scene !== 'm2_key_door' || state.visiting) {
      this.sandbox().structures = this.sandbox().structures.filter(s => !s.id.startsWith(prefix)); return;
    }
    const closed = state.keyDoor?.performance ? sourcePortalAngle(state.keyDoor) < .9 : !state.keyDoor?.portalOpened;
    const sourceClosed = state.keyDoor?.performance ? sourcePortalSourceAngle(state.keyDoor) < .9 : state.grid?.phase !== 'opened';
    this.sandbox().structures = this.sandbox().structures.filter(s => !s.id.startsWith(prefix) || (s.id !== `${prefix}portal` || closed) && (s.id !== `${prefix}source` || sourceClosed));
    const barriers: [string, number, number, number][] = [['left', -8.7, 10.6, -39], ['right', 8.7, 10.6, -39]];
    if (closed) barriers.push(['portal', 0, SOURCE_PORTAL.door.width, SOURCE_PORTAL.door.z]);
    if (sourceClosed) barriers.push(['source', 0, SOURCE_PORTAL.source.width, SOURCE_PORTAL.source.z]);
    for (const [id, x, width, z] of barriers) {
      const existing = this.sandbox().structures.find(s => s.id === `${prefix}${id}`);
      if (existing) { existing.position = filmPosition('film_source_corridor', x, z); continue; }
      this.sandbox().structures.push({ id: `${prefix}${id}`, kind: 'barricade', owner: 'matrix',
        position: filmPosition('film_source_corridor', x, z), matrix: true, health: 999,
        film: { scene: 'm2_key_door', width, depth: .6, height: 12 } });
    }
  }

  command(agent: AgentState, target: string, tick: number): string {
    const life = this.sandbox().neoLife;
    if (!life) return '先以 Neo 开始生活，再追查异常。';
    if (target === 'start' || target === 'continue') {
      if (agent.id !== 'neo' || this.state) return '电影进度已经存在，请继续当前场景。';
      if (target === 'start' && life.deferredContact) return '已经保留了白兔的邀请，请继续这段联系，或继续日常生活。';
      if (!life.chapter) return '先在日常生活中调查异常，与 Trinity 建立联系。';
      if (life.activity || this.sandbox().threats.some(t => t.target === agent.id)) return '先结束当前活动或战斗。';
      const atHome = agent.isInMatrix && insideLifeRoom(agent.position) === 'neo_apartment';
      if (target === 'continue' && life.chapter === 1 && life.contactSignal && !atHome) return '线索留在家里的电脑上。先回公寓，再决定继续调查。';
      if (target === 'continue' && life.deferredContact) {
        life.journey = life.deferredContact; delete life.deferredContact;
        const yaw = agent.rotation;
        this.place(agent, this.scene!, atHome ? agent.position : life.journey.checkpoint); agent.rotation = yaw; this.apartmentFrame(agent, 0, tick);
        return '回到已经核对的白兔线索。先前的交易与选择都保留。';
      }
      const first = target === 'start' ? FILM_SCENES[0] : FILM_SCENES.find(s => s.actor === 'neo' && s.chapter === NEO_CHAPTERS[life.chapter].id) ?? FILM_SCENE_BY_ID.m1_wake_up;
      if (first.id === 'm1_wake_up' && atHome && agent.position.z >= FILM_SETS.film_anderson_flat.center.z + APARTMENT.doorZ - 1.1) return '先走进 101 房间，再查看电脑上的信号。';
      if (!this.changeActor(agent, first.actor, tick)) return 'Trinity 正在由另一位玩家控制，稍后再接入序幕。';
      life.journey = { version: 1, scene: first.id, step: 0, actor: first.actor, completed: [], enteredAt: tick, reflections: {}, lastText: first.context, checkpoint: filmEntry(first) };
      const yaw = agent.rotation; const homePosition = first.id === 'm1_wake_up' && atHome ? { ...agent.position } : undefined;
      this.enter(first, tick, homePosition); if (homePosition) agent.rotation = yaw;
      if (first.id === 'm1_room303') {
        this.openingHotel.startTrace(this.world.agents.get(first.actor)!);
        return '序幕从一通被追踪的电话开始。';
      }
      return `继续 Neo 的故事。生活记录与物品已保留。WASD 移动，G 互动，J 查看故事。`;
    }
    const state = this.state;
    if (!state || !this.scene) return '这条电影进度尚未开始。';
    this.logosFrame(agent);
    this.ensureHammerRoute();
    this.ensureApuGate();
    this.ensureDockGunnery(tick);
    this.ensureTempleSeal(tick);
    if (target === 'neo-view' && state.scene === 'm2_ship_lost' && state.step < 3 && this.controls(agent)) {
      const neo = this.world.agents.get('neo');
      if (!neo || neo.status !== 'alive' || neo.health <= 0 || neo.controller || neo.currentLocation !== this.scene.set || neo.isInMatrix)
        return 'Neo 当前无法接管；原角色、剧情和位置保持。';
      if (!this.changeActor(agent, 'neo', tick)) return 'Neo 当前无法接管；原角色、剧情和位置保持。';
      state.actor = 'neo'; state.checkpoint = { ...neo.position }; this.nebEscape.seal();
      return state.lastText = '从 Neo 的现有位置继续这一段。此前剧情、伤势和选择保留；先向 Morpheus 说明源头真相。';
    }
    const evacuation = this.nebEscape.command(agent, target, tick);
    if (evacuation !== undefined) return evacuation;
    if (target === 'resume' && agent.id === 'neo' && agent.id !== state.actor) {
      if (!this.changeActor(agent, state.actor, tick)) return '当前剧情角色正在由另一位玩家控制。';
      return '已继续保存的剧情视角与位置。';
    }
    if (!this.controls(agent)) return '请接入当前剧情角色，或以 Neo 继续电影进度。';
    if (state.scene === 'm3_hammer_tunnels' && ['hammer-gunner', 'hammer-pilot'].includes(target)) {
      if (state.visiting || state.hammer?.phase !== 'riding' || !state.hammer.gunnery || agent.status !== 'alive') return '先由 Niobe 启动本轮航行，再交接驾驶或炮位。';
      const id = target === 'hammer-gunner' ? 'ghost' : 'niobe', crew = this.world.agents.get(id);
      if (crew?.controller && crew !== agent) return '这个角色正由另一位玩家控制，当前航程和角色保持。';
      if (!crew || crew.status !== 'alive' || crew.health <= 0) return '这个船员当前无法接管，航程与伤亡状态保持。';
      if (!this.changeActor(agent, id, tick)) return '暂时无法交接，当前航程保持。';
      this.hammerFrame(crew, tick);
      return state.lastText = id === 'ghost' ? 'Ghost 接管船尾炮塔。鼠标瞄准，左键或 T 连射，V 查看实体炮位；Niobe 继续驾驶。J 可接回驾驶。'
        : 'Niobe 接回驾驶，Ghost 继续防守。原航程、弹药与船体损伤保留。';
    }
    const familyCommand = this.mobilFamilyCommand(agent, target, tick);
    if (familyCommand !== undefined) return familyCommand;
    const portalCommand = this.sourcePortal.command(agent, target, tick);
    if (portalCommand !== undefined) { this.sealSourceDoor(); return portalCommand; }
    const terminalCommand = this.trinityTerminal.command(agent, target, tick);
    if (terminalCommand !== undefined) return terminalCommand;
    const engineeringCommand = this.engineering.command(agent, target, tick);
    if (engineeringCommand !== undefined) return engineeringCommand;
    const bookCommand = this.bookDoor.command(agent,target); if (bookCommand !== undefined) return bookCommand;
    const doorCommand = this.seraphDoor.command(agent, target, tick);
    if (doorCommand !== undefined) return doorCommand;
    const messageCommand = this.zionMessage.command(agent, target, tick);
    if (messageCommand !== undefined) return messageCommand;
    const relayCommand = this.trinityRelay.command(agent, target, tick);
    if (relayCommand !== undefined) return relayCommand;
    const garageCommand = this.helGarage.command(agent, target, tick);
    if (garageCommand !== undefined) return garageCommand;
    const chaseCommand = this.trainmanChase.command(agent, target, tick);
    if (chaseCommand !== undefined) return chaseCommand;
    const inquiryCommand = this.baneInquiry.command(agent, target, tick);
    const logosCommand = this.logosBane.command(agent, target, tick);
    if (logosCommand !== undefined) return logosCommand;
    const discoveryCommand = this.maggieDiscovery.command(agent, target, tick);
    if (discoveryCommand !== undefined) return discoveryCommand;
    const deploymentCommand = this.zionDeployment.command(agent, target, tick);
    if (deploymentCommand !== undefined) return deploymentCommand;
    const hammerCommand = this.hammerBriefing.command(agent, target, tick);
    if (hammerCommand !== undefined) return hammerCommand;
    if (inquiryCommand !== undefined) return inquiryCommand;
    const absorptionCommand = this.oracleAbsorption.command(agent, target, tick);
    if (absorptionCommand !== undefined) return absorptionCommand;
    const lastCommand = this.oracleLast.command(agent, target, tick);
    if (lastCommand !== undefined) return lastCommand;
    const requestCommand = this.oracleRequest.command(agent, target, tick);
    if (requestCommand !== undefined) return requestCommand;
    const sourceCommand = this.sourceBriefing.command(agent, target, tick);
    if (sourceCommand !== undefined) return sourceCommand;
    const primaryCommand = this.primaryDemolition.command(agent, target, tick);
    if (primaryCommand !== undefined) return primaryCommand;
    const roadCommand = this.truckRoad.command(agent, target, tick);
    if (roadCommand !== undefined) return roadCommand;
    const handoffCommand = this.freewayHandoff.command(agent, target, tick);
    if (handoffCommand !== undefined) return handoffCommand;
    const pickupCommand = this.freewayPickup.command(agent, target, tick);
    if (pickupCommand !== undefined) return pickupCommand;
    const templeCommand = this.templeDefense.command(agent, target, tick);
    if (templeCommand !== undefined) return templeCommand;
    const evacuationCommand = this.dockEvacuation.command(agent, target, tick);
    if (evacuationCommand !== undefined) return evacuationCommand;
    const briefingCommand = this.dockBriefing.command(agent, target, tick);
    if (briefingCommand !== undefined) return briefingCommand;
    if (state.scene === 'm3_dock_reunion' && !state.visiting && target === 'retry') {
      if (agent.status !== 'alive') { agent.status = 'alive'; agent.health = agent.maxHealth; }
      if (state.dockReunion?.phase === 'walking' || state.dockReunion?.phase === 'done') this.place(agent, this.scene, state.checkpoint);
      this.dockReunionFrame(agent, 0, tick); return '已保留出舱与重逢的进度；EMP、牺牲者和承诺不会被重置。';
    }
    if (state.scene === 'm3_emp' && !state.visiting && state.emp?.firedAt !== undefined && target === 'retry') {
      if (agent.status !== 'alive') { agent.status = 'alive'; agent.health = agent.maxHealth; }
      this.empFrame(agent, 0, tick); return 'EMP 已经释放；当前坠落进度与防御失效的结果保留。';
    }
    if (dockEmpLocked(state)) {
      if (target === 'retry' && agent.status !== 'alive') { agent.status = 'alive'; agent.health = agent.maxHealth; this.empFrame(agent, 0, tick); }
      return state.empOperator ? empOperatorText(state.empOperator) : '电磁脉冲正在席卷船坞。鼠标观察，V 切换 Link 视角；结束后再记录反思。';
    }
    this.ensureHelBargain(tick);
    this.ensureFinale(tick);
    if (state.scene === 'm3_bane' && !state.visiting) this.ensureBane(tick);
    if (state.scene === 'm3_deus' && !state.visiting) this.ensureDeus();
    if (['m3_rain', 'm3_surrender'].includes(state.scene) && !state.visiting) this.ensureSmithFinale();
    if (['m3_ceasefire', 'm3_neo_carried', 'm3_reset', 'm3_dawn'].includes(state.scene) && !state.visiting) this.ensureEpilogue();
    if (state.scene === 'm2_key_door' && !state.visiting) this.sourceDoor();
    if (state.scene === 'm2_architect' && !state.visiting) {
      this.architectFrame(agent, 0, tick); this.sealArchitectDoors();
      if (target === 'act' && state.step === 5) {
        const encounter = state.architect!;
        if (['architect', 'trinity'].some(id => this.world.agents.get(id)?.controller)) return '会面中的人物正由另一位玩家控制，等待对方结束后再开门。';
        if (encounter.phase !== 'decision' || !encounter.sourceReviewed || !encounter.trinityReviewed) return '先了解两扇门的代价并记录反思；信号中断时按 J 重试。';
        if (this.world.agents.get('architect')?.status !== 'alive' || agent.status !== 'alive') return '会面人物无法继续当前行动。';
        if (encounter.room!.exit) return state.lastText;
        if (!this.near(agent, this.step!)) return '走近左门，再亲自打开。';
        const c = FILM_SETS[this.scene!.set].center;
        encounter.room!.exit = { elapsed: 0, x: agent.position.x - c.x, z: agent.position.z - c.z };
        delete state.started; this.architectFrame(agent, 0, tick);
        return state.lastText = 'Neo 选择返回矩阵。他伸手开门；门打开后，用 WASD 亲自跨过门槛。';
      }
    }
    if (target === 'return' && state.visiting) {
      agent.position = { ...(state.returnPosition ?? state.checkpoint) }; agent.currentLocation = this.scene.set;
      agent.isInMatrix = FILM_SETS[this.scene.set].world === 'matrix';
      delete state.visiting; delete state.returnPosition; this.stageCast();
      if (state.scene === 'm1_phone_escape') this.restoreWellsSpace();
      if (state.scene === 'm2_departure') this.sealZionBoarding();
      return '已回到原来的剧情检查点。';
    }
    if (target.startsWith('visit:')) {
      const visited = FILM_SCENE_BY_ID[target.slice(6)];
      if (!visited || !state.completed.includes(visited.id)) return '完成这个场景后才能回访。';
      if (state.fighting || state.started !== undefined || state.ride?.phase === 'riding' || state.garage?.phase === 'riding' || state.hammer?.phase === 'riding' || state.logos?.phase === 'riding' || state.apu?.phase === 'riding' || state.shipLoss?.phase === 'evacuating' || state.tunnel?.phase === 'sensing'
        || state.scene === 'm3_bane' && state.bane && !['ready', 'defeated'].includes(state.bane.phase)
        || this.climbing(agent) || this.performing(agent) && !(state.finished && state.scene === 'm3_dawn' && state.epilogue?.phase === 'done')) return '先完成当前战斗或互动，再回访场景。';
      if (!state.visiting) state.returnPosition = { ...agent.position };
      state.visiting = visited.id; this.place(agent, visited, filmEntry(visited));
      if (state.scene === 'm1_phone_escape') this.restoreWellsSpace();
      if (state.scene === 'm2_departure') this.sealZionBoarding();
      return `回访${FILM_SETS[visited.set].name}。J 可返回当前剧情，回访不会改写进度。`;
    }
    if (this.basement.active(agent) && target === 'retry') return this.basement.command(agent, target, tick);
    if (this.sixth.active(agent) && target === 'retry') return this.sixth.command(agent, target, tick);
    if (this.wetwall.active(agent) && target === 'retry') return this.wetwall.command(agent, target, tick);
    if (target === 'retry') {
      if (state.scene === 'm1_room303' && state.step === 0 && openingHotelTraceTime(state.openingHotel) !== undefined) return state.lastText;
      if (state.scene === 'm3_hammer_tunnels' && state.actor === 'ghost' && state.hammer?.gunnery) {
        if (state.hammer.phase === 'wrecked') {
          state.hammer = { ...newHammerFlight(), gunnery: newHammerGunnery() }; state.step = 2;
          agent.status = 'alive'; agent.health = agent.maxHealth; agent.activeEffects = [];
        }
        this.hammerFrame(agent, tick);
        return state.lastText = '已接回 Ghost 炮位。副驾驶换位和之前的故事结果保留；鼠标瞄准，左键或 T 开炮。';
      }
      if (state.scene === 'm3_neo_carried') { this.placeEpilogue(agent, tick); return 'Neo 的身体仍没有回应；已保留当前运送进度。'; }
      if (state.scene === 'm1_dejavu' && state.ambushEscape) {
        const escape = state.ambushEscape, checkpoint = escape.checkpoint;
        if (Object.keys(AMBUSH_COMPANY).some(id => this.world.agents.get(id)?.controller)) return '同行者正由另一位玩家控制，请等他释放角色后再重试。';
        // A late capture can leave less time than the required call and regrouping take.
        const landing = escape.phase === 'failed' && checkpoint.phase !== 'descending'
          ? AMBUSH_RETREAT_LANDINGS.find(point => point.floor === checkpoint.floor + 1) : undefined;
        const setback = landing ? Math.max(0, ...checkpoint.pursuers.map(p => p.health > 0 ? p.progress - landing.progress : 0)) : 0;
        if (escape.phase !== 'alarm') {
          escape.phase = checkpoint.phase; escape.elapsed = 0; delete escape.callStart;
          if (checkpoint.doff) escape.doff = { ...checkpoint.doff }; else delete escape.doff;
        }
        escape.caught = 0; escape.attempts++;
        escape.progress = { ...checkpoint.progress };
        escape.pursuers = checkpoint.pursuers.map(p => ({ progress: p.health > 0 ? p.progress - setback : p.progress, health: p.health }));
        escape.traced = checkpoint.traced;
        this.sandbox().threats = this.sandbox().threats.filter(t => !t.id.startsWith('film:ambush:pursuer:'));
        state.step = ['forming', 'wetwall'].includes(checkpoint.phase) ? 2 : 1; delete state.started; delete state.fighting;
        agent.status = 'alive'; agent.health = agent.maxHealth; agent.activeEffects = [];
        this.place(agent, this.scene, state.checkpoint); agent.velocity = { x: 0, y: 0, z: 0 };
        this.ambushEscapeFrame(agent, 0, tick);
        return escape.phase === 'alarm' ? '已接回十三楼当前事件，硬线中断与 Mouse 的交火从保存时刻继续。'
          : setback > 0 ? `已回到${checkpoint.floor}楼检查点。追兵从上一层继续逼近，Mouse 的死亡保留。`
          : `已回到${checkpoint.floor}楼检查点。队伍和追兵恢复该处状态，Mouse 的死亡保留。`;
      }
      if (state.scene === 'm1_dejavu' && state.step === 0 && state.ambushApproach) {
        agent.status = 'alive'; agent.health = agent.maxHealth; agent.activeEffects = [];
        this.place(agent, this.scene, state.checkpoint); this.ambushFrame(agent, 0, tick);
        return '已接回旧楼当前站位，同伴行进和黑猫观察进度保留。';
      }
      if (state.scene === 'm1_bridge' && state.bridgeTail?.phase === 'failed') {
        const attempts = state.bridgeTail.attempts + 1;
        this.sandbox().threats = this.sandbox().threats.filter(threat => threat.id !== 'bridge:tail');
        state.bridgeTail = { phase: 'tracking', alert: 0, lastTick: tick, attempts, spawned: false };
        if (state.bridgeArrival) state.bridgeArrival = { phase: 'approaching', elapsed: 0 };
        state.step = 0; state.checkpoint = filmEntry(this.scene); delete state.started;
        this.place(agent, this.scene, state.checkpoint); agent.velocity = { x: 0, y: 0, z: 0 }; agent.currentAction = null;
        this.bridgeArrivalFrame(agent, 0, tick);
        this.bridgeTailFrame(agent, tick);
        return state.lastText = '回到桥下入口。追踪器还在体内，赶在尾随特工靠近前到达右后车门。';
      }
      if (state.scene === 'm3_dock_battle' && state.dockGunnery?.phase === 'failed') {
        if (this.world.agents.get('kid')?.controller) return 'Kid 正由另一位玩家控制；弹药车等待他空闲后出发。';
        state.dockGunnery = newDockGunnery(tick, state.dockGunnery.attempts + 1);
        state.dockGunnery.phase = 'firing'; state.step = 0; state.fighting = true; delete state.started;
        agent.status = 'alive'; agent.health = agent.maxHealth; agent.activeEffects = [];
        this.dockGunneryFrame(agent, tick); state.checkpoint = { ...agent.position };
        return state.lastText = 'Mifune 回到 APU 炮位。用鼠标瞄准哨兵，左键或 T 开火；保护 Kid 的弹药车。';
      }
      if (state.scene === 'm3_deus' && state.deus?.phase === 'failed') {
        state.deus = { ...newDeusPact(state.deus.attempts + 1), phase: 'ready' };
        state.step = 1; delete state.started; agent.status = 'alive'; agent.health = agent.maxHealth; agent.activeEffects = [];
        agent.position = filmPosition(this.scene.set, DEUS_PACT.platform.x, DEUS_PACT.platform.z);
        agent.rotation = DEUS_PACT.platform.yaw; agent.velocity = { x: 0, y: 0, z: 0 }; agent.currentAction = null;
        state.checkpoint = { ...agent.position };
        return state.lastText = '已回到谈判平台。机器群会再次收拢；按 G 开始后继续按住，让 Neo 站稳并请求说话。';
      }
      if (['m3_rain', 'm3_surrender'].includes(state.scene) && state.smithFinale?.phase === 'failed') {
        state.smithFinale = retrySmithFinale(state.smithFinale);
        const checkpoint = state.smithFinale.checkpoint;
        state.step = state.scene === 'm3_rain' ? 1 : 0; delete state.started; delete state.fighting;
        agent.status = 'alive'; if (checkpoint !== 'pit') { agent.health = agent.maxHealth; agent.activeEffects = []; }
        this.clearThreats(); this.placeSmithFinale(agent, tick); state.checkpoint = { ...agent.position };
        return state.lastText = checkpoint === 'air'
          ? '已从高空检查点重试。Smith 正从雨云后俯冲；攻击窗口亮起时按 X，再用 F 反击。'
          : checkpoint === 'interior' ? '已回到楼内检查点，破窗仍在。观察 Smith 的起手，按 X 闪开后用 F 高踢。'
            : checkpoint === 'sky' ? '已回到第二轮高空检查点。按 X 闪避、F 反击，再在坠落时按住 G。'
              : checkpoint === 'pit' ? '已回到坑底最后交锋，前面的选择、破窗、坑洞与伤势保留。起手时按 X，站稳后按 F 打出重拳。'
          : '已回到大道中央。按 G 重新开始；Smith 出拳时按 X，闪开后靠近用 F 反击。';
      }
      if (this.upperDigger.active(agent)) return this.upperDigger.command(agent, target, tick);
      if (this.diggers.active(agent)) return this.diggers.command(agent, target, tick);
      if (this.reloaded.active(agent)) return this.reloaded.command(agent, target, tick);
      if (this.catch.active(agent)) return this.catch.command(agent, target, tick);
      if (this.dockGate.active(agent)) return this.dockGate.command(agent, target, tick);
      if (this.dockLastStand.active(agent)) return this.dockLastStand.command(agent, target, tick);
      if (this.dockReload.active(agent)) return this.dockReload.command(agent, target, tick);
      if (state.scene === 'm1_room303' && (state.openingHotel?.phase === 'failed' || agent.status !== 'alive')) return this.openingHotel.retry(agent, tick);
      if (state.scene === 'm1_roofs' && state.openingRoof?.phase === 'failed') {
        const { attempts, pursuit } = state.openingRoof;
        state.openingRoof = { phase: 'running', lastTick: tick, attempts: attempts + 1, wideAlley: true, ...(pursuit ? { pursuit } : {}) };
        state.step = 0; state.checkpoint = filmEntry(this.scene); delete state.started;
        this.place(agent, this.scene, state.checkpoint);
        const brown = this.world.agents.get('agent_brown');
        if (brown && !brown.controller) {
          this.place(brown, this.scene, filmPosition(this.scene.set, 0, 43));
          brown.rotation = Math.PI; brown.currentAction = null;
        }
        this.openingHotel.roofPursuers(0, tick, true);
        return state.lastText = '回到屋顶入口。Brown 正从身后赶来。朝对岸按住 Shift，临近楼沿按空格。';
      }
      if (state.scene === 'm1_phone_escape' && state.openingPhone?.phase === 'failed') {
        const { attempts, curbside } = state.openingPhone;
        state.openingPhone = { phase: 'running', remaining: OPENING_ESCAPE.phoneSeconds, lastTick: tick, attempts: attempts + 1,
          ...(curbside ? { curbside: true } : {}) };
        state.step = 0; state.checkpoint = filmEntry(this.scene); delete state.started;
        this.place(agent, this.scene, state.checkpoint);
        this.restoreWellsSpace();
        return state.lastText = '线路重新响起，卡车正在掉头。Shift 奔跑，到电话亭后立即按 G 接起。';
      }
      if (state.scene === 'm3_hel_bargain' && state.helBargain?.phase === 'failed') {
        state.helBargain = { phase: 'ready', elapsed: 0, lastTick: tick, attempts: state.helBargain.attempts + 1, disarm: state.helBargain.disarm };
        state.step = 3;
        if (agent.status === 'dead') { agent.status = 'alive'; agent.health = agent.maxHealth; }
        agent.position = filmStepPosition(this.scene!, this.scene!.steps[3]); agent.rotation = Math.PI;
        agent.velocity = { x: 0, y: 0, z: 0 }; agent.currentAction = null;
        state.checkpoint = { ...agent.position };
        state.lastText = '回到舞池包围圈。之前的拒绝仍保留；按 G 再次突围。'; return state.lastText;
      }
      if (state.scene === 'm2_stop_sentinels' && state.tunnel?.phase === 'failed') {
        state.tunnel = { phase: 'sensing', remaining: RELOADED_FINALE.sentinelSeconds, focus: 0, lastTick: tick, attempts: state.tunnel.attempts + 1, age: 0, elapsed: 0, pursuit: 71 };
        agent.position = filmStepPosition(this.scene!, this.scene!.steps[1]); state.checkpoint = { ...agent.position };
        agent.rotation = 0; agent.velocity = { x: 0, y: 0, z: 0 };
        state.lastText = '回到隧道窄口。面朝哨兵，按住 G 聚焦；现实中的能力会使 Neo 昏迷。'; return state.lastText;
      }
      if (state.scene === 'm2_architect' && state.architect?.phase === 'failed') {
        state.architect.phase = 'decision'; state.architect.remaining = ARCHITECT_DOOR_SECONDS;
        state.architect.lastTick = tick; state.architect.attempts++;
        if (agent.status !== 'alive') { agent.status = 'alive'; agent.health = agent.maxHealth; }
        agent.position = { ...state.checkpoint }; agent.velocity = { x: 0, y: 0, z: 0 };
        delete state.started;
        state.lastText = '抉择窗口已重置。屏幕、两扇门与之前的反思仍然保留；赶往左门救 Trinity。';
        return '已从建筑师房间的抉择检查点重试。';
      }
      if (state.scene === 'm2_burly') return this.retryBurly(agent, tick);
      if (state.scene === 'm3_hel_entry' && state.step === 1) {
        this.clearThreats(); this.coatcheck.reset(); delete state.fighting;
        agent.status = 'alive'; agent.health = agent.maxHealth; agent.activeEffects = [];
        agent.position = filmStepPosition(this.scene!, this.scene!.steps[1]); agent.rotation = Math.PI;
        agent.velocity = { x: 0, y: 0, z: 0 }; agent.currentAction = null; state.checkpoint = { ...agent.position };
        return state.lastText = '已回到衣帽间门口。五名守卫和弹药恢复，走近后按 G 再次突围。';
      }
      if (state.scene === 'm2_chateau' && state.step === 0) return this.retryChateau(agent, tick);
      if (state.scene === 'm2_mountain' && state.step === 2 && state.mountain) return this.retryMountain(agent);
      if (state.scene === 'm2_persephone' && state.persephone?.phase === 'enacting') {
        agent.status = 'alive'; agent.health = agent.maxHealth; agent.activeEffects = [];
        this.persephoneFrame(agent, 0, tick); return '已接回盥洗室，条件与动作进度均已保留。';
      }
      if (state.scene === 'm2_library' && state.keymaker) {
        delete state.visiting; delete state.returnPosition; delete state.started;
        agent.status = 'alive'; agent.health = agent.maxHealth; agent.activeEffects = [];
        agent.position = { ...state.checkpoint }; agent.velocity = { x:0,y:0,z:0 }; agent.currentAction = null;
        this.sealKeymakerDoor(); return state.lastText = '已接回书房检查点；暗门、钥匙匠的位置与伤势、看守的结果均保留。';
      }
      if (state.theOne && ['m1_death', 'm1_return', 'm1_final_call'].includes(state.scene)) return this.retryTheOne(agent, tick);
      if (state.government && ['m1_smith_question', 'm1_bullet_dodge'].includes(state.scene)) return this.retryGovernment(agent, tick);
      if (state.airRescue && ['m1_helicopter', 'm1_rooftop_rescue'].includes(state.scene)) return this.retryAirRescue(agent, tick);
      if (state.matrixEscape && ['m1_subway', 'm1_city_chase'].includes(state.scene)) return this.retryMatrixEscape(agent, tick);
      if (state.scene === 'm1_sentinels' && state.sentinel) {
        if (state.sentinel.phase === 'failed') return this.sentinelAct(agent, target, tick);
        agent.status = 'alive'; agent.health = agent.maxHealth; agent.activeEffects = [];
        this.sentinelFrame(agent, { movement: 0, sprint: false, jump: false }, 0, tick);
        return '已接回静默航行，保留断电、扫描、噪声与船员位置。';
      }
      if (interludeKind(state.scene) && state.interlude) {
        delete state.visiting; delete state.returnPosition;
        agent.status = 'alive'; agent.health = agent.maxHealth; agent.activeEffects = [];
        agent.position = { ...state.checkpoint }; agent.velocity = { x: 0, y: 0, z: 0 };
        this.interludeFrame(agent, 0, tick);
        return '已接回当前片段，保留人物位置、动作、对话与选择进度。';
      }
      if (state.scene === 'm1_spoon' && state.oracle?.spoonLesson) {
        delete state.visiting; delete state.returnPosition;
        agent.status = 'alive'; agent.health = agent.maxHealth; agent.activeEffects = [];
        agent.position = { ...state.checkpoint }; agent.velocity = { x: 0, y: 0, z: 0 };
        this.oracleFrame(agent, false, 0, tick); return '已接回先知公寓，保留入口迎接、坐姿、示范、递勺与专注进度。';
      }
      if (state.scene === 'm1_oracle' && state.oracle?.consultation) {
        delete state.visiting; delete state.returnPosition;
        agent.status = 'alive'; agent.health = agent.maxHealth; agent.activeEffects = [];
        agent.position = { ...state.checkpoint }; agent.velocity = { x: 0, y: 0, z: 0 };
        this.oracleFrame(agent, false, 0, tick);
        return '已接回先知会面，保留花瓶、检查、饼干、回答与送别进度。';
      }
      if (state.betrayal && ['m1_bathroom', 'm1_unplugged'].includes(state.scene)) {
        delete state.visiting; delete state.returnPosition; this.clearThreats(); this.clearBetrayalActions();
        agent.status = 'alive'; agent.health = agent.maxHealth; agent.activeEffects = [];
        agent.position = { ...state.checkpoint }; agent.velocity = { x: 0, y: 0, z: 0 };
        if (state.betrayal.phase === 'failed' || state.betrayal.phase === 'defending') {
          state.betrayal = { kind: state.scene === 'm1_bathroom' ? 'bathroom' : 'unplugged', phase: 'ready', elapsed: 0,
            attempt: state.betrayal.attempt + 1, repels: 0, rescued: 0, sixth: state.betrayal.sixth, fight: state.betrayal.fight ? newBathroomFight() : undefined };
          delete state.fighting;
        }
        this.betrayalFrame(agent, 0, tick);
        if (state.betrayal.fight) return '已从六楼地面压制重试，保留 Mouse 的死亡；G 接续掩护后按住 Z 稳住抓握。';
        return state.scene === 'm1_bathroom' ? '已从浴室门线重试；撤离目标仍在，重新按 G 开始掩护。' : '已从备用控制台重试；拔线结果尚未结算，重新按 G 等待反击窗口。';
      }
      if (state.rescue && ['m1_rescue_decision', 'm1_guns'].includes(state.scene)) {
        delete state.visiting; delete state.returnPosition;
        agent.status = 'alive'; agent.health = agent.maxHealth; agent.activeEffects = [];
        agent.position = { ...state.checkpoint }; agent.velocity = { x: 0, y: 0, z: 0 };
        this.rescueFrame(agent, 0, tick);
        return '已接回营救准备，保留方案核对、武器架和装备选择进度。';
      }
      if (state.scene === 'm1_morning' && state.morning) {
        delete state.visiting; delete state.returnPosition;
        agent.status = 'alive'; agent.health = agent.maxHealth; agent.activeEffects = [];
        this.place(agent, this.scene, { ...state.checkpoint }); this.morningFrame(agent, 0, tick);
        return '已接回 101，保留休息、闹钟与通勤进度；日期和费用不会重复结算。';
      }
      if (state.scene === 'm1_club' && state.club) {
        delete state.visiting; delete state.returnPosition;
        agent.status = 'alive'; agent.health = agent.maxHealth; agent.activeEffects = [];
        this.place(agent, this.scene, { ...state.checkpoint }); this.clubFrame(agent, 0, tick);
        return '已接回夜店，保留交谈、人物位置和已经作出的回应。';
      }
      if (state.scene === 'm1_wake_up' && state.contact) {
        delete state.visiting; delete state.returnPosition;
        agent.status = 'alive'; agent.health = agent.maxHealth; agent.activeEffects = [];
        this.place(agent, this.scene, { ...state.checkpoint }); this.apartmentFrame(agent, 0, tick);
        return '已回到公寓当前目标，保留屏幕、房门、磁盘和交易进度。';
      }
      if (state.scene === 'm1_wake_again' && state.wakeCall) {
        delete state.visiting; delete state.returnPosition;
        agent.status = 'alive'; agent.health = agent.maxHealth; agent.activeEffects = [];
        this.place(agent, this.scene, { ...state.checkpoint }); this.wakeCallFrame(agent, 0, tick);
        return '已接回公寓来电，保留惊醒、听筒和对话进度。';
      }
      if (state.scene === 'm1_commute') {
        delete state.visiting; delete state.returnPosition; agent.status = 'alive'; agent.health = agent.maxHealth;
        agent.position = { ...state.checkpoint }; agent.velocity = { x: 0, y: 0, z: 0 }; agent.currentAction = null;
        return '已接回通勤途中，保留电梯位置与进度。';
      }
      if (state.scene === 'm1_boss' && state.workday) {
        agent.status = 'alive'; agent.health = agent.maxHealth; agent.activeEffects = [];
        agent.position = { ...state.checkpoint }; this.workdayFrame(agent, 0, tick); this.phoneFrame(agent, 0, tick);
        return '已接回办公室，保留交谈、签收与来电进度。';
      }
      if (state.hotel && !state.hotel.entered) {
        agent.status = 'alive'; agent.health = agent.maxHealth; agent.activeEffects = [];
        agent.position = { ...state.checkpoint }; agent.velocity = { x: 0, y: 0, z: 0 }; agent.currentAction = null;
        this.hotelFrame(agent, 0, tick); return '已回到旅馆途中保存的位置，Trinity 与房门进度保留。';
      }
      if (lafayetteWelcomeLocked(state)) {
        agent.status = 'alive'; agent.health = agent.maxHealth; agent.activeEffects = [];
        this.welcomeFrame(agent, 0, tick); return '已接回 1313 房内的迎接，人物位置、握手与离场进度保留。';
      }
      if (meetingLocked(state)) {
        agent.status = 'alive'; agent.health = agent.maxHealth; agent.activeEffects = [];
        this.meetingFrame(agent, false, 0, tick); return '已接回车内检查，保留座位、车门与抽取进度。';
      }
      if (interrogationLocked(state)) {
        agent.status = 'alive'; agent.health = agent.maxHealth; agent.activeEffects = [];
        this.interrogationFrame(agent, 0, tick); return '已经接回审讯，保留档案、身体状态与演出进度。';
      }
      if (pillLocked(state)) {
        agent.status = 'alive'; agent.health = agent.maxHealth; agent.activeEffects = [];
        this.pillFrame(agent, 0, tick); return '已经接回递药演出，保留原来的选择与动作进度。';
      }
      if (truthScene(state.scene) && state.truthRecovery) {
        delete state.visiting; delete state.returnPosition;
        agent.status = 'alive'; agent.health = agent.maxHealth; agent.activeEffects = [];
        this.truthFrame(agent, 0, tick); return '已接回退出与休息过程，保留人物、接口与回答进度。';
      }
      if (state.awakening && ['emerge', 'breather', 'recovery', 'cabin', 'core', 'construct', 'desert'].includes(state.awakening.kind)) {
        agent.status = 'alive'; agent.health = agent.maxHealth; agent.activeEffects = [];
        this.awakeningFrame(agent, 0, tick);
        return state.scene === 'm1_cabin' ? '已接回船舱与核心连接，保留当前动作和路线进度。'
          : state.awakening.kind === 'emerge' ? '已接回舱膜挣脱动作，保留裂口、双手和身体的当前进度。'
            : state.awakening.kind === 'breather' ? '已接回口部呼吸管动作，保留双手和管线的当前进度。'
            : state.awakening.kind === 'recovery' ? '已经接回医疗舱恢复，保留针疗和休息进度。' : '已经接回真相揭示，保留电视、讲解与身体动作进度。';
      }
      if (state.training && (trainingLocked(state) || state.downloadSetup)) {
        agent.status = 'alive'; agent.health = agent.maxHealth; agent.activeEffects = [];
        this.trainingFrame(agent, 0, tick);
        return '已经接回训练程序，保留人物位置与演出进度。';
      }
      if (this.custody.active(agent)) {
        if (agent.status !== 'alive') { agent.status = 'alive'; agent.health = agent.maxHealth; agent.activeEffects = []; }
        this.custody.frame(agent, 0, tick); return '已接回办公室拘捕与押送，保留人物位置和当前进度。';
      }
      this.clearThreats();
      if (state.scene === 'm2_freeway' && this.step?.kind === 'drive') state.checkpoint = filmStepPosition(this.scene!, this.step);
      delete state.ride;
      delete state.garage;
      delete state.hammer;
      delete state.logos;
      delete state.apu;
      if (state.scene === 'm2_trucks') {
        if (state.trucks?.phase === 'rescue' && agent.status === 'alive') {
          this.truckFrame(agent, 0, tick); return '已接回空中接应，保留三人的位置和动作进度。';
        }
        if (state.trucks?.starts) {
          const root = state.trucks.starts.morpheus;
          state.checkpoint = { ...filmPosition(this.scene.set, root.x, root.z), y: FILM_SETS[this.scene.set].center.y + TRUCKS.roof.height };
        }
        for (const id of ['neo', 'keymaker']) {
          const passenger = this.world.agents.get(id);
          if (passenger && !passenger.controller && !this.unavailable(id)) { passenger.status = 'alive'; passenger.health = passenger.maxHealth; }
        }
        state.trucks = { phase: state.step === 0 ? 'duel' : 'collision', elapsed: 0, lastTick: tick, attempt: (state.trucks?.attempt ?? 0) + 1 };
      }
      if (state.scene === 'm1_spoon' && state.step === 0 && state.oracle) delete state.oracle.spoon;
      if (state.scene === 'm1_oracle' && state.step === 0 && state.oracle) delete state.oracle.vase;
      if (state.scene === 'm1_dejavu' && state.step === 0) { delete state.ambush; this.sandbox().structures = this.sandbox().structures.filter(s => s.film?.scene !== 'm1_dejavu'); }
      if (state.scene === 'm1_boss' && state.step === 1) delete state.phone;
      if (state.awakening) state.awakening = state.scene === 'm1_pod' && state.step > 0 ? { kind: 'disconnect', elapsed: 9 } : undefined;
      if (state.office) { delete state.office.climbed; delete state.office.crossing; delete state.office.retreat; }
      if (state.scene === 'm1_lobby') this.lobby.reset();
      if (state.scene === 'm1_dojo' && state.step === 0) state.dojo = { dodged: false, combo: 0, hits: 0 };
      if (state.scene === 'm1_office_escape' && state.office?.outcome !== 'captured') {
        this.office.start(tick);
        if (state.step >= 3) state.office!.window = OFFICE_WINDOW.seconds;
      }
      delete state.visiting; delete state.returnPosition;
      agent.status = 'alive'; agent.health = agent.maxHealth; agent.activeEffects = [];
      agent.position = { ...state.checkpoint }; agent.isInMatrix = FILM_SETS[this.scene.set].world === 'matrix';
      agent.currentLocation = this.scene.set; agent.velocity = { x: 0, y: 0, z: 0 };
      agent.currentAction = null;
      delete state.started; delete state.fighting;
      this.stageCast();
      state.lastText = '已恢复当前目标的检查点；完成过的目标保留。';
      return state.lastText;
    }
    if (this.custody.active(agent)) {
      this.custody.frame(agent, 0, tick);
      const custody = state.office!.custody!;
      if (custody.paused) return state.lastText;
      if (custody.phase === 'ready' && (target === 'act' || target === 'next')) { this.custody.board(agent, tick); return state.lastText; }
      if (custody.phase === 'outside' && (target === 'act' || target === 'next')) { this.custody.startStreet(agent, tick); return state.lastText; }
      if (custody.phase === 'street' && custody.street?.phase === 'ready' && (target === 'act' || target === 'next')) { this.custody.enterStreet(agent, tick); return state.lastText; }
      if (custody.phase === 'street' && custody.street?.phase === 'done' && (target === 'act' || target === 'next')) { this.custody.departStreet(agent, tick); return state.lastText; }
      if (custody.phase !== 'street' || custody.street?.phase !== 'departed') return state.lastText;
      if (target === 'act') target = 'next';
    }
    if (state.visiting) return '回访期间不推进主线。J 返回当前剧情。';
    if (state.finished) return '三部曲已完成。可回访场景，或在手记中开始下一轮生活。';
    if (state.scene === 'm3_dock_battle' && state.dockGunnery?.phase === 'failed') return '哨兵突破了 APU 防线。按 J 从炮位检查点重试。';
    if (state.scene === 'm3_temple_defense' && state.templeSeal?.phase === 'failed') return '下一波哨兵已抵达神庙。按 J 从入口检查点重试。';
    if (state.scene === 'm1_bridge' && state.bridgeTail?.phase === 'failed') return '尾随特工已拦住你。J 打开手记，从桥下入口重试。';
    if (state.hotel && !state.hotel.entered) {
      const door = filmPosition('film_lafayette', 24, 0);
      if (target === 'act' && distance(agent.position, door) < 4 && state.hotel.progress >= HOTEL_DOOR_PROGRESS - .01) {
        if (state.hotel.knock === undefined && state.hotel.door === undefined) {
          const center = FILM_SETS.film_lafayette.center;
          state.hotel.knock = 0; state.hotel.knockFrom = { x: agent.position.x - center.x, z: agent.position.z - center.z, yaw: agent.rotation };
        }
        this.hotelFrame(agent, 0, tick); return state.lastText;
      }
      return state.lastText;
    }
    if (lafayetteWelcomeLocked(state)) {
      this.welcomeFrame(agent, 0, tick);
      const welcome = state.hotel!.welcome!;
      if (welcome.phase === 'ready' && target === 'act') {
        welcome.phase = 'handshake'; welcome.elapsed = 0;
        this.welcomeFrame(agent, 0, tick);
      }
      return state.lastText;
    }
    if (windowCrossing(state)) return officeRetreat(state) ? state.lastText : '正在跨过窗沿。撑稳身体再落到窄台，暂停或断线会保留当前姿势。';
    if (meetingLocked(state)) {
      if (MEETING_CAST.some(id => this.world.agents.get(id)?.controller)) return '一位接头者正在由另一位玩家控制，检查进度已经保留。';
      this.meetingFrame(agent, false, 0, tick);
      const encounter = state.meeting!;
      if (encounter.phase === 'choice' && target === 'meeting:stay') { this.acceptMeeting(agent, tick); return state.lastText; }
      if (encounter.phase === 'choice' && target === 'meeting:leave') {
        encounter.phase = 'hesitating'; encounter.elapsed = 0;
        this.meetingFrame(agent, false, 0, tick); return state.lastText;
      }
      if (encounter.phase === 'hesitating' && (target === 'meeting:stay' || target === 'meeting:depart')) {
        if (encounter.elapsed < MEETING_TIMING.hesitating) return state.lastText;
        encounter.phase = target === 'meeting:stay' ? 'reconsidering' : 'leaving'; encounter.elapsed = 0;
        this.meetingFrame(agent, false, 0, tick); return state.lastText;
      }
      if (encounter.phase === 'ready' && target === 'act') { encounter.phase = 'scanning'; encounter.elapsed = 0; this.meetingFrame(agent, false, 0, tick); return state.lastText; }
      if (encounter.phase === 'done' && state.step >= 2 && (target === 'act' || target === 'next')) {
        encounter.phase = 'driving'; encounter.elapsed = 0; this.meetingFrame(agent, false, 0, tick); return state.lastText;
      }
      if (encounter.phase === 'parked' && target === 'act') { encounter.phase = 'exiting'; encounter.elapsed = 0; this.meetingFrame(agent, false, 0, tick); return state.lastText; }
      if (encounter.phase !== 'done') return state.lastText;
    }
    if (state.scene === 'm1_spoon' && oracleArrivalPending(state.oracle?.arrival)) return this.oracleArrivalAct(agent, target, tick);
    if (state.scene === 'm1_oracle' && state.step >= 2 && state.oracle?.consultation?.phase === 'done' && state.oracle.departure?.phase !== 'done') return this.oracleDepartureAct(agent, target, tick);
    this.dockLastStand.stage(tick);
    if (target === 'next') {
      if (this.step) return '先完成当前场景中的目标。';
      if (state.scene === 'm2_library' && !this.keymakerAvailable()) return '钥匙匠目前无法同行；营救进度保留，等待他回到队伍。';
      if (state.scene === 'm1_phone_escape' && state.openingPhone?.phase === 'connected') return '信号已经断开。卡车撞过电话亭后再继续 Neo 的故事。';
      if (state.scene === 'm1_phone_escape' && state.openingPhone?.phase === 'done' && !wellsAftermathReady(state.openingPhone))
        return '等特工检查电话亭并交谈完，再继续 Neo 的故事。';
      if (state.scene === 'm2_seraph' && !this.near(agent, this.scene.steps.at(-1)!)) return '走近茶馆后门，再跟 Seraph 穿过那把钥匙打开的门。';
      if (state.scene === 'm2_backdoors' && !this.near(agent, this.scene.steps.at(-1)!)) return '走到白色走廊尽头的庭院门，再按 G 通过。';
      if (state.scene === 'm2_bench') {
        const oracle = this.world.agents.get('oracle');
        if (oracle?.currentLocation === this.scene.set && !oracle.controller && oracle.targetPosition) return '先知正在离开庭院，等她走远后再继续。';
      }
      if (state.scene === 'm1_office_escape' && state.office?.outcome !== 'captured' && !this.near(agent, this.scene.steps[2])) return '先回到已打开的窗口旁，再按 G 前往窄台。';
      if (state.scene === 'm1_office_escape' && state.office?.outcome !== 'captured') {
        state.office ??= { alert: 0, suspicion: [], waypoints: [], lastTick: tick, guide: '' };
        state.office.window = OFFICE_WINDOW.seconds; state.office.crossing = 0;
        this.crossingFrame(agent, 0, tick); return state.lastText;
      }
      const index = FILM_SCENES.findIndex(s => s.id === state.scene);
      const branch = state.scene === 'm1_bathroom' && !state.betrayal?.sixth ? 'm1_unplugged' : state.scene === 'm1_dejavu' && !state.ambushEscape ? 'm1_bathroom' : state.scene === 'm1_office_escape' && state.office?.outcome === 'captured' ? 'm1_interrogation'
        : state.scene === 'm1_ledge' && state.office?.outcome === 'escaped' ? 'm1_wake_again'
          : state.scene === 'm3_logos_plan' && !state.completed.includes('m3_oracle_absorbed') ? 'm3_oracle_absorbed'
            : state.scene === 'm3_oracle_absorbed' && state.completed.includes('m3_bane_questions') ? state.completed.includes('m3_logos_plan') ? 'm3_zion_prepare' : 'm3_logos_plan' : undefined;
      const next = branch ? FILM_SCENE_BY_ID[branch] : FILM_SCENES[index + 1];
      if (branch) {
        const skipped = FILM_SCENES.slice(index + 1, FILM_SCENES.indexOf(next!)).map(s => s.id).filter(id => !state.completed.includes(id));
        state.skipped = [...new Set([...(state.skipped ?? []), ...skipped])];
      }
      if (!next) { state.finished = true; life.ending = 'peace'; this.sandbox().ending = 'peace'; return '三部曲通关。停战与本轮反思已经保存。'; }
      if (next.id === 'm3_bane' && [next.actor, ...next.cast].some(id => {
        const member = this.world.agents.get(id); return !member || member.status !== 'alive' || member.health <= 0 || id !== agent.id && member.controller;
      })) return 'Logos 上的参与者暂不可用。调查、人物伤势与物品保留，等待他们能够参与。';
      if (next.id === 'm3_zion_prepare' && [next.actor, ...next.cast].some(id => {
        const member = this.world.agents.get(id); return !member || member.status !== 'alive' || member.health <= 0 || id !== agent.id && member.controller;
      })) return '议会参与者暂不可用。分航决定、人物伤势与物品保留，等待他们能够参与。';
      if (['m3_dock_evacuation', 'm3_shaft_seal'].includes(next.id) && this.world.agents.get(next.actor)?.status !== 'alive') return '下一段角色的信号无法接入，撤离进度已保留。先重建他的信号，再继续。';
      if (next.id === 'm3_shaft_seal' && state.dockEvacuation?.phase !== 'clear') return '最后一班升降梯尚未清空，不能封井。';
      if (next.id === 'm3_dock_briefing' && this.world.agents.get(next.actor)?.status !== 'alive') return 'Niobe 的信号无法接入，已保留船坞进度。先重建她的信号，再继续简报。';
      const handoff = state.scene === 'm2_freeway' && next.id === 'm2_trucks' && state.freewayHandoff?.phase === 'done' ? state.freewayHandoff : undefined;
      const roadCenter = FILM_SETS.film_freeway_101.center;
      const roadRoot = (id: string) => { const member = this.world.agents.get(id)!; return { x: member.position.x - roadCenter.x - handoff!.truck.x,
        y: member.position.y - roadCenter.y, z: member.position.z - roadCenter.z - handoff!.truck.z, yaw: member.rotation }; };
      if (handoff && ['morpheus', 'keymaker', 'agent_johnson'].some(id => { const member = this.world.agents.get(id); return !member || member.status !== 'alive' || member.controller; }))
        return '车顶接应同伴的信号暂不可用；保留当前卡车、位置和伤势。';
      if (['m3_hel_bargain', 'm3_mobil_release', 'm3_oracle_last', 'm3_oracle_absorbed'].includes(next.id) && [next.actor, ...next.cast].some(id => {
        const member = this.world.agents.get(id);
        return !member || member.status !== 'alive' || member.health <= 0 || id !== agent.id && member.controller;
      })) return next.id === 'm3_oracle_last' ? '先知会面的参与者暂不可用；保留当前伤势和进度，等待他们能够参与。' : '交涉中的人物暂不可用；保留当前队伍、伤势和进度，等待他们能够参与。';
      if (state.scene === 'm3_mobil_release' && MOBIL_RESCUERS.some(({ id, source }) => {
        const member = this.world.agents.get(id);
        return member?.currentLocation === source && member.isInMatrix && member.controller;
      })) return '营救同伴正由另一位玩家控制。离站进度保留，等他们完成当前行动。';
      if (next.id === 'm3_hel_bargain' && ['morpheus', 'seraph'].some(id => {
        const member = this.world.agents.get(id)!;
        return member.currentLocation !== next.set || Math.hypot(member.position.x - agent.position.x, member.position.z - agent.position.z) > 8;
      })) return '先在高台前等 Morpheus 和 Seraph 跟上，再一起与 Merovingian 交涉。';
      const road = handoff ? newTruckRoad(handoff.truck, roadRoot('morpheus'), roadRoot('keymaker'), this.world.agents.get('morpheus')!.health) : undefined;
      if (!this.changeActor(agent, next.actor, tick)) return '下一段的角色正在由另一位玩家控制，进度已保留。';
      if (state.scene === 'm2_bane_copy') {
        if (agent.isInMatrix) this.returnFromBaneLoft(agent);
        life.choices.bane_returned = 'yes';
      }
      if (state.scene === 'm1_wake_up' && next.id === 'm1_club') {
        this.elapse(this.world.timeOfDay >= 6000 && this.world.timeOfDay < 20500 ? (20500 - this.world.timeOfDay) * .06 : 20, tick);
      } else if (state.scene === 'm1_club' && next.id === 'm1_morning') this.elapse(20, tick);
      else if (next.id === 'm1_wake_again' && this.world.timeOfDay >= 6000 && this.world.timeOfDay < 20500) this.elapse((20500 - this.world.timeOfDay) * .06, tick);
      const sameRoom = state.scene === 'm1_morning' && next.id === 'm1_commute' || state.scene === 'm1_commute' && next.id === 'm1_boss' || state.scene === 'm1_pills' && next.id === 'm1_mirror' || state.scene === 'm2_merovingian' && next.id === 'm2_persephone'
        || state.scene === 'm1_dejavu' && next.id === 'm1_wetwall' || state.scene === 'm1_wetwall' && next.id === 'm1_wall_exposed'
        || state.scene === 'm1_spoon' && next.id === 'm1_oracle' || state.scene === 'm1_death' && next.id === 'm1_return'
        || state.scene === 'm2_bench' && next.id === 'm2_burly'
        || state.scene === 'm3_mobil' && next.id === 'm3_family' || state.scene === 'm3_family' && next.id === 'm3_trainman'
        || state.scene === 'm3_rain' && next.id === 'm3_surrender'
        || state.scene === 'm3_dock_battle' && next.id === 'm3_gate'
        || state.scene === 'm3_hel_entry' && next.id === 'm3_hel_bargain';
      const position = road ? { ...this.world.agents.get('morpheus')!.position } : state.scene === 'm1_bathroom' && next.id === 'm1_basement' ? { ...this.world.agents.get('neo')!.position } : state.scene === 'm1_wall_exposed' && next.id === 'm1_bathroom' ? { ...this.world.agents.get('morpheus')!.position } : sameRoom || state.scene === 'm1_boss' && next.id === 'm1_office_escape' ? { ...agent.position } : undefined;
      const facing = agent.rotation;
      const helCompanions = state.scene === 'm3_hel_entry' && next.id === 'm3_hel_bargain'
        ? ['morpheus', 'seraph'].map(id => this.world.agents.get(id)!).filter(member => member.status === 'alive' && !member.controller
          && member.currentLocation === next.set).map(member => ({ member, position: { ...member.position }, yaw: member.rotation })) : [];
      state.scene = next.id; state.actor = next.actor; state.step = 0; state.lastText = next.context;
      this.enter(road ? { ...next, set: 'film_freeway_101' } : next, tick, position, road);
      if (sameRoom) agent.rotation = facing;
      for (const saved of helCompanions) { saved.member.position = saved.position; saved.member.rotation = saved.yaw; }
      if (helCompanions.length) this.helBargainFrame(agent, tick);
      return `${next.title} · ${FILM_SETS[next.set].name}。`;
    }
    const step = this.step;
    if (!step) return '本场景已完成。G 或 J 继续下一段。';
    if (state.scene === 'm3_dock_reunion' && !state.visiting) {
      this.dockReunionFrame(agent, 0, tick);
      const reunion = state.dockReunion!;
      if (target !== 'act') return state.lastText;
      if (reunion.phase === 'ready') {
        if (reunion.departure !== undefined && DOCK_REUNION.crew.some(id => {
          const member = this.world.agents.get(id)!; return member.status === 'alive' && member.controller;
        })) return state.lastText;
        reunion.phase = reunion.departure === undefined ? 'exiting' : 'disembarking'; reunion.elapsed = 0;
      }
      else if (reunion.phase === 'walking' && state.step === 2) {
        if (this.world.agents.get('zee')?.controller || this.world.agents.get('zee')?.status !== 'alive') return '等待 Zee 结束其他玩家的控制后再重逢，进度已经保留。';
        if (distance(agent.position, filmStepPosition(this.scene, step, state)) > 2.2) return '先走近呼唤你的 Zee，再按 G 回应。';
        const center = FILM_SETS[this.scene.set].center;
        reunion.approach = { x: agent.position.x - center.x, z: agent.position.z - center.z, yaw: agent.rotation };
        reunion.phase = 'approaching'; reunion.elapsed = 0;
      } else if (reunion.phase === 'promise') {
        if (this.world.agents.get('zee')?.controller || this.world.agents.get('zee')?.status !== 'alive') return state.lastText;
        reunion.phase = 'charm'; reunion.elapsed = 0;
      }
      this.dockReunionFrame(agent, 0, tick); return state.lastText;
    }
    if (state.scene === 'm3_emp' && state.step === 0 && !state.emp) {
      if (target !== 'act' || distance(agent.position, filmStepPosition(this.scene, step)) > 1.25) return '走到操作椅左侧的金色标记旁，再按 G 落座。';
      const center = FILM_SETS[this.scene.set].center;
      state.empOperator = { phase: 'seating', elapsed: 0, approach: { x: agent.position.x - center.x, z: agent.position.z - center.z } };
      delete state.started; this.empFrame(agent, 0, tick); return state.lastText;
    }
    if (this.basement.active(agent)) return this.basement.command(agent, target, tick);
    if (this.sixth.active(agent)) return this.sixth.command(agent, target, tick);
    if (this.wetwall.active(agent)) return this.wetwall.command(agent, target, tick);
    if (truthScene(state.scene) && state.truthRecovery && state.truthRecovery.phase !== 'question') {
      const truth = state.truthRecovery;
      const required = state.scene === 'm1_truth_exit' ? ['morpheus', 'trinity', 'dozer'] : truthRest(truth) ? ['morpheus'] : ['morpheus', 'trinity', 'dozer'];
      const occupied = required.find(id => this.world.agents.get(id)?.controller);
      if (occupied) return `${this.world.agents.get(occupied)?.name ?? occupied} 正由另一位玩家控制，进度已保留。`;
      if (truth.phase === 'ready' && target === 'act') { truth.phase = 'exit'; truth.elapsed = 0; this.truthFrame(agent, 0, tick); }
      return state.lastText;
    }
    if (state.scene === 'm1_construct' && state.constructArrival) {
      const arrival = state.constructArrival;
      if (target !== 'act') return constructArrivalText(arrival);
      if (this.world.agents.get('morpheus')?.controller) return 'Morpheus 正由另一位玩家控制，等待对方结束后再继续。';
      if (arrival.phase === 'ready') { arrival.phase = 'image'; this.awakeningFrame(agent, 0, tick); return state.lastText; }
      if (arrival.phase === 'image') return state.lastText;
      if (!this.near(agent, step)) return '先走到右侧皮椅的外侧椅背旁，再按 G 触摸。';
      if (arrival.elapsed < CONSTRUCT.guideSeconds) return '等 Morpheus 绕过皮椅坐稳，再开始这段谈话。';
      const center = FILM_SETS.film_white_construct.center;
      state.awakening = { kind: 'construct', elapsed: 0, started: true,
        approach: { x: agent.position.x - center.x, z: agent.position.z - center.z } };
      delete state.constructArrival;
      this.awakeningFrame(agent, 0, tick); return state.lastText;
    }
    if (state.scene === 'm1_room303') {
      this.openingHotel.ensure(tick);
      if (state.step === 0 && openingHotelTraceTime(state.openingHotel) !== undefined) return state.lastText;
      if (state.openingHotel?.phase === 'failed') return '警员已经封住 303。J 打开手记，从破门检查点重试。';
      if (state.step === 1 && target === 'act' && state.openingHotel?.phase === 'combat') return this.openingHotel.disarm(agent);
      if (state.openingHotel?.phase === 'answering') return state.lastText;
      if (state.step === 2 && target === 'act') return this.near(agent, step) ? this.openingHotel.answer(agent, tick) : '走到电话桌前的标记旁，再按 G。';
      if (state.openingHotel && ['breach', 'dive'].includes(state.openingHotel.phase)) return '演出进行中；进度会保存，等待下一步。';
    }
    if (state.scene === 'm1_roofs' && state.openingRoof?.phase === 'failed' || state.scene === 'm1_phone_escape' && state.openingPhone?.phase === 'failed')
      return '撤离失败。J 打开手记，从本场景入口重试。';
    if (state.scene === 'm3_farewell' && state.step === 1) {
      this.ensureFarewell();
      if (state.farewell!.phase !== 'ready') return state.lastText;
      if (target !== 'act') return '走近 Trinity，按 G 跪到她身边。';
      if (!this.near(agent, step)) return '先沿金色余光穿过残骸，走到 Trinity 身边。';
      if (this.world.agents.get('trinity')?.controller) return 'Trinity 正由另一位玩家控制，等待她空闲后再开始告别。';
      const center = FILM_SETS[this.scene.set].center;
      state.farewell = { phase: 'reaching', elapsed: 0, total: 0,
        approach: { x: agent.position.x - center.x, z: agent.position.z - center.z, yaw: agent.rotation } };
      state.checkpoint = { ...agent.position };
      state.lastText = 'Neo 跪进变形的驾驶舱，循着 Trinity 的声音伸出手。停留在这一刻，听她把话说完。';
      this.placeFarewell(agent, tick); return state.lastText;
    }
    if (state.scene === 'm3_deus' && state.step === 1) {
      this.ensureDeus(); const encounter = state.deus!;
      if (encounter.phase === 'failed') return '谈判尝试已经失败。J 打开手记，从平台重试。';
      if (encounter.phase !== 'ready') return state.lastText;
      if (target !== 'act') return '走到平台中央，按住 G 请求机器集体听你说话。';
      if (!this.near(agent, step)) return '先穿过发光通道，走到机器集体面前的平台。';
      if (this.world.agents.get('deus_ex_machina')?.controller) return '机器集体正由另一位玩家控制，等待它空闲后再谈判。';
      state.deus = { ...encounter, phase: 'swarm', elapsed: 0, total: 0, resolve: 0, consent: 0 };
      state.checkpoint = filmPosition(this.scene.set, DEUS_PACT.platform.x, DEUS_PACT.platform.z);
      state.lastText = '机器群从四面压近。继续按住 G 站稳并请求说话；松开太久会让谈判在开始前失败。';
      this.placeDeus(agent, tick); return state.lastText;
    }
    if (state.scene === 'm3_deus' && state.step === 2 && state.deus?.phase !== 'terms')
      return '先让机器集体听完 Smith 已失控的警告。';
    if (state.scene === 'm3_deus' && state.step === 3) {
      this.ensureDeus(); const encounter = state.deus!;
      if (encounter.phase !== 'pact') return state.lastText;
      if (target !== 'act') return '停战信号已经发出。走近连接座，按 G 进入。';
      if (!this.near(agent, step)) return '先走到平台中央的连接座前。';
      state.deus = { ...encounter, phase: 'seating', elapsed: 0, consent: 0 };
      state.checkpoint = { ...agent.position };
      state.lastText = '平台裂开，机械触须形成连接座。Neo 主动坐下，让机器接近身体上的旧插口。';
      this.placeDeus(agent, tick); return state.lastText;
    }
    if (state.scene === 'm3_rain' && state.step === 1) {
      this.ensureSmithFinale(); const encounter = state.smithFinale!;
      if (encounter.phase === 'failed') return '本轮交锋已失败。J 打开手记，从保存的战斗检查点重试。';
      if (encounter.phase === 'reply' || encounter.phase === 'charge_ready') {
        if (target !== 'act') return state.lastText;
        if (encounter.phase === 'charge_ready' && (life.choices.machine_pact !== 'peace' || life.choices.machine_connection !== 'active'))
          return '机器端的连接还没有建立；先完成与机器集体的交换。';
        if (this.world.agents.get('smith')?.controller) return 'Smith 正由另一位玩家控制；等待他空闲后再继续。';
        state.smithFinale = { ...encounter, phase: encounter.phase === 'reply' ? 'prediction' : 'charging', elapsed: 0 };
        state.lastText = smithFinaleDialogue(state.smithFinale) ?? 'Neo 主动迎向 Smith。两个人穿过雨幕，冲向大道中央。';
        this.placeSmithFinale(agent, tick); return state.lastText;
      }
      if (encounter.phase !== 'ready') return state.lastText;
      if (target !== 'act') return '走到大道中央，按 G 面对 Smith。';
      if (!this.near(agent, step)) return '先穿过两列复制体，走到大道中央。';
      if (life.choices.machine_pact !== 'peace' || life.choices.machine_connection !== 'active')
        return '机器端的连接还没有建立；先完成与机器集体的交换。';
      if (this.world.agents.get('smith')?.controller) return 'Smith 正由另一位玩家控制；等待他空闲后再开始终局。';
      state.smithFinale = { ...encounter, phase: 'ground_warning', elapsed: 0, focus: 0, hits: 0, lastStrike: -1, checkpoint: 'ground' };
      state.checkpoint = { ...agent.position };
      state.lastText = 'Smith 向前踏入积水，抬手出拳。看清起手；攻击窗口亮起时按 X 闪避。';
      this.placeSmithFinale(agent, tick); return state.lastText;
    }
    if (state.scene === 'm3_rain' && state.step === 2 && state.smithFinale?.phase !== 'choice')
      return state.smithFinale?.phase === 'failed' ? '本轮交锋已失败。J 打开手记重试。' : '先完成地面、高空和陨石坑中的最后交锋。';
    if (state.scene === 'm3_surrender' && state.step === 0) {
      this.ensureSmithFinale(); const encounter = state.smithFinale!;
      if (encounter.phase !== 'assault_ready') return state.lastText;
      if (target !== 'act') return '靠近 Smith，按 G 让最后的猛攻开始。';
      if (!this.near(agent, step)) return '先走到坑底中央，面对 Smith。';
      if (this.world.agents.get('smith')?.controller) return 'Smith 正由另一位玩家控制；等待他空闲后再继续。';
      const center = FILM_SETS[this.scene.set].center;
      state.smithFinale = { ...encounter, phase: 'pit_warning', elapsed: 0, focus: 0, checkpoint: 'pit', pitFight: true,
        pitApproach: { x: agent.position.x - center.x, z: agent.position.z - center.z, yaw: agent.rotation } };
      state.checkpoint = { ...agent.position };
      state.lastText = 'Smith 再次冲向 Neo。看清起手，用 X 错开攻击，站稳后用 F 亲自打出最后的重拳。';
      this.placeSmithFinale(agent, tick); return state.lastText;
    }
    if (state.scene === 'm3_surrender' && state.step === 1 && state.smithFinale?.phase !== 'vision')
      return '先让 Smith 的预见说完，再判断他真正害怕的东西。';
    if (state.scene === 'm3_surrender' && state.step === 2) {
      this.ensureSmithFinale(); const encounter = state.smithFinale!;
      if (encounter.phase !== 'understanding') return state.lastText;
      if (target !== 'act') return '靠近 Smith，按 G 主动停止抵抗。';
      if (!this.near(agent, step)) return '先靠近 Smith，让机器连接可以抵达感染核心。';
      if (life.choices.machine_pact !== 'peace' || life.choices.machine_connection !== 'active')
        return '没有机器停火协议与身体连接，停手不会完成这个计划。';
      state.smithFinale = { ...encounter, phase: 'surrender', elapsed: 0, focus: 0 };
      state.checkpoint = { ...agent.position };
      state.lastText = 'Neo 放下拳头，但同化还没有发生。按住 G，明确承担让 Smith 进入这具已连接身体的后果。';
      this.placeSmithFinale(agent, tick); return state.lastText;
    }
    if (state.scene === 'm3_ceasefire' && state.step === 1) {
      this.ensureEpilogue(); const encounter = state.epilogue!;
      if (encounter.phase !== 'ready') return state.lastText;
      if (target !== 'act') return '站在神庙入口，按 G 留下来确认哨兵撤离。';
      if (!this.near(agent, step)) return '先走到神庙入口，亲眼确认空中的动静。';
      encounter.phase = 'retreat'; encounter.elapsed = 0; encounter.total = 0; state.checkpoint = { ...agent.position };
      const center = FILM_SETS[this.scene!.set].center;
      encounter.witnessOrigin = { x: agent.position.x - center.x, z: agent.position.z - center.z };
      state.lastText = '攻击群在半空停住。不要转身；看着最后一批哨兵收起触须，离开锡安竖井。';
      this.placeEpilogue(agent, tick); return state.lastText;
    }
    if (state.scene === 'm3_ceasefire' && state.step === 2) {
      this.ensureEpilogue(); const encounter = state.epilogue!;
      if (encounter.phase !== 'message_ready') return state.lastText;
      if (target !== 'act') return '跑回居民中间，按 G 亲口宣布停战。';
      if (!this.near(agent, step)) return '亲自从入口跑回神庙深处的人群。';
      encounter.phase = 'announcement'; encounter.elapsed = 0; state.checkpoint = { ...agent.position };
      state.lastText = 'Kid 亲自跑到人群中央，喘着气喊出消息。战争结束了。';
      this.placeEpilogue(agent, tick); return state.lastText;
    }
    if (state.scene === 'm3_neo_carried' && state.step === 0) {
      this.ensureEpilogue(); const encounter = state.epilogue!;
      if (encounter.phase !== 'ready') return state.lastText;
      if (target !== 'act') return '留在机器核心，按 G 目送连接断开。';
      encounter.phase = 'disconnecting'; encounter.elapsed = 0; encounter.total = 0; state.checkpoint = { ...agent.position };
      state.lastText = 'Neo 已经没有回应。机器开始逐条收回连接，金色光仍沿身体上的接口缓慢退去。';
      this.placeEpilogue(agent, tick); return state.lastText;
    }
    if (state.scene === 'm3_reset' && state.step === 0) {
      this.ensureEpilogue(); const encounter = state.epilogue!;
      if (encounter.phase !== 'ready' || target !== 'act') return state.lastText;
      encounter.resetVersion = 2; encounter.phase = 'cat'; encounter.elapsed = 0; encounter.total = 0;
      state.lastText = 'Sati 仍侧卧在路边。黑猫从碎裂的街面走来，铺路石随着它的脚步重新合拢。';
      this.placeEpilogue(agent, tick); return state.lastText;
    }
    if (state.scene === 'm3_dawn' && state.step === 1) {
      this.ensureEpilogue(); const encounter = state.epilogue!;
      if (encounter.phase !== 'ready') return state.lastText;
      if (target !== 'act') return '在长椅前按 G 坐下。';
      if (distance(agent.position, filmPosition(this.scene!.set, SUNRISE_GARDEN.approach.x, SUNRISE_GARDEN.approach.z)) > 1.8) return '绕到长椅面向水岸的一侧，再靠近标记坐下。';
      encounter.phase = 'sitting'; encounter.elapsed = 0; encounter.total = 0; state.checkpoint = { ...agent.position };
      const center = FILM_SETS[this.scene!.set].center;
      encounter.parkApproach = { x: agent.position.x - center.x, z: agent.position.z - center.z, yaw: agent.rotation };
      state.lastText = '先知转身落座。水面渐渐亮起来，建筑师沿着岸边向她走来。';
      this.placeEpilogue(agent, tick); return state.lastText;
    }
    if (state.scene === 'm3_dawn' && state.step === 2 && state.epilogue?.phase !== 'choice')
      return '先听建筑师把停战与离开矩阵的条件说完。';
    if (state.scene === 'm3_dawn' && state.step === 3) {
      this.ensureEpilogue(); const encounter = state.epilogue!;
      if (encounter.phase !== 'promise') return state.lastText;
      if (target !== 'act') return '留在长椅上，按 G 迎接 Sati 和 Seraph。';
      encounter.phase = 'sati'; encounter.elapsed = 0; state.checkpoint = { ...agent.position };
      state.lastText = 'Sati 向长椅跑来，Seraph 跟在后面。先知看向女孩，问起天空中的颜色。';
      this.placeEpilogue(agent, tick); return state.lastText;
    }
    if (this.reloaded.active(agent)) return this.reloaded.command(agent, target, tick);
    if (this.catch.active(agent)) return this.catch.command(agent, target, tick);
    if (this.dockReload.active(agent)) return this.dockReload.command(agent, target, tick);
    if (this.upperDigger.active(agent)) return this.upperDigger.command(agent, target, tick);
    if (this.diggers.active(agent)) return this.diggers.command(agent, target, tick);
    if (this.dockGate.active(agent)) return this.dockGate.command(agent, target, tick);
    if (this.dockLastStand.active(agent)) return this.dockLastStand.command(agent, target, tick);
    if (state.scene === 'm2_ship_lost' && state.shipLoss?.phase === 'failed' || state.scene === 'm2_stop_sentinels' && state.tunnel?.phase === 'failed') return '当前检查点失败。按 J 打开手记并重试。';
    if (state.scene === 'm3_trainman' && state.step <= 1 && (state.mobil?.phase !== 'stopped' || state.mobil.elapsed < .65)) return '列车仍在进站，等车门完全打开。';
    if (state.scene === 'm3_trainman' && state.step === 0) {
      this.ensureMobil(tick);
      if (this.mobilCastBlocked()) return state.lastText;
      if (state.mobil!.luggage!.phase !== 'ready') return '正在提起行李；暂停会保留当前动作。';
      if (!this.near(agent, this.scene!.steps[0])) return '先走近长椅旁的箱子。';
      const center = FILM_SETS[this.scene!.set].center;
      if (!filmStepActionReady(this.scene!, this.scene!.steps[0], agent.position, agent.isInMatrix, state)) return '站到箱子旁边，留出俯身提起它的位置。';
      state.mobil!.luggage = { phase: 'lifting', elapsed: 0,
        approach: { x: agent.position.x - center.x, z: agent.position.z - center.z,
          yaw: Math.atan2(center.x + MOBIL_LUGGAGE.x - agent.position.x, center.z + MOBIL_LUGGAGE.z - agent.position.z) } };
      delete state.started; this.mobilFrame(agent, 0, tick); return 'Neo 俯身握住箱子的提手。';
    }
    if (helElevatorLocked(state)) return '电梯正在下降。到站开门后再进入衣帽间。';
    if (helDanceDoorLocked(state)) return '重门正在打开。留在门前，等舞池入口完全敞开。';
    if (state.scene === 'm3_trainman_chase' && state.step === 2 && state.helChase?.phase !== 'escaped') return 'Trainman 正穿过对向站台；等驶过的列车遮断视线。';
    if (state.scene === 'm3_mobil_release' && state.step < 2) {
      if (this.mobilCastBlocked()) return state.lastText;
      this.mobilFrame(agent, 0, tick);
      const reunion = state.mobil!.reunion!, trinity = this.world.agents.get('trinity')!;
      if (state.step === 0 || reunion.phase === 'embracing' || !['ready', 'together'].includes(reunion.phase)) return state.lastText;
      const gap = distance(agent.position, trinity.position);
      if (gap > 2.8 || reunion.phase === 'ready' && gap < 1.6) return '先靠近 Trinity，留出两人相拥的位置。';
      if (reunion.phase === 'together') { this.advance('两人终于重逢。Neo 回到矩阵，决定先去见先知。', agent, tick); return state.lastText; }
      reunion.neo = { x: agent.position.x - FILM_SETS[this.scene!.set].center.x,
        z: agent.position.z - FILM_SETS[this.scene!.set].center.z, yaw: agent.rotation };
      reunion.phase = 'embracing'; reunion.elapsed = 0; state.checkpoint = { ...agent.position };
      this.mobilFrame(agent, 0, tick); return state.lastText;
    }
    if (state.scene === 'm2_burly') return this.burlyAct(agent, target, tick);
    if (state.scene === 'm2_chateau' && state.step === 0) return this.chateauAct(agent, target, tick);
    if (state.scene === 'm2_mountain' && state.step === 2) return state.mountain?.phase === 'failed' && target === 'act' ? this.retryMountain(agent) : '站在山崖起飞点按 Space，随后按住 W 向南飞，A / D 调整航线。';
    if (state.scene === 'm2_persephone' && state.step === 2) return this.persephoneAct(agent, target, tick);
    if (state.scene === 'm2_library' && state.step === 3 && target === 'act' && !this.keymakerAvailable()) return '钥匙匠目前无法回应；等待他回到队伍后再确认身份。';
    if (state.scene === 'm1_wake_up') return this.apartmentAct(agent, target, tick);
    if (state.scene === 'm1_wake_again' && state.step < this.scene!.steps.length) return this.wakeCallAct(agent, target, tick);
    if (state.scene === 'm1_morning') return this.morningAct(agent, target, tick);
    if (state.scene === 'm1_club') return this.clubAct(agent, target, tick);
    if (state.scene === 'm1_sentinels') return this.sentinelAct(agent, target, tick);
    if (interludeKind(state.scene)) return this.interludeAct(agent, target, tick);
    if (state.scene === 'm1_spoon' && state.step === 0) return this.spoonAct(agent, target, tick);
    if (state.scene === 'm1_spoon' && state.step === 1 && state.oracle?.reception) return state.lastText;
    if (state.scene === 'm1_oracle' && state.step === 1 && state.oracle?.consultation) return this.oracleAct(agent, target, tick);
    if (state.scene === 'm1_bathroom' || state.scene === 'm1_unplugged' && state.step === 1) return this.betrayalAct(agent, target, tick);
    if ((state.scene === 'm1_rescue_decision' && state.step === 1) || state.scene === 'm1_guns') return this.rescueAct(agent, target, tick);
    if (state.scene === 'm1_smith_question' || state.scene === 'm1_bullet_dodge') return this.governmentAct(agent, target, tick);
    if (state.scene === 'm1_helicopter' || state.scene === 'm1_rooftop_rescue') return this.airRescueAct(agent, target, tick);
    if (state.scene === 'm1_subway' || state.scene === 'm1_city_chase') return this.matrixEscapeAct(agent, target, tick);
    if (state.scene === 'm1_death' || state.scene === 'm1_return' || state.scene === 'm1_final_call' && state.step > 0) return this.theOneAct(agent, target, tick);
    if (interrogationLocked(state) && state.interrogation!.phase !== 'response') return '审讯正在进行。可以转动视角观察，暂停会保留当前进度。';
    if (target === 'escape:retreat' && state.scene === 'm1_ledge' && !state.visiting && !state.office?.outcome) {
      const office = state.office ??= { alert: 0, suspicion: [], waypoints: [], lastTick: tick, guide: '' };
      office.retreat ??= {};
      return state.lastText = office.climbed !== undefined ? '按住 S 沿梯子回到上层窄台，再走回窗口。' : '沿幕墙回到开启的窗口，走近后按 G 翻入。';
    }
    const retreat = officeRetreat(state);
    if (retreat) {
      if (target !== 'act' || !officeRetreatReady(state, agent.position, agent.isInMatrix)) return state.lastText;
      retreat.from = { ...agent.position, yaw: agent.rotation };
      state.office!.crossing = OFFICE_CROSSING_SECONDS;
      this.crossingFrame(agent, 0, tick);
      return state.lastText;
    }
    if (this.climbing(agent)) return 'W 沿梯子向下，S 向上。到达下方维修平台才能完成逃脱；停手会抓住当前横档。';
    if (windowOpening(state)) return '正在转动把手、推开窗扇。可以转动视角观察；开窗进度会保存。';
    if (state.scene === 'm1_boss' && (state.step === 0 || state.workday && state.workday.phase !== 'delivered')) {
      if (target !== 'act') return state.lastText;
      return this.workdayAct(agent, tick);
    }
    if (state.scene === 'm1_dejavu' && state.ambushEscape) return target === 'act' ? this.ambushEscapeAct(agent, tick) : ambushEscapeText(state.ambushEscape);
    if (state.downloadSetup && state.downloadSetup.phase !== 'ready') {
      const setup = state.downloadSetup;
      if (this.world.agents.get('tank')?.controller) return 'Tank 正由另一位玩家控制，进度保留。';
      if (target !== 'act') return state.lastText;
      if (setup.phase === 'greeting') { setup.phase = 'waking'; setup.elapsed = 0; }
      else if (setup.phase === 'walk') {
        if (setup.progress < CABIN_ROUTE_LENGTH || distance(agent.position, filmPosition(this.scene!.set, CABIN.approach.x, CABIN.approach.z)) > 1.8)
          return '先跟随 Tank 到核心区，再走到连接椅正前方。';
        const center = FILM_SETS[this.scene!.set].center;
        setup.phase = 'connecting'; setup.elapsed = 0; setup.approach = { x: agent.position.x - center.x, z: agent.position.z - center.z };
      }
      this.downloadSetupFrame(agent, 0, tick); return state.lastText;
    }
    if (state.training && trainingLocked(state)) {
      if (!state.training.started) {
        if (target !== 'act') return trainingText(state.training);
        const required = ['download', 'jump_return'].includes(state.training.kind) ? ['tank', 'morpheus'] : state.training.kind === 'jump' ? ['morpheus'] : ['morpheus', 'citizen_1', 'citizen_2', 'smith'];
        const occupied = required.find(id => this.world.agents.get(id)?.controller);
        if (occupied) return `${this.world.agents.get(occupied)?.name ?? occupied} 正由另一位玩家控制，训练停在当前画面。`;
        const unavailable = state.training.kind !== 'red_dress' ? required.find(id => this.world.agents.get(id)?.status !== 'alive' || this.world.agents.get(id)!.health <= 0) : undefined;
        if (unavailable) return state.lastText = `${this.world.agents.get(unavailable)?.name ?? unavailable} 无法参与训练，进度已保留。`;
        state.training.started = true; this.trainingFrame(agent, 0, tick); return state.lastText;
      }
      if (target === 'act' && state.training.kind === 'red_dress' && this.trainingFrame(agent, 0, tick, 'confirm')) return state.lastText;
      return '训练演出进行中，可以转动视角观察；进度会自动保存。';
    }
    if (state.awakening?.started === false) {
      const prompt = state.awakening.kind === 'emerge' || state.awakening.kind === 'breather' ? awakeningPose(state.awakening).text
        : state.awakening.kind === 'mirror' ? 'Neo 坐在追踪椅上。按 G 继续接线和触镜。'
        : state.awakening.kind === 'cabin' || state.awakening.kind === 'core' ? awakeningPose(state.awakening).text
        : state.awakening.kind === 'recovery' ? '身体仍躺在医疗床上。按 G 示意船员开始恢复肌肉。'
        : state.awakening.kind === 'construct' ? '电视仍然关闭。按 G 请 Morpheus 开始说明。' : '灰烬中的讲解正在等待。按 G 请 Morpheus 继续。';
      if (target !== 'act') return prompt;
      if (state.awakening.kind === 'emerge') {
        state.awakening = { kind: 'breather', elapsed: 0, emerged: true };
        this.awakeningFrame(agent, 0, tick); return state.lastText;
      }
      if (state.awakening.kind === 'breather') {
        state.awakening = { kind: 'disconnect', elapsed: 0, breatherRemoved: true, ...(state.awakening.emerged ? { emerged: true } : {}) };
        this.awakeningFrame(agent, 0, tick); return state.lastText;
      }
      if (['cabin', 'core', 'construct', 'desert'].includes(state.awakening.kind) && this.world.agents.get('morpheus')?.controller) return 'Morpheus 正由另一位玩家控制，演出停在当前画面。';
      if (state.awakening.kind === 'mirror' && this.world.agents.get('trinity')?.controller) return 'Trinity 正由另一位玩家控制，接线停在当前画面。';
      if (state.awakening.kind === 'recovery') {
        const occupied = (['morpheus', 'dozer'] as const).find(id => this.world.agents.get(id)?.controller);
        if (occupied) return `${this.world.agents.get(occupied)?.name ?? occupied} 正由另一位玩家控制，恢复停在当前画面。`;
      }
      state.awakening.started = true; this.awakeningFrame(agent, 0, tick); return state.lastText;
    }
    if (state.awakening && state.awakening.elapsed < awakeningDuration(state.awakening)) return state.awakening.kind === 'emerge'
      ? '按住 G 继续挣脱舱膜，松开保留当前进度。' : '演出进行中，可以转动视角观察；进度会自动保存。';
    if (state.scene === 'm1_cabin' && state.step === 1 && (state.cabinEscort?.progress ?? 0) < CABIN_ROUTE_LENGTH) return '沿舱门和中央通道跟随 Morpheus，等他到达连接椅后再接入。';
    if (state.scene === 'm2_architect' && state.architect?.phase === 'failed') return 'Trinity 的信号已经消失。按 J 从抉择检查点重试。';
    if (!this.near(agent, step) && !(state.scene === 'm1_construct' && step.kind === 'reflect')) return state.scene === 'm1_mirror' && state.step === 0 ? '穿过会客厅后方的门，走到追踪椅右侧再按 G。'
      : state.scene === 'm1_cabin' ? '走到连接椅正面的金色标记旁，再按 G。' : '请走近金色目标标记（4 米内），再按 G。';
    if (state.scene === 'm3_hammer_tunnels' && state.step === 1) {
      this.hammerHandoverFrame(agent, 0, tick);
      const handover = state.hammerHandover!;
      if (!handover.blocked && handover.phase === 'waiting') { handover.phase = 'moving'; handover.station = true; }
      this.hammerHandoverFrame(agent, 0, tick); return state.lastText;
    }
    if (state.scene === 'm1_room303' && state.step === 0 && target === 'act') return this.openingHotel.begin(agent, tick);
    if (state.scene === 'm1_room303' && state.step === 4 && target === 'act') return this.openingHotel.dive(agent, tick);
    if (state.scene === 'm1_room303' && state.step === 5 && target === 'act') return this.openingHotel.beginClimb(agent);
    if (state.scene === 'm2_ship_lost' && state.step === 2 && target === 'act') {
      if (['neo', 'morpheus', 'trinity', 'link'].filter(id => id !== agent.id).some(id => this.world.agents.get(id)?.controller)) return '船员正在由其他玩家控制，弃船命令先停在这里。';
      state.shipLoss = { phase: 'evacuating', remaining: RELOADED_FINALE.evacuationSeconds, lastTick: tick, attempts: state.shipLoss?.attempts ?? 0, age: 0, elapsed: 0 };
      this.advance(step.text!, agent, tick); this.nebEscape.seal(); return state.lastText;
    }
    if (state.scene === 'm2_stop_sentinels' && state.step === 1) return '面向身后追来的哨兵，按住 G 保持连接；松开会渐渐失去聚焦。';
    if (state.scene === 'm2_key_door' && [3, 5].includes(state.step)) {
      const grid = this.grid(tick);
      if (grid.phase === 'expired') {
        if (target !== 'act') return state.lastText;
        if (['niobe', 'trinity'].some(id => this.world.agents.get(id)?.controller)) return 'Niobe 或 Trinity 正由另一位玩家控制，改线需要等待她们配合。';
        grid.phase = 'rerouting'; grid.reroute = 0; grid.lastTick = tick;
        state.lastText = 'Link 正联系 Niobe 与 Trinity，重设主网与应急系统的同步时序。等待改线完成。';
        return state.lastText;
      }
      if (grid.phase === 'rerouting') return '队伍正在重新接通电网时序，等待改线完成。';
      if (grid.phase === 'emergency') return 'Trinity 仍在覆盖应急改线。守住这条走廊，等最后一路保护解除。';
      if (grid.phase !== 'window') return '主网和应急系统尚未同时解除保护。先完成两支队伍的任务。';
    }
    if (state.scene === 'm2_key_door' && state.step === 1 && this.world.agents.get('smith')?.controller) return 'Smith 正由另一位玩家控制，走廊交锋停在当前检查点。';
    if (state.scene === 'm2_key_door' && state.step === 2 && this.world.agents.get('morpheus')?.controller) return 'Morpheus 正由另一位玩家控制，营救动作等待他的玩家。';
    if (state.scene === 'm2_key_door' && [3, 4].includes(state.step) && this.world.agents.get('keymaker')?.controller) return '钥匙匠正由另一位玩家控制，开门与交钥匙等待他的玩家。';
    if (state.scene === 'm2_architect' && state.step === 1 && this.world.agents.get('architect')?.controller) return '建筑师正由另一位玩家控制，循环的解释停在当前检查点。';
    if (state.scene === 'm2_architect' && state.step === 3 && this.world.agents.get('trinity')?.controller) return 'Trinity 正由另一位玩家控制，实时影像等待她的路线稳定。';
    if (state.scene === 'm2_architect' && state.step === 5 && this.world.agents.get('trinity')?.controller) return 'Trinity 正由另一位玩家控制，营救选择等待她完成当前行动。';
    if (state.scene === 'm2_bane_copy' && state.step > 0 && ['malachi', 'smith'].some(id => this.world.agents.get(id)?.controller)) return 'Ballard 的船员或 Smith 正由另一位玩家控制，感染片段停在当前检查点。';
    if (state.scene === 'm1_boss' && state.step === 1) delete state.started;
    if (state.started !== undefined) return '互动进行中，移动离开会中断。';
    if (state.scene === 'm3_hel_entry' && state.step === 3) {
      if (target !== 'act') return '靠近舞池重门，按 G 推开。';
      state.helDanceDoor ??= { phase: 'sealed', elapsed: 0, lastTick: tick };
      state.helDanceDoor.phase = 'opening'; state.helDanceDoor.elapsed = 0; state.helDanceDoor.lastTick = tick;
      state.helDanceDoor.physical = true; this.helDanceDoorFrames = false;
      const center = FILM_SETS.film_club_hel.center;
      state.helDanceDoor.approach = { x: agent.position.x - center.x, z: agent.position.z - center.z, yaw: agent.rotation };
      this.helDanceDoorFrame(agent, 0, tick);
      return state.lastText;
    }
    if (state.scene === 'm3_hel_entry' && state.step === 0) {
      if (target !== 'act') return '走近电梯按钮，按 G 开始下降。';
      state.helElevator ??= { phase: 'ready', elapsed: 0, lastTick: tick };
      this.helElevatorFrame(agent, 0, tick);
      if (state.helElevator.paused || state.helElevator.unavailable) return helElevatorText(state.helElevator);
      state.helElevator.approach = { x: agent.position.x - FILM_SETS.film_club_hel.center.x, z: agent.position.z - FILM_SETS.film_club_hel.center.z, yaw: agent.rotation };
      if (state.helElevator.phase === 'arrived') {
        state.helElevator.phase = 'opening'; state.helElevator.gateElapsed = 0;
        this.helElevatorFrame(agent, 0, tick); return state.lastText;
      }
      if (state.helElevator.phase !== 'ready') return state.lastText;
      state.helElevator.phase = 'descending'; state.helElevator.elapsed = 0; state.helElevator.lastTick = tick;
      this.helElevatorFrame(agent, 0, tick);
      return state.lastText;
    }
    if (state.scene === 'm1_ledge' && step.kind === 'reflect') {
      if (target !== 'escape:climb') return 'J 选择沿维修架脱身，或退回办公室。';
      state.office ??= { alert: 0, suspicion: [], waypoints: [], lastTick: tick, guide: '' };
      state.office.climbed = 0;
      state.lastText = '你抓住外侧维修梯。W 向下，S 向上；双手停在当前横档时不会松开。';
      return state.lastText;
    }
    if (state.scene === 'm1_pills' && state.pills?.phase === 'talking') {
      if (this.world.agents.get('morpheus')?.controller) return 'Morpheus 正由另一位玩家控制，交谈进度保留。';
      const pills = state.pills;
      if (!pillTalkReady(pills)) return '听完当前这句话，再作出回应。';
      if (pills.conversation!.beat === 0) {
        const belief = PILL_BELIEFS.find(answer => target === `pill:belief:${answer.id}`);
        if (!belief) return '先回答 Morpheus 关于命运的问题；这不是红蓝药丸的决定。';
        pills.conversation!.belief = belief.id;
        if (!state.reflections['m1_pills:fate']) {
          state.reflections['m1_pills:fate'] = belief.id; life.choices['m1_pills:fate'] = belief.id; life.philosophy[belief.id]++;
          life.journal.unshift({ day: life.day, time: this.world.timeOfDay, title: `两把皮椅之间 · ${belief.label}`, text: belief.reply });
        }
      } else if (target !== 'act') return '按 G 继续追问；药丸还没有交到面前。';
      if (pills.conversation!.beat < PILL_TALK_SECONDS.length - 1) pills.conversation!.beat++;
      else pills.phase = 'offering';
      pills.elapsed = 0; this.pillFrame(agent, 0, tick); return state.lastText;
    }
    if (state.scene === 'm1_pills' && step.kind === 'reflect') {
      if (state.pills?.phase === 'taking') return '选择已经记下。请看完拿取、吞服和放回水杯的动作。';
      if (target !== 'pill:red' && target !== 'blue') return '亲自选择面前的红色或蓝色药丸；等待不会替你决定。';
      if (this.world.agents.get('morpheus')?.controller) return 'Morpheus 正在由另一位玩家控制，等待对方结束后再交谈。';
      // Old saves may already be at the reflection step, before gestures existed.
      state.pills ??= { phase: 'choice', elapsed: 0, approach: { x: PILL_ROOM.seat, z: PILL_ROOM.z, yaw: -Math.PI / 2 } };
      state.pills.phase = 'taking'; state.pills.elapsed = 0; state.pills.choice = target === 'pill:red' ? 'red' : 'blue';
      this.pillFrame(agent, 0, tick);
      return state.lastText;
    }
    if (target.startsWith('reflect:') && step.kind === 'reflect') {
      const choice = filmReflections(state.scene, state.office?.outcome).find(c => c.id === target.slice(8));
      if (!choice) return '请选择手记中的一种反思。';
      if (state.scene === 'm2_architect' && state.reflections['m2_architect:4'] && state.reflections['m2_architect:4'] !== choice.id)
        return '此前存档中的回答已经记录。请沿原来的理解继续抉择。';
      const response = state.scene === 'm1_oracle' && life.choices.oracle_vase === 'broken' ? `刚才那句提醒改变了你对花瓶的注意，也改变了行动。${choice.response}` : choice.response;
      const key = `${state.scene}:${state.step}`;
      if (!state.reflections[key]) {
        state.reflections[key] = choice.id; life.choices[key] = choice.id; life.philosophy[choice.id]++;
        life.journal.unshift({ day: life.day, time: this.world.timeOfDay,
          title: `${state.scene === 'm1_bug' && state.office?.outcome === 'escaped' ? '确认没有被追踪' : this.scene.title} · ${choice.label}`, text: response });
      }
      const reflectedScene = state.scene; const reflectedStep = state.step;
      this.advance(`${step.text} ${response}`, agent, tick);
      if (reflectedScene === 'm3_rain' && reflectedStep === 2 && state.smithFinale) state.smithFinale.phase = 'rain_done';
      if (reflectedScene === 'm3_surrender' && reflectedStep === 1 && state.smithFinale) {
        state.smithFinale.phase = state.smithFinale.pitFight ? 'pit_recovery' : 'understanding';
        state.smithFinale.elapsed = 0; state.smithFinale.focus = 0;
        if (state.smithFinale.pitFight) state.lastText = `${response} Neo 仍倒在积水中。按住 G 亲自撑起身体，再面对 Smith 作出最后的选择。`;
      }
      if (reflectedScene === 'm3_dawn' && reflectedStep === 2 && state.epilogue) { state.epilogue.phase = 'leaving'; state.epilogue.elapsed = 0; }
      if (['m3_rain', 'm3_surrender'].includes(reflectedScene)) this.placeSmithFinale(agent, tick);
      if (reflectedScene === 'm3_dawn') this.placeEpilogue(agent, tick);
      if (state.scene === 'm1_construct' || state.scene === 'm1_truth_return') this.command(agent, 'next', tick);
      return response;
    }
    if (target !== 'act') return '当前没有这个场景操作。';
    if (state.scene === 'm1_phone_escape' && state.step === 1) {
      const phone = state.openingPhone;
      if (phone?.phase === 'answering') return '正在接起听筒，卡车仍在接近。';
      if (!phone || phone.phase !== 'running' || phone.remaining <= 0) return '线路已经被卡车切断。J 打开手记重试。';
      if (!this.near(agent, this.step!) || Math.abs(agent.velocity.y) > .1) return '先进入电话亭，站稳并走近听筒，再按 G 接起。';
      const center = FILM_SETS[this.scene!.set].center;
      phone.phase = 'answering'; phone.lastTick = tick;
      phone.answer = { elapsed: 0, origin: { x: agent.position.x - center.x, y: agent.position.y - center.y, z: agent.position.z - center.z }, yaw: agent.rotation,
        ...(phone.curbside ? { curbside: true } : {}) };
      this.openingPhonePose(agent);
      return state.lastText = 'Trinity 转向话机，伸手取下听筒。卡车仍在逼近。';
    }
    if (state.scene === 'm3_hel_bargain') return this.helBargainAct(agent, tick);
    if (state.scene === 'm1_bug' && state.step === 2 && state.meeting?.phase === 'outside') {
      if (this.world.agents.get('trinity')?.controller) return 'Trinity 正在由另一位玩家控制，等待对方结束后再一起上楼。';
      const position = { ...agent.position }; const facing = agent.rotation;
      this.advance('抵达 Lafayette 后门。跟随 Trinity 上楼，Morpheus 在十三层等你。', agent, tick);
      state.scene = 'm1_pills'; state.step = 0; state.hotel = { progress: 0 };
      this.enter(FILM_SCENE_BY_ID.m1_pills, tick, position); agent.rotation = facing;
      this.hotelFrame(agent, 0, tick); return state.lastText;
    }
    if (state.scene === 'm1_bridge' && state.step === 1) {
      if (state.bridgeArrival?.phase === 'approaching') return '轿车还在从身后驶入桥下。等它靠边停稳，再打开右后门。';
      if (MEETING_CAST.some(id => this.world.agents.get(id)?.controller)) return '一位接头者正在由另一位玩家控制，等待对方结束后再上车。';
      const center = FILM_SETS[this.scene.set].center;
      const roadTime = state.bridgeArrival?.parkedRoadTime ?? 0;
      const car = meetingCarPose({ phase: 'ready', elapsed: 0, roadTime });
      state.meeting = { phase: 'boarding', elapsed: 0, bugged: state.office?.bugged ?? state.office?.outcome !== 'escaped',
        roadTime, approach: { x: agent.position.x - center.x - car.x, z: agent.position.z - center.z - car.z + MEETING_CAR.z, yaw: agent.rotation - car.yaw } };
      this.sandbox().structures = this.sandbox().structures.filter(structure => structure.id !== 'film:bridge:car');
      this.sandbox().threats = this.sandbox().threats.filter(threat => threat.id !== 'bridge:tail'); delete state.bridgeTail;
      delete state.started; this.meetingFrame(agent, false, 0, tick); return state.lastText;
    }
    if (state.scene === 'm1_interrogation') {
      if (INTERROGATION_CAST.some(id => this.world.agents.get(id)?.controller)) return '有一名特工正在由另一位玩家控制，等待对方结束后再开始审讯。';
      const center = FILM_SETS[this.scene.set].center;
      state.interrogation ??= { phase: state.step === 0 ? 'file' : 'response', elapsed: 0, approach: { x: agent.position.x - center.x, z: agent.position.z - center.z, yaw: agent.rotation } };
      if (state.interrogation.phase === 'response') { state.interrogation.phase = 'coercion'; state.interrogation.elapsed = 0; }
      delete state.started; this.interrogationFrame(agent, 0, tick); return state.lastText;
    }
    if (state.scene === 'm1_pills' && state.step === 0) {
      if (this.world.agents.get('morpheus')?.controller) return 'Morpheus 正在由另一位玩家控制，等待对方结束后再交谈。';
      if (target !== 'act') return '走到皮椅前，按 G 坐下与 Morpheus 交谈。';
      const center = FILM_SETS[this.scene.set].center;
      state.pills ??= { phase: 'seating', elapsed: 0, conversation: { beat: 0 }, approach: { x: agent.position.x - center.x, z: agent.position.z - center.z, yaw: agent.rotation } };
      this.pillFrame(agent, 0, tick); return state.lastText;
    }
    if (state.scene === 'm1_office_escape' && state.step === 2) {
      if (!state.office) this.office.start(tick);
      delete state.started; state.office!.window = 0;
      this.windowFrame(agent, 0, tick); return state.lastText;
    }
    if (state.scene === 'm1_boss' && state.step === 1) {
      if (!state.phone) state.phone = { phase: 'pickup', elapsed: 0 };
      else if (state.phone.phase === 'ready') state.phone = { phase: 'answering', elapsed: 0 };
      this.phoneFrame(agent, 0, tick); return state.lastText;
    }
    if (state.scene === 'm1_dejavu' && state.step === 0) {
      if (Object.keys(AMBUSH_COMPANY).some(id => this.world.agents.get(id)?.controller)) return '同行者正由另一位玩家控制，观察进度已保留。';
      if (state.ambushApproach && !state.ambushApproach.ready) return '先沿楼梯跟上同伴，留出通道，等队伍抵达上层平台。';
      state.ambush ??= { elapsed: 0 };
      return state.ambushApproach?.doorwayCat ? '望向右侧门洞后的平地。走远会暂停观察，回到这里从当前进度继续。'
        : state.ambushApproach?.stairCat ? '留意楼梯口的黑猫。走远会中断观察，回到这里可以继续。' : '留意前方门廊。走远会中断观察，回到这里可以继续。';
    }
    if (state.scene === 'm1_oracle' && state.step === 0) {
      state.oracle ??= {}; state.oracle.vase ??= 0;
      return '先知提醒你留意花瓶。你的注意转向身后。';
    }
    if (state.scene === 'm1_mirror' || state.scene === 'm1_pod') {
      if (state.scene === 'm1_mirror' && state.mirrorGuide && !state.mirrorGuide.done)
        return 'Morpheus 正从会客厅带路。沿后门跟上他，等他走到追踪室再坐下。';
      if (state.scene === 'm1_mirror' && this.world.agents.get('trinity')?.controller) return 'Trinity 正由另一位玩家控制；接线会在她空闲后继续。';
      const center = FILM_SETS[this.scene!.set].center;
      state.awakening = { kind: state.scene === 'm1_mirror' ? 'mirror' : state.step === 0 ? 'emerge' : 'rescue', elapsed: 0,
        ...(state.scene === 'm1_mirror' ? { chairMotion: 'stepping' as const } : {}),
        approach: state.scene === 'm1_mirror' ? { x: agent.position.x - center.x, z: agent.position.z - center.z, yaw: agent.rotation } : undefined };
      this.awakeningFrame(agent, 0, tick);
      return state.lastText;
    }
    if (state.scene === 'm3_trainman' && state.step === 2) {
      if (this.mobilCastBlocked()) return state.lastText;
      this.ensureMobil(tick);
      if (state.mobil?.phase !== 'stopped') return '等车停稳，Trainman 才会打开车门。';
      const center = FILM_SETS[this.scene!.set].center;
      state.mobil.phase = 'refusing'; state.mobil.elapsed = 0; state.mobil.refusalStartedAt = tick;
      if (state.mobil.luggage) state.mobil.closeElapsed = 0;
      state.mobil.approach = { x: agent.position.x - center.x, z: agent.position.z - center.z, yaw: agent.rotation };
      this.mobilFrame(agent, 0, tick); return 'Trainman 伸手拦住你。';
    }
    if (state.scene === 'm1_jump' && state.step === 1) return 'Morpheus 已经完成示范。Shift 助跑，空格起跳；跌落会恢复检查点。';
    if (step.kind === 'reflect') return 'J 打开手记，记录自己的理解。';
    if (state.scene === 'm2_trucks' && state.step === 2 && ['keymaker', 'neo'].some(id => this.world.agents.get(id)?.controller))
      return '钥匙匠或 Neo 正由另一位玩家控制，等待对方结束后再接应。';
    if (step.kind === 'drive') {
      if (state.scene === 'm3_defense' || state.scene === 'm3_sun') {
        if (state.logos?.ignition && state.logos.phase === 'riding') return logosIgnitionText(state.logos);
        if (this.world.agents.get('neo')?.controller) return 'Neo 正由另一位玩家控制；等待他空闲后再启动 Logos 航行。';
        const neo = this.world.agents.get('neo');
        if (!neo || neo.status !== 'alive' || neo.health <= 0) return 'Neo 当前无法协助航行，Logos 保留在准备状态。';
        if (!state.logos) state.logos = state.logosEntry ? { ...state.logosEntry } : newLogosFlight(state.scene === 'm3_defense' ? 'defense' : 'sun');
        state.checkpoint = filmStepPosition(this.scene!, step, state);
        this.driveFrame(agent, { throttle: 0, steer: 0, brake: false }, 0, tick);
        return state.scene === 'm3_defense'
          ? '已接管 Logos。A / D 横移，W 爬升、S 俯冲；按住 G 让 Neo 消耗感知击碎迫近目标，余下浮雷必须亲自绕开。'
          : state.logos.ignition ? 'Logos 已对准云层裂口。W 爬升；穿云失电后依惯性上冲，下坠时根据 Neo 提示按住并松开 G 重新点火。'
            : 'Logos 已对准云层裂口。按住 W 爬升穿出乌云；抵达阳光后引擎会因损伤失速。';
      }
      if (state.scene === 'm3_gate') {
        if (!state.apu) state.apu = newApuRun();
        state.checkpoint = filmStepPosition(this.scene!, step);
        this.driveFrame(agent, { throttle: 0, steer: 0, brake: false }, 0, tick);
        return 'Kid 接管 Mifune 留下的受损 APU。先按 W 跨过队长，再用 A / D 横向避开哨兵；S 制动，赶到三号闸门。';
      }
      if (state.scene === 'm3_hammer_tunnels') {
        if (HAMMER_HANDOVER_CAST.some(id => this.world.agents.get(id)?.controller)) return '舰桥船员正由另一位玩家控制，等待他们结束当前行动。';
        if (!state.hammer) state.hammer = { ...newHammerFlight(), gunnery: newHammerGunnery() };
        this.driveFrame(agent, { throttle: 0, steer: 0, brake: false }, 0, tick);
        return state.hammer.maneuver
          ? '已接管 Hammer。W 推进 / S 制动，A / D 横移，空格抬升 / C 下降，Q / E 侧滚。航向辅助沿管线转弯；你需要避开上下横梁，并侧滚穿过狭管。'
          : '已接管 Hammer。W 加速，S 刹车，A / D 调整侧向推进器；沿弯曲管线飞行，避开横梁并保持与哨兵的距离。';
      }
      if (state.scene === 'm2_garage') {
        if (['morpheus', 'keymaker', 'twin1', 'twin2'].some(id => this.world.agents.get(id)?.controller)) return '车内同伴或双子正在由另一位玩家控制，等待对方结束后再开始撤离。';
        if (!state.garage) state.garage = newGarageEscape();
        return '已上车。W 加速，S 刹车，A / D 转向；保持速度穿过双子的相位，趁他们追上前冲出车库。';
      }
      if (this.world.agents.get('keymaker')?.controller) return '钥匙匠正在由另一位玩家控制，等待对方结束后再开始护送。';
      if (!state.ride) state.ride = newFreewayRide();
      return '已上车。W 加速，S 刹车，A / D 转向；护送钥匙匠通过逆向车流，抵达前方接应区。';
    }
    if (step.kind === 'fight') {
      if (state.scene === 'm3_dock_battle') {
        if (this.world.agents.get('kid')?.controller) return 'Kid 正由另一位玩家控制；弹药车等待他空闲后出发。';
        const encounter = state.dockGunnery!;
        if (encounter.phase !== 'firing') {
          encounter.phase = 'firing'; encounter.lastTick = tick; state.fighting = true;
          this.clearThreats(); this.dockGunneryFrame(agent, tick); state.checkpoint = { ...agent.position };
        }
        return state.lastText = 'Mifune 登上 APU。鼠标瞄准、左键或 T 开炮；哨兵逼近时保护 Kid 推来的弹药车。';
      }
      if (step.opponent && this.world.agents.get(step.opponent)?.controller) return '对手正在由另一位玩家控制，等待对方结束后再开始。';
      if (state.scene === 'm1_lobby') {
        const occupied = this.lobby.occupied();
        if (occupied) return `${occupied.name} 正由另一位玩家控制，等待对方结束后再进入安检区。`;
        if (!state.fighting) { state.fighting = true; this.lobby.start(agent, tick); }
        return state.lastText;
      }
      if (state.scene === 'm3_hel_entry') {
        const seraph = this.world.agents.get('seraph');
        if (!state.fighting && (!seraph || seraph.controller || seraph.status !== 'alive' || !seraph.isInMatrix || seraph.currentLocation !== this.scene.set))
          return '需要 Seraph 在场且空闲，才能保护衣帽间女侍。保留当前进度，等待同伴。';
        if (!state.fighting) { state.fighting = true; this.coatcheck.start(agent, tick); }
        return state.lastText;
      }
      if (state.fighting) return state.scene === 'm2_seraph' ? '观察 Seraph 起手，X 闪避后靠近 F 反击。完成两次攻防才会收手。' : 'F 连击，X 闪避；清除追兵后会记录完成。';
      this.spawn(agent, step, tick); state.fighting = true;
      return state.scene === 'm2_seraph' ? 'Seraph 放下茶杯摆好架势。正面进攻会被挡开：先观察红色起手，再用 X 闪避。' : '行动开始。F 连击 / X 闪避 / 1 医疗包；完成后返回目标路线。';
    }
    if (state.scene === 'm2_library' && !state.visiting && state.step === 4 && !this.keymakerAtExit())
      return '钥匙匠还没有安全到达侧门。回去接应他，保持在能跟上的距离。';
    if (step.kind === 'reach') { this.advance(step.label, agent, tick); return '已抵达目标。'; }
    if (state.scene === 'm1_roofs' && state.step === 2) {
      if (agent.currentAction?.parameters.roofExit) return state.lastText;
      state.started = tick; this.openingRoofFrame(agent, 0, tick, true);
      return state.lastText = 'Trinity 向亮着灯的窗户助跑，Brown 仍在逼近。';
    }
    state.started = tick; return `${step.label}。停留 ${step.seconds ?? 3} 秒。`;
  }

  private changeActor(agent: AgentState, id: string, tick: number): boolean {
    if (id === agent.id) return true;
    const next = this.world.agents.get(id);
    if (!next || next.controller) return false;
    const state = this.state, previous = state?.actor;
    if (state?.tvExit?.crosscut && ['m1_tv_exit', 'm1_unplugged'].includes(state.scene)
      || state?.scene === 'm3_ceasefire' && !this.step && id === 'neo'
      || state?.scene === 'm3_neo_carried' && !this.step && id === 'sati'
      || state?.scene === 'm3_reset' && !this.step && id === 'oracle'
      || state?.scene === 'm3_hammer_tunnels' && Boolean(state.hammer?.gunnery) && ['niobe', 'ghost'].includes(id)) state!.actor = id;
    const changed = this.handoff?.(agent, id, tick) ?? false;
    if (!changed && state && previous) state.actor = previous;
    return changed;
  }
  private capture(agent: AgentState, tick: number, text: string, returnedThroughWindow = false): void {
    const state = this.state!;
    state.office ??= { alert: 100, suspicion: [], waypoints: [], lastTick: tick, guide: '' };
    state.office.outcome = 'captured'; state.office.guide = text;
    delete state.office.climbed;
    delete state.office.crossing;
    delete state.office.retreat;
    this.sandbox().neoLife!.choices.office_escape = 'captured';
    if (state.scene === 'm1_office_escape') this.custody.begin(agent, tick);
    this.clearThreats(); agent.velocity = { x: 0, y: 0, z: 0 };
    if (!state.office.custody && !returnedThroughWindow) agent.position = { ...state.checkpoint };
    state.step = this.scene!.steps.length - 1;
    this.advance(text, agent, tick);
    if (state.scene === 'm1_ledge') this.returnToOfficeCustody(agent, tick, returnedThroughWindow);
  }
  private returnToOfficeCustody(agent: AgentState, tick: number, returnedThroughWindow = false): void {
    const state = this.state!, scene = FILM_SCENE_BY_ID.m1_office_escape;
    state.scene = scene.id; state.step = scene.steps.length;
    delete state.started; delete state.fighting; delete state.office!.climbed; delete state.office!.crossing;
    const yaw = agent.rotation;
    this.place(agent, scene, returnedThroughWindow ? agent.position : filmPosition(scene.set, OFFICE_WINDOW.approachX, OFFICE_WINDOW.approachZ));
    if (returnedThroughWindow) agent.rotation = yaw;
    this.custody.begin(agent, tick);
  }
  private place(agent: AgentState, scene: FilmScene, position: AgentState['position']): void {
    this.sealResetFacade();
    agent.position = { ...position }; agent.isInMatrix = FILM_SETS[scene.set].world === 'matrix'; agent.currentLocation = scene.set;
    agent.rotation = Math.PI; agent.velocity = { x: 0, y: 0, z: 0 }; agent.currentAction = null; agent.targetPosition = null; agent.currentPath = [];
  }
  private returnFromBaneLoft(agent: AgentState): void {
    const dock = FILM_SCENE_BY_ID.m2_departure;
    const { x, z, yaw } = ZION_CAST.m2_departure.bane;
    this.place(agent, dock, filmPosition(dock.set, agent.id === 'bane' ? x : -x, z));
    agent.rotation = agent.id === 'bane' ? yaw : -yaw;
  }
  private baneEscortTick(agent: AgentState, tick: number): boolean {
    const state = this.state!, scene = this.scene!, malachi = this.world.agents.get('malachi');
    if (!malachi || malachi.controller || malachi.status !== 'alive' || malachi.health <= 0
      || !malachi.isInMatrix || malachi.currentLocation !== scene.set) {
      state.lastText = 'Malachi 还未抵达电话。确认同伴安全，再继续磁盘交接。'; return false;
    }
    const route = BANE_COPY_ESCORT, length = route.startZ - route.phoneZ;
    const copy = state.baneCopy ??= { progress: 0 };
    // Older saves already placed him at the phone; continue from his saved position.
    const escort = copy.escort ??= { progress: Math.max(0, Math.min(length, filmPosition(scene.set, route.x, route.startZ).z - malachi.position.z)) };
    const waiting = distance(agent.position, malachi.position) > route.range;
    const progress = waiting ? escort.progress : Math.min(length, escort.progress + route.speed * .5);
    const next = filmPosition(scene.set, route.x, route.startZ - progress);
    const blocked = playerBlocked(next, true, .7, this.sandbox().structures);
    const before = malachi.position;
    if (!blocked && progress > escort.progress) { malachi.position = next; escort.progress = progress; }
    malachi.rotation = Math.PI;
    malachi.velocity = { x: 0, y: 0, z: (malachi.position.z - before.z) * 2 };
    malachi.currentAction = { type: malachi.velocity.z < -.1 ? 'move_to' : 'idle',
      parameters: { resolved: true, baneEscort: true }, startedAt: tick, duration: 1, progress: 0 };
    const arrived = escort.progress >= length && distance(malachi.position, filmPosition(scene.set, route.x, route.phoneZ)) < .1;
    state.lastText = arrived ? 'Malachi 已走到出口电话旁。把磁盘交给他，让他先离线。'
      : waiting ? 'Malachi 停下来等你。返回同伴身边，陪他穿过阁楼。'
        : blocked ? 'Malachi 前方的通道被挡住了。清开通往电话的路线。' : '陪受伤的 Malachi 沿柱子内侧走向出口电话，别落下同伴。';
    return arrived;
  }
  private prepareOracleRescue(): void {
    const life = this.sandbox().neoLife!; const answer = life.choices.oracle_first;
    if (!['doubt', 'rescue', 'observe'].includes(answer) || life.choices.oracle_prepared) return;
    const inventory = this.sandbox().profiles.neo.inventory;
    const text = answer === 'doubt'
      ? '你没有把预言当作命令。Tank 根据你的核对习惯准备了额外破解代码。'
      : answer === 'rescue'
        ? '你曾把 Morpheus 当作一个具体的人。Trinity 提前把三份医疗补给装入营救装备。'
        : '你保留了有限的信任。船员把一枚协作信标加入装备，让撤离路线能被彼此确认。';
    if (answer === 'doubt') inventory.code += 10;
    else if (answer === 'rescue') inventory.medkit += 3;
    else inventory.beacon++;
    life.choices.oracle_prepared = answer;
    life.journal.unshift({ day: life.day, time: this.world.timeOfDay, title: '先知的提醒成为准备', text });
    this.state!.lastText = `${this.state!.lastText} ${text}`;
  }
  private enter(scene: FilmScene, tick: number, position?: AgentState['position'], road?: import('@auto_matrix/shared').TruckRoad): void {
    const state = this.state!; const life = this.sandbox().neoLife!;
    const fromWells = scene.id === 'm1_wake_up' && wellsAftermathReady(state.openingPhone);
    state.logosEntry = scene.id === 'm3_sun' && state.logos?.mode === 'defense' && state.logos.phase === 'arrived'
      ? continueLogosFlight(state.logos) : undefined;
    if (state.logosEntry) scene = { ...scene, set: logosFlightSet(state.logosEntry) };
    const custodyArrival = scene.id === 'm1_interrogation' && state.office?.outcome === 'captured';
    const crosscut = state.tvExit?.crosscut;
    const smithFinale = state.smithFinale;
    const roofPursuit = scene.id === 'm1_roofs' && state.openingHotel?.pursuit ? { ...state.openingHotel.pursuit } : undefined;
    if (roofPursuit) delete roofPursuit.smith;
    this.openingHotel.clear();
    this.sourcePortal.clear();
    this.trinityTerminal.clear();
    if (scene.id === 'm2_backup') state.trinityTerminal = { phase: 'ready', elapsed: 0, attempts: 0 };
    this.trinityRelay.clear();
    if (scene.id === 'm2_relay') state.trinityRelay = { phase: 'review', elapsed: 0 };
    this.trainmanChase.clear();
    this.helGarage.clear();
    state.helGarage = scene.id === 'm3_hel_garage' ? newHelGarage() : undefined;
    this.oracleRequest.clear();
    this.oracleLast.clear();
    this.oracleAbsorption.clear();
    this.baneInquiry.clear();
    this.hammerBriefing.clear();
    this.zionDeployment.clear();
    this.maggieDiscovery.clear();
    this.logosBane.clear();
    if (scene.id === 'm3_maggie_discovery') delete state.maggieDiscovery;
    if (scene.id === 'm3_zion_prepare') delete state.zionDeployment;
    if (scene.id === 'm3_logos_plan') delete state.hammerBriefing;
    if (scene.id === 'm3_bane_questions') delete state.baneInquiry;
    if (scene.id === 'm3_oracle_absorbed') delete state.oracleAbsorption;
    if (scene.id === 'm3_oracle_last') delete state.oracleLast;
    if (scene.id === 'm3_oracle_request') state.oracleRequest = { phase: 'ready', elapsed: 0, guide: 0 };
    this.sourceBriefing.clear();
    if (scene.id === 'm2_plan') state.sourceBriefing = { phase: 'review', reviewed: [], elapsed: 0 };
    this.primaryDemolition.clear();
    if (scene.id === 'm2_power') state.primaryDemolition = { phase: 'install', installed: [], elapsed: 0, remaining: PRIMARY_DEMOLITION.retreatSeconds, attempts: 0 };
    if (scene.id === 'm2_blackout') {
      state.primaryDemolition ??= { phase: 'done', installed: PRIMARY_DEMOLITION.sites.map(site => site.id), elapsed: 0, remaining: 0, attempts: 0 };
      state.primaryDemolition.blast ??= { phase: 'ready', elapsed: 0 };
    }
    this.clearThreats(); state.enteredAt = tick; state.checkpoint = state.logosEntry ? filmStepPosition(scene, scene.steps[0], { ...state, logos: undefined }) : position ?? filmEntry(scene); delete state.started; delete state.fighting;
    delete state.lobby;
    delete state.ride;
    delete state.freewayHandoff;
    this.freewayPickup.clear();
    state.freewayPickup = scene.id === 'm2_freeway' ? newFreewayPickup() : undefined;
    delete state.garage;
    delete state.hammer;
    delete state.hammerHandover;
    for (const crew of this.world.agents.values()) if (!crew.controller && crew.currentAction?.parameters.hammerPilot) crew.currentAction = null;
    delete state.logos;
    delete state.apu;
    if (state.diggers?.phase !== 'done' && !['m3_upper_digger', 'm3_dock_battle', 'm3_gate'].includes(scene.id)) delete state.diggers;
    if (!state.upperDigger?.charraDead && !['m3_dock_battle', 'm3_gate'].includes(scene.id)) delete state.upperDigger;
    delete state.dockGunnery;
    delete state.dockReload;
    if (scene.id !== 'm3_gate') delete state.dockLastStand;
    if (!['m3_emp', 'm3_dock_reunion'].includes(scene.id)) delete state.dockGate;
    delete state.empOperator;
    this.dockEvacuation.clear();
    if (scene.id === 'm3_dock_evacuation') state.dockEvacuation = { phase: 'supplies', elapsed: 0, crewAge: 0, remaining: 26, attempts: 0, delivered: false };
    if (scene.id === 'm3_shaft_seal') state.shaftSeal = { phase: 'ready', elapsed: 0, turn: 0 };
    this.dockBriefing.clear();
    state.dockBriefing = scene.id === 'm3_dock_briefing' ? { phase: 'ready', elapsed: 0, escort: 0 } : undefined;
    if (scene.id !== 'm3_dock_reunion') for (const other of this.world.agents.values())
      if (!other.controller && (other.currentAction?.parameters.dockDeparture || other.currentAction?.parameters.dockReunion)) other.currentAction = null;
    if (scene.id === 'm3_dock_reunion') {
      state.dockReunion = { phase: 'ready', elapsed: 0, floor: state.diggers ? 1 : 0, departure: 0, forward: state.dockGate?.forward };
      const pose = dockReunionRoot(state.dockReunion, 'link'), center = FILM_SETS[scene.set].center;
      state.checkpoint = { x: center.x + pose.x, y: center.y + pose.y, z: center.z + pose.z };
    } else delete state.dockReunion;
    this.sandbox().structures = this.sandbox().structures.filter(s => !s.id.startsWith('film:reunion:'));
    this.sandbox().structures = this.sandbox().structures.filter(s => !s.id.startsWith('film:emp:'));
    state.trucks = road ? { phase: 'duel', elapsed: 0, lastTick: tick, attempt: 0, road } : undefined;
    this.sandbox().structures = this.sandbox().structures.filter(item => item.id !== 'film:truck-road:roof');
    for (const other of this.world.agents.values()) if (!other.controller && other.currentAction?.parameters.truckRoad) other.currentAction = null;
    delete state.awakening;
    delete state.cabinEscort;
    delete state.constructArrival;
    delete state.truthRecovery;
    delete state.downloadSetup;
    this.sandbox().structures = this.sandbox().structures.filter(item => item.id !== 'film:download:desk');
    this.sandbox().structures = this.sandbox().structures.filter(item => item.id !== 'film:cabin:door');
    this.sandbox().structures = this.sandbox().structures.filter(item => !item.id.startsWith('film:construct:'));
    delete state.mirrorGuide;
    delete state.training;
    delete state.dojo;
    state.ambushApproach = scene.id === 'm1_dejavu' ? newAmbushApproach() : undefined;
    if (scene.id === 'm1_dejavu') { delete state.ambush; delete state.ambushEscape; delete state.wetwall; delete state.wallExposure; }
    delete state.workday;
    delete state.contact;
    delete state.wakeCall;
    delete state.morning;
    delete state.bridgeTail;
    state.bridgeArrival = scene.id === 'm1_bridge' ? { phase: 'approaching', elapsed: 0 } : undefined;
    delete state.club;
    delete state.sentinel;
    delete state.interlude;
    if (scene.id === 'm1_spoon') state.oracle = { arrival: { phase: 'hallway', elapsed: 0, hostess: 0, morpheus: 0, seating: 0 }, spoonLesson: { phase: 'waiting', elapsed: 0 } };
    delete state.betrayal;
    if (scene.id !== 'm1_basement' && scene.id !== 'm1_tv_exit') delete state.basement;
    if (scene.id !== 'm1_tv_exit' && !(scene.id === 'm1_unplugged' && crosscut)) delete state.tvExit;
    delete state.government;
    delete state.airRescue;
    delete state.matrixEscape;
    delete state.theOne;
    delete state.reloaded;
    delete state.catch;
    delete state.shipLoss;
    delete state.tunnel;
    delete state.openingRoof;
    this.clearWellsAftermath();
    delete state.openingPhone;
    delete state.openingHotel;
    delete state.bane;
    delete state.farewell;
    delete state.deus;
    delete state.smithFinale;
    delete state.epilogue;
    this.templeDefense.clear();
    if (scene.id === 'm3_temple_breach') state.templeBreach = { phase: 'ready', elapsed: 0 };
    if (scene.id === 'm3_temple_defense') {
      state.templeSeal = newTempleDefense(tick);
      if (state.completed.includes('m3_emp') && !state.emp) this.sandbox().zion = Math.min(this.sandbox().zion, 15);
    }
    if (scene.id === 'm3_farewell') state.farewell = newFarewell();
    if (scene.id === 'm3_deus') state.deus = newDeusPact();
    if (scene.id === 'm3_rain') state.smithFinale = newSmithFinale();
    if (scene.id === 'm3_surrender') state.smithFinale = { ...(smithFinale ?? newSmithFinale()), phase: 'assault_ready', elapsed: 0, focus: 0, lane: 0 };
    if (scene.id === 'm3_ceasefire') state.epilogue = newTrilogyEpilogue('ceasefire');
    if (scene.id === 'm3_neo_carried') state.epilogue = newTrilogyEpilogue('neo_carried');
    if (scene.id === 'm3_reset') state.epilogue = newTrilogyEpilogue('reset');
    if (scene.id === 'm3_dawn') state.epilogue = newTrilogyEpilogue('dawn');
    if (scene.id === 'm1_room303') this.openingHotel.reset(tick);
    if (scene.id === 'm1_roofs') state.openingRoof = { phase: 'running', lastTick: tick, attempts: 0, wideAlley: true, ...(roofPursuit ? { pursuit: roofPursuit } : {}) };
    if (scene.id === 'm1_phone_escape') state.openingPhone = { phase: 'running', remaining: OPENING_ESCAPE.phoneSeconds, lastTick: tick, attempts: 0, curbside: true };
    this.restoreWellsSpace();
    if (scene.id === 'm1_mirror' && life.choices.pill === 'red') state.mirrorGuide = { progress: 0, lastTick: tick, done: false, rise: 0 };
    if (scene.id === 'm3_mobil') state.mobil = { phase: 'waiting', elapsed: 0, lastTick: tick, loops: 0 };
    else if (scene.id === 'm3_mobil_release') state.mobil = { phase: 'approaching', elapsed: 0, lastTick: tick, loops: 0 };
    else if (!['m3_family', 'm3_trainman'].includes(scene.id)) delete state.mobil;
    if (scene.id === 'm3_trainman_chase') state.helChase = { phase: 'sighting', elapsed: 0, lastTick: tick };
    else delete state.helChase;
    if (scene.id === 'm3_hel_entry') { state.helElevator = { phase: 'ready', elapsed: 0, lastTick: tick }; this.helElevatorFrames = false; }
    else delete state.helElevator;
    if (scene.id === 'm3_hel_entry') state.helDanceDoor = { phase: 'sealed', elapsed: 0, lastTick: tick };
    else delete state.helDanceDoor;
    if (scene.id === 'm3_hel_entry') this.coatcheck.reset();
    else delete state.helCoatcheck;
    if (scene.id === 'm3_hel_bargain') state.helBargain = { phase: 'armed', elapsed: 0, lastTick: tick, attempts: 0 };
    else delete state.helBargain;
    delete state.baneCopy;
    this.engineering.clear(); state.engineering = scene.id === 'm2_hamann' ? newEngineering() : undefined;
    this.zionMessage.clear(); delete state.zionMessage;
    this.seraphDoor.clear(); delete state.seraphDoor;
    this.bookDoor.clear(); delete state.bookDoor;
    delete state.seraph;
    delete state.burly;
    delete state.chateau;
    delete state.mountain;
    delete state.persephone;
    delete state.keymaker;
    delete state.keyDoor;
    delete state.architect;
    this.sandbox().structures = this.sandbox().structures.filter(structure => structure.id !== 'film:reloaded:door');
    this.sandbox().structures = this.sandbox().structures.filter(structure => structure.id !== 'film:library:bookdoor');
    this.sandbox().structures = this.sandbox().structures.filter(s => s.id !== 'film:apartment:door');
    this.sandbox().structures = this.sandbox().structures.filter(s => s.id !== 'film:bridge:car');
    this.sandbox().structures = this.sandbox().structures.filter(s => s.id !== 'film:office:arrest-car');
    delete state.pills;
    delete state.interrogation;
    if (!['m1_pills', 'm1_mirror'].includes(scene.id)) { delete state.hotel; this.sealHotelDoor(); }
    if (scene.id !== 'm1_bug') {
      delete state.meeting;
      for (const other of this.world.agents.values()) if (!other.controller && other.currentAction?.parameters.meeting) other.currentAction = null;
    }
    for (const other of this.world.agents.values()) if (!other.controller && other.currentAction?.parameters.interrogation) other.currentAction = null;
    for (const other of this.world.agents.values()) if (!other.controller && other.currentAction?.parameters.officeCustody) other.currentAction = null;
    for (const other of this.world.agents.values()) if (!other.controller && other.currentAction?.parameters.sentinel) other.currentAction = null;
    for (const other of this.world.agents.values()) if (!other.controller && other.currentAction?.parameters.interlude) other.currentAction = null;
    for (const other of this.world.agents.values()) if (!other.controller && (other.currentAction?.parameters.oracleVisit || other.currentAction?.parameters.oracleDeparture)) other.currentAction = null;
    for (const other of this.world.agents.values()) if (!other.controller && other.currentAction?.parameters.spoonLesson) other.currentAction = null;
    if (!['m1_spoon', 'm1_oracle'].includes(scene.id)) {
      this.sandbox().structures = this.sandbox().structures.filter(item => item.id !== 'film:oracle:door');
      for (const id of ORACLE_RECEPTION_CAST) {
        const other = this.world.agents.get(id);
        if (!other || other.controller || !other.currentAction?.parameters.oracleReception && !other.currentAction?.parameters.oracleWaiting && !other.currentAction?.parameters.oracleArrival) continue;
        other.currentAction = null; other.currentLocation = CHARACTERS[id].initialLocation; other.position = locationEntrance(other.currentLocation); other.velocity = { x: 0, y: 0, z: 0 };
      }
    }
    for (const other of this.world.agents.values()) if (!other.controller && other.currentAction?.parameters.betrayal) other.currentAction = null;
    for (const other of this.world.agents.values()) if (!other.controller && other.currentAction?.parameters.ambushEscort) other.currentAction = null;
    for (const other of this.world.agents.values()) if (!other.controller && other.currentAction?.parameters.rescue) other.currentAction = null;
    for (const other of this.world.agents.values()) if (!other.controller && other.currentAction?.parameters.government) other.currentAction = null;
    for (const other of this.world.agents.values()) if (!other.controller && other.currentAction?.parameters.airRescue) other.currentAction = null;
    for (const other of this.world.agents.values()) if (!other.controller && other.currentAction?.parameters.matrixEscape) other.currentAction = null;
    for (const other of this.world.agents.values()) if (!other.controller && (other.currentAction?.parameters.theOne || other.currentAction?.parameters.reloaded || other.currentAction?.parameters.catch)) other.currentAction = null;
    for (const other of this.world.agents.values()) if (!other.controller && other.currentAction?.parameters.architect) {
      const gesture = other.currentAction.parameters.architect as ArchitectGesture;
      if (gesture.role === 'architect' && other.status === 'alive' && other.currentLocation === 'film_architect_room') continue;
      other.currentAction = null;
    }
    for (const other of this.world.agents.values()) if (!other.controller && other.currentAction?.parameters.smithFinale) other.currentAction = null;
    for (const other of this.world.agents.values()) if (!other.controller && other.currentAction?.parameters.epilogue) other.currentAction = null;
    for (const other of this.world.agents.values()) if (!other.controller && (other.currentAction?.parameters.recoveryCrew || other.currentAction?.parameters.medical !== undefined || other.currentAction?.parameters.cabin || other.currentAction?.parameters.cabinGuide || other.currentAction?.parameters.construct || other.currentAction?.parameters.truth || other.currentAction?.parameters.download)) other.currentAction = null;
    for (const other of this.world.agents.values()) if (!other.controller && other.currentAction?.parameters.lobbyEntry) other.currentAction = null;
    for (const other of this.world.agents.values()) if (!other.controller && other.currentAction?.parameters.riding) { other.currentAction = null; other.velocity = { x: 0, y: 0, z: 0 }; }
    if (scene.id === 'm1_lobby') this.lobby.reset();
    const actor = this.world.agents.get(state.actor)!;
    for (const other of this.world.agents.values()) if (!other.controller && (other.currentAction?.parameters.basement || other.currentAction?.parameters.tvExit)) other.currentAction = null;
    const incomingHealth = actor.health;
    this.place(actor, scene, state.checkpoint); actor.status = 'alive'; actor.health = ['m1_jump_return', 'm1_smith_question', 'm1_bullet_dodge', 'm1_helicopter', 'm1_rooftop_rescue', 'm2_architect', 'm2_catch', 'm2_stop_sentinels', 'm2_medical', 'm3_hel_entry', 'm3_hel_bargain', 'm3_mobil_release', 'm3_oracle_last', 'm3_oracle_absorbed', 'm3_bane_questions', 'm3_logos_plan', 'm3_zion_prepare', 'm3_maggie_discovery', 'm3_bane'].includes(scene.id) || state.logosEntry || road || custodyArrival || scene.id === 'm3_dock_reunion' || scene.id === 'm3_dock_briefing' || scene.id === 'm3_dock_evacuation' || scene.id === 'm3_shaft_seal' || scene.id === 'm3_temple_defense' || scene.id === 'm3_temple_breach' || scene.id === 'm3_surrender' || crosscut && ['m1_unplugged', 'm1_rescue_decision'].includes(scene.id) || scene.id === 'm1_basement' || scene.id === 'm1_tv_exit' || scene.id === 'm1_wetwall' || scene.id === 'm1_wall_exposed' || scene.id === 'm1_bathroom' && state.wallExposure?.phase === 'done' ? incomingHealth : actor.maxHealth; if (!state.logosEntry && !custodyArrival && !['m2_architect', 'm2_catch', 'm3_dock_briefing', 'm3_dock_evacuation', 'm3_shaft_seal', 'm3_temple_defense', 'm3_temple_breach', 'm3_hel_bargain', 'm3_mobil_release', 'm3_oracle_last', 'm3_oracle_absorbed', 'm3_bane_questions', 'm3_logos_plan', 'm3_zion_prepare', 'm3_maggie_discovery', 'm3_bane'].includes(scene.id)) actor.activeEffects = [];
    if (scene.id === 'm3_rain') { actor.position = filmPosition(scene.set, 0, -78); actor.rotation = 0; state.checkpoint = { ...actor.position }; }
    if (scene.id === 'm1_basement') this.basement.start();
    if (scene.id === 'm1_tv_exit') this.basement.startTv();
    if (scene.id === 'm1_unplugged' && crosscut) this.basement.crosscut.startCounter(tick);
    if (scene.id === 'm1_wetwall') this.wetwall.start();
    if (scene.id === 'm1_wall_exposed') this.sixth.start();
    if (scene.id === 'm1_interrogation') {
      const smith = filmPosition(scene.set, -INTERROGATION_ROOM.seat, 0);
      actor.rotation = Math.atan2(smith.x - actor.position.x, smith.z - actor.position.z);
    }
    if (scene.id === 'm2_room') actor.rotation = Math.PI;
    if (scene.id === 'm2_mountain') actor.rotation = 0;
    if (scene.id === 'm2_trucks' && !road) actor.rotation = Math.PI;
    if (scene.id === 'm2_oracle_message') actor.rotation = 0;
    life.chapter = NEO_CHAPTERS.findIndex(c => c.id === scene.chapter);
    const neo = this.world.agents.get('neo')!;
    neo.isAwakened = FILM_SCENES.findIndex(item => item.id === scene.id) >= FILM_SCENES.findIndex(s => s.id === 'm1_pod');
    const profile = this.sandbox().profiles[actor.id];
    if (profile) { profile.trackedMission = ''; profile.trace = 0; if (!state.logosEntry && !['m2_architect', 'm3_hel_bargain', 'm3_mobil_release', 'm3_oracle_last', 'm3_oracle_absorbed', 'm3_bane_questions', 'm3_logos_plan', 'm3_zion_prepare', 'm3_maggie_discovery', 'm3_bane'].includes(scene.id)) profile.inventory.medkit = Math.max(profile.inventory.medkit, 2); delete profile.job; if (!profile.visited.includes(scene.set)) profile.visited.push(scene.set); }
    this.sandbox().weather = FILM_SETS[scene.set].light === 'storm' || ['m1_bridge', 'm1_bug'].includes(scene.id) ? 'rain' : 'clear';
    this.sandbox().weatherUntil = tick + 100000;
    if (scene.id === 'm2_oracle_message') delete state.zionMessage;
    this.stageCast();
    if (scene.id === 'm1_roofs') this.openingHotel.roofPursuers(0, tick, true);
    if (scene.id === 'm2_oracle_message') this.zionMessage.reset();
    if (scene.id === 'm3_oracle_absorbed') { actor.position = filmPosition(scene.set, -3.5, -24); actor.rotation = 0; state.checkpoint = { ...actor.position }; }
    this.dockEvacuation.frame(actor, 0, tick);
    this.templeDefense.frame(actor, 0, tick);
    if (scene.id === 'm3_dock_briefing') this.dockBriefing.frame(actor, 0, tick);
    if (scene.id === 'm1_bridge') this.bridgeArrivalFrame(actor, 0, tick);
    if (scene.id === 'm3_dock_reunion') this.dockReunionFrame(actor, 0, tick);
    if (scene.id === 'm1_dejavu') this.ambushFrame(actor, 0, tick);
    this.reconcileCast();
    if (scene.id === 'm1_spoon') this.oracleFrame(actor, false, 0, tick);
    if (scene.id === 'm3_oracle_last') {
      const first = life.choices.oracle_first;
      const second = life.choices['m2_bench:2'];
      if (first) state.lastText += first === 'rescue' ? ' 第一次来这里时，你担心 Morpheus 会因你受伤；后来你亲自把他救出。'
        : first === 'doubt' ? ' 第一次来这里时，你追问过一句预言会不会改变人的决定。'
          : ' 第一次来这里时，你选择带着疑问继续观察。';
      if (second) state.lastText += second === 'agency' ? ' 第二次会面后，你仍根据先知的行动而非程序身份判断她。'
        : second === 'care' ? ' 第二次会面后，你记得她也曾为了保护别人付出代价。'
          : ' 第二次会面后，你接受有边界的合作，仍要求彼此承担风险。';
    }
    if (scene.id === 'm3_logos_plan' && life.choices.bane_neural_scan)
      state.lastText += ' Roland 的报告列出 Bane 的疑点；Maggie 留下继续观察，身份与原因仍未查明。';
    if (scene.id === 'm2_burly') {
      state.burly = { phase: 'ready', elapsed: 0, attempt: 0, repelled: 0, staffSwings: 0, assimilation: 0, nextCopyAt: tick };
      state.lastText = burlyText(state.burly);
      const oracle = this.world.agents.get('oracle');
      if (oracle && !oracle.controller) {
        oracle.currentLocation = CHARACTERS.oracle.initialLocation; oracle.position = locationEntrance(oracle.currentLocation);
        oracle.currentAction = null; oracle.targetPosition = null; oracle.currentPath = []; oracle.velocity = { x: 0, y: 0, z: 0 };
      }
    }
    if (scene.id === 'm2_chateau') state.chateau = { phase: 'ready', wave: 1, parries: 0, disarms: 0, attempts: 0, wounded: false };
    if (scene.id === 'm2_trucks' && !state.trucks) state.trucks = { phase: 'duel', elapsed: 0, lastTick: tick, attempt: 0 };
    if (scene.id === 'm3_upper_digger') { state.upperDigger = newUpperDigger(); this.upperDigger.stage(tick); }
    if (scene.id === 'm3_diggers') { state.diggers = newDiggers(); this.diggers.stage(tick); }
    if (scene.id === 'm3_dock_battle') state.dockGunnery = newDockGunnery(tick);
    if (scene.id === 'm2_plan') state.grid = { primary: 'online', emergency: 'online', vigilant: 'active', trinity: 'waiting', phase: 'preparing',
      remaining: GRID_WINDOW_SECONDS, lastTick: tick, reroute: 0, attempts: 0 };
    if (['m2_power', 'm2_vigilant', 'm2_blackout', 'm2_relay', 'm2_backup', 'm2_key_door'].includes(scene.id)) this.grid(tick);
    if (scene.id === 'm2_key_door') state.keyDoor = { portalOpened: false, keyTaken: false };
    if (scene.id === 'm2_architect') state.architect = { phase: 'cycles', sourceReviewed: false, trinityReviewed: false,
      remaining: ARCHITECT_DOOR_SECONDS, lastTick: tick, attempts: 0, room: { elapsed: 0, chairYaw: 0 } };
    if (scene.id === 'm2_architect') this.architectFrame(actor, 0, tick);
    this.sealSourceDoor();
    this.sealArchitectDoors();
    if (scene.id === 'm2_mountain') state.mountain = { phase: 'ground', elapsed: 0, x: MOUNTAIN.launch.x, z: MOUNTAIN.launch.z, altitude: 0, attempt: 0 };
    if (scene.id === 'm2_persephone') state.persephone = { phase: 'offered', elapsed: 0, attempts: 0 };
    if (scene.id === 'm2_library') {
      state.keymaker = { x: EXILES.keymaker.x, z: EXILES.keymaker.z, phase: 'hidden', separated: 0, setbacks: 0 };
      this.keymakerFrame(actor, 0, tick);
    }
    if (scene.id === 'm2_merovingian' && life.choices.oracle_second_lead && !life.choices.oracle_second_prepared) {
      const answer = life.choices['m2_bench:2']; const inventory = this.sandbox().profiles[actor.id].inventory;
      const preparation = answer === 'agency' ? '你核对过约见地址与程序入口，备好 8 份破解代码。'
        : answer === 'care' ? '你记住先知对流亡者的提醒，同行者带来两份急救包。'
          : '你接受一次有边界的合作，船员为团队带来一枚协作信标。';
      if (answer === 'agency') inventory.code += 8;
      else if (answer === 'care') inventory.medkit += 2;
      else inventory.beacon++;
      life.choices.oracle_second_prepared = answer ?? 'trust'; state.lastText += ` ${preparation}`;
      life.journal.unshift({ day: life.day, time: this.world.timeOfDay, title: '带着先知的线索赴约', text: preparation });
    }
    if (scene.id === 'm3_zion_prepare' && life.choices.zion_residents_contacted) state.lastText += ' 居住层的两份寻人请求已列入联络簿，撤离名单有了对应家属。';
    if (scene.id === 'm3_dock_battle' && !life.choices.zion_dock_supplies_used) {
      const supplies = Number(Boolean(life.choices.zion_ship_charged)) + Number(Boolean(life.choices.zion_lock_reported));
      if (supplies) { this.sandbox().profiles[actor.id].inventory.medkit += supplies; life.choices.zion_dock_supplies_used = String(supplies); state.lastText += ` 已整理的补给与部署带来 ${supplies} 份急救包。`; }
    }
    if (scene.id === 'm3_temple_defense' && life.choices.zion_residents_contacted && !life.choices.zion_care_supplies_used) {
      this.sandbox().profiles[actor.id].inventory.medkit++; life.choices.zion_care_supplies_used = '1';
      state.lastText += ' 联络簿上的家属已找到避难区；互助小组留下一份急救包。';
    }
    if (scene.id === 'm1_wake_up') {
      state.contact = fromWells ? { phase: 'arrival', elapsed: 0, chairMotion: 'seated', propMotion: 'minidisc' } : { phase: 'idle', elapsed: 0 };
      this.apartmentFrame(actor, 0, tick);
    }
    if (scene.id === 'm1_wake_again') { state.wakeCall = { phase: 'waking', elapsed: 0, nightmare: state.office?.outcome !== 'escaped' }; this.apartmentFrame(actor, 0, tick); }
    if (scene.id === 'm1_club') { state.club = { phase: 'crowd', elapsed: 0 }; this.clubFrame(actor, 0, tick); }
    if (scene.id === 'm1_morning') { state.morning = { phase: 'home', elapsed: 0 }; this.morningFrame(actor, 0, tick); }
    if (scene.id === 'm1_boss') { state.workday = { phase: 'waiting', elapsed: 0 }; this.workdayFrame(actor, 0, tick); }
    if (scene.id === 'm1_office_escape') this.office.start(tick);
    if (scene.id === 'm1_pod') this.awakeningFrame(actor, 0, tick);
    if (scene.id === 'm1_recovery') {
      state.awakening = { kind: 'recovery', elapsed: 0, started: false };
      this.awakeningFrame(actor, 0, tick);
    }
    if (scene.id === 'm1_cabin') {
      state.awakening = { kind: 'cabin', elapsed: 0, started: false }; state.cabinEscort = { progress: 0 };
      this.awakeningFrame(actor, 0, tick);
    }
    if (scene.id === 'm1_jump_return') {
      state.training = { kind: 'jump_return', elapsed: 0, started: false };
      this.trainingFrame(actor, 0, tick);
    }
    if (truthScene(scene.id)) {
      state.truthRecovery = { phase: scene.id === 'm1_truth_exit' ? 'ready' : 'unplug', elapsed: 0 };
      this.truthFrame(actor, 0, tick);
    }
    if (scene.id === 'm1_construct') {
      this.sandbox().structures.push(...CONSTRUCT_FURNITURE.map((part, i) => ({ id: `film:construct:${i}`, kind: 'barricade' as const,
        owner: 'matrix', matrix: true, health: 1, position: filmPosition(scene.set, part.x, part.z),
        film: { scene: scene.id, width: part.width, depth: part.depth, height: part.height } })));
      state.constructArrival = { phase: 'ready', elapsed: 0 };
      this.awakeningFrame(actor, 0, tick);
    }
    if (scene.id === 'm1_download') {
      state.training = { kind: 'download', elapsed: 0, started: false };
      state.downloadSetup = { phase: 'greeting', elapsed: 0, progress: 0 };
      const morpheus = this.world.agents.get('morpheus');
      if (morpheus && !morpheus.controller && morpheus.status === 'alive') {
        const root = trainingRoot({ kind: 'download', elapsed: 0, started: false }, 'morpheus');
        this.place(morpheus, scene, filmPosition(scene.set, root.x, root.z)); morpheus.rotation = root.yaw;
      }
      this.trainingFrame(actor, 0, tick);
    }
    if (scene.id === 'm1_dojo') state.dojo = { dodged: false, combo: 0, hits: 0 };
    if (scene.id === 'm1_bug') this.meetingFrame(actor, false, 0, tick);
    if (scene.id === 'm1_sentinels') {
      state.sentinel = { phase: 'ready', elapsed: 0, noise: 0, attempt: 0 };
      this.sentinelFrame(actor, { movement: 0, sprint: false, jump: false }, 0, tick);
    }
    const interlude = interludeKind(scene.id);
    if (interlude) {
      state.interlude = { kind: interlude, phase: 'ready', elapsed: 0 };
      this.interludeFrame(actor, 0, tick);
    }
    if (scene.id === 'm1_bathroom' || scene.id === 'm1_unplugged' && !crosscut) {
      state.betrayal = { kind: scene.id === 'm1_bathroom' ? 'bathroom' : 'unplugged', phase: 'ready', elapsed: 0, attempt: 0, repels: 0, rescued: 0, sixth: scene.id === 'm1_bathroom' && state.wallExposure?.phase === 'done' ? true : undefined };
      if (state.betrayal.sixth) state.betrayal.fight = newBathroomFight();
      this.betrayalFrame(actor, 0, tick);
    }
    if (scene.id === 'm1_rescue_decision') {
      state.rescue = { phase: 'briefing_ready', elapsed: 0 };
      this.prepareOracleRescue(); this.rescueFrame(actor, 0, tick);
    }
    if (scene.id === 'm1_guns') {
      state.rescue = { phase: 'racks_ready', elapsed: 0 };
      this.rescueFrame(actor, 0, tick);
    }
    if (scene.id === 'm1_lobby') {
      state.rescue ??= { phase: 'equipped', elapsed: 0, loadout: 'rifle' };
      state.rescue.phase = 'equipped'; state.rescue.elapsed = 0; state.rescue.loadout ??= 'rifle';
    }
    if (scene.id === 'm1_smith_question') {
      state.government = { kind: 'questioning', phase: 'ready', elapsed: 0, attempt: 0, resolve: 1 };
      this.governmentFrame(actor, false, 0, tick);
    }
    if (scene.id === 'm1_bullet_dodge') {
      state.government = { kind: 'rooftop', phase: 'ready', elapsed: 0, attempt: 0, dodges: 0, wounds: 0, resolved: [] };
      this.governmentFrame(actor, false, 0, tick);
    }
    if (scene.id === 'm1_helicopter') {
      state.airRescue = { kind: 'office', phase: 'ready', elapsed: 0, attempt: 0, suppression: 0, bursts: 0 };
      this.airRescueFrame(actor, false, 0, tick);
    }
    if (scene.id === 'm1_rooftop_rescue') {
      state.airRescue = { kind: 'roof', phase: 'ready', elapsed: 0, attempt: 0, grip: 1, braces: 0, misses: 0, resolved: [] };
      this.airRescueFrame(actor, false, 0, tick);
    }
    if (scene.id === 'm1_subway') {
      state.matrixEscape = { kind: 'subway', phase: 'ready', elapsed: 0, attempt: 0, checkpoint: 'duel', hits: 0, dodges: 0,
        pursuit: 0, segment: 0, possessions: 0, resolved: [] };
      this.matrixEscapeFrame(actor, { movement: 0, sprint: false }, 0, tick);
    }
    if (scene.id === 'm1_city_chase') {
      state.matrixEscape = { kind: 'city', phase: 'ready', elapsed: 0, attempt: 0, checkpoint: 'street', hits: 0, dodges: 0,
        pursuit: 0, segment: 0, possessions: 0, resolved: [] };
      this.matrixEscapeFrame(actor, { movement: 0, sprint: false }, 0, tick);
    }
    if (scene.id === 'm1_death' || scene.id === 'm1_return' || scene.id === 'm1_final_call') {
      const kind = scene.id === 'm1_death' ? 'death' : scene.id === 'm1_return' ? 'return' : 'flight';
      state.theOne = { kind, phase: 'ready', elapsed: 0, attempt: 0, checkpoint: kind === 'death' ? 'door' : kind === 'return' ? 'bullets' : 'phone',
        signal: 0, hits: 0, blocks: 0, deadline: 0, altitude: 0, flightX: 0, flightZ: 0, resolved: [] };
      this.theOneFrame(actor, { x: 0, z: 0, sprint: false, jump: false, focus: false }, 0, tick);
    }
    if (scene.id === 'm2_dream' || scene.id === 'm2_meeting') {
      state.reloaded = newReloaded(scene.id === 'm2_dream' ? 'dream' : 'meeting');
      this.reloaded.frame(actor, { x: 0, focus: false }, 0, tick);
    }
    if (scene.id === 'm2_catch') { state.catch = newCatch(); this.catch.frame(actor, { x: 0, z: 0, focus: false }, 0, tick); }
    if (scene.id === 'm2_ship_lost') state.shipLoss = { phase: 'briefing', remaining: RELOADED_FINALE.evacuationSeconds, lastTick: tick, attempts: 0 };
    if (scene.id === 'm2_stop_sentinels') state.tunnel = { phase: 'running', remaining: RELOADED_FINALE.sentinelSeconds, focus: 0, lastTick: tick, attempts: 0 };
    if (scene.id === 'm2_bane_copy') state.baneCopy = { progress: 0, escort: { progress: 0 } };
    if (scene.id === 'm3_bane') { this.ensureBane(tick); this.banePose(actor, tick); }
    if (scene.id === 'm3_farewell') this.placeFarewell(actor, tick);
    if (['m3_rain', 'm3_surrender'].includes(scene.id)) this.placeSmithFinale(actor, tick);
    if (['m3_ceasefire', 'm3_neo_carried', 'm3_reset', 'm3_dawn'].includes(scene.id)) this.placeEpilogue(actor, tick);
    if (scene.id === 'm2_seraph') state.seraph = { dodges: 0, counters: 0, attempts: 0 };
    if (scene.id === 'm2_catch' && life.choices.trinity_dream) state.lastText += life.choices.trinity_dream === 'clear' ? '你认出了梦里的破窗、枪口与坠落方向；这次仍有机会作出行动。' : '这座大楼让你想起那个破碎的梦。';
    if (scene.id === 'm1_bug' && state.office?.outcome === 'escaped') state.lastText = '你没有被特工带走。Switch 仍要求做安全检查，确认没有追踪装置。';
  }
  private stageCast(): void {
    this.sealResetFacade();
    const scene = this.scene!; this.seraphDoor.seal(); this.bookDoor.seal();
    if (this.state!.bookDoor && !this.state!.visiting && scene.id === 'm2_library') { this.bookDoor.stage(); return; }
    if (this.state!.seraphDoor && !this.state!.visiting && ['m2_seraph','m2_backdoors'].includes(scene.id)) { this.seraphDoor.stage(); return; }
    if (scene.id === 'm2_oracle_message' && !this.state!.visiting && this.state!.zionMessage) { this.zionMessage.stage(); return; }
    this.nebEscape.seal(); this.sealSentinelControls(); this.sealSignal(); this.sealMedical(); this.sealMobil();
    if (scene.id === 'm2_vigilant') {
      const link = this.world.agents.get('link');
      if (link && link.status === 'alive' && !link.controller) {
        this.place(link, scene, filmPosition(scene.set, TRINITY_RELAY.link.x, TRINITY_RELAY.link.z)); link.rotation = TRINITY_RELAY.link.yaw;
        link.currentAction = { type: 'idle', parameters: { resolved: true, trinityRelay: { phase: 'review', elapsed: 0, role: 'link' } }, startedAt: this.state!.enteredAt, duration: 1e9, progress: 0 };
      }
      return;
    }
    if (scene.id === 'm2_relay') { this.trinityRelay.frame(this.world.agents.get(this.state!.actor)!, 0, this.world.simulationTick); return; }
    if (scene.id === 'm3_oracle_request') { this.oracleRequest.frame(this.world.agents.get(this.state!.actor)!, 0, this.world.simulationTick); return; }
    if (scene.id === 'm3_oracle_last') { this.oracleLast.frame(this.world.agents.get(this.state!.actor)!, 0, this.world.simulationTick); return; }
    if (scene.id === 'm3_bane_questions') { this.baneInquiry.frame(this.world.agents.get(this.state!.actor)!, 0, this.world.simulationTick); return; }
    if (scene.id === 'm3_bane') { this.banePose(this.world.agents.get(this.state!.actor)!, this.world.simulationTick); return; }
    if (scene.id === 'm3_maggie_discovery') { this.maggieDiscovery.frame(this.world.agents.get(this.state!.actor)!, 0, this.world.simulationTick); return; }
    if (scene.id === 'm3_zion_prepare') { this.zionDeployment.frame(this.world.agents.get(this.state!.actor)!, 0, this.world.simulationTick); return; }
    if (scene.id === 'm3_logos_plan') { this.hammerBriefing.frame(this.world.agents.get(this.state!.actor)!, 0, this.world.simulationTick); return; }
    if (scene.id === 'm3_hammer_tunnels') { this.hammerHandoverFrame(this.world.agents.get(this.state!.actor)!, 0, this.world.simulationTick); return; }
    if (['m3_defense', 'm3_sun'].includes(scene.id)) { this.logosFrame(this.world.agents.get(this.state!.actor)!); return; }
    if (scene.id === 'm3_oracle_absorbed') { this.oracleAbsorption.frame(this.world.agents.get(this.state!.actor)!, 0, this.world.simulationTick); return; }
    if (scene.id === 'm3_hel_garage') { this.helGarage.frame(this.world.agents.get(this.state!.actor)!, 0, this.world.simulationTick); return; }
    if (scene.id === 'm3_hel_entry' && this.state!.step === 0) { this.helElevatorFrame(this.world.agents.get(this.state!.actor)!, 0, this.world.simulationTick); this.sealHelDanceDoor(); return; }
    if (scene.id === 'm3_trainman_chase') { this.trainmanChase.frame(this.world.agents.get(this.state!.actor)!, 0, this.world.simulationTick); return; }
    if (scene.id === 'm2_plan') { this.sourceBriefing.frame(this.world.agents.get(this.state!.actor)!, 0, this.world.simulationTick); return; }
    if (scene.id === 'm2_power') {
      const ghost = this.world.agents.get('ghost');
      if (ghost && ghost.status === 'alive' && !ghost.controller) this.place(ghost, scene, filmPosition(scene.set, 5, 15));
      return;
    }
    if (scene.id === 'm2_blackout') { this.primaryDemolition.frame(this.world.agents.get(this.state!.actor)!, 0, this.world.simulationTick); return; }
    if (['m3_dock_briefing', 'm3_dock_evacuation', 'm3_shaft_seal', 'm3_temple_defense', 'm3_temple_breach'].includes(scene.id)) return;
    if (scene.id === 'm1_basement' || scene.id === 'm1_tv_exit' || scene.id === 'm1_unplugged' && this.state!.tvExit?.crosscut) { this.basement.frame(this.world.agents.get(this.state!.actor)!, {}, 0, this.world.simulationTick); return; }
    if (scene.id === 'm1_wall_exposed') { this.sixth.frame(this.world.agents.get(this.state!.actor)!, { crouch: false, yaw: 0 }, 0, this.world.simulationTick); return; }
    if (scene.id === 'm1_bathroom' && this.state!.wallExposure?.phase === 'done') return;
    if (scene.id === 'm1_wetwall') { const actor = this.world.agents.get(this.state!.actor)!; this.wetwall.frame(actor, { climb: 0, jump: false }, 0, this.world.simulationTick); return; }
    if (['m1_death', 'm1_return', 'm1_final_call', 'm2_dream', 'm2_meeting', 'm2_catch'].includes(scene.id)) return;
    if (scene.id === 'm2_trucks' && this.state!.trucks?.road) { this.truckRoad.frame(this.world.agents.get(this.state!.actor)!, 0, this.world.simulationTick); return; }
    scene.cast.forEach((id, i) => {
      const actor = this.world.agents.get(id);
      if (!actor || actor.controller || actor.id === this.state!.actor || this.unavailable(id)
        || scene.id === 'm2_bane_copy' && id === 'malachi' && (actor.status !== 'alive' || actor.health <= 0)
        || id === 'seraph' && ['m2_seraph','m2_backdoors'].includes(scene.id) && (actor.status !== 'alive' || actor.health <= 0)
        || ['keymaker','persephone'].includes(id) && ['m2_library','m2_chateau'].includes(scene.id) && (actor.status !== 'alive' || actor.health <= 0)
        || ['m1_jump', 'm1_jump_return', 'm2_stop_sentinels', 'm2_medical', 'm3_hel_bargain', 'm3_mobil_release', 'm3_oracle_last', 'm3_bane'].includes(scene.id) && (actor.status !== 'alive' || actor.health <= 0)) return;
      if (scene.id === 'm2_architect' && actor.status !== 'alive') return;
      if (scene.id === 'm2_ship_lost' && actor.status !== 'alive') return;
      if (scene.id === 'm3_dock_reunion' && (id === 'zee' || DOCK_REUNION.crew.includes(id as typeof DOCK_REUNION.crew[number]))) return;
      if (scene.id === 'm1_dejavu' && this.state!.ambushApproach) return;
      if (id === 'trinity' && this.state?.hotel && scene.id !== 'm1_mirror') return;
      // Cast stands clear of the playable aisle and its interaction targets.
      this.place(actor, scene, filmPosition(scene.set, (i % 2 ? 1 : -1) * (10 + Math.floor(i / 2) * 2), -6 + Math.floor(i / 2) * 8));
      const zion = ZION_CAST[scene.id]?.[id];
      if (zion) { actor.position = filmPosition(scene.set, zion.x, zion.z); actor.rotation = zion.yaw; }
      if (scene.set === 'film_oracle_home') {
        if (id === 'oracle') actor.position = filmPosition(scene.set, -7, -22);
        else if (id === 'spoon_boy') actor.position = filmPosition(scene.set, -9, 8);
        else actor.position = filmPosition(scene.set, i % 2 ? 10 : -10, 5 + Math.floor(i / 2) * 6);
      }
      if (!zion) actor.rotation = i % 2 ? -Math.PI / 2 : Math.PI / 2;
      if (scene.id === 'm3_oracle_last' || scene.id === 'm3_oracle_absorbed') {
        const spots: Record<string, [number, number, number]> = { oracle: [-7, -22, 0], sati: [5, -17, -Math.PI / 2], seraph: [1, 9, Math.PI], smith: [0, 40, Math.PI] };
        const spot = spots[id]; if (spot) { actor.position = filmPosition(scene.set, spot[0], spot[1]); actor.rotation = spot[2]; }
      }
      if (scene.id === 'm1_roofs' && id === 'agent_brown') { actor.position = filmPosition(scene.set, 0, 43); actor.rotation = Math.PI; }
      if (scene.id === 'm1_lobby' && id === 'trinity') { actor.position = filmPosition(scene.set, -4, 30); actor.rotation = Math.PI; }
      if (scene.id === 'm1_lobby' && id === 'citizen_12') { actor.position = filmPosition(scene.set, 0, 20.8); actor.rotation = 0; }
      if (scene.id === 'm1_recovery') {
        const recoveryCrew = { morpheus: [-3.8, -20, -2.15], trinity: [-10.5, -15.5, 2.7], tank: [6.5, -5, -2.8], dozer: [MEDICAL_OPERATOR.x, MEDICAL_OPERATOR.z, MEDICAL_OPERATOR.yaw] } as const;
        const position = recoveryCrew[id as keyof typeof recoveryCrew];
        if (position) { actor.position = filmPosition(scene.set, position[0], position[1]); actor.rotation = position[2]; }
      }
      if (scene.id === 'm1_cabin') {
        const crew = { morpheus: CABIN.morpheus, tank: { x: 11, z: 1, yaw: -Math.PI / 2 },
          dozer: { x: -11, z: 1, yaw: Math.PI / 2 }, trinity: { x: -4, z: 11, yaw: Math.PI },
          apoc: { x: -12, z: 10, yaw: Math.PI / 2 }, switch: { x: 12, z: 10, yaw: -Math.PI / 2 }, mouse: { x: 0, z: 14, yaw: Math.PI } };
        const root = crew[id as keyof typeof crew];
        if (root) { actor.position = filmPosition(scene.set, root.x, root.z); actor.rotation = root.yaw; }
      }
      if (scene.id === 'm1_construct' && id === 'morpheus') { actor.position = filmPosition(scene.set, CONSTRUCT_REVEAL.morpheus.x, CONSTRUCT_REVEAL.morpheus.z); actor.rotation = CONSTRUCT_REVEAL.morpheus.yaw; }
      if (scene.id === 'm1_desert' && id === 'morpheus') {
        actor.position = filmPosition(scene.set, DESERT_REVEAL.morpheus.x, DESERT_REVEAL.morpheus.z); actor.rotation = DESERT_REVEAL.morpheus.yaw;
        actor.currentAction = { type: 'idle', parameters: { resolved: true, filmPose: 'desert', seated: true,
          reveal: { kind: 'desert', elapsed: this.state!.awakening?.kind === 'desert' ? this.state!.awakening.elapsed : 0, role: 'morpheus' } },
          startedAt: this.state!.enteredAt, duration: 1e9, progress: 0 };
      }
      if (!['m2_architect', 'm2_stop_sentinels', 'm2_medical', 'm3_hel_bargain', 'm3_mobil_release', 'm3_oracle_last', 'm3_bane'].includes(scene.id) && !(scene.id === 'm1_interrogation' && this.state!.office?.outcome === 'captured')) {
        actor.status = 'alive';
        if (!(['m1_smith_question', 'm1_bullet_dodge', 'm1_helicopter', 'm1_rooftop_rescue'].includes(scene.id) && ['neo', 'trinity', 'morpheus'].includes(id)) && !(scene.id === 'm1_rescue_decision' && id === 'tank') && !(scene.id === 'm2_bane_copy' && id === 'malachi') && !(id === 'seraph' && ['m2_seraph','m2_backdoors'].includes(scene.id)) && !(['keymaker','persephone'].includes(id) && ['m2_library','m2_chateau'].includes(scene.id))) actor.health = actor.maxHealth;
      }
      if (['m1_spoon', 'm1_oracle'].includes(scene.id)) {
        const pose = ORACLE_WAITING_CAST[id as keyof typeof ORACLE_WAITING_CAST];
        if (pose) {
          actor.position = filmPosition(scene.set, pose.x, pose.z); actor.rotation = pose.yaw;
          actor.currentAction = { type: 'idle', parameters: { resolved: true, seated: true, floorSeated: pose.kind !== 'watching',
            oracleWaiting: { kind: pose.kind, elapsed: this.state!.oracle?.waitingTime ?? 0 } }, startedAt: this.state!.enteredAt, duration: 1, progress: 0 };
        }
        if (id === 'oracle_priestess') {
          const pose = oracleReceptionRoot(this.state!.oracle?.reception ?? { phase: 'waiting', progress: 0, elapsed: 0 });
          actor.position = filmPosition(scene.set, pose.x, pose.z); actor.rotation = pose.yaw;
        }
      }
      if (id === 'spoon_boy' && ['m1_spoon', 'm1_oracle'].includes(scene.id)) {
        actor.rotation = .7;
        actor.currentAction = { type: 'idle', parameters: { seated: true, floorSeated: true, spoon: 1 }, startedAt: this.state!.enteredAt, duration: 100000, progress: 0 };
      }
      if (scene.id === 'm1_pills' && id === 'morpheus') {
        const hotelWelcome = this.state!.hotel?.welcome;
        if (this.state!.hotel && hotelWelcome?.phase !== 'done') {
          const welcome = hotelWelcome ?? { phase: 'approach' as const, elapsed: 0 };
          const pose = lafayetteWelcomeRoot(welcome, 'morpheus');
          actor.position = filmPosition(scene.set, pose.x, pose.z); actor.rotation = pose.yaw;
          actor.currentAction = { type: 'idle', parameters: { welcome: { ...welcome, role: 'morpheus' } }, startedAt: this.state!.enteredAt, duration: 100000, progress: 0 };
        } else {
          actor.position = filmPosition(scene.set, -PILL_ROOM.seat, PILL_ROOM.z); actor.rotation = Math.PI / 2;
          actor.currentAction = { type: 'idle', parameters: { seated: true, pills: { phase: 'offering', elapsed: 0, role: 'morpheus' } }, startedAt: this.state!.enteredAt, duration: 100000, progress: 0 };
        }
      }
      if (scene.id === 'm1_mirror') {
        const crew: Record<string, [number, number, number]> = {
          morpheus: [-3, -17, -1.43], trinity: [MIRROR_TRINITY.x, MIRROR_TRINITY.z, MIRROR_TRINITY.yaw], apoc: [1, -17, 1.57], switch: [-3, -22, 0], cypher: [9, -18.5, -1.57],
        };
        const station = crew[id];
        if (station) { actor.position = filmPosition(scene.set, station[0], station[1]); actor.rotation = station[2]; }
        if (id === 'morpheus' && this.state?.mirrorGuide) {
          const pose = mirrorGuidePose(this.state.mirrorGuide.progress);
          actor.position = filmPosition(scene.set, pose.x, pose.z); actor.rotation = pose.yaw;
          actor.currentAction = { type: 'idle', parameters: { seated: this.state.mirrorGuide.progress === 0 && (this.state.mirrorGuide.rise ?? 0) === 0,
            mirrorGuide: this.state.mirrorGuide.progress, mirrorRise: this.state.mirrorGuide.rise ?? (this.state.mirrorGuide.progress > 0 ? 1 : 0) }, startedAt: this.state.enteredAt, duration: 100000, progress: 0 };
        }
      }
      if (scene.id === 'm1_interrogation' && INTERROGATION_CAST.includes(id as typeof INTERROGATION_CAST[number])) {
        const role = id as typeof INTERROGATION_CAST[number];
        const pose = interrogationRoot({ phase: 'file', elapsed: 0, approach: { x: 0, z: 0, yaw: 0 } }, role);
        actor.position = filmPosition(scene.set, pose.x, pose.z); actor.rotation = pose.yaw;
        actor.currentAction = { type: 'idle', parameters: { interrogation: { phase: 'file', elapsed: 0, role } }, startedAt: this.state!.enteredAt, duration: 100000, progress: 0 };
      }
      if (scene.id === 'm1_jump' && id === 'morpheus') {
        const pose = trainingRoot(this.state?.training ?? { kind: 'jump', elapsed: 0, started: false }, 'morpheus');
        actor.position = filmPosition(scene.set, pose.x, pose.z); actor.position.y += pose.y; actor.rotation = pose.yaw;
      }
      if (scene.id === 'm2_seraph' && id === 'seraph') { actor.position = filmPosition(scene.set, 0, -8); actor.rotation = 0; }
      if (scene.id === 'm2_burly' && id === 'smith') { actor.position = filmPosition(scene.set, 0, -8); actor.rotation = 0; }
      if (scene.id === 'm3_farewell' && id === 'trinity') {
        const encounter = this.state!.farewell ?? newFarewell(); const pose = farewellPose(encounter);
        actor.position = filmPosition(scene.set, pose.trinity.x, pose.trinity.z); actor.rotation = pose.trinity.yaw;
        actor.health = Math.max(1, Math.ceil(actor.maxHealth * .08));
        actor.currentAction = { type: 'idle', parameters: { resolved: true, floorSeated: true,
          farewell: { ...encounter, role: 'trinity' } }, startedAt: this.state!.enteredAt, duration: 100000, progress: 0 };
      }
      if (scene.id === 'm3_deus' && id === 'deus_ex_machina') {
        actor.position = filmPosition(scene.set, 0, -47); actor.position.y -= 24; actor.rotation = 0;
        actor.currentAction = null;
      }
      if (scene.id === 'm2_merovingian') {
        const seats: Record<string, [number, number, number]> = { merovingian: [0, -27, 0], persephone: [-5, -27, .5],
          morpheus: [-7, -17, Math.PI], trinity: [7, -17, Math.PI], twin1: [-14, -25, .7], twin2: [14, -25, -.7] };
        const seat = seats[id]; if (seat) { actor.position = filmPosition(scene.set, seat[0], seat[1]); actor.rotation = seat[2];
          actor.currentAction = { type: 'idle', parameters: { seated: ['merovingian', 'persephone'].includes(id) }, startedAt: this.state!.enteredAt, duration: 100000, progress: 0 }; }
      }
      if (scene.id === 'm2_persephone') {
        const positions: Record<string, [number, number, number]> = { persephone: [23.4, 22.5, -.9], trinity: [18.5, 20.2, 1], morpheus: [17.5, 17.2, 1] };
        const spot = positions[id]; if (spot) { actor.position = filmPosition(scene.set, spot[0], spot[1]); actor.rotation = spot[2]; }
      }
      if (scene.id === 'm2_library') {
        const positions: Record<string, [number, number, number]> = { keymaker: [EXILES.keymaker.x, EXILES.keymaker.z, 0],
          persephone: [-4, -4, Math.PI], morpheus: [-7, 9, Math.PI], trinity: [7, 9, Math.PI],
          cain: [-7, -7, 0], abel_mero: [7, -7, 0] };
        const spot = positions[id]; if (spot) { actor.position = filmPosition(scene.set, spot[0], spot[1]); actor.rotation = spot[2]; }
      }
      if (scene.id === 'm2_backdoors' && id === 'seraph') { actor.position = filmPosition(scene.set, 2.5, 44); actor.rotation = Math.PI; }
      if (scene.id === 'm2_architect' && id === 'architect') {
        const encounter = this.state!.architect, room = encounter?.room;
        actor.position = filmPosition(scene.set, ARCHITECT_ROOM.chair.x, ARCHITECT_ROOM.chair.z); actor.rotation = room?.chairYaw ?? 0;
        actor.currentAction = { type: 'idle', parameters: { seated: true, resolved: true,
          architect: { role: 'architect', phase: encounter?.phase ?? 'cycles', elapsed: room?.elapsed ?? 0, chairYaw: room?.chairYaw ?? 0 } satisfies ArchitectGesture }, startedAt: this.state!.enteredAt, duration: 100000, progress: 0 };
      }
      if (scene.id === 'm2_key_door') {
        const positions: Record<string, [number, number, number]> = { keymaker: [2, -37, 0], morpheus: [-2, -31, 0], smith: [0, -25, 0] };
        const spot = positions[id]; if (spot) { actor.position = filmPosition(scene.set, spot[0], spot[1]); actor.rotation = spot[2]; }
      }
      if (scene.id === 'm2_bench' && id === 'oracle') {
        actor.position = filmPosition(scene.set, -9, -20); actor.rotation = 0;
        actor.currentAction = { type: 'idle', parameters: { seated: true }, startedAt: this.state!.enteredAt, duration: 100000, progress: 0 };
      }
      if ((scene.id === 'm1_bridge' || scene.id === 'm1_bug') && MEETING_CAST.includes(id as typeof MEETING_CAST[number])) {
        const encounter: MeetingEncounter = this.state!.meeting ?? { phase: 'ready', elapsed: 0, bugged: false, approach: { ...MEETING_CAR.approach, yaw: -Math.PI / 2 } };
        const role = id as typeof MEETING_CAST[number]; const arrival = this.state!.bridgeArrival;
        const car = arrival && !this.state!.meeting ? arrival.parkedRoadTime === undefined ? bridgeArrivalPose(arrival.elapsed)
          : meetingCarPose({ phase: 'ready', elapsed: 0, roadTime: arrival.parkedRoadTime }) : undefined;
        const pose = meetingRoot(encounter, role, car);
        actor.position = filmPosition(scene.set, pose.x, pose.z); actor.rotation = pose.yaw;
        actor.currentAction = { type: 'idle', parameters: { meeting: { phase: encounter.phase, elapsed: encounter.elapsed, bugged: encounter.bugged, roadTime: encounter.roadTime ?? arrival?.parkedRoadTime, role } }, startedAt: this.state!.enteredAt, duration: 100000, progress: 0 };
      }
      if (scene.id === 'm2_freeway') actor.position = filmPosition(scene.set, id === 'keymaker' ? 19 : 20, id === 'keymaker' ? 660 : -660);
      if (scene.id === 'm2_garage') {
        const poses: Record<string, [number, number, number]> = {
          morpheus: [2.7, 14, Math.PI], keymaker: [3.5, 10.5, Math.PI],
          twin1: [GARAGE.twins[0].x, GARAGE.twins[0].z, 0], twin2: [GARAGE.twins[1].x, GARAGE.twins[1].z, 0],
        };
        const pose = poses[id]; if (pose) { actor.position = filmPosition(scene.set, pose[0], pose[1]); actor.rotation = pose[2]; }
      }
      if (scene.id === 'm2_trucks') {
        const poses: Record<string, [number, number, number]> = {
          keymaker: [TRUCKS.keymaker.x, TRUCKS.keymaker.z, TRUCKS.roof.height],
          agent_johnson: this.state!.trucks?.phase === 'collision'
            ? [TRUCKS.roof.x, 14, .5] : [TRUCKS.johnson.x, TRUCKS.johnson.z, TRUCKS.roof.height],
          niobe: [TRUCKS.niobe.x, TRUCKS.niobe.z, .5], neo: [TRUCKS.morpheus.x, -58, 23],
        };
        const pose = poses[id]; if (pose) {
          actor.position = { ...filmPosition(scene.set, pose[0], pose[1]), y: FILM_SETS[scene.set].center.y + pose[2] };
          if (id === 'niobe') actor.currentAction = { type: 'idle', parameters: { seated: true }, startedAt: this.state!.enteredAt, duration: 100000, progress: 0 };
          if (id === 'agent_johnson' && this.state!.trucks?.phase === 'collision') actor.currentAction = { type: 'idle', parameters: { seated: true }, startedAt: this.state!.enteredAt, duration: 100000, progress: 0 };
          if (id === 'neo') actor.currentAction = { type: 'move_to', parameters: { truckFlight: true, resolved: true }, startedAt: this.state!.enteredAt, duration: 100000, progress: 0 };
        }
      }
      if (scene.id === 'm2_ship_lost') {
        const spots: Record<string, [number, number, number]> = { neo: [2, 22, 0], morpheus: [-1.5, 24, 0], trinity: [5, 24, 0], link: [4, 1, Math.PI] };
        const spot = spots[id]; if (spot) { actor.position = filmPosition(scene.set, spot[0], spot[1]); actor.rotation = spot[2]; }
      }
      if (scene.id === 'm2_stop_sentinels') {
        const spots: Record<string, [number, number, number]> = { trinity: [-6, -35, 0], morpheus: [6, -35, 0], link: [0, -40, 0] };
        const spot = spots[id]; if (spot) { actor.position = filmPosition(scene.set, spot[0], spot[1]); actor.rotation = spot[2]; }
      }
      if (scene.id === 'm2_medical') {
        const spots: Record<string, [number, number, number]> = { neo: [-10, -23, 0], bane: [10, -23, 0], maggie: [-13, -21, Math.PI], morpheus: [2, -16, Math.PI], roland: [0, -18, 0] };
        const spot = spots[id]; if (spot) { actor.position = filmPosition(scene.set, spot[0], spot[1]); actor.rotation = spot[2]; }
        if (id === 'neo' || id === 'bane') actor.currentAction = { type: 'move_to', parameters: { resolved: true, finaleComa: true }, startedAt: this.state!.enteredAt, duration: 1e9, progress: 0 };
      }
      if (scene.id === 'm3_bane_questions') {
        const spots: Record<string, [number, number, number]> = { bane: [8, -19, Math.PI], maggie: [-12, -24, Math.PI / 2] };
        const spot = spots[id]; if (spot) { actor.position = filmPosition(scene.set, spot[0], spot[1]); actor.rotation = spot[2]; }
      }
      if (scene.id === 'm3_logos_plan') {
        const spots: Record<string, [number, number, number]> = { niobe: [0, -20, 0], roland: [-10, -17, .8], morpheus: [9, -17, -.8], trinity: [8, 6, Math.PI] };
        const spot = spots[id]; if (spot) { actor.position = filmPosition(scene.set, spot[0], spot[1]); actor.rotation = spot[2]; }
      }
      if (['m3_mobil', 'm3_family', 'm3_trainman'].includes(scene.id)) {
        const spots: Record<string, [number, number, number]> = Object.fromEntries(MOBIL_FAMILY.map(spot => [spot.id, [spot.x, spot.z, Math.PI / 2]]));
        spots.trainman = [12, -80, -Math.PI / 2]; if (scene.id === 'm3_mobil') spots.sati = [-5, 12, 0];
        const spot = spots[id]; if (spot) { actor.position = filmPosition(scene.set, spot[0], spot[1]); actor.rotation = spot[2]; }
        if (id === 'kamala') actor.currentAction = { type: 'idle', parameters: { seated: true }, startedAt: this.state!.enteredAt, duration: 100000, progress: 0 };
      }
      if (['m3_hel_garage', 'm3_hel_entry', 'm3_hel_bargain'].includes(scene.id)) {
        const z = scene.id === 'm3_hel_garage' ? 23 : scene.id === 'm3_hel_entry' ? 34 : -27;
        const spots: Record<string, [number, number, number]> = { morpheus: [-4, z, Math.PI], seraph: [4, z, Math.PI],
          merovingian: [0, -35, 0], persephone: [5, -35, 0], trainman: [-9, -32, 0] };
        const spot = spots[id]; if (spot) { actor.position = filmPosition(scene.set, spot[0], spot[1]); actor.rotation = spot[2]; }
      }
      if (scene.id === 'm3_mobil_release') {
        const spot: [number, number, number] = id === 'trainman' ? [13, -80, -Math.PI / 2] : [12, -80, -Math.PI / 2];
        actor.position = filmPosition(scene.set, spot[0], spot[1]); actor.position.y -= 1.35; actor.rotation = spot[2];
      }
    });
  }
  private near(agent: AgentState, step: FilmStep): boolean {
    if (this.state?.scene === 'm3_rain' && this.state.step === 0
      && (Math.abs(agent.position.y - FILM_SETS.film_smith_avenue.center.y) > .08 || Math.abs(agent.velocity.y) > .1)) return false;
    if (this.state?.scene === 'm1_bug' && this.state.step === 1 && step === this.step && this.state.meeting?.phase === 'done') return true;
    if (this.state?.scene === 'm1_bridge' && this.state.step === 1 && step === this.step && this.state.bridgeArrival?.parkedRoadTime !== undefined) {
      const door = meetingBoardPoint(this.state.bridgeArrival);
      return agent.isInMatrix && distance(agent.position, filmPosition('film_adams_bridge', door.x, door.z)) <= 4;
    }
    return filmStepNear(this.scene!, step, agent.position, agent.isInMatrix, this.state);
  }
  private advance(text: string, agent: AgentState, tick: number): void {
    const state = this.state!; const life = this.sandbox().neoLife!;
    if (state.scene === 'm2_architect' && state.architect) {
      const encounter = state.architect;
      if (state.step === 1) encounter.phase = 'source';
      if (state.step === 2) { encounter.sourceReviewed = true; encounter.phase = 'trinity'; }
      if (state.step === 3) { encounter.trinityReviewed = true; encounter.phase = 'reflection'; }
      if (state.step === 4) { encounter.phase = 'decision'; encounter.remaining = ARCHITECT_DOOR_SECONDS; encounter.lastTick = tick; }
      if (state.step === 5) {
        if (this.world.agents.get('trinity')?.controller) {
          state.lastText = 'Trinity 正由另一位玩家控制，营救选择等待她完成当前行动。'; delete state.started; return;
        }
        if (encounter.phase !== 'decision' || !encounter.sourceReviewed || !encounter.trinityReviewed) {
          state.lastText = '先了解两扇门的代价，再作出选择。'; delete state.started; return;
        }
        encounter.phase = 'done'; encounter.door = 'matrix'; life.choices.architect_door = 'matrix';
      }
    }
    if (state.scene === 'm2_backup' && state.step === 1) {
      const grid = this.grid(tick);
      if (grid.primary !== (state.trinityTerminal?.phase === 'deployed' || state.primaryDemolition?.blast?.phase === 'done' ? 'off' : 'armed') || grid.vigilant !== 'lost' || grid.trinity !== 'connected') {
        state.lastText = '主网装置、Vigilant 的失联确认和 Trinity 的补位尚未全部完成。'; delete state.started; return;
      }
      grid.primary = 'off'; grid.emergency = 'online'; grid.phase = 'emergency'; grid.hackRemaining = GRID_HACK_SECONDS; grid.lastTick = tick;
    }
    if (state.scene === 'm2_key_door' && [3, 5].includes(state.step)) {
      const grid = this.grid(tick);
      if (grid.phase !== 'window' && !(state.step === 3 && state.keyDoor?.performance?.phase === 'wounded') && !(state.step === 5 && grid.phase === 'opened' && state.keyDoor?.performance?.phase === 'done')) { state.lastText = '连接窗口已经关闭。先在门前完成改线。'; delete state.started; return; }
      if (state.step === 5) grid.phase = 'opened';
    }
    if (state.scene === 'm2_key_door' && state.keyDoor) {
      const keymaker = this.world.agents.get('keymaker'); const morpheus = this.world.agents.get('morpheus');
      if (state.step === 2) {
        if (morpheus && !morpheus.controller) morpheus.position = filmPosition(this.scene!.set, -2, -37);
      }
      if (state.step === 3 && !state.keyDoor.performance) {
        state.keyDoor.portalOpened = true;
        if (keymaker && !keymaker.controller) {
          keymaker.position = filmPosition(this.scene!.set, 1, -45); keymaker.health = Math.min(keymaker.health, Math.max(1, Math.round(keymaker.maxHealth * .18)));
          keymaker.currentAction = { type: 'idle', parameters: { crouching: true, resolved: true }, startedAt: tick, duration: 100000, progress: 0 };
        }
        if (morpheus && !morpheus.controller) morpheus.position = filmPosition(this.scene!.set, -2, -43);
      }
      if (state.step === 4 && !state.keyDoor.performance) {
        state.keyDoor.keyTaken = true;
        if (keymaker && !keymaker.controller) { keymaker.status = 'dead'; keymaker.health = 0; keymaker.currentAction = null; }
      }
    }
    if (state.scene === 'm2_power' && state.step === 1) this.grid(tick).primary = 'armed';
    if (state.scene === 'm2_vigilant' && state.step === 0) this.grid(tick).vigilant = 'lost';
    if (state.scene === 'm2_vigilant' && state.step === 1) this.grid(tick).trinity = 'waiting';
    if (state.scene === 'm2_library' && state.keymaker) {
      if (state.step === 1) {
        const cain = this.world.agents.get('cain'); if (cain && !cain.controller) { cain.status = 'dead'; cain.currentAction = null; }
        const abel = this.world.agents.get('abel_mero'); if (abel && !abel.controller) abel.targetPosition = filmPosition(this.scene!.set, 0, 26);
      }
      if (state.step === 2) state.keymaker.phase = 'revealed';
      if (state.step === 3) { state.keymaker.phase = 'following'; state.keymaker.separated = 0; }
      if (state.step === 4) { state.keymaker.phase = 'escaped'; life.choices.keymaker_rescued = 'yes'; }
      this.keymakerFrame(agent,0,tick);
    }
    if (state.scene === 'm2_seraph' && state.step === 0) {
      const seraph = this.world.agents.get('seraph');
      if (seraph && !seraph.controller) {
        const { set } = this.scene!, center = FILM_SETS[set].center;
        const x = seraph.position.x - center.x, z = seraph.position.z - center.z;
        // Cross between table rows before taking the center aisle.
        const aisleZ = Math.ceil(z / 16) * 16 - 8;
        seraph.targetPosition = filmPosition(set, 2.8, -24);
        seraph.currentPath = Math.abs(x) <= 9 ? [] : [filmPosition(set, x, aisleZ), filmPosition(set, 2.8, aisleZ)];
      }
    }
    if (state.scene === 'm2_bench' && state.step === 3) {
      life.choices.oracle_second_lead = 'le_vrai';
      const oracle = this.world.agents.get('oracle');
      if (oracle && !oracle.controller) {
        oracle.currentAction = null;
        oracle.targetPosition = filmPosition(this.scene!.set, -18, 25);
        oracle.currentPath = [filmPosition(this.scene!.set, -9, -16), filmPosition(this.scene!.set, -18, -12)];
      }
    }
    if (state.scene === 'm2_dock' && state.step === 2) life.choices.zion_ship_charged = 'yes';
    if (state.scene === 'm2_lock' && state.step === 1) life.choices.zion_lock_reported = '72h';
    if (state.scene === 'm2_residents' && state.step === 1) life.choices.zion_jacob_request = 'Gnosis';
    if (state.scene === 'm2_residents' && state.step === 2) life.choices.zion_icarus_request = 'Icarus';
    if (state.scene === 'm2_residents' && state.step === 3) life.choices.zion_residents_contacted = 'both';
    if (state.scene === 'm2_temple' && state.step === 1) life.choices.zion_truth_spoken = '72h';
    if (state.scene === 'm2_room' && state.step === 1) life.choices.zion_dream_shared = 'trinity';
    if (state.scene === 'm2_bane_copy' && state.step === 1) {
      const malachi = this.world.agents.get('malachi');
      if (malachi?.controller) {
        delete state.started; state.lastText = 'Malachi 正由另一位玩家控制，磁盘交接暂停。'; return;
      }
      life.choices.oracle_disk_carrier = 'malachi';
      if (malachi) this.returnFromBaneLoft(malachi);
      const smith = this.world.agents.get('smith'); if (smith && !smith.controller) { smith.position = filmPosition(this.scene!.set, 3, -20); smith.rotation = 2.8; }
    }
    if (state.scene === 'm2_bane_copy' && state.step === 2) {
      life.choices.bane_infected = 'smith'; if (state.baneCopy) state.baneCopy.progress = 1;
      agent.faction = 'machines'; agent.currentGoal = 'Find Neo without revealing Smith'; agent.alertness = 8;
    }
    if (state.scene === 'm2_hamann' && state.step === 2) life.choices.zion_backup_balanced = 'yes';
    if (state.scene === 'm2_oracle_message' && state.step === 1) life.choices.oracle_disk_received = 'yes';
    if (state.scene === 'm2_departure' && state.step === 0) life.choices.zee_charm_given = 'link';
    if (state.scene === 'm2_departure' && state.step === 1) life.choices.bane_departure_encounter = 'unexplained';
    if (state.scene === 'm2_departure' && state.step === 2) life.choices.kid_spoon = 'received';
    if (state.scene === 'm2_departure' && state.step === 3) life.choices.zion_clearance = 'hamann';
    if (state.scene === 'm2_mountain' && state.step === 1 && state.mountain) state.mountain.phase = 'ready';
    if (state.scene === 'm2_trucks' && state.trucks) {
      if (state.step === 0) {
        state.trucks.phase = 'collision'; state.trucks.elapsed = 0; state.trucks.lastTick = tick;
        this.stageCast();
        text = 'Johnson 被踢下车，随即占据了驾驶员。另一名特工驾驶卡车迎面掉头；快去保护钥匙匠。';
      } else if (state.step === 2) {
        state.trucks.phase = 'rescued'; state.trucks.elapsed = TRUCKS.collisionSeconds;
      }
    }
    if (state.scene === 'm3_trainman' && state.step === 0) {
      this.ensureMobil(tick);
      state.mobil!.boarding = 0; state.mobil!.lastTick = tick;
      text = '列车已经停稳。你接过 Rama 的箱子，陪一家人走向打开的车门。';
    }
    if (state.scene === 'm3_bane_questions') {
      if (state.step === 1) life.choices.bane_wounds = 'self_inflicted';
      if (state.step === 2) life.choices.bane_emp_record = 'unexplained';
      if (state.step === 3) life.choices.bane_neural_scan = 'abnormal';
    }

    if (state.scene === 'm3_emp' && state.step === 0) {
      state.emp = { firedAt: tick, elapsed: 0 }; this.sandbox().zion = Math.min(this.sandbox().zion, 15);
    }
    if (state.scene === 'm3_hel_bargain' && state.step === 2 && state.helBargain) state.helBargain.phase = 'ready';
    if (state.scene === 'm3_hel_bargain' && state.step === 5) life.choices.neo_release = 'trinity_refused_trade';
    if (state.scene === 'm3_deus' && state.deus) {
      if (state.step === 0) state.deus.phase = 'ready';
      if (state.step === 2) {
        state.deus.phase = 'pact'; state.deus.elapsed = 0;
        life.choices.machine_pact = 'peace';
        text = 'Neo 提出以清除 Smith 换取和平。机器向锡安发出暂停进攻的信号，随后允许他进入连接座。';
      }
      if (state.step === 3) life.choices.machine_connection = 'active';
    }
    if (state.scene === 'm3_rain' && state.smithFinale && state.step === 0) {
      const center = FILM_SETS[this.scene!.set].center;
      state.smithFinale.arrival = { x: agent.position.x - center.x, z: agent.position.z - center.z,
        yaw: agent.rotation, vx: agent.velocity.x, vz: agent.velocity.z };
      state.smithFinale.phase = 'entrance'; state.smithFinale.elapsed = 0;
      text = 'Neo 在大道中央停步。一个 Smith 从右侧队列独自走出，其他复制体留在路旁；出列和对话会逐拍保存。';
    }
    if (state.scene === 'm1_bug' && state.step === 0 && state.office?.outcome === 'escaped') text = '扫描完成，没有发现追踪装置。Trinity 收起仪器，确认接头安全，继续前往 Morpheus 的房间。';
    state.lastText = text; state.step++; state.checkpoint = { ...agent.position }; delete state.started; delete state.fighting;
    if (dockEmpLocked(state)) this.empFrame(agent, 0, tick);
    if (state.scene === 'm1_dejavu' && state.step === 1 && state.ambushApproach?.stairCat) {
      state.ambushEscape = newAmbushEscape(); this.ambushEscapeFrame(agent, 0, tick); return;
    }
    if (state.scene === 'm1_cabin' && state.step === 1) agent.currentAction = null;
    if (state.scene === 'm1_cabin' && state.step === 2) {
      const center = FILM_SETS[this.scene!.set].center;
      state.awakening = { kind: 'core', elapsed: 0, started: false, approach: { x: agent.position.x - center.x, z: agent.position.z - center.z } };
      this.awakeningFrame(agent, 0, tick); return;
    }
    if (state.scene === 'm3_bane' && state.bane) this.banePose(agent, tick);
    if (state.scene === 'm3_deus' && state.deus) this.placeDeus(agent, tick);
    if (['m3_rain', 'm3_surrender'].includes(state.scene) && state.smithFinale) this.placeSmithFinale(agent, tick);
    if (['m3_ceasefire', 'm3_neo_carried', 'm3_reset', 'm3_dawn'].includes(state.scene) && state.epilogue) this.placeEpilogue(agent, tick);
    if (state.scene === 'm1_roofs' && state.step === this.scene!.steps.length && state.openingRoof) state.openingRoof.phase = 'escaped';
    if (state.scene === 'm2_ship_lost' && state.step === this.scene!.steps.length && state.shipLoss) state.shipLoss.phase = 'escaped';
    if (state.scene === 'm2_stop_sentinels' && state.step === 1 && state.tunnel) { state.tunnel.phase = 'sensing'; state.tunnel.lastTick = tick; }
    if (state.scene === 'm2_library') this.sealKeymakerDoor();
    if (state.scene === 'm2_key_door') this.sealSourceDoor();
    if (state.scene === 'm2_architect') this.sealArchitectDoors();
    if (state.scene === 'm2_oracle_message' && state.step === 1) this.sealZionMessageDoor();
    if (state.scene === 'm3_hel_entry') this.sealHelDanceDoor();
    if (state.scene === 'm1_desert' && state.step === 1) {
      state.awakening = { kind: 'desert', elapsed: 0, started: false };
      this.awakeningFrame(agent, 0, tick); return;
    }
    if (state.scene === 'm1_jump' && state.step === 1) {
      state.training = { kind: 'jump', elapsed: 0, started: false, jumpVersion: 2 };
      this.trainingFrame(agent, 0, tick); return;
    }
    if (state.scene === 'm1_red_dress' && state.step === 1) {
      state.training = { kind: 'red_dress', elapsed: 0, started: false };
      this.trainingFrame(agent, 0, tick); return;
    }
    if (this.step) return;
    if (!state.completed.includes(state.scene)) {
      state.completed.push(state.scene);
      this.reconcileCast();
      const observing = ['m1_steak', 'm2_bane_copy', 'm3_oracle_absorbed', 'm3_bane_questions', 'm3_maggie_discovery'].includes(state.scene);
      life.journal.unshift({ day: life.day, time: this.world.timeOfDay, title: observing ? `旁观片段 · ${this.scene!.title}`
        : state.scene === 'm1_wake_again' && state.office?.outcome === 'escaped' ? '第二次来电' : this.scene!.title,
        text: observing ? `这不是 Neo 此时拥有的角色知识。${text}` : text });
      life.journal = life.journal.slice(0, 120);
      const profile = this.sandbox().profiles[agent.id]; if (profile) profile.xp += 15;
    }
    state.enteredAt = tick;
  }
  private clearThreats(): void {
    this.sandbox().threats = this.sandbox().threats.filter(t => !t.scene);
    for (const actor of this.world.agents.values()) if (actor.currentAction?.parameters.filmDuel) actor.currentAction = null;
  }
  private spawn(agent: AgentState, step: FilmStep, tick: number): void {
    const kind = step.enemy ?? 'agent'; const health = this.state?.scene === 'm1_dojo' ? 999 : step.opponent === 'morpheus' ? 80 : step.opponent === 'seraph' ? 100 : kind === 'smith' ? 135 : kind === 'sentinel' ? 58 : kind === 'training' ? 36 : 48;
    for (let i = 0; i < (step.enemies ?? 2); i++) {
      const angle = i * Math.PI * 2 / (step.enemies ?? 2);
      const facing = agent.rotation + ((step.enemies ?? 1) > 1 ? angle * .35 : 0);
      let position = step.opponent
        ? { ...agent.position, x: agent.position.x + Math.sin(facing) * 6, z: agent.position.z + Math.cos(facing) * 6 }
        : filmPosition(this.scene!.set, step.x + Math.sin(angle) * 9, step.z + Math.cos(angle) * 9);
      if (this.state?.scene === 'm1_bathroom' && this.state.betrayal?.sixth) position = { ...this.world.agents.get('smith')!.position };
      if (this.state?.scene === 'm2_key_door') position = this.sourceCorridorPosition(position);
      if (this.state?.scene === 'm2_trucks' && this.state.trucks?.road) position = { ...this.world.agents.get('agent_johnson')!.position };
      else if (this.state?.scene === 'm2_trucks') position = { ...filmPosition(this.scene!.set, TRUCKS.johnson.x, TRUCKS.johnson.z), y: FILM_SETS[this.scene!.set].center.y + TRUCKS.roof.height };
      if (playerBlocked(position, agent.isInMatrix)) position = filmPosition(this.scene!.set, step.x, step.z - 5 - i * 3);
      this.sandbox().threats.push({ id: `film:${++this.sandbox().serial}`, scene: this.state!.scene, kind, character: step.opponent, position, matrix: agent.isInMatrix,
        health, maxHealth: health, target: agent.id, stunUntil: tick + 4, lastStrike: tick });
      const opponent = step.opponent && this.world.agents.get(step.opponent);
      if (opponent) opponent.currentAction = { type: 'idle', parameters: { filmDuel: true }, startedAt: tick, duration: 100000, progress: 0 };
    }
  }
  tick(tick: number): void {
    const state = this.state; if (!state || !this.scene || state.finished || state.visiting) return;
    this.ensureHammerRoute();
    this.ensureApuGate();
    this.ensureDockGunnery(tick);
    this.ensureTempleSeal(tick);
    this.ensureFinale(tick);
    if (state.scene === 'm3_bane') this.ensureBane(tick);
    if (state.scene === 'm3_deus') this.ensureDeus();
    if (['m3_rain', 'm3_surrender'].includes(state.scene)) this.ensureSmithFinale();
    if (['m3_ceasefire', 'm3_neo_carried', 'm3_reset', 'm3_dawn'].includes(state.scene)) this.ensureEpilogue();
    if (state.scene === 'm2_key_door') this.sourceDoor();
    const actor = this.world.agents.get(state.actor);
    if (actor) this.logosFrame(actor);
    if (state.scene === 'm3_bane' && actor) this.banePose(actor, tick);
    if (state.scene === 'm3_farewell' && actor) this.placeFarewell(actor, tick);
    if (state.scene === 'm3_deus' && actor) this.placeDeus(actor, tick);
    if (['m3_rain', 'm3_surrender'].includes(state.scene) && actor) this.placeSmithFinale(actor, tick);
    if (['m3_ceasefire', 'm3_neo_carried', 'm3_reset', 'm3_dawn'].includes(state.scene) && actor) this.placeEpilogue(actor, tick);
    this.finaleTick(actor, tick);
    if (state.scene === 'm2_ship_lost' && state.step >= 3 && state.shipLoss?.phase !== 'escaped') return;
    if (state.scene === 'm2_ship_lost' && state.shipLoss?.phase === 'failed' || state.scene === 'm2_stop_sentinels' && state.tunnel?.phase === 'failed') return;
    if (state.scene === 'm2_architect') this.architectTick(actor, tick);
    if (['m2_plan', 'm2_power', 'm2_vigilant', 'm2_backup', 'm2_key_door'].includes(state.scene)) this.gridTick(actor, tick);
    if (state.scene === 'm2_trucks' && !state.trucks?.road && actor?.currentLocation === 'film_freeway_101') {
      const roof = filmEntry(this.scene);
      this.place(actor, this.scene, roof); state.checkpoint = { ...roof };
      if (state.step >= 2) state.step = this.scene.steps.length;
      state.trucks = { phase: state.step === 0 ? 'duel' : state.step === 1 ? 'collision' : 'rescued',
        elapsed: 0, lastTick: tick, attempt: 0 };
      this.stageCast();
    }
    if (!actor?.controller || actor.status !== 'alive') {
      if (state.mirrorGuide) state.mirrorGuide.lastTick = tick;
      if (state.openingHotel) state.openingHotel.lastTick = tick;
      if (state.openingRoof) state.openingRoof.lastTick = tick;
      if (state.openingPhone) state.openingPhone.lastTick = tick;
      if (state.bridgeTail) state.bridgeTail.lastTick = tick;
      if (state.mobil) state.mobil.lastTick = tick;
      if (state.helChase) state.helChase.lastTick = tick;
      if (state.helElevator) state.helElevator.lastTick = tick;
      if (state.helCoatcheck) state.helCoatcheck.rescueLastTick = tick;
      if (state.helDanceDoor) state.helDanceDoor.lastTick = tick;
      if (state.helDanceDoor) state.helDanceDoor.allyTick = tick;
      if (state.templeSeal && templeDefenseActive(state)) state.templeSeal.lastTick = tick;
      if (state.dockGunnery) state.dockGunnery.lastTick = tick;
      if (state.helBargain) state.helBargain.lastTick = tick;
      if (actor?.status === 'alive' && state.scene === 'm2_trucks' && state.trucks) {
        const gap = Math.max(0, tick - state.trucks.lastTick);
        if (state.started !== undefined) state.started += gap;
        state.trucks.lastTick = tick;
      } else delete state.started;
      return;
    }
    const baneEscortReady = state.scene !== 'm2_bane_copy' || state.step !== 0 || this.baneEscortTick(actor, tick);
    if (state.scene === 'm1_dojo') this.dojoFrame(actor, tick);
    if (state.scene === 'm2_trucks' && !state.trucks)
      state.trucks = { phase: state.step === 0 ? 'duel' : 'collision', elapsed: 0, lastTick: tick, attempt: 0 };
    if (state.scene === 'm3_dock_battle' && state.dockGunnery?.phase === 'firing') {
      const gunner = state.dockGunnery;
      stepDockGunnery(gunner, Math.max(0, tick - gunner.lastTick) * .5); gunner.lastTick = tick;
      const kid = this.world.agents.get('kid');
      if (kid && !kid.controller) {
        kid.position = filmPosition(this.scene.set, -6.8, gunner.kidZ); kid.currentLocation = this.scene.set; kid.isInMatrix = false;
        kid.rotation = 0; kid.velocity = { x: 0, y: 0, z: DOCK_GUNNERY.kidSpeed };
        kid.currentAction = { type: gunner.kidZ < DOCK_GUNNERY.kidFinish ? 'move_to' : 'idle',
          parameters: { resolved: true, pushingCart: true }, startedAt: tick, duration: 1, progress: 0 };
      }
      if (gunner.phase === 'failed') {
        actor.health = 0; actor.status = 'dead'; delete state.started;
        state.lastText = gunner.kidHealth <= 0 ? 'Kid 的弹药车被哨兵截住。按 J 从 APU 炮位重试。'
          : '哨兵冲破了炮位，或弹药耗尽。按 J 从 APU 炮位重试。';
      } else if (gunner.phase === 'cleared') {
        actor.position = filmPosition(this.scene.set, 0, DOCK_GUNNERY.apuZ); actor.position.y += APU_RIG.floor + APU_RIG.pilot.y;
        this.advance('Mifune 的双炮压住第一波哨兵；Kid 把弹药车推到了 APU 脚下。', actor, tick);
      }
      return;
    }
    if (state.scene === 'm3_dock_battle' && state.dockGunnery?.phase === 'failed') return;
    if (upperDiggerActive(state)) { this.upperDigger.frame(actor, 0, tick); return; }
    if (diggersActive(state)) { this.diggers.frame(actor, 0, tick); return; }
    if (dockReloadActive(state)) { this.dockReload.frame(actor, { focus: false, climb: 0 }, 0, tick); return; }
    if (dockLastStandActive(state)) { this.dockLastStand.frame(actor, 0, tick); return; }
    if (dockGateActive(state)) { this.dockGate.frame(actor, 0, tick); return; }
    if (state.scene === 'm1_mirror' && state.mirrorGuide && !state.awakening) this.mirrorGuideFrame(actor, tick);
    if (state.scene === 'm1_roofs') { this.openingRoofTick(actor, tick); if (state.openingRoof?.phase === 'failed' || this.openingRoofFrame(actor, 0, tick)) return; }
    if (state.scene === 'm1_phone_escape') { this.openingPhoneTick(actor, tick); if (state.openingPhone?.phase === 'failed') return; }
    if (state.scene === 'm1_room303' && this.openingHotel.tick(actor, tick)) return;
    if (['m3_mobil', 'm3_family', 'm3_trainman', 'm3_mobil_release'].includes(state.scene)) {
      if (this.mobilCastBlocked()) {
        if (state.mobil) { if (state.started !== undefined) state.started += Math.max(0, tick - state.mobil.lastTick); state.mobil.lastTick = tick; }
        return;
      }
      this.mobilTick(actor, tick);
    }
    if (state.scene === 'm3_hel_garage') { this.helGarage.frame(actor, 0, tick); return; }
    if (state.scene === 'm3_trainman_chase') { this.trainmanChase.frame(actor, 0, tick); return; }
    if (state.scene === 'm3_hel_entry') { this.ensureHelDanceDoor(tick); this.helElevatorTick(actor, tick); this.helDanceDoorTick(actor, tick); this.helDanceAlliesTick(actor, tick); this.sealHelElevator(); this.sealHelDanceDoor(); }
    if (state.scene === 'm3_hel_bargain') this.helBargainTick(actor, tick);
    if (state.scene === 'm2_trucks' && state.trucks?.road) { this.truckRoad.frame(actor, 0, tick); if (state.trucks.road.paused || state.trucks.road.unavailable || this.truckRoad.hood.active(actor)) { state.trucks.lastTick = tick; return; } }
    if (state.scene === 'm2_trucks' && state.trucks?.phase === 'collision') {
      const gap = Math.max(0, tick - state.trucks.lastTick);
      state.trucks.lastTick = tick;
      if (['neo', 'keymaker'].some(id => this.world.agents.get(id)?.controller)) {
        if (state.started !== undefined) state.started += gap;
        state.lastText = '接应角色正由其他玩家控制，倒计时与当前动作已保留。'; return;
      }
      state.trucks.elapsed = Math.min(TRUCKS.collisionSeconds, state.trucks.elapsed + gap * .5);
      const neo = this.world.agents.get('neo');
      if (neo && !neo.controller && state.trucks.elapsed >= 5.5) {
        const approach = truckApproachPose(state.trucks.elapsed, state.trucks.road);
        neo.position = { ...filmPosition(this.scene.set, approach.x, approach.z), y: FILM_SETS[this.scene.set].center.y + approach.y };
        neo.rotation = approach.yaw; neo.velocity = { x: 0, y: -12 / 4.5, z: 91 / 4.5 };
      }
      if (state.trucks.elapsed >= TRUCKS.collisionSeconds) {
        state.trucks.phase = 'failed'; actor.status = 'dead'; actor.health = 0; delete state.started;
        state.lastText = '两辆卡车先于 Neo 的接应正面相撞。按 J 从车顶检查点重试。'; return;
      }
    }
    if (state.scene === 'm2_burly') { this.burlyTick(actor, tick); return; }
    if (state.scene === 'm3_bane' && state.step === 1) return;
    if (state.scene === 'm2_chateau' && state.step === 0) { this.chateauTick(actor, tick); return; }
    if (state.scene === 'm2_library' && state.step === 4) {
      if (!this.keymakerAvailable()) return;
      const escort = state.keymaker;
      if (escort && this.near(actor, this.step!) && this.keymakerAtExit())
        this.advance('钥匙匠跟上了。Morpheus 与 Trinity 接过护送，Neo 留在大厅挡住赶来的守卫。', actor, tick);
      else if (escort && this.near(actor, this.step!)) state.lastText = '钥匙匠仍在身后。回去接应他，保持在能跟上的距离。';
      return;
    }
    if (state.scene === 'm2_bane_copy' && state.baneCopy && state.step === 2 && state.started !== undefined) state.baneCopy.progress = Math.min(1, (tick - state.started) / 10);
    if (state.scene === 'm1_office_escape') {
      if (this.office.tick(actor, tick)) {
        this.capture(actor, tick, '特工认出了你并封住通道。你被带去审讯；这次失败仍然通往接头与真相。'); return;
      }
      if (state.step === 2) { delete state.started; return; }
    }
    if (state.scene === 'm1_bridge') {
      this.bridgeArrivalFrame(actor, 0, tick);
      this.bridgeTailFrame(actor, tick);
      if (state.bridgeTail?.phase === 'failed') return;
    }
    if (this.basement.active(actor)) { this.basement.frame(actor, {}, 0, tick); return; }
    if (this.sixth.active(actor)) { this.sixth.frame(actor, { crouch: false, yaw: actor.rotation }, 0, tick); return; }
    if (this.wetwall.active(actor)) { this.wetwall.frame(actor, { climb: 0, jump: false }, 0, tick); return; }
    if (this.reloaded.active(actor)) return;
    if (this.catch.active(actor)) return;
    if (state.matrixEscape && ['m1_subway', 'm1_city_chase'].includes(state.scene)) return;
    if (state.theOne && ['m1_death', 'm1_return', 'm1_final_call'].includes(state.scene)) return;
    if (state.scene === 'm1_dejavu' && state.ambushEscape) { this.ambushEscapeFrame(actor, 0, tick); return; }
    const step = this.step; if (!step) return;
    if (this.templeDefense.active(actor)) { this.templeDefense.frame(actor, 0, tick); return; }
    if (this.dockEvacuation.active(actor)) { this.dockEvacuation.frame(actor, 0, tick); return; }
    if (this.freewayHandoff.active(actor)) { this.freewayHandoff.frame(actor, {}, 0, tick); return; }
    if (this.freewayPickup.active(actor)) { this.freewayPickup.frame(actor, {}, 0, tick); return; }
    if (this.dockBriefing.active(actor)) { this.dockBriefing.frame(actor, 0, tick); return; }
    if (this.sourcePortal.active(actor)) { this.sourcePortal.frame(actor, 0, tick); this.sealSourceDoor(); return; }
    if (this.trinityTerminal.active(actor)) { this.trinityTerminal.frame(actor, 0, tick); return; }
    if (this.trinityRelay.active(actor)) { this.trinityRelay.frame(actor, 0, tick); return; }
    if (this.oracleRequest.active(actor)) { this.oracleRequest.frame(actor, 0, tick); return; }
    if (this.oracleLast.active(actor)) { this.oracleLast.frame(actor, 0, tick); return; }
    if (this.baneInquiry.active(actor)) { this.baneInquiry.frame(actor, 0, tick); return; }
    if (this.maggieDiscovery.active(actor)) { this.maggieDiscovery.frame(actor, 0, tick); return; }
    if (this.zionDeployment.active(actor)) { this.zionDeployment.frame(actor, 0, tick); return; }
    if (this.hammerBriefing.active(actor)) { this.hammerBriefing.frame(actor, 0, tick); return; }
    if (state.scene === 'm3_hammer_tunnels' && state.step === 1) { this.hammerHandoverFrame(actor, 0, tick); return; }
    if (this.oracleAbsorption.active(actor)) { this.oracleAbsorption.frame(actor, 0, tick); return; }
    if (this.sourceBriefing.active(actor)) { this.sourceBriefing.frame(actor, 0, tick); return; }
    if (this.engineering.active(actor) && [1, 2].includes(state.step)) { this.engineering.frame(actor, 0, tick); return; }
    if (state.scene === 'm2_library' && state.step === 2 && !state.visiting) { this.bookDoor.frame(actor,0,tick); return; }
    if (this.seraphDoor.active(actor)) { this.seraphDoor.frame(actor, 0, tick); return; }
    if (this.zionMessage.active(actor)) { this.zionMessage.frame(actor, 0, tick); return; }
    if (this.primaryDemolition.active(actor)) { this.primaryDemolition.frame(actor, 0, tick); return; }
    if (state.scene === 'm1_wake_up' || state.scene === 'm1_morning' || state.scene === 'm3_emp' && state.step === 0 || state.scene === 'm3_dock_reunion' && state.step !== 1) { delete state.started; return; }
    if (state.scene === 'm1_commute' && state.step === 1) {
      delete state.started; const lift = this.sandbox().neoLife?.lift;
      if (lift?.floor === 1 && lift.phase === 'idle' && distance(actor.position, metacortexPosition(0, METACORTEX.liftZ, 1)) < 3) this.advance('电梯到站。走出轿厢，去主管办公室。', actor, tick);
      return;
    }
    if (state.scene === 'm1_boss' && state.step === 1) { delete state.started; return; }
    if (this.performing(actor)) return;
    if (this.climbing(actor) || officeRetreat(state)) return;
    if (step.kind === 'drive') {
      if ((state.scene === 'm3_defense' || state.scene === 'm3_sun') && state.logos?.phase === 'arrived') {
        actor.velocity = { x: 0, y: 0, z: 0 }; actor.currentAction = null;
        const neo = this.world.agents.get('neo');
        if (neo && !neo.controller) { neo.velocity = { x: 0, y: 0, z: 0 }; neo.currentAction = null; }
        this.advance(state.scene === 'm3_defense'
          ? 'Trinity 驾驶 Logos 绕过浮雷，Neo 用有限的金色感知击碎拦截机器。船首钻入乌云，最后一条航线只剩向上。'
          : state.logos.crash ? 'Trinity 重新点燃引擎，但 Logos 已来不及避开塔体。船首撕开金属外墙，风挡崩裂；剧烈撞击后，两人被困在残骸中。'
            : state.logos.ignition ? 'Logos 在穿云时失去动力，惯性把两人送到阳光中。下坠时 Trinity 按 Neo 的指引重启引擎，但仍来不及避开机器城。'
            : 'Logos 冲出云层。Trinity 看见真实的蓝天与太阳；数秒后引擎停转，飞船失速坠回机器城。', actor, tick);
        return;
      }
      if (state.scene === 'm3_gate' && state.apu?.phase === 'arrived') {
        actor.velocity = { x: 0, y: 0, z: 0 };
        this.advance('受损 APU 已到达三号闸门。门控已经失效，必须用机炮击断承重缆索。', actor, tick);
        this.dockGate.stage(actor, tick);
        return;
      }
      if (state.scene === 'm3_hammer_tunnels' && state.hammer?.phase === 'arrived') {
        actor.velocity = { x: 0, y: 0, z: 0 };
        for (const id of ['morpheus', 'roland']) {
          const crew = this.world.agents.get(id); if (crew && !crew.controller) crew.velocity = { x: 0, y: 0, z: 0 };
        }
        this.advance('Niobe 驾驶 Hammer 冲出狭窄管线。天线已断，船坞仍不知道援军抵达；接下来必须有人打开三号闸门。', actor, tick);
        return;
      }
      if (state.scene === 'm2_garage' && state.garage?.phase === 'arrived') {
        actor.position.y = FILM_SETS[this.scene.set].center.y; actor.velocity = { x: 0, y: 0, z: 0 };
        for (const id of ['morpheus', 'keymaker', 'twin1', 'twin2']) {
          const passenger = this.world.agents.get(id); if (passenger && !passenger.controller) {
            passenger.velocity = { x: 0, y: 0, z: 0 }; if (id.startsWith('twin')) passenger.currentAction = null;
          }
        }
        this.advance('轿车冲出车库。双子转身抢另一辆车追来；Link 只能在高速公路外侧接应，Trinity 必须继续护送钥匙匠。', actor, tick);
        return;
      }
      if (state.ride?.phase === 'arrived') {
        state.freewayHandoff = newFreewayHandoff(state.ride);
        this.advance('Morpheus 在迎面驶来的十八轮卡车上接应。保持骑乘，靠近右侧，经过他身旁时按 G。', actor, tick);
        this.freewayHandoff.frame(actor, {}, 0, tick);
      }
      return;
    }
    if (state.scene === 'm1_jump' && state.step === 1 && actor.position.y < FILM_SETS[this.scene.set].center.y - .7) {
      this.trainingFrame(actor, 0, tick);
      return;
    }
    if (state.scene === 'm3_trainman' && state.step === 1 && state.mobil?.phase !== 'stopped') return;
    if (state.scene === 'm3_trainman' && state.step >= 3) return;
    if (state.scene === 'm3_mobil_release') {
      if (state.mobil?.phase !== 'stopped') return;
      if (state.step === 0) {
        if (state.mobil.reunion?.phase === 'ready') this.advance('Trinity 已走到 Neo 身边。亲自接住她的拥抱，再一同离站。', actor, tick);
        return;
      }
    }
    if (state.scene === 'm1_ledge' && actor.position.y < FILM_SETS[this.scene.set].center.y - 6) {
      this.capture(actor, tick, '你失足抓住下方维修架，赶来的保安将你带回室内。被捕之后，故事仍会继续。'); return;
    }
    if (state.scene === 'm1_lobby' && step.kind === 'fight' && state.fighting) {
      if (this.lobby.tick(actor, tick)) {
        const ally = this.world.agents.get('trinity'); if (ally && !ally.controller) ally.velocity = { x: 0, y: 0, z: 0 };
        this.advance('警戒已经解除。与 Trinity 前往大厅尽头的电梯。', actor, tick);
      }
      return;
    }
    if (state.scene === 'm3_hel_entry' && step.kind === 'fight' && state.fighting) {
      if (this.coatcheck.tick(actor, tick)) this.advance('最后一名守卫倒下。Seraph 确认女服务生仍躲在柜台后，三人去武器检查柜补齐装备。', actor, tick);
      return;
    }
    if (state.scene === 'm1_spoon' && state.step === 1 && state.oracle?.reception) return;
    if (step.kind === 'reach' && this.near(actor, step) && baneEscortReady && !(state.scene === 'm1_cabin' && (state.cabinEscort?.progress ?? 0) < CABIN_ROUTE_LENGTH)) this.advance(step.label, actor, tick);
    else if (state.started !== undefined) {
      if (!this.near(actor, step)) {
        delete state.started;
        if (state.scene === 'm2_bane_copy' && state.step === 2 && state.baneCopy) state.baneCopy.progress = 0;
        state.lastText = '已离开互动位置。返回标记旁可重新开始。';
      } else if (tick - state.started >= (step.seconds ?? 3) * 2) {
        if (state.scene === 'm2_trucks' && state.step === 2 && state.trucks) {
          state.trucks.phase = 'rescue'; state.trucks.elapsed = TRUCKS.collisionSeconds;
          state.trucks.rescueElapsed = 0;
          state.trucks.origin = { x: actor.position.x - FILM_SETS[this.scene.set].center.x, z: actor.position.z - FILM_SETS[this.scene.set].center.z };
          delete state.started; this.truckFrame(actor, 0, tick);
        } else this.advance(step.text ?? step.label, actor, tick);
      }
    } else if (step.kind === 'fight' && state.fighting && !(state.scene === 'm2_trucks' && state.trucks?.weapons && state.trucks.weapons.phase !== 'unarmed') && !this.sandbox().threats.some(t => t.scene === state.scene)) {
      if (state.scene === 'm2_trucks' && state.trucks?.road && state.trucks.weapons?.phase === 'unarmed') { this.truckRoad.hood.start(actor, tick); return; }
      this.clearThreats();
      this.advance(step.enemy === 'training' ? '对练结束，对手收起架势。可以继续交谈。' : '通路已经打开。继续完成本场景的目标。', actor, tick);
    }
  }
}
