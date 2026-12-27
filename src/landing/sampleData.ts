/**
 * Sample data for /blogs and /docs, derived from the existing Veiron Labs copy in content.ts.
 * Replace or extend entries here once final editorial copy and documentation are ready.
 */

export type BlogPost = {
  slug: string;
  date: string;
  category: string;
  readTime: string;
  title: string;
  excerpt: string;
  sections: {
    heading?: string;
    paragraphs: string[];
    callout?: { label: string; text: string };
    points?: { num: string; title: string; body: string }[];
  }[];
};

export const BLOG_META = {
  eyebrow: 'BLOG',
  title: 'Notes on complex systems',
  subtitle:
    'Isolated datasets miss how real-world environments behave. These sample notes explore multimodal intelligence, simulation, and multi-agent reasoning.',
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'multimodal-signal-fusion',
    date: 'NOV 18, 2026',
    category: 'Multimodal Intelligence',
    readTime: '6 min read',
    title: 'Multimodal Signal Fusion in Operational Environments',
    excerpt:
      'How text, imagery, audio, video, geospatial context, and live streams can be consolidated into one structured analytical view instead of fragmented institutional silos.',
    sections: [
      {
        paragraphs: [
          'Real-world environments rarely announce significant changes inside a single table or log file. Developments emerge simultaneously across reports, satellite and field imagery, audio feeds, video streams, and shifting geospatial context.',
          'Conventional tools isolate each modality behind its own pipeline. Analysts spend more effort reconciling formats and timestamps than evaluating what the combined signals actually mean.',
        ],
      },
      {
        heading: 'From raw streams to structured awareness',
        paragraphs: [
          'Platforms like Aakashavani unify multisource information aggregation with multimodal processing so institutional users can inspect emerging situations inside a single coherent environment.',
        ],
        points: [
          {
            num: '1',
            title: 'INGEST',
            body: 'Collect heterogeneous feeds — structured logs, unstructured text, media, and live data streams — under one temporal frame.',
          },
          {
            num: '2',
            title: 'ALIGN',
            body: 'Normalize extracted events, entities, and coordinates across district and jurisdiction-level contexts.',
          },
          {
            num: '3',
            title: 'SURFACE',
            body: 'Highlight potentially significant changes and emerging risks without losing provenance back to source signals.',
          },
        ],
      },
      {
        heading: 'Why context precedes prediction',
        paragraphs: [
          'Before a system can estimate probabilities or evaluate alternative futures, it must represent what is happening right now accurately. Reliable multimodal grounding turns noisy observations into structured state that downstream modelling can trust.',
        ],
        callout: {
          label: 'SAMPLE NOTE',
          text: 'This is placeholder sample content authored from the existing Veiron Labs site copy. Replace it in src/landing/sampleData.ts when ready.',
        },
      },
    ],
  },
  {
    slug: 'entity-and-relationship-modelling',
    date: 'OCT 04, 2026',
    category: 'Modelling',
    readTime: '5 min read',
    title: 'Entity Graphs & Relationship Modelling at Scale',
    excerpt:
      'Why understanding complex environments starts with mapping entities, interactions, and behavioural patterns rather than counting isolated events.',
    sections: [
      {
        paragraphs: [
          'An isolated observation is easy to store and surprisingly hard to interpret. Its significance usually comes from how it connects to prior events, actors, locations, and ongoing operational patterns.',
          'Entity and relationship modelling shifts the unit of analysis from standalone records to connected graphs that evolve over time.',
        ],
      },
      {
        heading: 'Tracking evolving behaviour',
        paragraphs: [
          'When relationships are represented explicitly, subtle shifts become legible: recurring coordination patterns, jurisdictional overlaps, or structural dependencies that never show up in flat summary dashboards.',
        ],
        points: [
          {
            num: '1',
            title: 'ENTITIES',
            body: 'Extract and disambiguate actors, places, organisations, and events across incoming modalities.',
          },
          {
            num: '2',
            title: 'LINKS',
            body: 'Capture temporal, spatial, and behavioural interactions between entities as continuous streams arrive.',
          },
          {
            num: '3',
            title: 'DYNAMICS',
            body: 'Monitor how clusters form, shift, and dissolve so analysts see trajectories instead of static snapshots.',
          },
        ],
      },
      {
        heading: 'Bridging graphs and simulation',
        paragraphs: [
          'A well-maintained relationship model is the foundation for computational simulation. Once entities and interactions are structured, researchers can examine how collective behaviour may shift when conditions change.',
        ],
      },
    ],
  },
  {
    slug: 'orchestrating-specialist-agents',
    date: 'SEP 12, 2026',
    category: 'Autonomous Intelligence',
    readTime: '7 min read',
    title: 'Orchestrating Specialist Agents with Swarmic',
    excerpt:
      'A single general-purpose agent hits context and reasoning ceilings quickly. Coordinated multi-agent workflows split discovery, synthesis, and validation across specialists.',
    sections: [
      {
        paragraphs: [
          'Complex investigative and research objectives rarely follow one linear prompt. They require branching information discovery, source cross-checking, long-horizon context aggregation, and structured validation.',
          'Swarmic is designed around coordinating multiple specialised AI agents toward a shared research objective — extending analytical depth beyond what any standalone agent handles reliably.',
        ],
      },
      {
        heading: 'Division of analytical labour',
        paragraphs: [
          'Instead of overloading a single context window with every raw document and verification step, Swarmic structures research as coordinated multi-stage workflows.',
        ],
        points: [
          {
            num: '1',
            title: 'DISCOVER',
            body: 'Dispatch specialist discovery agents to gather open-source context and relevant primary signals in parallel.',
          },
          {
            num: '2',
            title: 'SYNTHESISE',
            body: 'Aggregate findings into a shared, provenance-aware context store that prevents duplicated effort.',
          },
          {
            num: '3',
            title: 'VALIDATE',
            body: 'Run multi-stage reasoning and contradiction checks before surfacing conclusions for human review.',
          },
        ],
      },
      {
        heading: 'Current status',
        paragraphs: [
          'Swarmic is currently in development at Veiron Labs. These notes outline the core orchestration architecture being researched and iterated on.',
        ],
      },
    ],
  },
  {
    slug: 'computational-simulation-trajectories',
    date: 'AUG 22, 2026',
    category: 'Research Vision',
    readTime: '6 min read',
    title: 'Beyond Information: Simulating Alternative Trajectories',
    excerpt:
      'The objective is not simply to analyse what has happened, but to investigate what could happen next across individual, collective, and societal scales.',
    sections: [
      {
        paragraphs: [
          'Most analytical software stops at hindsight: dashboards summarise what happened yesterday and alert teams after thresholds are crossed. In complex interconnected environments, reacting after the fact is rarely sufficient.',
          'Our core research direction explores computational representations of complex environments — from individual entities through collective systems — to investigate how behaviour evolves under alternative conditions.',
        ],
      },
      {
        heading: 'Five stages of representation',
        paragraphs: [
          'Across Veiron Labs’ research vision, understanding progresses from granular observation toward forward-looking scenario evaluation.',
        ],
        points: [
          {
            num: '1',
            title: 'INDIVIDUAL TO COLLECTIVE',
            body: 'Start with individual entities and their interactions, then observe emergent collective behaviour across groups.',
          },
          {
            num: '2',
            title: 'EVOLVING STATE',
            body: 'Track how changing external conditions alter relationships and decision dynamics over time.',
          },
          {
            num: '3',
            title: 'BRANCHING SCENARIOS',
            body: 'Evaluate multiple plausible trajectory branches rather than committing blindly to one point forecast.',
          },
        ],
      },
      {
        heading: 'Illustrative framing',
        paragraphs: [
          'All simulation diagrams across this site are illustrative conceptual visualisations — not outputs from deployed institutional systems.',
        ],
      },
    ],
  },
];

