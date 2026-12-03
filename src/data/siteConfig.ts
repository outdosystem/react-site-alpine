import type { PageId } from '../utils/navigation';

export const BRAND_LOGO_PATH = '/assets/aistudio/image-Photoroom_58319d93.png';

export const MEDIA_ASSETS = {
  heroAlpineHighway: '/src/assets/images/hero_alpine_highway_1796036173358.jpg',
  heroDriverTelematics: '/src/assets/images/hero_driver_telematics_1796036173988.jpg',
  heroLogisticsFleet: '/src/assets/images/hero_logistics_fleet_1796036175314.jpg',
  introTruckEditorial: '/src/assets/images/intro_truck_editorial_1796036175685.jpg',
  serviceDiagnostics: '/src/assets/images/service_maintenance_diagnostics_1796036175181.jpg',
  ctaNightHighway: '/src/assets/images/cta_night_highway_truck_1796036178111.jpg',
} as const;

export interface ContactConfig {
  emailPlaceholder: string;
  phonePlaceholder: string;
  addressLine1Placeholder: string;
  addressLine2Placeholder: string;
  hoursPlaceholder: string;
  /**
   * Populate with an E.164 WhatsApp number (e.g. "15551234567") to automatically
   * enable the floating WhatsApp contact button across the website.
   */
  whatsappNumber: string | null;
  mapsEmbedQuery: string | null;
  socialLinks: Array<{
    id: string;
    label: string;
    href: string;
    isPlaceholder: boolean;
  }>;
}

export const SITE_CONFIG = {
  brandName: 'AlpineEldSolutions',
  tagline: 'Drive • Track • Grow',
  copyrightYear: 2026,
  contact: {
    emailPlaceholder: '[info@alpineeldsolutions.com]',
    phonePlaceholder: '[+1 (000) 000-0000]',
    addressLine1Placeholder: '[Office Street Address, Suite #]',
    addressLine2Placeholder: '[City, State / Province, Postal Code]',
    hoursPlaceholder: '24/7 ELD Technical Desk · Mon–Fri Commercial Sales',
    whatsappNumber: null as string | null,
    mapsEmbedQuery: null as string | null,
    socialLinks: [
      { id: 'linkedin', label: 'LinkedIn', href: '#linkedin-placeholder', isPlaceholder: true },
      { id: 'facebook', label: 'Facebook', href: '#facebook-placeholder', isPlaceholder: true },
      { id: 'instagram', label: 'Instagram', href: '#instagram-placeholder', isPlaceholder: true },
      { id: 'x', label: 'X', href: '#x-placeholder', isPlaceholder: true },
    ],
  } satisfies ContactConfig,
};

export interface HeroSlide {
  id: string;
  indexLabel: string;
  kicker: string;
  headline: string;
  description: string;
  ctaLabel: string;
  targetPage: PageId;
  image: string;
  imageAlt: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'smarter-fleet',
    indexLabel: '01',
    kicker: 'Drive • Track • Grow',
    headline: 'Smarter Fleet Management Starts Here',
    description:
      'Discover smarter ways to manage your fleet, simplify operations and stay connected on every journey.',
    ctaLabel: 'Explore Our Solutions',
    targetPage: 'services',
    image: MEDIA_ASSETS.heroAlpineHighway,
    imageAlt: 'Modern commercial semi-truck driving along a sweeping mountain highway at sunrise',
  },
  {
    id: 'stay-connected',
    indexLabel: '02',
    kicker: 'Real-Time Telematics & Compliance',
    headline: 'Stay Connected. Stay In Control.',
    description:
      'Bring your fleet operations together with technology designed to keep your business moving.',
    ctaLabel: 'Discover Our Services',
    targetPage: 'services',
    image: MEDIA_ASSETS.heroDriverTelematics,
    imageAlt: 'Commercial truck driver inside a modern cab with a mounted digital ELD and GPS dashboard',
  },
  {
    id: 'your-growth',
    indexLabel: '03',
    kicker: 'Built For Modern Carriers',
    headline: 'Your Fleet. Your Growth. Our Technology.',
    description:
      'Build a more efficient transportation business with dependable fleet solutions.',
    ctaLabel: 'Get Started Today',
    targetPage: 'contact',
    image: MEDIA_ASSETS.heroLogisticsFleet,
    imageAlt: 'Coordinated logistics fleet of commercial semi-trucks moving across a multi-lane highway at dusk',
  },
];

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  category: string;
  shortSummary: string;
  fullDescription: string;
  secondaryCopy: string;
  benefits: string[];
  operationalFocus: string;
  image: string;
  imageAlt: string;
}

