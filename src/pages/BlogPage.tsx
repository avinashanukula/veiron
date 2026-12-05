import React, { useState, useEffect } from 'react';
import { Page } from '../types';
import { HorizonBanner } from '../components/HorizonBanner';
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Clock, Tag } from 'lucide-react';

export interface BlogPost {
  slug: string;
  number: string;
  category: string;
  title: string;
  subtitle: string;
  publishedAt: string;
  readTime: string;
  author: string;
  summary: string;
  sections: {
    heading: string;
    body: string[];
  }[];
  keyTakeaways: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'data-model-and-causal-manifold',
    number: '01',
    category: 'ARCHITECTURE',
    title: 'Inside the Veiron Data Model: Continuous Causal Manifolds',
    subtitle: 'Why static schemas and uncalibrated token streams fail under institutional regime shifts.',
    publishedAt: 'October 2026',
    readTime: '6 min read',
    author: 'Team Veiron · Core Research',
    summary:
      'How Veiron aligns multi-modal institutional telemetry—order flow, sovereign yield curves, macro filings, and counterparty liquidity—into a 12,400-dimensional continuous world state.',
    sections: [
      {
        heading: 'From Stateless Prompts to Persistent World State',
        body: [
          'Traditional AI pipelines treat every query as an isolated stateless prompt. In financial and institutional environments, reality evolves continuously even when no operator is asking a question.',
          'Veiron’s world-state kernel ingests continuous streams—tick-level limit order books, OTC cross-currency swap basis, central bank guidance, and supply-chain telemetry—into an online Bayesian belief surface.'
        ]
      },
      {
        heading: 'Explicit Separation of Aleatoric and Epistemic Uncertainty',
        body: [
          'Rather than emitting a single deterministic forecast or an uncalibrated confidence score, every node in the Veiron data model maintains separate estimates for irreducible market randomness (aleatoric) and model ignorance (epistemic).',
          'When cross-venue observations diverge beyond pre-computed invalidation thresholds, the kernel purges invalidated priors within 20 milliseconds and re-anchors to surviving hypotheses.'
        ]
      }
    ],
    keyTakeaways: [
      '12,400-dimensional continuous latent state updated online.',
      'Pre-registered invalidation triggers prevent stale thesis lock-in.',
      'Full causal lineage from every belief shift back to raw market telemetry.'
    ]
  },
  {
    slug: 'adversarial-dialectic-engine',
    number: '02',
    category: 'VERIFICATION',
    title: 'Adversarial Dialectics: Falsifying Hypotheses Before Execution',
    subtitle: 'Structured thesis-antithesis combat replaces unverified single-model conviction.',
    publishedAt: 'October 2026',
    readTime: '5 min read',
    author: 'Team Veiron · Verification Lab',
    summary:
      'Every institutional thesis proposed inside Aakashavani must survive a dedicated red-team refutation pass across cross-asset anomalies before reaching the decision surface.',
    sections: [
      {
        heading: 'Why Consensus Agents Hallucinate Together',
        body: [
          'Multi-agent LLM swarms frequently amplify correlated blind spots: when multiple agents share similar training priors, majority voting produces high agreement around wrong macro narratives.',
          'Veiron enforces structural opposition. For every primary hypothesis (α), the dialectic engine constructs competing causal explanations (β, γ) and searches specifically for empirical evidence that falsifies α.'
        ]
      },
      {
        heading: 'Deterministic Verification Gates (SR-11-7)',
        body: [
          'No state transition is promoted to an institutional decision state without passing formal mathematical axiom checks and counterfactual stress rollouts across 10,000 synthetic paths.'
        ]
      }
    ],
    keyTakeaways: [
      'Competing hypotheses are scored continuously against live observations.',
      'Invalidated theses are archived with full audit trails for SR-11-7 review.',
      'Latency under 15ms from shock ingestion to verified decision update.'
    ]
  },
  {
    slug: 'bayesian-belief-surfaces-fx-liquidity',
    number: '03',
    category: 'CASE STUDY',
    title: 'Mapping Non-Bank Liquidity Squeezes in Cross-Currency Basis Swaps',
    subtitle: 'Detecting structural dollar funding stress before trailing covariance matrices react.',
    publishedAt: 'September 2026',
    readTime: '7 min read',
    author: 'Team Veiron · Macro Desk',
    summary:
      'A walkthrough of how Aakashavani distinguishes benign quarter-end window dressing from acute non-bank financial intermediation (NBFI) liquidity cascades.',
    sections: [
      {
        heading: 'The Failure of Trailing Correlations',
        body: [
          'During sudden offshore dollar squeezes, 60-day and 90-day historical covariance matrices understate cross-asset contagion until drawdowns have already compounded.',
          'By monitoring cross-border repo fail spikes alongside EUR/USD 3M basis widening, the world model identifies regime transitions in real time.'
        ]
      },
      {
        heading: 'Counterfactual Hedge Optimization',
        body: [
          'Once Hypothesis β overtakes Hypothesis α, the simulation console immediately evaluates delta-neutral gamma protection and equity beta downweighting before execution.'
        ]
      }
    ],
    keyTakeaways: [
      'Sub-20ms regime transition from STABLE_CARRY_ARBITRAGE to ACUTE_OFFSHORE_DOLLAR_SHORTAGE.',
      'Explicit invalidation conditions published alongside every recommendation.',
      'Live testable inside the Aakashavani Simulation Console.'
    ]
  },
  {
    slug: 'sovereign-air-gapped-deployments',
    number: '04',
    category: 'INFRASTRUCTURE',
    title: 'Deploying World Models in Air-Gapped Institutional Environments',
    subtitle: 'Zero-egress architecture for hedge funds, central banks, and sovereign desks.',
    publishedAt: 'September 2026',
    readTime: '4 min read',
    author: 'Team Veiron · Systems Engineering',
    summary:
      'How institutions run Veiron world models inside sovereign VPCs and air-gapped clusters without exposing proprietary order books or holdings.',
    sections: [
      {
        heading: 'Strict Tenant Isolation & Zero Data Egress',
        body: [
          'Proprietary trading logs, internal risk budgets, and sovereign balance-sheet telemetry never leave the institution’s dedicated enclave.',
          'All evaluation traces, model weights, and audit logs remain cryptographically verifiable within customer-controlled infrastructure.'
        ]
      }
    ],
    keyTakeaways: [
      'Dedicated VPC and air-gapped on-premise cluster support.',
      'Deterministic audit logs aligned with institutional model risk governance.',
      'Direct integration with existing execution and risk telemetry buses.'
    ]
  }
];