/* ============================================================================
 * DOCS SAMPLE DATA — structured for the 3-column shell (ref images 0, 1, 3)
 * ========================================================================== */

export type DocTab = 'documentation' | 'systems' | 'research';

export type DocCallout = { num: string; title: string; body: string };

export type DocSection = {
  id: string;
  heading: string;
  paragraphs: string[];
  linkTo?: { label: string; docId: string };
  diagram?: 'loop';
  code?: {
    caption: string;
    lines: { text: string; highlight?: 'accent' | 'string' | 'keyword' | 'comment'; badge?: string; calloutTag?: string }[];
    callouts: DocCallout[];
  };
  timeline?: {
    label: string;
    caption: string;
    ticks: { time: string; label: string; state: 'ok' | 'warn' | 'fail'; detail: string }[];
  };
  grid?: DocCallout[];
};

export type DocPage = {
  id: string;
  group: string;
  tab: DocTab;
  order: string;
  navLabel: string;
  eyebrow: string;
  title: string;
  lead: string;
  icon: 'home' | 'layers' | 'radar' | 'nodes' | 'wave' | 'graph' | 'clock' | 'cube' | 'branch' | 'globe';
  sections: DocSection[];
};

export type DocGroup = {
  id: string;
  title: string;
  items: string[];
};

