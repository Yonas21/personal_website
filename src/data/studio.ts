// Content for the homepage. Roles and dates follow LinkedIn; **double asterisks** mark bold keywords.

export type ExperienceLane = 'full-time' | 'contract';

export type ExperienceCard = {
  company: string;
  monogram: string;
  /** Company mark in public/logos, from the company's own website. Falls back to the monogram. */
  logo?: string;
  /** The mark is white-on-transparent and needs a dark tile. */
  logoOnDark?: boolean;
  tint: 'peach' | 'lavender' | 'sky' | 'mint';
  role: string;
  location: string;
  /** Release tag in the deploy log: the month the role started, as YYYY.MM. */
  tag: string;
  dates: string;
  lane: ExperienceLane;
  /** Shown on contract rows so overlapping dates read as deliberate, not hidden. */
  laneNote?: string;
  /** One sentence for the compact deploy log. The résumé view carries the full detail. */
  impact: string;
  stack: string[];
  progression?: string[];
};

// Dates follow LinkedIn (linkedin.com/in/yonasalem21). Newest first.
export const experienceCards: ExperienceCard[] = [
  {
    company: 'TPK Synergy Limited',
    monogram: 'TPK',
    tint: 'peach',
    role: 'Senior Full Stack Engineer',
    location: 'Remote · Birmingham, UK',
    tag: '2025.12',
    dates: 'Dec 2025 – Present',
    lane: 'full-time',
    impact: 'Kept **17 cron processes** alive through every deploy and took Amazon seller analytics into **UK and EU marketplaces**.',
    stack: ['Node.js', 'PostgreSQL', 'BullMQ', 'Redis', 'Amazon SP-API'],
  },
  {
    company: 'Cake.Shop',
    monogram: 'CS',
    tint: 'sky',
    role: 'Full-Stack Software Engineer',
    location: 'Remote · Sydney, Australia',
    tag: '2025.12',
    dates: 'Dec 2025 – Oct 2026',
    lane: 'contract',
    laneNote: 'Contract, alongside TPK',
    impact: 'Built an **AI-powered, multi-tenant ad platform**: DSP integrations, an **AI Copilot on Claude and MCP**, and Xero billing.',
    stack: ['Next.js', 'TypeScript', 'AWS', 'Claude', 'MCP', 'Xero'],
  },
  {
    company: 'Mereb Technologies',
    monogram: 'M',
    logo: '/logos/mereb.svg',
    tint: 'lavender',
    role: 'Senior Full Stack Developer',
    location: 'Addis Ababa, Ethiopia',
    tag: '2022.04',
    dates: 'Apr 2022 – Nov 2025',
    lane: 'full-time',
    impact: 'Cut infrastructure cost **~35% (~$100K a year)** and reports from **2 hours to under 30 minutes** on a real-money gaming platform.',
    stack: ['PostgreSQL', 'gRPC', 'PHP', 'React', 'AWS', 'Datadog'],
    progression: ['Full Stack', 'Senior'],
  },
  {
    company: 'Affiliate.com',
    monogram: 'A',
    logo: '/logos/affiliate.svg',
    logoOnDark: true,
    tint: 'sky',
    role: 'Full Stack Developer',
    location: 'Remote',
    tag: '2023.02',
    dates: 'Feb 2023 – Sep 2023',
    lane: 'contract',
    laneNote: 'Contract, alongside Mereb',
    impact: 'Migrated a legacy **PHP API to Node.js and tRPC** with both platforms live, at **~85% test coverage**.',
    stack: ['Node.js', 'tRPC', 'Prisma', 'Zod', 'React'],
  },
  {
    company: 'EagleLion System Technology',
    monogram: 'E',
    logo: '/logos/eaglelion.png',
    tint: 'mint',
    role: 'Frontend Developer',
    location: 'Addis Ababa, Ethiopia',
    tag: '2021.03',
    dates: 'Mar 2021 – Apr 2022',
    lane: 'full-time',
    impact: 'Shipped **Mastercard, Visa and Telebirr** payment rails behind **3B+ ETB** in volume.',
    stack: ['React', 'Next.js', 'Tailwind CSS', 'Payment APIs'],
  },
];

// Only tools the experience and case studies on this page actually show.
export const toolGroups = [
  {name: 'Languages', tint: 'peach', tools: ['TypeScript', 'JavaScript', 'SQL', 'PHP', 'Python']},
  {name: 'Backend', tint: 'lavender', tools: ['Node.js', 'tRPC', 'gRPC', 'Prisma', 'BullMQ', 'Zod']},
  {name: 'Data', tint: 'sky', tools: ['PostgreSQL', 'MySQL', 'Redis']},
  {name: 'Frontend', tint: 'mint', tools: ['React', 'Next.js', 'Tailwind CSS']},
  {name: 'Cloud & Ops', tint: 'sky', tools: ['AWS', 'Railway', 'Datadog', 'CI/CD']},
  {name: 'AI & Integrations', tint: 'peach', tools: ['Claude', 'Gemini', 'MCP', 'Amazon SP-API', 'Xero', 'Telebirr']},
] as const;

export const engagements = [
  {
    title: 'Full-time role',
    tint: 'peach',
    body: 'Senior full-stack on a product team. UTC+3 overlaps the European day and the US East morning.',
    pill: 'Remote · Full-time',
    subject: 'Senior full-stack role',
  },
  {
    title: 'Production problem',
    tint: 'lavender',
    body: 'A job that went quiet, a query that takes minutes, numbers that don’t add up. Bring the symptom.',
    pill: 'Contract',
    subject: 'Production problem',
  },
  {
    title: 'System walkthrough',
    tint: 'mint',
    body: 'My production code is private. I’ll walk your team through the architecture on a call.',
    pill: '30-minute call',
    subject: 'Architecture walkthrough call',
  },
] as const;