interface BlogPageProps {
  onNavigate: (page: Page) => void;
  currentPath?: string;
}

function getSlugFromLocation(pathname?: string): string | null {
  const raw = pathname ?? (typeof window !== 'undefined' ? window.location.pathname : '');
  const clean = raw.toLowerCase().replace(/\/$/, '');
  if (clean.startsWith('/blog/')) {
    return clean.slice('/blog/'.length) || null;
  }
  if (clean.startsWith('/blogs/')) {
    return clean.slice('/blogs/'.length) || null;
  }
  return null;
}

export const BlogPage: React.FC<BlogPageProps> = ({ onNavigate, currentPath }) => {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(() => getSlugFromLocation(currentPath));
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  useEffect(() => {
    setSelectedSlug(getSlugFromLocation(currentPath));
  }, [currentPath]);

  useEffect(() => {
    const syncSlug = () => {
      setSelectedSlug(getSlugFromLocation());
    };
    window.addEventListener('popstate', syncSlug);
    return () => window.removeEventListener('popstate', syncSlug);
  }, []);

  const openPost = (slug: string) => {
    setSelectedSlug(slug);
    const targetPath = `/blog/${slug}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, '', targetPath);
    }
    const post = BLOG_POSTS.find((p) => p.slug === slug);
    if (post) {
      document.title = `${post.title} | VEIRON`;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const backToIndex = () => {
    setSelectedSlug(null);
    if (window.location.pathname !== '/blog') {
      window.history.pushState(null, '', '/blog');
    }
    document.title = 'Veiron Research & Blogs | VEIRON';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activePost = selectedSlug
    ? BLOG_POSTS.find((p) => p.slug === selectedSlug) || BLOG_POSTS[0]
    : null;

  useEffect(() => {
    if (activePost) {
      document.title = `${activePost.title} | VEIRON`;
    } else {
      document.title = 'Veiron Research & Blogs | VEIRON';
    }
  }, [activePost]);

  const categories = ['ALL', ...Array.from(new Set(BLOG_POSTS.map((p) => p.category)))];
  const filteredPosts =
    selectedCategory === 'ALL'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === selectedCategory);

  if (activePost) {
    const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== activePost.slug).slice(0, 2);
    return (
      <div className="min-h-screen bg-[#F4F4F1] text-[#111111]">
        {/* SECTION 01: Article Header */}
        <section className="w-full border-b border-[#E2E2DC]">
          <div className="max-w-[1120px] mx-auto flex flex-col md:flex-row">
            <div className="hidden md:flex w-24 border-r border-[#E2E2DC] p-8 shrink-0 flex-col justify-start">
              <span className="font-mono text-xs text-[#8F8F87]">{activePost.number}</span>
            </div>

            <div className="flex-1 p-6 sm:p-10 md:p-16 space-y-6">
              <button
                onClick={backToIndex}
                className="inline-flex items-center gap-2 text-xs font-mono text-[#66665F] hover:text-[#111111] transition-colors cursor-pointer group"
              >
                <ArrowLeft size={13} className="group-hover:-translate-x-0.5 transition-transform" />
                <span>BACK TO ALL DISPATCHES</span>
              </button>

              <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#8F8F87]">
                <span className="px-2.5 py-0.5 bg-[#FF4F00]/10 text-[#FF4F00] border border-[#FF4F00]/20 rounded-full font-medium">
                  {activePost.category}
                </span>
                <span>·</span>
                <span>{activePost.publishedAt}</span>
                <span>·</span>
                <span className="inline-flex items-center gap-1">
                  <Clock size={12} />
                  {activePost.readTime}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl md:text-6xl font-heading font-medium text-[#111111] tracking-[-0.04em] leading-[1.05]">
                {activePost.title}
              </h1>

              <p className="text-base sm:text-xl font-sans text-[#474540] leading-relaxed max-w-3xl">
                {activePost.subtitle}
              </p>

              <div className="pt-2 font-mono text-xs text-[#66665F]">
                BY <span className="text-[#111111] font-medium">{activePost.author.toUpperCase()}</span>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 02: Article Body */}
        <section className="w-full border-b border-[#E2E2DC]">
          <div className="max-w-[1120px] mx-auto flex flex-col md:flex-row">
            <div className="hidden md:flex w-24 border-r border-[#E2E2DC] p-8 shrink-0 flex-col justify-start">
              <span className="font-mono text-xs text-[#8F8F87]">02</span>
            </div>

            <div className="flex-1 p-6 sm:p-10 md:p-16 bg-white space-y-10">
              <div className="p-5 bg-[#F4F4F1] border border-[#E2E2DC] text-sm text-[#474540] font-sans leading-relaxed">
                <span className="font-mono text-xs text-[#FF4F00] font-semibold uppercase tracking-wider block mb-1.5">
                  Executive Summary
                </span>
                {activePost.summary}
              </div>

              <div className="space-y-8 max-w-3xl">
                {activePost.sections.map((section, sIdx) => (
                  <div key={sIdx} className="space-y-3">
                    <h2 className="text-xl sm:text-2xl font-heading font-medium text-[#111111] tracking-[-0.02em]">
                      {section.heading}
                    </h2>
                    {section.body.map((paragraph, pIdx) => (
                      <p key={pIdx} className="text-sm sm:text-base text-[#474540] leading-relaxed font-sans">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                ))}
              </div>

              <div className="p-6 bg-[#F4F4F1] border border-[#E2E2DC] space-y-3 max-w-3xl">
                <div className="font-mono text-xs uppercase tracking-widest text-[#FF4F00] font-semibold">
                  Key Architectural Takeaways
                </div>
                <ul className="space-y-2 text-xs sm:text-sm font-mono text-[#111111]">
                  {activePost.keyTakeaways.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[#FF4F00]">»</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#E2E2DC] flex flex-wrap items-center justify-between gap-4">
                <button
                  onClick={backToIndex}
                  className="px-4 py-2 border border-[#E2E2DC] hover:border-[#111111] bg-white text-xs font-mono text-[#111111] rounded-full inline-flex items-center gap-2 cursor-pointer transition-colors"
                >
                  <ArrowLeft size={13} />
                  <span>All Research Dispatches</span>
                </button>

                <button
                  onClick={() => onNavigate('aakashavani')}
                  className="px-5 py-2.5 bg-[#111110] hover:bg-[#2C2C29] text-white text-xs font-sans font-medium rounded-full inline-flex items-center gap-2 cursor-pointer transition-all"
                >
                  <span>Test in Aakashavani Console</span>
                  <ArrowUpRight size={13} />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 03: More Dispatches */}
        <section className="w-full border-b border-[#E2E2DC]">
          <div className="max-w-[1120px] mx-auto flex flex-col md:flex-row">
            <div className="hidden md:flex w-24 border-r border-[#E2E2DC] p-8 shrink-0 flex-col justify-start">
              <span className="font-mono text-xs text-[#8F8F87]">03</span>
            </div>

            <div className="flex-1 p-6 sm:p-10 md:p-12 space-y-6">
              <div className="font-mono text-xs uppercase tracking-widest text-[#8F8F87]">
                Continue Reading
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[#E2E2DC] bg-white">
                {relatedPosts.map((post) => (
                  <button
                    key={post.slug}
                    onClick={() => openPost(post.slug)}
                    className="p-6 border-r border-b border-[#E2E2DC] text-left space-y-3 hover:bg-[#F4F4F1]/60 transition-colors cursor-pointer group"
                  >
                    <div className="flex items-center justify-between font-mono text-[11px] text-[#8F8F87]">
                      <span className="text-[#FF4F00] font-semibold">{post.category}</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="text-lg font-heading font-medium text-[#111111] tracking-[-0.02em] group-hover:text-[#FF4F00] transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-xs text-[#66665F] line-clamp-2 font-sans">{post.summary}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <HorizonBanner
          indexNumber="04"
          tag="VEIRON COGNITIVE ARCHITECTURE"
          headline="Ship world models that don't break."
          subtext="Explore Aakashavani live or speak directly with our research engineering team."
          ctaText="Talk to an engineer"
          ctaPage="contact"
          onNavigate={onNavigate}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F4F4F1] text-[#111111]">
      {/* SECTION 01: Hero Header */}
      <section className="w-full border-b border-[#E2E2DC]">
        <div className="max-w-[1120px] mx-auto flex flex-col md:flex-row">
          <div className="hidden md:flex w-24 border-r border-[#E2E2DC] p-8 shrink-0 flex-col justify-start">
            <span className="font-mono text-xs text-[#8F8F87]">01</span>
          </div>

          <div className="flex-1 p-6 sm:p-10 md:p-16 space-y-6">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#FF4F00] font-medium">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF4F00]" />
              <span>VEIRON RESEARCH & ENGINEERING BLOG</span>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl font-heading font-medium text-[#111111] tracking-[-0.04em] leading-[1.0]">
              Research<br className="hidden sm:block" /> Dispatches.
            </h1>

            <p className="text-base sm:text-lg text-[#66665F] leading-relaxed font-sans max-w-2xl">
              Technical notes on continuous world models, epistemic uncertainty bounds, adversarial dialectics, and institutional infrastructure.
            </p>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-colors cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#111110] text-white font-medium'
                      : 'bg-white border border-[#E2E2DC] text-[#66665F] hover:text-[#111111] hover:border-[#111111]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02: Articles Index */}
      <section className="w-full border-b border-[#E2E2DC]">
        <div className="max-w-[1120px] mx-auto flex flex-col md:flex-row">
          <div className="hidden md:flex w-24 border-r border-[#E2E2DC] p-8 shrink-0 flex-col justify-start">
            <span className="font-mono text-xs text-[#8F8F87]">02</span>
          </div>

          <div className="flex-1 divide-y divide-[#E2E2DC]">
            {filteredPosts.map((post) => (
              <article
                key={post.slug}
                onClick={() => openPost(post.slug)}
                className="group bg-white hover:bg-[#F4F4F1]/60 transition-colors cursor-pointer p-6 sm:p-10 md:p-12 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3 font-mono text-xs">
                    <span className="text-[#8F8F87]">{post.number}</span>
                    <span className="px-2.5 py-0.5 bg-[#FF4F00]/10 text-[#FF4F00] border border-[#FF4F00]/20 rounded-full font-medium flex items-center gap-1">
                      <Tag size={10} />
                      {post.category}
                    </span>
                    <span className="text-[#8F8F87]">{post.publishedAt}</span>
                  </div>

                  <span className="font-mono text-xs text-[#8F8F87] inline-flex items-center gap-1">
                    <Clock size={12} />
                    {post.readTime}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-heading font-medium text-[#111111] tracking-[-0.02em] group-hover:text-[#FF4F00] transition-colors">
                  {post.title}
                </h2>

                <p className="text-sm sm:text-base text-[#474540] leading-relaxed font-sans max-w-3xl">
                  {post.summary}
                </p>

                <div className="pt-2 flex items-center justify-between">
                  <span className="font-mono text-[11px] text-[#8F8F87]">{post.author}</span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#111111] group-hover:text-[#FF4F00] transition-colors">
                    <BookOpen size={13} />
                    <span>Read Dispatch</span>
                    <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 03: Horizon CTA */}
      <HorizonBanner
        indexNumber="03"
        tag="VEIRON COGNITIVE ARCHITECTURE"
        headline="Ship world models that don't break."
        subtext="Deploy continuous, probabilistic world models into your institution with guaranteed determinism and real-time auditability."
        ctaText="Talk to an engineer"
        ctaPage="contact"
        onNavigate={onNavigate}
      />
    </div>
  );
};
