// Content for the homepage. Sourced from public/assets/resume.pdf; **double asterisks** mark bold keywords.

export type ExperienceTag = 'Backend' | 'Frontend' | 'Leadership' | 'Contract';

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
  dates: string;
  summary: string;
  stack: string[];
  tags: ExperienceTag[];
  progression?: string[];
};

export const experienceFilters: ('All' | ExperienceTag)[] = ['All', 'Backend', 'Frontend', 'Leadership', 'Contract'];

export const experienceCards: ExperienceCard[] = [
  {
    company: 'TPK Synergy Limited',
    monogram: 'TPK',
    tint: 'peach',
    role: 'Senior Full Stack Engineer',
    location: 'Remote',
    dates: 'Dec 2025 – Present',
    summary:
      'Amazon seller analytics across **marketplace, FBA, finance, PPC and inventory**. Kept **17 cron processes** alive through every deploy, wired **SP-API and Ads OAuth** end to end, and took the platform into **UK and EU marketplaces**.',
    stack: ['Node.js', 'PostgreSQL', 'BullMQ', 'Redis', 'Amazon SP-API'],
    tags: ['Backend'],
  },
  {
    company: 'Mereb Technologies',
    monogram: 'M',
    logo: '/logos/mereb.svg',
    tint: 'lavender',
    role: 'Lead Full Stack Developer',
    location: 'Addis Ababa, Ethiopia',
    dates: 'Apr 2022 – Oct 2025',
    summary:
      'Owned a **real-money gaming platform** end to end. Cut infrastructure cost **~35% (~$100K a year)**, took reports from **2 hours to under 30 minutes**, led a **software-integrity suite** for a major client and **mentored three junior engineers**.',
    stack: ['PostgreSQL', 'gRPC', 'PHP', 'React', 'AWS', 'Datadog'],
    tags: ['Backend', 'Leadership'],
    progression: ['Full Stack', 'Senior', 'Lead'],
  },
  {
    company: 'Affiliate.com',
    monogram: 'A',
    logo: '/logos/affiliate.svg',
    logoOnDark: true,
    tint: 'sky',
    role: 'Full Stack Developer · Contract',
    location: 'Remote',
    dates: 'Feb 2023 – Aug 2023',
    summary:
      'Migrated a legacy **PHP API to Node.js and tRPC** while both platforms ran in parallel. Rebuilt validation in **Zod**, cut report time **~40%**, and reached **~85% test coverage** on migrated code.',
    stack: ['Node.js', 'tRPC', 'Prisma', 'Zod', 'React'],
    tags: ['Backend', 'Contract'],
  },
  {
    company: 'Eaglelion Systems Technology',
    monogram: 'E',
    logo: '/logos/eaglelion.png',
    tint: 'mint',
    role: 'Frontend Developer',
    location: 'Addis Ababa, Ethiopia',
    dates: 'Feb 2021 – Apr 2022',
    summary:
      'Integrated **Mastercard, Visa, Telebirr** and bank APIs into products with **100K+ downloads** and **3B+ ETB** in volume. Replaced SOAP with REST and took GTmetrix from **45 to 97**.',
    stack: ['React', 'Next.js', 'Tailwind CSS', 'Payment APIs'],
    tags: ['Frontend'],
  },
];

export const toolGroups = [
  {name: 'Languages', tint: 'peach', tools: ['TypeScript', 'JavaScript', 'Go', 'Python', 'PHP', 'SQL']},
  {name: 'Backend', tint: 'lavender', tools: ['Node.js', 'Express', 'FastAPI', 'Prisma', 'gRPC', 'tRPC', 'BullMQ']},
  {name: 'Data', tint: 'sky', tools: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis']},
  {name: 'Frontend', tint: 'mint', tools: ['React', 'Next.js', 'Tailwind CSS', 'Material UI']},
  {name: 'Cloud & DevOps', tint: 'sky', tools: ['AWS', 'Docker', 'Kubernetes', 'Nginx', 'GitHub Actions', 'Datadog']},
  {name: 'Integrations', tint: 'peach', tools: ['Amazon SP-API', 'Mastercard', 'Visa', 'Telebirr', 'OpenAI', 'Gemini']},
] as const;

export const methodSteps = [
  {
    title: 'Reproduce it',
    body: 'Make the failure happen on purpose. A bug I can trigger is a bug I can fix.',
    trace: ['$ deploy --staging', '> SIGTERM', '> sync job: stranded ✗'],
  },
  {
    title: 'Find the why',
    body: 'Logs, job state, query plans. Follow the evidence until the cause explains every symptom.',
    trace: ['EXPLAIN ANALYZE …', 'Seq Scan on email_records', '→ missing index'],
  },
  {
    title: 'Make it hold',
    body: 'Ship the fix with whatever stops it coming back, then write down what happened.',
    trace: ['on SIGTERM:', '  drain in-flight jobs', '  exit 0 ✓'],
  },
];

export const engagements = [
  {
    title: 'Full-time role',
    tint: 'peach',
    body: 'Senior full-stack on a product team. From UTC+3 I overlap the whole European day and the US East morning.',
    pill: 'Remote · Full-time',
    subject: 'Senior full-stack role',
  },
  {
    title: 'Production problem',
    tint: 'lavender',
    body: 'A job that went quiet, a query that takes minutes, numbers that don’t reconcile. Bring the symptom.',
    pill: 'Contract',
    subject: 'Production problem',
  },
  {
    title: 'System walkthrough',
    tint: 'mint',
    body: 'My production code lives in private repos. I’ll walk your team through the architecture on a call.',
    pill: '30-minute call',
    subject: 'Architecture walkthrough call',
  },
] as const;

export const strapline = [
  'Boring deploys',
  'Honest numbers',
  'Idempotent migrations',
  'Reading the logs first',
  'Fixes that hold',
  'Mentoring juniors',
  'Every payment state handled',
];
