const W = '/media/web/';

/** Every clip is silent, 1-bit/dithered, and lives in public/media/web. */
export const MEDIA = {
  lily: W + 'hero-lily.mp4',
  lilyPoster: W + 'hero-lily-poster.jpg',
  hands: W + 'hero-landing.mp4',
  touch: W + 'hero-hands.mp4',
  assemble: W + 'hero-assemble-loop.mp4',
  globe: W + 'dither-globe.mp4',
  bloom: W + 'dither-bloom.mp4',
  dHands: W + 'dither-hands.mp4',
  eagle: W + 'dither-eagle.mp4',
  gothic: W + 'dither-gothic.mp4',
  city: W + 'dither-city-night.mp4',
  buildings: W + 'dither-buildings.mp4',
  waves: W + 'dither-waves.mp4',
  earth: W + 'dither-earth.mp4',
  clouds: W + 'dither-clouds.mp4',
};

/** Best stretch of hero-lily.mp4: bloom, pixel blocks, 1-bit dither, outline (seconds). */
export const LILY = { start: 3.0, end: 7.6 };

/** The only verified company contact on the existing site. */
export const EMAIL = 'teamveiron@gmail.com';
export const mailto = (subject: string, body = '') =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ''}`;

export const BRAND = 'Veiron Labs';
export const DESCRIPTOR = 'Applied AI Research & Engineering';
export const STATEMENT = 'We build systems to understand, model, and anticipate complex real-world environments.';

export const HERO = {
  title: 'Understanding Complexity. Anticipating What Comes Next.',
  lead: 'Veiron Labs develops computational intelligence systems that transform complex, multimodal information into structured understanding, predictive models, and decision infrastructure.',
  tags: ['Multimodal intelligence', 'Predictive modelling', 'Computational simulation'],
};

export const ABOUT = {
  title: 'Engineering Systems for Complex Realities.',
  paras: [
    'Real-world environments are complex, interconnected and constantly evolving.',
    'Understanding them requires more than isolated datasets or conventional analytical tools.',
    'At Veiron Labs, we develop systems that process information across multiple modalities, identify meaningful relationships, model emerging patterns, and evaluate potential outcomes.',
    'Our work brings together artificial intelligence, computational modelling, simulation and autonomous systems to address complex institutional and real-world challenges.',
  ],
};

export const CAPABILITIES: { n: string; short: string; title: string; body: string; src: string; core?: string }[] = [
  { n: '01', short: 'Text, imagery, audio, video, geospatial and live data, processed together.', title: 'Multimodal Intelligence', body: 'Processing and interpreting large-scale structured and unstructured information, including text, imagery, audio, video, geospatial information and dynamic data streams.', src: MEDIA.globe },
  { n: '02', short: 'Entities, relationships and behavioural patterns across complex environments.', title: 'Entity & Relationship Modelling', body: 'Identifying entities, relationships, interactions, behavioural patterns and evolving developments across complex environments.', src: MEDIA.assemble },
  { n: '03', short: 'Models that estimate probabilities and evaluate potential future developments.', title: 'Predictive Modelling', body: 'Developing computational models that analyse historical and incoming information to identify patterns, estimate probabilities and evaluate potential future developments.', src: MEDIA.clouds },
  { n: '04', short: 'Computational representations of complex environments, from individuals to societies.', title: 'Computational Simulation', body: 'Researching computational representations of complex environments, entity interactions, behavioural dynamics and collective systems, from individual to collective and societal scales.', src: MEDIA.bloom, core: 'Core research direction' },
  { n: '05', short: 'Coordinated AI systems for research, reasoning and multi-stage analysis.', title: 'Autonomous Intelligence', body: 'Developing coordinated AI systems capable of undertaking complex research, reasoning, information discovery and multi-stage analytical workflows.', src: MEDIA.dHands },
  { n: '06', short: 'Systems to monitor changing environments, assess risks and support decisions.', title: 'Decision Intelligence Infrastructure', body: 'Building systems that help organisations monitor changing environments, investigate developments, assess risks and make informed decisions.', src: MEDIA.buildings },
];

export const AAKASHAVANI = {
  name: 'Aakashavani',
  short: 'Unified institutional intelligence and operational awareness, currently focused on Andhra Pradesh Police.',
  category: 'Institutional Intelligence Platform',
  status: 'Active deployment',
  body: [
    'Aakashavani is a unified institutional intelligence and operational awareness platform designed to consolidate information from diverse sources into a structured analytical environment.',
    'Currently focused on Andhra Pradesh Police, the platform brings together information aggregation, multimodal processing, event intelligence, geospatial context and operational monitoring.',
    'It enables institutional users to observe developments, understand emerging situations and identify potentially significant changes across their operational environment.',
  ],
  capabilities: [
    'Multisource information aggregation',
    'Social and digital intelligence',
    'Multimodal media processing',
    'Event and entity extraction',
    'Geospatial intelligence',
    'District and jurisdiction-level monitoring',
    'Operational awareness',
    'Emerging risk identification',
  ],
  inDevelopment: ['Predictive analytical capabilities'],
};

export const SWARMIC = {
  name: 'Swarmic',
  short: 'Specialised AI agents coordinated towards one complex research objective.',
  category: 'Autonomous Intelligence & Research Orchestration',
  status: 'In development',
  body: [
    'Swarmic is an autonomous intelligence and research orchestration system designed to coordinate specialised AI agents towards complex analytical and research objectives.',
    'Through coordinated reasoning, distributed information discovery, contextual aggregation and multi-agent collaboration, Swarmic aims to support research workflows that extend beyond the capabilities of an individual AI agent.',
  ],
  capabilities: [
    'Multi-agent orchestration',
    'Distributed research workflows',
    'Context aggregation',
    'Autonomous information discovery',
    'OSINT and investigative research support',
    'Specialist agent coordination',
    'Knowledge synthesis',
    'Multi-stage reasoning and validation',
  ],
};

export const VISION = {
  line: 'The objective is not simply to analyse what has happened, but to investigate what could happen next.',
  title: 'Beyond Information. Towards Computational Understanding.',
  paras: [
    'Complex environments cannot always be understood through isolated observations.',
    'Their behaviour emerges from relationships, interactions, decisions and continuously changing conditions.',
    'Our research explores computational approaches to representing these relationships, modelling behavioural dynamics and evaluating how complex systems may evolve under different conditions.',
    'From individual entities to collective systems, we aim to develop increasingly sophisticated representations of real-world environments.',
    'The objective is not simply to analyse what has happened, but to investigate what could happen next.',
  ],
  stages: ['Individual entities', 'Interactions and relationships', 'Collective behaviour', 'Evolving environments', 'Alternative scenario trajectories'],
  note: 'Research vision. An illustrative visualisation, not output from a deployed system.',
};

export const DOMAINS = {
  current: [
    { name: 'Institutional intelligence', src: MEDIA.gothic },
    { name: 'Public safety and operational awareness', src: MEDIA.city },
    { name: 'Geospatial intelligence', src: MEDIA.globe },
  ],
  prospective: [
    { name: 'Risk assessment and analysis', src: MEDIA.waves },
    { name: 'Enterprise intelligence', src: MEDIA.buildings },
    { name: 'Autonomous research', src: MEDIA.dHands },
    { name: 'Complex systems modelling', src: MEDIA.bloom },
    { name: 'Decision-support infrastructure', src: MEDIA.earth },
  ],
};

/** The application domains as ring panels: solid = current product focus, dimmed = prospective. */
export const DOMAIN_RING: { src: string; label: string; tag: string; dim: boolean }[] = [
  ...DOMAINS.current.map((d) => ({ src: d.src, label: d.name, tag: 'Current product focus', dim: false })),
  ...DOMAINS.prospective.map((d) => ({ src: d.src, label: d.name, tag: 'Prospective', dim: true })),
];

export const COMPANY = {
  line: 'Veiron Labs is working towards that future through applied research, computational engineering and the development of intelligent systems.',
  title: 'Building Intelligence for an Increasingly Complex World.',
  body: 'We believe the next generation of intelligent systems will move beyond isolated information retrieval and static analysis. They will understand relationships, model dynamic environments, evaluate alternative outcomes and help institutions reason about complex decisions. Veiron Labs is working towards that future through applied research, computational engineering and the development of intelligent systems.',
};

export const CONTACT = {
  title: "Let's Build What Comes Next.",
  sub: 'We collaborate with institutions, enterprises, research organisations and technology partners working on complex real-world challenges.',
  options: [
    'Institutional partnerships',
    'Enterprise enquiries',
    'Research collaborations',
    'Technology partnerships',
  ],
};

/** Environments strip: real dithered footage of the kinds of systems the research looks at. */
export const STRIP: { src: string; label: string }[] = [
  { src: W + 'dither-city-night.mp4', label: 'Cities' },
  { src: W + 'dither-clouds.mp4', label: 'Atmosphere' },
  { src: W + 'dither-dove.mp4', label: 'Flocks' },
  { src: W + 'dither-waves.mp4', label: 'Oceans' },
  { src: W + 'dither-buildings.mp4', label: 'Infrastructure' },
  { src: W + 'dither-earth.mp4', label: 'Planets' },
  { src: W + 'dither-gothic.mp4', label: 'Institutions' },
  { src: W + 'dither-globe.mp4', label: 'Geography' },
  { src: W + 'dither-eagle.mp4', label: 'Movement' },
];
