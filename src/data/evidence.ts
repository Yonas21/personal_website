import {portfolioItems} from './data';
import {PortfolioItem} from './dataDef';

export const evidenceSources = {
  letter: 'https://docs.google.com/document/d/14F9HUKP1AXvzthzAYqWG4hjnxGHp0gGm4VX13Xjw-Ps/edit',
  linkedin: 'https://www.linkedin.com/in/yonasalem21/',
  recommendations: 'https://www.linkedin.com/in/yonasalem21/details/recommendations/',
  upwork: 'https://www.upwork.com/freelancers/~01682245c0c04d20d0',
};

// Existing case IDs stay stable because the hero explorer links to them.
export const supportedCases: PortfolioItem[] = [
  ...portfolioItems,
  {
    title: 'Making software changes inspectable',
    subtitle: 'Mereb Technologies · technical leadership',
    kind: 'Software integrity',
    problem: 'A major client needed a software-integrity suite with file comparison and source-file hashing.',
    description:
      'I developed the comparison and hashing tools and managed the project from requirements gathering through delivery, coordinating directly with the client and the development team.',
    result:
      'Delivered the suite across the full project lifecycle. Mereb’s CTO specifically credits my leadership and technical expertise in his recommendation.',
    technologies: ['File comparison', 'Source-file hashing', 'Technical leadership'],
    url: evidenceSources.letter,
    urlLabel: 'Read the CTO’s recommendation',
  },
  {
    title: 'Bringing fitness coaching into Telegram',
    subtitle: 'Villiano · contract development',
    kind: 'AI product delivery',
    problem: 'Fitness customers needed daily workout and meal plans, coach updates, and access to one-to-one advice.',
    description:
      'Built a Telegram coaching bot with registration, daily plan generation, coach notifications, and one-to-one consultation access. The project combines Python, the OpenAI API, PostgreSQL, Telegram, and AWS.',
    result: 'A coaching workflow delivered inside Telegram, with a demonstration linked from the public project entry.',
    technologies: ['Python', 'OpenAI API', 'PostgreSQL', 'Telegram API', 'AWS'],
    url: `${evidenceSources.upwork}?p=1987488006742347776`,
    urlLabel: 'View the project and demo',
  },
];

export const colleagueReferences = [
  {
    name: 'Leul Ayalew',
    role: 'Engineering teammate · October 2023',
    quote: 'Yonas is proactive and consistently delivers high-quality results.',
    context: 'Worked together on multiple projects.',
    source: evidenceSources.recommendations,
    label: 'Read on LinkedIn',
  },
  {
    name: 'Mekedem Getaneh',
    role: 'Engineering teammate · August 2023',
    quote: 'He goes above and beyond for solving a problem',
    context: 'Worked together for almost a year.',
    source: evidenceSources.recommendations,
    label: 'Read on LinkedIn',
  },
  {
    name: 'Analytics frontend client',
    role: 'Completed Upwork contract · February 2024 · 5.0/5',
    quote:
      'His attention to detail, responsiveness to feedback, and proactive communication ensured a smooth and efficient development process.',
    context: 'Feedback on a data analytics website.',
    source: evidenceSources.upwork,
    label: 'Read the client review',
  },
];

// The homepage shows only the three cases the incidents replay: reliability, performance, payments.
export const featuredCases = supportedCases.slice(0, 3);