export const CORE_SERVICES: ServiceItem[] = [
  {
    id: 'eld-compliance',
    number: '01',
    title: 'FMCSA-Compliant ELD Solutions',
    shortTitle: 'ELD Compliance',
    category: 'Hours of Service & Roadside Readiness',
    shortSummary:
      'Reliable plug-and-play electronic logging hardware paired with an intuitive driver logbook built for effortless DOT inspections.',
    fullDescription:
      'Keep every driver compliant without slowing down your dispatch schedule. Our electronic logging platform synchronizes directly with your commercial vehicle ECM, automating Hours of Service tracking, cycle rules, and pre-trip DVIR documentation across interstate and regional corridors.',
    secondaryCopy:
      'From single owner-operators to multi-terminal fleets, drivers get a distraction-free cab interface while safety directors review certified logs, edit requests, and violation alerts from one unified web portal.',
    benefits: [
      'Automated HOS clock alerts that warn drivers before potential violations occur',
      'One-tap DOT roadside inspection mode with clean electronic transfer',
      'Digital Driver Vehicle Inspection Reports (DVIR) with photo defect capture',
      'Direct ECM connectivity compatible with heavy-duty and medium-duty commercial trucks',
    ],
    operationalFocus: 'Electronic Logging & DOT Compliance',
    image: MEDIA_ASSETS.heroDriverTelematics,
    imageAlt: 'Commercial driver reviewing an in-cab digital ELD logbook and route telemetry display',
  },
  {
    id: 'gps-fleet-tracking',
    number: '02',
    title: 'Real-Time GPS Fleet Tracking',
    shortTitle: 'GPS Fleet Tracking',
    category: 'Live Location & Route Visibility',
    shortSummary:
      'Pinpoint vehicle positions, live breadcrumbs, geofence arrivals, and accurate delivery ETAs across your entire operating footprint.',
    fullDescription:
      'Replace check-call guesswork with continuous, high-precision fleet visibility. Monitor active routes, traffic delays, detention dwell times, and historical trip playback from a clean live map engineered for high-tempo dispatch teams.',
    secondaryCopy:
      'Configure custom yard and customer geofences to verify arrival and departure timestamps automatically—giving brokers and shippers transparent proof of service without interrupting your drivers.',
    benefits: [
      'Continuous GPS updates with full historical route breadcrumb replay',
      'Automated geofence arrival and departure alerts for terminals and drop yards',
      'Shareable live tracking links to keep shippers informed on critical loads',
      'Detention and dwell-time logs that protect carrier billing accuracy',
    ],
    operationalFocus: 'Live Location & Dispatch Clarity',
    image: MEDIA_ASSETS.heroAlpineHighway,
    imageAlt: 'Semi-truck hauling freight across a scenic mountain corridor with clear visibility',
  },
  {
    id: 'fleet-management',
    number: '03',
    title: 'Fleet Operations & Dispatch Portal',
    shortTitle: 'Fleet Management',
    category: 'Centralized Control & Driver Workflows',
    shortSummary:
      'Unify vehicle assignments, driver messaging, trip documentation, and utilization reporting inside a single operational hub.',
    fullDescription:
      'When dispatchers juggle spreadsheets, phone calls, and disconnected software, productive hours disappear. AlpineEldSolutions brings fleet assignments, document scanning, and real-time operational status into one structured workspace built for clarity at scale.',
    secondaryCopy:
      'Track asset utilization across tractors and trailers, spot underperforming lanes, and coordinate multi-stop dispatches with clear driver communication tools.',
    benefits: [
      'Unified dashboard connecting dispatchers, safety managers, and drivers',
      'Instant in-cab document capture for Bills of Lading and fuel receipts',
      'Fleet utilization breakdowns showing active drive time versus idle capacity',
      'Role-based access tailored for dispatch, safety, and executive leadership',
    ],
    operationalFocus: 'End-to-End Dispatch Coordination',
    image: MEDIA_ASSETS.heroLogisticsFleet,
    imageAlt: 'Fleet of modern commercial semi-trucks operating in coordinated highway logistics',
  },
  {
    id: 'ifta-fuel-analytics',
    number: '04',
    title: 'IFTA Mileage & Fuel Reporting',
    shortTitle: 'IFTA & Fuel Analytics',
    category: 'Jurisdiction Mileage & Fuel Efficiency',
    shortSummary:
      'Automate state-by-state mileage logging, fuel purchase tracking, and quarterly IFTA summaries while exposing costly engine idling.',
    fullDescription:
      'Quarterly fuel tax preparation should not consume days of back-office reconciliation. Our system automatically records verified GPS mileage by jurisdiction as trucks cross borders and pairs it with fuel card and receipt data for audit-ready IFTA reporting.',
    secondaryCopy:
      'Beyond tax accuracy, granular idle-time and MPG analytics highlight wasteful fuel burn across specific trucks and routes so your team can recover margin every month.',
    benefits: [
      'Automated jurisdiction-by-jurisdiction mileage calculations via GPS telemetry',
      'Structured quarterly IFTA summary exports ready for review and filing',
      'Idle-time and fuel-economy reporting to reduce unnecessary diesel consumption',
      'Centralized fuel receipt matching that eliminates missing paper records',
    ],
    operationalFocus: 'Automated Fuel Tax & Cost Control',
    image: MEDIA_ASSETS.introTruckEditorial,
    imageAlt: 'Dark navy commercial tractor positioned outside a modern concrete freight hub',
  },
  {
    id: 'vehicle-diagnostics',
    number: '05',
    title: 'Vehicle Diagnostics & Maintenance',
    shortTitle: 'Diagnostics & Maintenance',
    category: 'Engine Health & Preventive Scheduling',
    shortSummary:
      'Detect active engine fault codes early, automate preventive service intervals, and keep tractors out of unexpected roadside breakdowns.',
    fullDescription:
      'Unplanned mechanical failures derail delivery commitments and inflate repair bills. Direct engine bus monitoring streams real-time diagnostic trouble codes straight to your maintenance coordinator the moment an alert triggers on the road.',
    secondaryCopy:
      'Pair fault-code monitoring with mileage- and engine-hour-based service schedules so oil changes, brake inspections, and DOT annuals stay ahead of compliance deadlines.',
    benefits: [
      'Instant diagnostic trouble code (DTC) alerts with plain-language severity context',
      'Automated preventive maintenance reminders by mileage, engine hours, or calendar',
      'Closed-loop DVIR defect tracking from driver report through mechanic sign-off',
      'Complete per-unit service histories to evaluate long-term equipment reliability',
    ],
    operationalFocus: 'Uptime Protection & Shop Readiness',
    image: MEDIA_ASSETS.serviceDiagnostics,
    imageAlt: 'Fleet service technician inspecting a heavy-duty commercial truck engine with a diagnostic tablet',
  },
  {
    id: 'compliance-driver-support',
    number: '06',
    title: 'Safety, Audit & 24/7 ELD Support',
    shortTitle: 'Safety & 24/7 Support',
    category: 'Dedicated Technical Assistance & Audit Protection',
    shortSummary:
      'Round-the-clock live ELD assistance, proactive log audits, and safety performance insights that keep drivers supported on every mile.',
    fullDescription:
      'Fleet technology is only as dependable as the team standing behind it at 2:00 AM on an interstate highway. AlpineEldSolutions provides responsive, human technical specialists who understand trucking regulations, roadside inspections, and real-world driver workflows.',
    secondaryCopy:
      'Stay ahead of DOT audits with organized compliance records, unassigned driving resolution tools, and driver safety event visibility that builds a stronger safety culture.',
    benefits: [
      'Responsive 24/7 live technical support for drivers and fleet administrators',
      'Proactive guidance on unassigned drive time, log certifications, and audit readiness',
      'Harsh braking, rapid acceleration, and speeding insights to support coaching',
      'Guided hardware onboarding and driver training for smooth fleet rollouts',
    ],
    operationalFocus: 'Always-On Human Support & Safety',
    image: MEDIA_ASSETS.ctaNightHighway,
    imageAlt: 'Commercial semi-truck traveling securely along a twilight mountain corridor',
  },
];

