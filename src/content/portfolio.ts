/**
 * SINGLE SOURCE OF TRUTH — EDIT ALL PORTFOLIO CONTENT HERE.
 *
 * Update your name, role, bio, cards, fields of interest, contact details,
 * and social links inside `PORTFOLIO_CONTENT`. No other files need editing
 * to refresh your portfolio copy.
 */

import workArtificialIntelligence from '../assets/images/work_artificial_intelligence_1798472553093.jpg';
import workDataDriven from '../assets/images/work_data_driven_1798472554505.jpg';
import workMarketeer from '../assets/images/work_marketeer_1798472554827.jpg';
import pixelAvatarShayan from '../assets/images/pixel_avatar_shayan_1798472553796.jpg';

export interface PracticeMetric {
  value: string;
  label: string;
  context: string;
}

export interface CaseStudy {
  id: string;
  index: string;
  title: string;
  subtitle: string;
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
  marqueeWords: string[];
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
    interests: string[];
  };
  services: {
    eyebrow: string;
    heading: string;
    subheading: string;
    badgeLabel: string;
    items: ServiceItem[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    emoji: string;
    subheading: string;
    primaryButton: string;
    copyEmailLabel: string;
    copiedEmailLabel: string;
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
    availability: 'Open to ideas, collaborations & new builds',
    location: 'Remote · Worldwide',
    email: 'SHAYANALIZAFAR@YAHOO.COM',
  },

  navigation: [
    { label: 'Core', href: '#work' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#services' },
    { label: 'Contact', href: '#contact' },
  ],

  marqueeWords: [
    'MARKETING',
    'DATA DRIVEN DECISIONS',
    'AI AUTOMATIONS',
    'RESULT ORIENTED',
    'GROWTH FOCUSED',
  ],

  hero: {
    lead: 'Turning real signals into clear direction. Pairing marketing craft with data discipline and modern AI workflows.',
    primaryCta: 'Start a Project',
    secondaryCta: 'Explore Pillars',
    scrollHint: 'Scroll to explore',
    metrics: [
      {
        value: '5.5B+',
        label: 'People Connected Online',
        context: 'Over two-thirds of the global population',
      },
      {
        value: '86.4K',
        label: 'Seconds in Every Day',
        context: 'The exact same time budget for everyone',
      },
      {
        value: '37.8×',
        label: '1% Better Every Day',
        context: 'What 1.01 compounded over 365 days equals',
      },
    ],
  },

  work: {
    eyebrow: 'Selected Work',
    heading: 'Three pillars that shape how I think and build.',
    subheading: 'Artificial Intelligence, Data Driven thinking, and modern Marketing — working together as one sharp system.',
    items: [
      {
        id: 'artificial-intelligence',
        index: '01',
        title: 'Artificial Intelligence',
        subtitle: 'Turning complex workflows into fast, creative leverage.',
        client: 'AI Workflows & Exploration',
        sector: 'Automation & Product Thinking',
        year: '2026',
        headlineMetric: 'AI',
        headlineUnit: 'Force Multiplier',
        summary:
          'Exploring practical AI tools, agents, and rapid prototyping workflows that compress research, content exploration, and product building from weeks into hours.',
        challenge:
          'Most teams either ignore AI or chase noisy demos that never help real people finish meaningful work.',
        approach: [
          'Use AI to speed up discovery, customer research, and early concept exploration without sacrificing taste.',
          'Automate repetitive marketing operations, briefs, and reporting loops with clean, dependable triggers.',
          'Prototype new product ideas quickly through vibe coding and fast real-world feedback cycles.',
        ],
        outcomes: [
          { metric: 'Speed', label: 'Faster research & prototyping' },
          { metric: 'Clarity', label: 'Practical, human-centered flows' },
          { metric: 'Scale', label: 'Small teams doing bigger work' },
        ],
        stack: ['AI Agents', 'LLM Workflows', 'Automation APIs', 'Vibe Coding'],
        image: workArtificialIntelligence,
        imageAlt: 'Translucent cobalt and glacier-blue glass prisms refracting crisp light beams against a deep midnight navy backdrop',
      },
      {
        id: 'data-driven',
        index: '02',
        title: 'Data Driven',
        subtitle: 'Clear signals over loud opinions and guesswork.',
        client: 'Analytics & Decisions',
        sector: 'Measurement & Strategy',
        year: '2026',
        headlineMetric: 'DATA',
        headlineUnit: 'Clear Decisions',
        summary:
          'Reading behavior, performance trends, and real user friction so every campaign, experiment, and product tweak starts from evidence instead of assumptions.',
        challenge:
          'Dashboards are often overflowing with vanity metrics that look busy while hiding what actually drives real value.',
        approach: [
          'Focus on fewer, sharper metrics that connect directly to user value, retention, and business sustainability.',
          'Test hypotheses in tight cycles so winners earn momentum and weak ideas get retired early.',
          'Translate raw numbers into clear stories teams can immediately act on.',
        ],
        outcomes: [
          { metric: 'Signal', label: 'Noise filtered out early' },
          { metric: 'Focus', label: 'Effort tied to real impact' },
          { metric: 'Rhythm', label: 'Steady iterative improvement' },
        ],
        stack: ['GA4', 'BigQuery', 'SQL', 'Looker Studio'],
        image: workDataDriven,
        imageAlt: 'Sculptural stepped frosted glass columns and brushed blue monoliths arranged in a rising architectural rhythm',
      },
      {
        id: 'marketeer',
        index: '03',
        title: 'Marketeer',
        subtitle: 'Value-first storytelling built to earn genuine attention.',
        client: 'Brand & Digital Growth',
        sector: 'Growth & Positioning',
        year: '2026',
        headlineMetric: 'GROWTH',
        headlineUnit: 'Value Driven',
        summary:
          'Combining sharp positioning, visual taste, and performance channels to connect genuinely useful products with the people who care about them most.',
        challenge:
          'Attention is harder to earn than ever, and loud gimmicks quickly fade when the underlying value isn’t real.',
        approach: [
          'Lead with honest value, clear messaging, and strong visual framing inspired by photography and design.',
          'Align acquisition, landing experience, and post-click communication as one cohesive journey.',
          'Balance creative intuition with disciplined testing to build lasting momentum.',
        ],
        outcomes: [
          { metric: 'Trust', label: 'Messaging built on real value' },
          { metric: 'Reach', label: 'Channels working together' },
          { metric: 'Impact', label: 'Result-oriented execution' },
        ],
        stack: ['Paid Media', 'Positioning', 'CRO', 'Lifecycle Flows'],
        image: workMarketeer,
        imageAlt: 'Curved optical glass lens beside smooth rippling sapphire-blue water catching morning light reflections',
      },
    ],
  },

  about: {
    eyebrow: 'About',
    heading: 'Value-driven marketing, built with curiosity and clarity.',
    manifesto:
      'I’m a value-driven marketeer who cares about turning real insights into work that actually matters. When I’m not shaping digital growth strategies or diving into AI-assisted new product development, you’ll find me chasing mountains, hiking new trails, exploring unfamiliar places, framing moments through photography, and recharging with good music.',
    portrait: pixelAvatarShayan,
    portraitAlt: 'Pixel art avatar portrait of Shayan Ali Zafar wearing a navy hiking jacket in front of blue alpine mountains',
    portraitCaption: 'Shayan Ali Zafar — Marketing, AI & Mountains',
    interests: [
      'Mountains',
      'Hiking',
      'Exploring',
      'Photography',
      'Music',
      'AI Product Building',
    ],
  },

  services: {
    eyebrow: 'Field of Interest / Projects',
    heading: 'Field of Interest / Projects',
    subheading: 'Areas I actively explore, build in, and experiment with.',
    badgeLabel: '05 Areas',
    items: [
      {
        id: 'vibe-coding',
        index: '01',
        title: 'Vibe Coding',
        shortDesc: 'Turning ideas directly into fast, working web interfaces and interactive prototypes with AI coding tools.',
        deliverables: ['Rapid UI prototyping', 'Interactive demos', 'Idea-to-MVP sprints'],
        benchmark: 'Focus: momentum from concept to live link',
        tools: ['AI Builders', 'React', 'Tailwind'],
      },
      {
        id: 'digital-marketing',
        index: '02',
        title: 'Digital Marketing',
        shortDesc: 'Value-driven campaigns, sharp positioning, and data-backed acquisition that turn attention into real outcomes.',
        deliverables: ['Channel strategy', 'Creative angles', 'Performance optimization'],
        benchmark: 'Focus: sustainable growth with honest messaging',
        tools: ['Search & Social', 'GA4', 'CRO'],
      },
      {
        id: 'ai-automations',
        index: '03',
        title: 'AI Automations',
        shortDesc: 'Connecting smart workflows and no-code pipelines to remove repetitive busywork and speed up execution.',
        deliverables: ['Research workflows', 'Content pipelines', 'Automated reporting'],
        benchmark: 'Focus: freeing time for higher-value thinking',
        tools: ['Workflow Tools', 'APIs', 'Agents'],
      },
      {
        id: 'new-product-development',
        index: '04',
        title: 'New Product Development',
        shortDesc: 'AI-assisted concept discovery, user validation, and shipping thoughtful products from rough spark to launch.',
        deliverables: ['Problem discovery', 'Product positioning', 'Launch playbooks'],
        benchmark: 'Focus: building useful things people come back to',
        tools: ['Discovery', 'Prototyping', 'GTM'],
      },
      {
        id: 'ai-exploration',
        index: '05',
        title: 'AI Exploration',
        shortDesc: 'Staying hands-on with emerging models, creative tools, and practical experiments that expand what one person can build.',
        deliverables: ['Hands-on testing', 'Prompt systems', 'Tool stack curation'],
        benchmark: 'Focus: learning fast and sharing real signal',
        tools: ['Multimodal AI', 'Creative Tools', 'Research'],
      },
    ],
  },

  contact: {
    eyebrow: 'Contact',
    heading: "Let's Talk.",
    emoji: '👋',
    subheading: 'Have an idea, a project, or just want to swap notes on AI, marketing, or mountain trails? Reach out directly.',
    primaryButton: 'Send a Brief',
    copyEmailLabel: 'Copy email',
    copiedEmailLabel: 'Copied to clipboard',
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
      href: 'mailto:shayanalizafar@yahoo.com',
      handle: 'SHAYANALIZAFAR@YAHOO.COM',
    },
  ],

  footer: {
    copyrightHolder: 'Shayan Ali Zafar',
    note: 'Built with curiosity, clarity, and zero filler.',
  },
};
