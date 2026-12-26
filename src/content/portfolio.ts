/**
 * SINGLE SOURCE OF TRUTH — EDIT ALL PORTFOLIO CONTENT HERE.
 *
 * Update your name, role, bio, case studies, services, contact details,
 * and social links inside `PORTFOLIO_CONTENT`. No other files need editing
 * to refresh your portfolio copy.
 */

import workPredictiveBidding from '../assets/images/work-predictive-bidding.webp';
import workAttributionEngine from '../assets/images/work-attribution-engine.webp';
import workAiCreativeStudio from '../assets/images/work-ai-creative-studio.webp';
import workCroCheckout from '../assets/images/work-cro-checkout.webp';
import workLifecycleRetention from '../assets/images/work-lifecycle-retention.webp';
import aboutShayanPortrait from '../assets/images/about-shayan-portrait.webp';

export interface PracticeMetric {
  value: string;
  label: string;
  context: string;
}

export interface CaseStudy {
  id: string;
  index: string;
  title: string;
  client: string;
  sector: string;
  year: string;
  headlineMetric: string;
  headlineUnit: string;
  summary: string;
  challenge: string;
  approach: string[];
  outcomes: Array<{ metric: string; label: string }>;
  stack: string[];
  image: string;
  imageAlt: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortDesc: string;
  deliverables: string[];
  benchmark: string;
  tools: string[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  focus: string;
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export interface PortfolioContent {
  identity: {
    fullName: string;
    firstLineName: string;
    secondLineName: string;
    monogram: string;
    role: string;
    availability: string;
    location: string;
    email: string;
  };
  navigation: Array<{ label: string; href: string }>;
  hero: {
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    scrollHint: string;
    metrics: PracticeMetric[];
  };
  work: {
    eyebrow: string;
    heading: string;
    subheading: string;
    items: CaseStudy[];
  };
  about: {
    eyebrow: string;
    heading: string;
    manifesto: string;
    portrait: string;
    portraitAlt: string;
    portraitCaption: string;
    principles: Array<{ title: string; body: string }>;
    experience: ExperienceItem[];
  };
  services: {
    eyebrow: string;
    heading: string;
    subheading: string;
    items: ServiceItem[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    subheading: string;
    primaryButton: string;
    copyEmailLabel: string;
    copiedEmailLabel: string;
    availabilityNote: string;
  };
  socials: SocialLink[];
  footer: {
    copyrightHolder: string;
    note: string;
  };
}

export const PORTFOLIO_CONTENT: PortfolioContent = {
  identity: {
    fullName: 'SHAYAN ALI ZAFAR',
    firstLineName: 'SHAYAN ALI',
    secondLineName: 'ZAFAR',
    monogram: 'SZ',
    role: 'AI Enabled Data Driven Marketeer',
    availability: 'Available for select advisory & growth retainers',
    location: 'Remote · Worldwide',
    email: 'shayanakhss2018@gmail.com',
  },

  navigation: [
    { label: 'Work', href: '#work' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Contact', href: '#contact' },
  ],

  hero: {
    lead: 'Turning messy signals into compounding revenue. I architect AI-assisted acquisition systems, clean attribution pipelines, and disciplined creative testing loops for ambitious brands.',
    primaryCta: 'Start a Project',
    secondaryCta: 'Selected Work',
    scrollHint: 'Scroll to explore',
    metrics: [
      {
        value: '4.1×',
        label: 'Blended MER Peak',
        context: 'Across multi-market paid portfolios',
      },
      {
        value: '−38%',
        label: 'Average CAC Reduction',
        context: 'Within 90 days of signal rebuild',
      },
      {
        value: '180+',
        label: 'Experiments Shipped',
        context: 'Landing, creative & bid architecture',
      },
      {
        value: '24/7',
        label: 'Automated Reporting',
        context: 'Decision-ready warehouse telemetry',
      },
    ],
  },

  work: {
    eyebrow: 'Selected Work',
    heading: 'Measured growth, engineered like architecture.',
    subheading: 'Representative engagements across predictive media, attribution, AI creative systems, conversion engineering, and retention. Select any dossier to inspect the full framework.',
    items: [
      {
        id: 'predictive-bidding',
        index: '01',
        title: 'Predictive Paid Acquisition System',
        client: 'Northline Commerce',
        sector: 'Direct-to-Consumer',
        year: '2026',
        headlineMetric: '3.8×',
        headlineUnit: 'Net ROAS in 120 Days',
        summary: 'Rebuilt fragmented Meta and Google accounts around server-side value signals and LTV-weighted bidding models.',
        challenge: 'Ad platforms were optimizing toward low-margin first purchases, stalling spend velocity while blended acquisition cost climbed quarter over quarter.',
        approach: [
          'Consolidated 40+ overlapping ad sets into a clean margin-tiered campaign architecture fed by first-party server events.',
          'Trained a lightweight customer-value scoring script to pass predicted 90-day LTV directly back to platform conversion APIs.',
          'Automated weekly creative fatigue alerts so winning concepts cycled before frequency erosion hit CPA.',
        ],
        outcomes: [
          { metric: '3.8×', label: 'Net ROAS (up from 2.1×)' },
          { metric: '−34%', label: 'Blended CPA in Q1' },
          { metric: '+62%', label: 'Monthly Scalable Spend' },
        ],
        stack: ['Google Ads', 'Meta CAPI', 'BigQuery', 'Looker Studio'],
        image: workPredictiveBidding,
        imageAlt: 'High-contrast monochrome brutalist concrete colonnade casting geometric diagonal light beams across a stone floor',
      },
      {
        id: 'attribution-engine',
        index: '02',
        title: 'Multi-Touch Attribution & Incrementality',
        client: 'Verve Financial Labs',
        sector: 'B2B Fintech',
        year: '2025',
        headlineMetric: '−41%',
        headlineUnit: 'Wasted Channel Spend',
        summary: 'Replaced last-click guesswork with calibrated geo-holdout testing and a unified marketing mix ledger.',
        challenge: 'Leadership lacked confidence in which touchpoints drove qualified pipeline versus claiming credit for organic brand demand.',
        approach: [
          'Unified CRM deal stages, web analytics, and ad-spend APIs into a single daily warehouse model.',
          'Ran paired-market incrementality tests across paid search and social to isolate true lift over organic baseline.',
          'Built an executive pacing view focusing exclusively on payback period, marginal CAC, and pipeline velocity.',
        ],
        outcomes: [
          { metric: '−41%', label: 'Non-incremental Spend Cut' },
          { metric: '+54%', label: 'SQL-to-Close Efficiency' },
          { metric: '7.2 mo', label: 'Payback Window (from 11.8)' },
        ],
        stack: ['GA4 Server-Side', 'SQL', 'dbt', 'HubSpot'],
        image: workAttributionEngine,
        imageAlt: 'Monochrome macro still life of intersecting smoked glass prisms and brushed aluminum refracting crisp beams of white light',
      },
      {
        id: 'ai-creative-studio',
        index: '03',
        title: 'AI Creative Testing Pipeline',
        client: 'Kanso Apparel',
        sector: 'Modern Retail',
        year: '2025',
        headlineMetric: '4.6×',
        headlineUnit: 'Creative Output Velocity',
        summary: 'Designed a human-directed AI workflow that transforms customer reviews and hook telemetry into rapid ad variations.',
        challenge: 'A lean internal team could only ship six fresh static and video hooks per month, starving algorithmic distribution channels.',
        approach: [
          'Mined 4,200 verified buyer reviews and support transcripts into structured objection and angle clusters using LLM classification.',
          'Standardized modular briefing templates pairing proven visual grids with rapid copy iteration across audience segments.',
          'Scored every creative batch on thumb-stop ratio, hold rate, and downstream conversion efficiency.',
        ],
        outcomes: [
          { metric: '4.6×', label: 'Weekly Variations Tested' },
          { metric: '+48%', label: 'Thumb-Stop Ratio Lift' },
          { metric: '−52%', label: 'Production Turnaround Time' },
        ],
        stack: ['LLM Workflows', 'Python', 'Figma', 'Meta Ads Library'],
        image: workAiCreativeStudio,
        imageAlt: 'Stark black and white studio photograph of sculptural pleated matte white paper waves lit by a directional spotlight',
      },
      {
        id: 'cro-checkout',
        index: '04',
        title: 'Conversion & Funnel Architecture',
        client: 'Monolith Hardware',
        sector: 'Consumer Tech',
        year: '2024',
        headlineMetric: '+29%',
        headlineUnit: 'Checkout Conversion Lift',
        summary: 'Eliminated mobile friction across product detail pages and checkout using session diagnostics and disciplined A/B tests.',
        challenge: 'High-intent paid traffic converted well on desktop but dropped steeply on mobile screens under 400px wide.',
        approach: [
          'Mapped drop-off gravity across scroll depth, form interaction latency, and shipping-cost reveal timing.',
          'Redesigned the above-the-fold offer hierarchy with transparent pricing, instant technical specs, and cleaner thumb targets.',
          'Validated twelve sequential split tests against revenue per session rather than shallow click-through metrics.',
        ],
        outcomes: [
          { metric: '+29%', label: 'Mobile Checkout Conversion' },
          { metric: '+18%', label: 'Average Order Value' },
          { metric: '−1.1s', label: 'Page Interaction Latency' },
        ],
        stack: ['Microsoft Clarity', 'VWO', 'GA4', 'Shopify Plus'],
        image: workCroCheckout,
        imageAlt: 'Overhead monochrome editorial photograph of matte black geometric hardware blocks and a brushed steel dial on concrete grid tiles',
      },
      {
        id: 'lifecycle-retention',
        index: '05',
        title: 'Predictive Lifecycle & Retention Engine',
        client: 'Sora Wellness',
        sector: 'Subscription Goods',
        year: '2024',
        headlineMetric: '+44%',
        headlineUnit: '12-Month Repeat Revenue',
        summary: 'Built behavioral churn-risk triggers and AI-personalized replenishment cadences across email and SMS.',
        challenge: 'Batch-and-blast newsletters suppressed deliverability and left high-value second-purchase windows completely unaddressed.',
        approach: [
          'Segmented subscribers by consumption velocity and engagement decay rather than static signup dates.',
          'Deployed automated post-purchase education and replenishment nudges timed to individual reorder intervals.',
          'Pruned cold cohorts aggressively to lift inbox placement and protect domain reputation.',
        ],
        outcomes: [
          { metric: '+44%', label: 'Repeat Revenue Share' },
          { metric: '−27%', label: '90-Day Subscription Churn' },
          { metric: '51%', label: 'Average Open Rate (Clean List)' },
        ],
        stack: ['Klaviyo', 'Segment', 'SQL', 'Postscript'],
        image: workLifecycleRetention,
        imageAlt: 'High-contrast monochrome photograph of smooth concentric ripples on still dark water catching linear gallery light',
      },
    ],
  },

  about: {
    eyebrow: 'About',
    heading: 'Marketing is no longer guesswork dressed in pretty slides.',
    manifesto:
      'I operate where creative judgment meets statistical rigor. By pairing AI-accelerated workflows with clean first-party data, I help founders and growth teams spend with precision, cut through noisy dashboards, and turn marketing into a predictable revenue engine that compounds quietly every quarter.',
    portrait: aboutShayanPortrait,
    portraitAlt: 'Black and white editorial studio portrait of Shayan Ali Zafar wearing a minimalist black turtleneck against a neutral concrete backdrop',
    portraitCaption: 'Shayan Ali Zafar — Strategy, Data & Growth Systems',
    principles: [
      {
        title: 'Signal before scale',
        body: 'No budget multiplier survives broken tracking. Every engagement starts with reliable conversion telemetry and real unit economics.',
      },
      {
        title: 'AI as leverage, taste as filter',
        body: 'Automation expands research depth and testing cadence, while human editorial judgment decides what actually earns attention.',
      },
      {
        title: 'Profit over vanity',
        body: 'Impressions and clicks are diagnostic breadcrumbs. Decisions run on contribution margin, payback window, and cohort retention.',
      },
    ],
    experience: [
      {
        period: '2024 — Present',
        role: 'Independent AI & Data-Driven Marketeer',
        focus: 'Advisory, full-funnel growth systems, and AI workflow integration',
      },
      {
        period: '2022 — 2024',
        role: 'Senior Performance & Analytics Strategist',
        focus: 'Multi-channel paid acquisition, server-side attribution, and CRO',
      },
      {
        period: '2020 — 2022',
        role: 'Digital Growth & Paid Media Specialist',
        focus: 'Search, paid social scaling, audience modeling, and reporting',
      },
    ],
  },

  services: {
    eyebrow: 'Services & Capabilities',
    heading: 'Six disciplines built to move revenue, not just metrics.',
    subheading: 'Select or focus any capability to inspect deliverables, typical tooling, and performance benchmarks.',
    items: [
      {
        id: 'paid-media',
        index: '01',
        title: 'Predictive Paid Media',
        shortDesc: 'Margin-aware acquisition across Search, Meta, LinkedIn, and YouTube powered by first-party value signals.',
        deliverables: [
          'Account consolidation & signal-first campaign architecture',
          'Offline conversion & LTV feedback loops via API',
          'Weekly pacing, marginal CAC & creative fatigue audits',
        ],
        benchmark: 'Typical focus: lowering blended CPA while unlocking scalable spend',
        tools: ['Google Ads', 'Meta CAPI', 'LinkedIn Ads', 'Server-Side GTM'],
      },
      {
        id: 'attribution',
        index: '02',
        title: 'Attribution & Data Architecture',
        shortDesc: 'Clean analytics foundations, warehouse modeling, and incrementality tests you can actually trust in the boardroom.',
        deliverables: [
          'GA4 server-side event taxonomy & QA governance',
          'Cross-channel reporting pipelines in BigQuery & Looker',
          'Geo-holdout & channel incrementality experiment design',
        ],
        benchmark: 'Typical focus: eliminating blind spots and non-incremental ad waste',
        tools: ['BigQuery', 'GA4', 'SQL', 'Looker Studio'],
      },
      {
        id: 'ai-systems',
        index: '03',
        title: 'AI Creative & Research Systems',
        shortDesc: 'Structured AI workflows that accelerate customer research, message mining, ad variation, and briefing velocity.',
        deliverables: [
          'Voice-of-customer mining from reviews, calls & tickets',
          'Modular creative briefing & rapid hook-testing pipelines',
          'Automated competitor positioning & creative trend digests',
        ],
        benchmark: 'Typical focus: 3×–5× faster creative iteration without losing brand voice',
        tools: ['LLM Pipelines', 'Python', 'Automation APIs', 'Figma'],
      },
      {
        id: 'cro',
        index: '04',
        title: 'Conversion Engineering',
        shortDesc: 'High-contrast landing architecture, mobile UX diagnostics, and disciplined split testing tied to revenue per session.',
        deliverables: [
          'Full-funnel heuristic & session-recording friction audit',
          'Conversion-focused landing page wireframes & copy hierarchy',
          'Structured A/B testing roadmap with statistical sign-off',
        ],
        benchmark: 'Typical focus: lifting mobile conversion and average order value',
        tools: ['VWO', 'Microsoft Clarity', 'PostHog', 'Hotjar'],
      },
      {
        id: 'lifecycle',
        index: '05',
        title: 'Lifecycle & CRM Automation',
        shortDesc: 'Behavioral email, SMS, and retention flows calibrated to repeat-purchase cadence and churn probability.',
        deliverables: [
          'Segmented onboarding, win-back & replenishment sequences',
          'Churn-risk scoring & deliverability hygiene architecture',
          'Cohort LTV tracking across acquisition channels',
        ],
        benchmark: 'Typical focus: expanding 12-month customer value and retention',
        tools: ['Klaviyo', 'HubSpot', 'Segment', 'Customer.io'],
      },
      {
        id: 'gtm-strategy',
        index: '06',
        title: 'Growth & GTM Strategy',
        shortDesc: 'Focused quarterly roadmaps aligning channel economics, pricing, positioning, and team execution.',
        deliverables: [
          '90-day unit-economics model & channel budget allocation',
          'ICP segmentation, offer framing & messaging matrix',
          'Executive operating cadence & KPI scorecard setup',
        ],
        benchmark: 'Typical focus: clear prioritization and faster payback windows',
        tools: ['Unit Economics Models', 'CRM Cohorts', 'Notion'],
      },
    ],
  },

  contact: {
    eyebrow: 'Contact',
    heading: "Let’s build growth you can measure.",
    subheading: 'Have a product ready to scale, a messy attribution stack, or an ambitious quarter ahead? Reach out directly and I will respond within one business day.',
    primaryButton: 'Send a Brief',
    copyEmailLabel: 'Copy email',
    copiedEmailLabel: 'Copied to clipboard',
    availabilityNote: 'Accepting two new advisory or performance partnerships for Q1.',
  },

  socials: [
    {
      label: 'LinkedIn',
      href: 'https://linkedin.com',
      handle: 'linkedin.com',
    },
    {
      label: 'X / Twitter',
      href: 'https://x.com',
      handle: 'x.com',
    },
    {
      label: 'Email',
      href: 'mailto:shayanakhss2018@gmail.com',
      handle: 'shayanakhss2018@gmail.com',
    },
  ],

  footer: {
    copyrightHolder: 'Shayan Ali Zafar',
    note: 'Strictly data, craft, and zero filler.',
  },
};