export const DOC_GROUPS: DocGroup[] = [
  { id: 'get-started', title: 'Get started', items: ['overview', 'architecture'] },
  { id: 'systems', title: 'Core systems', items: ['aakashavani', 'swarmic'] },
  { id: 'capabilities', title: 'Capabilities', items: ['multimodal', 'entities', 'predictive', 'simulation'] },
  { id: 'research', title: 'Research', items: ['trajectories', 'domains'] },
];

export const DOC_PAGES: Record<string, DocPage> = {
  overview: {
    id: 'overview',
    group: 'Get started',
    tab: 'documentation',
    order: '01',
    navLabel: 'Overview',
    eyebrow: '01 / GET STARTED / OVERVIEW',
    title: 'How Veiron systems model complexity',
    lead: 'Veiron Labs builds applied AI research and engineering systems that transform multimodal real-world information into structured understanding, predictive models, and decision infrastructure.',
    icon: 'home',
    sections: [
      {
        id: 'pipeline-overview',
        heading: 'The intelligence loop',
        paragraphs: [
          'Real-world environments are interconnected and continuously evolving. Rather than analysing isolated datasets, Veiron systems connect ingestion, relationship modelling, simulation, and outcome evaluation inside one closed feedback cycle.',
          'Explore individual platforms like Aakashavani and Swarmic, or step through each capability layer using the index on the left.',
        ],
        linkTo: { label: 'Explore Core Architecture', docId: 'architecture' },
        diagram: 'loop',
      },
      {
        id: 'what-you-define',
        heading: 'Core design principles',
        paragraphs: [
          'Every system follows three foundational layers across institutional, research, and operational contexts:',
        ],
        grid: [
          {
            num: '1',
            title: 'MULTIMODAL INPUT',
            body: 'Process text, imagery, audio, video, geospatial context, and dynamic data streams together.',
          },
          {
            num: '2',
            title: 'STRUCTURED STATE',
            body: 'Map entities, relationships, interactions, and behavioural patterns across changing conditions.',
          },
          {
            num: '3',
            title: 'DECISION SUPPORT',
            body: 'Estimate probabilities and investigate alternative scenario trajectories to inform decisions.',
          },
        ],
      },
      {
        id: 'sampling-timeline',
        heading: 'Continuous observation cadence',
        paragraphs: [
          'Incoming feeds are sampled and reconciled continuously against historical baselines. Select any tick below to inspect an illustrative observation window.',
        ],
        timeline: {
          label: 'reads',
          caption: 'Illustrative sampling timeline — sample reference data, not output from a live system.',
          ticks: [
            { time: '0:00', label: 'Baseline', state: 'ok', detail: 'Initial context snapshot ingested across text, media, and geospatial feeds.' },
            { time: '0:40', label: 'Alignment', state: 'ok', detail: 'Entities disambiguated and mapped to jurisdiction boundaries.' },
            { time: '1:20', label: 'Cluster shift', state: 'ok', detail: 'New co-occurrence link observed between two tracked event nodes.' },
            { time: '2:00', label: 'Mid-window', state: 'ok', detail: 'Cross-modal verification confirms pattern consistency.' },
            { time: '2:40', label: 'Variance', state: 'warn', detail: 'Signal density exceeds trailing baseline — flagged for review.' },
            { time: '3:20', label: 'Simulation', state: 'ok', detail: 'Candidate trajectory branches evaluated under updated state.' },
            { time: '4:00', label: 'Alert check', state: 'fail', detail: 'Threshold breach detected — escalation summary generated for analysts.' },
          ],
        },
      },
    ],
  },
  architecture: {
    id: 'architecture',
    group: 'Get started',
    tab: 'documentation',
    order: '02',
    navLabel: 'Architecture',
    eyebrow: '02 / GET STARTED / ARCHITECTURE',
    title: 'Layered system architecture',
    lead: 'Information moves upward from raw multimodal ingestion into structured relationship graphs, predictive evaluators, and human-facing decision infrastructure.',
    icon: 'layers',
    sections: [
      {
        id: 'anatomy',
        heading: 'Anatomy of an analytical pipeline',
        paragraphs: [
          'Below is an illustrative declarative specification showing how sources, entity extraction, and evaluation checks compose inside a Veiron workflow.',
        ],
        code: {
          caption: 'FIG 2.1 / ILLUSTRATIVE PIPELINE SCHEMA (SAMPLE)',
          lines: [
            { text: '@pipeline(env="operational_region")', highlight: 'keyword', badge: '1' },
            { text: 'def assess_environment(streams, context_graph):', highlight: 'string', badge: '2' },
            { text: '    events = extract_multimodal(streams)' },
            { text: '    graph = update_relationships(context_graph, events)' },
            { text: '    if graph.variance > threshold:' },
            { text: '        return evaluate_trajectories(graph)', highlight: 'accent', badge: '3', calloutTag: 'ESCALATE' },
          ],
          callouts: [
            { num: '1', title: 'ENVIRONMENT', body: 'Scoped institutional, district, or research domain being monitored.' },
            { num: '2', title: 'INPUTS', body: 'Dynamic multimodal streams paired with the current relationship graph.' },
            { num: '3', title: 'EVALUATION', body: 'Triggers trajectory analysis when evolving patterns exceed baseline limits.' },
          ],
        },
      },
      {
        id: 'boundaries',
        heading: 'System boundaries & provenance',
        paragraphs: [
          'Every derived relationship or risk indicator retains a traceable path back to its underlying observation window. Analysts can audit how conclusions were reached rather than trusting opaque single-number scores.',
        ],
      },
    ],
  },
  aakashavani: {
    id: 'aakashavani',
    group: 'Core systems',
    tab: 'systems',
    order: '03',
    navLabel: 'Aakashavani',
    eyebrow: '03 / CORE SYSTEMS / AAKASHAVANI',
    title: 'Aakashavani',
    lead: 'Unified institutional intelligence and operational awareness platform, currently focused on Andhra Pradesh Police. Status: Active deployment.',
    icon: 'radar',
    sections: [
      {
        id: 'aak-overview',
        heading: 'Operational scope',
        paragraphs: [
          'Aakashavani consolidates information from diverse sources into a structured analytical environment. It brings together information aggregation, multimodal processing, event intelligence, geospatial context, and operational monitoring.',
          'Institutional users can observe developments, understand emerging situations, and identify potentially significant changes across their operational environment.',
        ],
      },
      {
        id: 'aak-capabilities',
        heading: 'Deployed capabilities',
        paragraphs: [
          'Core modules currently represented in the Aakashavani platform:',
        ],
        grid: [
          { num: '1', title: 'AGGREGATION & MEDIA', body: 'Multisource information aggregation, social and digital intelligence, and multimodal media processing.' },
          { num: '2', title: 'ENTITY & GEO CONTEXT', body: 'Event and entity extraction paired with geospatial intelligence and jurisdiction-level monitoring.' },
          { num: '3', title: 'SITUATIONAL AWARENESS', body: 'Operational awareness and emerging risk identification. Predictive analytical capabilities are in development.' },
        ],
      },
    ],
  },
  swarmic: {
    id: 'swarmic',
    group: 'Core systems',
    tab: 'systems',
    order: '04',
    navLabel: 'Swarmic',
    eyebrow: '04 / CORE SYSTEMS / SWARMIC',
    title: 'Swarmic',
    lead: 'Autonomous intelligence and research orchestration system designed to coordinate specialised AI agents towards complex analytical objectives. Status: In development.',
    icon: 'nodes',
    sections: [
      {
        id: 'swa-overview',
        heading: 'Multi-agent orchestration',
        paragraphs: [
          'Through coordinated reasoning, distributed information discovery, contextual aggregation, and multi-agent collaboration, Swarmic supports research workflows that extend beyond the capabilities of an individual AI agent.',
        ],
      },
      {
        id: 'swa-spec',
        heading: 'Coordinated workflow anatomy',
        paragraphs: [
          'Illustrative orchestration config showing specialist roles converging on a single shared research objective:',
        ],
        code: {
          caption: 'FIG 4.1 / SWARMIC ORCHESTRATION SKETCH (SAMPLE)',
          lines: [
            { text: '@objective(mode="investigative_synthesis")', highlight: 'keyword', badge: '1' },
            { text: 'def run_research(query, specialists=[discover, verify]):', highlight: 'string', badge: '2' },
            { text: '    context = aggregate_parallel(specialists, query)' },
            { text: '    findings = synthesize_knowledge(context)' },
            { text: '    assert validate_citations(findings)', highlight: 'accent', badge: '3', calloutTag: 'CHECK' },
          ],
          callouts: [
            { num: '1', title: 'OBJECTIVE', body: 'High-level analytical goal shared across all coordinated agents.' },
            { num: '2', title: 'SPECIALISTS', body: 'Dedicated OSINT discovery, retrieval, and reasoning agents operating in parallel.' },
            { num: '3', title: 'VALIDATION', body: 'Multi-stage verification pass before synthesis is returned.' },
          ],
        },
      },
    ],
  },
  multimodal: {
    id: 'multimodal',
    group: 'Capabilities',
    tab: 'documentation',
    order: '05',
    navLabel: 'Multimodal intelligence',
    eyebrow: '05 / CAPABILITIES / MULTIMODAL',
    title: 'Multimodal Intelligence',
    lead: 'Processing and interpreting large-scale structured and unstructured information across text, imagery, audio, video, geospatial data, and dynamic streams.',
    icon: 'wave',
    sections: [
      {
        id: 'mm-modalities',
        heading: 'Supported signal classes',
        paragraphs: [
          'Combining multiple modalities reduces blind spots inherent in single-source analysis and establishes stronger situational context.',
        ],
        grid: [
          { num: '1', title: 'TEXT & AUDIO', body: 'Reports, digital communications, transcripts, and continuous audio feeds.' },
          { num: '2', title: 'IMAGERY & VIDEO', body: 'Visual scene interpretation, event detection, and cross-frame context extraction.' },
          { num: '3', title: 'GEOSPATIAL & LIVE', body: 'Spatial overlays, jurisdiction indexing, and streaming dynamic telemetry.' },
        ],
      },
    ],
  },
  entities: {
    id: 'entities',
    group: 'Capabilities',
    tab: 'documentation',
    order: '06',
    navLabel: 'Entity & relationship modelling',
    eyebrow: '06 / CAPABILITIES / MODELLING',
    title: 'Entity & Relationship Modelling',
    lead: 'Identifying entities, relationships, interactions, behavioural patterns, and evolving developments across complex environments.',
    icon: 'graph',
    sections: [
      {
        id: 'ent-structure',
        heading: 'From observations to graphs',
        paragraphs: [
          'Connected representations allow institutional teams to trace how separate developments relate over time, uncovering recurring dynamics and structural shifts.',
        ],
      },
    ],
  },
  predictive: {
    id: 'predictive',
    group: 'Capabilities',
    tab: 'documentation',
    order: '07',
    navLabel: 'Predictive modelling',
    eyebrow: '07 / CAPABILITIES / PREDICTION',
    title: 'Predictive Modelling',
    lead: 'Computational models that analyse historical and incoming information to identify patterns, estimate probabilities, and evaluate potential future developments.',
    icon: 'clock',
    sections: [
      {
        id: 'pred-eval',
        heading: 'Probability evaluation ticks',
        paragraphs: [
          'Inspect how continuous checks evaluate incoming context against modelled expectations across a sample run window.',
        ],
        timeline: {
          label: 'checks',
          caption: 'Select a marker to inspect the check result at that instant. Illustrative sample data.',
          ticks: [
            { time: '0:00', label: 'Init', state: 'ok', detail: 'Model state initialised from prior historical baseline.' },
            { time: '0:50', label: 'Pass', state: 'ok', detail: 'Observed signal trajectory within nominal confidence interval.' },
            { time: '1:40', label: 'Pass', state: 'ok', detail: 'Relationship graph consistency check passed.' },
            { time: '2:30', label: 'Drift', state: 'warn', detail: 'Minor probability shift detected across two connected clusters.' },
            { time: '3:15', label: 'Pass', state: 'ok', detail: 'Secondary verification reconciled drift variance.' },
            { time: '4:00.242', label: 'Flag', state: 'fail', detail: 'Forecast divergence exceeds limit — alternative scenarios surfaced.' },
          ],
        },
      },
    ],
  },
  simulation: {
    id: 'simulation',
    group: 'Capabilities',
    tab: 'research',
    order: '08',
    navLabel: 'Computational simulation',
    eyebrow: '08 / CAPABILITIES / SIMULATION',
    title: 'Computational Simulation',
    lead: 'Core research direction exploring computational representations of complex environments, entity interactions, behavioural dynamics, and collective systems.',
    icon: 'cube',
    sections: [
      {
        id: 'sim-scales',
        heading: 'Multi-scale representation',
        paragraphs: [
          'Complex environments emerge from local interactions scaling upward into collective dynamics. Our research spans individual, group, and societal scales.',
        ],
        grid: [
          { num: '1', title: 'INDIVIDUAL', body: 'Entity-level attributes, signals, and local decision behaviour.' },
          { num: '2', title: 'COLLECTIVE', body: 'Emergent clusters, network propagation, and interaction feedback loops.' },
          { num: '3', title: 'ENVIRONMENTAL', body: 'Shifting macro conditions and alternative scenario evaluations.' },
        ],
      },
    ],
  },
  trajectories: {
    id: 'trajectories',
    group: 'Research',
    tab: 'research',
    order: '09',
    navLabel: 'Scenario trajectories',
    eyebrow: '09 / RESEARCH / TRAJECTORIES',
    title: 'Alternative Scenario Trajectories',
    lead: 'The objective is not simply to analyse what has happened, but to investigate what could happen next under varying conditions.',
    icon: 'branch',
    sections: [
      {
        id: 'traj-stages',
        heading: 'Five progressive stages',
        paragraphs: [
          '1. Individual entities — ground raw observations.',
          '2. Interactions and relationships — establish structural links.',
          '3. Collective behaviour — identify emergent clusters.',
          '4. Evolving environments — track shifting context over time.',
          '5. Alternative scenario trajectories — evaluate branching outcomes.',
        ],
        linkTo: { label: 'Read the Research Vision blog note', docId: 'simulation' },
      },
    ],
  },
  domains: {
    id: 'domains',
    group: 'Research',
    tab: 'research',
    order: '10',
    navLabel: 'Application domains',
    eyebrow: '10 / RESEARCH / DOMAINS',
    title: 'Application Domains',
    lead: 'Current product focus areas alongside prospective research domains explored by Veiron Labs.',
    icon: 'globe',
    sections: [
      {
        id: 'dom-list',
        heading: 'Current focus & prospective areas',
        paragraphs: [
          'Current focus spans institutional intelligence, public safety and operational awareness, and geospatial intelligence.',
          'Prospective areas include risk assessment and analysis, enterprise intelligence, autonomous research, complex systems modelling, and decision-support infrastructure.',
        ],
      },
    ],
  },
};

export const DOC_ORDER: string[] = DOC_GROUPS.flatMap((g) => g.items);
