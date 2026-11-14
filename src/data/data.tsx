import {ArrowDownTrayIcon, BuildingOffice2Icon, ClockIcon, MapIcon, SparklesIcon} from '@heroicons/react/24/outline';

import GithubIcon from '../components/Icon/GithubIcon';
import LinkedInIcon from '../components/Icon/LinkedInIcon';
import porfolioImage4 from '../images/portfolio/portfolio-4.webp';
import profilepic from '../images/profilepic.jpg';
import {
  About,
  ContactSection,
  ContactType,
  Hero,
  HomepageMeta,
  PortfolioItem,
  SkillGroup,
  Social,
  TestimonialSection,
  TimelineItem,
} from './dataDef';

/**
 * Page meta data
 */
export const homePageMeta: HomepageMeta = {
  title: 'Yonas Alem | Senior Full Stack Engineer',
  description:
    'Yonas Alem is a senior full stack engineer in Addis Ababa (EAT, UTC+3) with six years in production: Node.js, PostgreSQL, React, and AWS across payment rails, real-money gaming, and marketplace analytics. Open to remote roles.',
};

/**
 * Section definition
 */
export const SectionId = {
  Hero: 'hero',
  About: 'about',
  Contact: 'contact',
  Portfolio: 'portfolio',
  Resume: 'resume',
  Skills: 'skills',
  Stats: 'stats',
  Testimonials: 'testimonials',
} as const;

export type SectionId = (typeof SectionId)[keyof typeof SectionId];

/**
 * Hero section
 */
export const heroData: Hero = {
  name: 'Yonas Alem',
  title: 'Senior Full Stack Engineer',
  detail: 'Node.js · PostgreSQL · React · Remote from Addis Ababa, EAT (UTC+3)',
  description: (
    <>
      I take production systems apart — marketplace analytics, real-money gaming, payments — and leave them cheaper,
      faster, and less likely to fail silently. Open to remote senior full-stack roles.
    </>
  ),
  actions: [
    {
      href: '/assets/resume.pdf',
      text: 'Resume',
      primary: true,
      download: 'Yonas_Alem_Software_Engineer_Resume.pdf',
      Icon: ArrowDownTrayIcon,
    },
    {
      href: `#${SectionId.Contact}`,
      text: 'Contact',
      primary: false,
    },
  ],
};

/**
 * About section
 */
export const aboutData: About = {
  profileImageSrc: profilepic,
  description: (
    <>
      <p>
        I am Yonas Alem, a senior full stack engineer in Addis Ababa. I work in Node.js, PostgreSQL, and React, usually
        on systems where a silent failure costs real money. I have cut infrastructure spend by about 35% (roughly $100K
        a year), improved platform performance around 30%, and shipped payment integrations used by products that have
        handled more than 3 billion ETB in transaction volume.
      </p>
      <p>
        Day to day that means schema design, APIs, React frontends, AWS, and the debugging that starts with a job that
        never ran. Production code lives in private employer repos; the case studies on this site are the public record,
        and I will walk through the systems on a hiring call. Available as a remote hire from Ethiopia (EAT, UTC+3).
      </p>
    </>
  ),
  stats: [
    {value: '5+', label: 'Years in production'},
    {value: '35%', label: 'Infra cost reduced'},
    {value: '~30%', label: 'Performance gain'},
    {value: '3B+', label: 'ETB on rails I integrated'},
  ],
  aboutItems: [
    {label: 'Location', text: 'Addis Ababa, Ethiopia', Icon: MapIcon},
    {label: 'Timezone', text: 'EAT (UTC+3)', Icon: ClockIcon},
    {label: 'Availability', text: 'Remote senior full-stack', Icon: BuildingOffice2Icon},
    {label: 'Currently', text: 'TPK Synergy Limited', Icon: SparklesIcon},
  ],
};

/**
 * Skills section
 */