export interface WhyChoosePillar {
  id: string;
  index: string;
  title: string;
  summary: string;
  detail: string;
  highlightLabel: string;
  highlightValue: string;
  image: string;
  imageAlt: string;
}

export const WHY_CHOOSE_PILLARS: WhyChoosePillar[] = [
  {
    id: 'smart-reliable',
    index: '01',
    title: 'Smart & Reliable Solutions',
    summary: 'Industrial-grade ELD hardware and resilient cloud infrastructure built for long-haul dependability.',
    detail:
      'Every component is engineered to perform across mountain passes, remote rural highways, and dense freight hubs—maintaining accurate local buffering even when cellular coverage drops.',
    highlightLabel: 'Architecture',
    highlightValue: 'Offline-Resilient ECM Sync',
    image: MEDIA_ASSETS.heroAlpineHighway,
    imageAlt: 'Heavy-duty semi-truck cruising along an alpine highway under morning skies',
  },
  {
    id: 'fleet-visibility',
    index: '02',
    title: 'Improved Fleet Visibility',
    summary: 'Clear, real-time command over routes, vehicle status, and delivery milestones across every unit.',
    detail:
      'Dispatchers and operations leads see live location trails, duty status clocks, and yard arrivals in one uncluttered operational view—eliminating blind spots across multi-state lanes.',
    highlightLabel: 'Operations View',
    highlightValue: 'Live GPS & Duty Clocks',
    image: MEDIA_ASSETS.heroLogisticsFleet,
    imageAlt: 'Coordinated commercial trucks moving down a multi-lane expressway',
  },
  {
    id: 'efficient-operations',
    index: '03',
    title: 'Efficient Operations',
    summary: 'Streamlined workflows that cut administrative friction across dispatch, fuel tax, and maintenance.',
    detail:
      'Automated IFTA jurisdiction totals, digital DVIR workflows, and proactive maintenance alerts return hours each week to your back office while protecting equipment uptime.',
    highlightLabel: 'Workflow Focus',
    highlightValue: 'Automated Compliance & IFTA',
    image: MEDIA_ASSETS.serviceDiagnostics,
    imageAlt: 'Technician reviewing vehicle diagnostics beside a commercial tractor',
  },
  {
    id: 'customer-support',
    index: '04',
    title: 'Customer-Focused Support',
    summary: 'Direct access to knowledgeable transportation technology specialists whenever your drivers roll.',
    detail:
      'No endless ticket queues during a roadside inspection. Our dedicated onboarding and support specialists assist fleet managers and drivers directly with clear, practical answers.',
    highlightLabel: 'Service Desk',
    highlightValue: '24/7 Live Driver Assistance',
    image: MEDIA_ASSETS.heroDriverTelematics,
    imageAlt: 'Truck driver in cabin viewing clear digital ELD navigation interface',
  },
  {
    id: 'technology-driven',
    index: '05',
    title: 'Technology-Driven Approach',
    summary: 'Modern, scalable fleet software designed to grow seamlessly from one truck to an enterprise fleet.',
    detail:
      'Clean interfaces, continuous platform refinements, and forward-compatible telematics ensure your technology investment keeps pace as your routes and fleet size expand.',
    highlightLabel: 'Scalability',
    highlightValue: 'Owner-Operators to Enterprise',
    image: MEDIA_ASSETS.introTruckEditorial,
    imageAlt: 'Modern commercial tractor parked outside an architectural freight terminal',
  },
];