export const skills: SkillGroup[] = [
  {name: 'Languages', skills: ['TypeScript', 'JavaScript', 'Go', 'Python', 'PHP', 'SQL']},
  {name: 'Backend', skills: ['Node.js', 'Express', 'FastAPI', 'Prisma', 'gRPC', 'tRPC', 'REST', 'BullMQ']},
  {name: 'Data', skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis']},
  {name: 'Frontend', skills: ['React', 'Next.js', 'Tailwind CSS', 'Material UI']},
  {
    name: 'Cloud & DevOps',
    skills: ['AWS (EC2, S3, Lambda)', 'Docker', 'Kubernetes', 'Nginx', 'GitHub Actions', 'Datadog', 'CloudWatch'],
  },
  {
    name: 'Integrations',
    skills: ['Amazon SP-API', 'Amazon Ads API', 'Mastercard', 'Visa', 'Telebirr', 'OAuth 2.0', 'OpenAI', 'Gemini'],
  },
];

/**
 * Portfolio section
 */
export const portfolioItems: PortfolioItem[] = [
  {
    title: 'Keeping 17 cron jobs alive after deploy',
    subtitle: 'TPK Synergy Limited',
    kind: 'Reliability case study · private production system',
    problem:
      'After every deploy, recurring Amazon sync jobs died quietly. Dashboards looked fine until the data was a day old.',
    description:
      'I traced the failure through BullMQ job state, ioredis connections, Node process shutdown, and the Railway scheduler, then put explicit shutdown handling on 17 cron processes so a deploy could not leave work stranded.',
    result: 'Sync jobs survive deploys instead of going silent until a seller notices bad numbers.',
    technologies: ['Node.js', 'BullMQ', 'Redis', 'Railway'],
  },
  {
    title: 'Reports that used to take two hours',
    subtitle: 'Mereb Technologies',
    kind: 'Performance case study · private production system',
    problem: 'Reporting on about a million records ran for two hours and blocked people who needed the numbers.',
    description:
      'I moved the expensive work out of ad-hoc application paths: indexing, read/write separation, caching, and a redesigned status-checking flow so the database did the aggregation instead of the app.',
    result:
      'Same reports, under 30 minutes. Platform performance up about 30%; infra cost down about 35% (~$100K/year).',
    technologies: ['PostgreSQL', 'PHP', 'Redis', 'AWS'],
  },
  {
    title: 'Nedaj payments',
    subtitle: 'Eaglelion Systems Technology',
    kind: 'Shipped product',
    problem:
      'A fuel-purchase app had to talk to Mastercard, Visa, Telebirr, and commercial banks, with incomplete provider docs and a SOAP past.',
    description:
      'I built the payment workflows on the client: states, callbacks, failures, retries, verification, and REST in place of SOAP, on a product used by 100K+ downloads.',
    result: 'Payment rails that hold up in production. Live on Google Play.',
    url: 'https://play.google.com/store/apps/details?id=com.eaglelionsystems.nedaj',
    urlLabel: 'Google Play',
    image: porfolioImage4,
    technologies: ['React', 'Next.js', 'REST', 'Payment APIs'],
  },
  {
    title: 'Email records that took minutes',
    subtitle: 'Autobridge Systems · contract',
    kind: 'Contract case study · private government system',
    problem: 'Incoming email records on a constituent platform took minutes to load. Staff sat on the screen.',
    description:
      'I traced the delay to missing indexes on a PostgreSQL path, then added the indexes and tightened the query. Sensitive constituent data stayed behind access control and encryption.',
    result: 'Those operations improved by more than 10x.',
    technologies: ['PostgreSQL', 'Node.js', 'Encryption'],
  },
];

/**
 * Resume section
 */
export const education: TimelineItem[] = [
  {
    date: 'Capstone: distributed system for real-time data processing',
    company: 'Addis Ababa University',
    location: 'Addis Ababa, Ethiopia',
    title: 'BSc in Software Engineering',
    content: (
      <p>
        Undergraduate work in data structures, software lifecycle and architecture, web and mobile development, and
        internet security.
      </p>
    ),
  },
  {
    date: 'Certification',
    company: 'Amazon Web Services',
    location: '',
    title: 'AWS Certified Cloud Practitioner',
    content: <></>,
  },
];

export {experience} from './experience';

/**
 * Testimonial section
 */
export const testimonial: TestimonialSection = {
  testimonials: [
    {
      name: 'Mekedem Getaneh',
      role: 'Engineering colleague · ~1 year working together',
      text: 'I have worked with Yonas for almost a year. He is a very good ReactJS developer with a diligent and patient personality. He goes above and beyond for solving a problem and to find optimal solutions and is well acquainted with different libraries.',
    },
    {
      name: 'Kalvin',
      role: 'Client · data analytics frontend',
      text: 'Working with Yonas on the front-end development of our data analytics website was an outstanding experience. He demonstrated exceptional expertise and creativity, with attention to detail, responsiveness to feedback, and proactive communication. I highly recommend Yonas to anyone looking for a skilled and reliable engineer.',
    },
  ],
};

/**
 * Contact section
 */
export const contact: ContactSection = {
  headerText: 'Let’s work together.',
  description:
    'Open to remote senior full-stack roles. I work from Addis Ababa, Ethiopia (EAT, UTC+3). Email is the fastest way to reach me. Production work is private; I can walk through it on a screening call.',
  items: [
    {
      type: ContactType.Email,
      text: 'yonalem21@gmail.com',
      href: 'mailto:yonalem21@gmail.com',
    },
    {
      type: ContactType.Phone,
      text: '+251 936 972 697',
      href: 'tel:+251936972697',
    },
    {
      type: ContactType.Location,
      text: 'Addis Ababa, Ethiopia',
      href: 'https://www.google.com/maps/place/Addis+Ababa',
    },
    {
      type: ContactType.Github,
      text: 'github.com/Yonas21',
      href: 'https://github.com/Yonas21',
    },
    {
      type: ContactType.LinkedIn,
      text: 'linkedin.com/in/yonasalem21',
      href: 'https://www.linkedin.com/in/yonasalem21/',
    },
  ],
};

/**
 * Social items
 */
export const socialLinks: Social[] = [
  {label: 'Github', Icon: GithubIcon, href: 'https://github.com/Yonas21'},
  {label: 'LinkedIn', Icon: LinkedInIcon, href: 'https://www.linkedin.com/in/yonasalem21/'},
];