export const OPERATIONAL_CALLOUTS = [
  {
    value: '24/7',
    label: 'Dedicated ELD Support Desk',
    detail: 'Live assistance for drivers and fleet dispatchers across every time zone.',
  },
  {
    value: '100%',
    label: 'FMCSA Compliance Focus',
    detail: 'Built around DOT roadside readiness, clean HOS clocks, and audit clarity.',
  },
  {
    value: '1 Platform',
    label: 'Unified Fleet Ecosystem',
    detail: 'ELD logs, GPS tracking, IFTA mileage, and diagnostics under one login.',
  },
];

export const ABOUT_COMMITMENTS = [
  {
    number: '01',
    title: 'Built Around Real Trucking Schedules',
    description:
      'Freight does not stop at 5:00 PM. Every interface, alert, and support workflow we design respects the reality of long-haul drivers, overnight dispatchers, and tight shipper windows.',
  },
  {
    number: '02',
    title: 'Clarity Over Software Bloat',
    description:
      'Drivers need legible logs in two taps, not cluttered menus. Dispatchers need immediate visibility, not buried reports. We prioritize clean engineering that teams adopt on day one.',
  },
  {
    number: '03',
    title: 'Transparent Partnership Without Surprises',
    description:
      'From initial hardware deployment to quarterly fleet scaling, we communicate clearly, honor commitments, and measure our performance by how smoothly your trucks stay moving.',
  },
  {
    number: '04',
    title: 'Continuous Technical Reliability',
    description:
      'Compliance regulations and commercial vehicles evolve constantly. We maintain rigorous hardware compatibility and steady software updates so your fleet stays ahead of industry mandates.',
  },
];
