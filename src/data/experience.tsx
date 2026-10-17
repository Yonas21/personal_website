import {TimelineItem} from './dataDef';

export const experience: TimelineItem[] = [
  {
    date: 'December 2025 – Present',
    company: 'TPK Synergy Limited',
    location: 'Remote',
    title: 'Senior Full Stack Engineer',
    technologies: ['Node.js', 'PostgreSQL', 'BullMQ', 'Redis', 'React', 'Amazon SP-API'],
    content: (
      <ul>
        <li>Amazon seller analytics covering marketplace analytics, FBA, finance, PPC, and inventory.</li>
        <li>
          Diagnosed a production failure where recurring sync jobs silently stopped after each deploy; traced it through
          BullMQ job state, ioredis connections, Node.js process lifecycle, and Railway scheduler behavior, then added
          explicit shutdown handling across 17 cron processes.
        </li>
        <li>
          Integrated Amazon SP-API and Amazon Ads authentication end to end: OAuth, LWA token exchange, credential
          management, onboarding state, and encrypted credential storage.
        </li>
        <li>
          Extended the platform to UK and EU marketplaces by threading marketplace and currency context through every
          service, including VAT-aware margin calculations.
        </li>
        <li>
          Cut dashboard load times by moving expensive aggregations from application code into SQL and removing
          duplicate database queries.
        </li>
        <li>
          Replaced a drifting migration history with an idempotent, additive migration process after finding the
          production schema out of sync with the repository.
        </li>
        <li>
          Corrected financial and inventory figures by sourcing fees and costs from authoritative Amazon endpoints
          instead of incomplete downstream records.
        </li>
      </ul>
    ),
  },
  {
    date: 'April 2022 – November 2025',
    company: 'Mereb Technologies',
    location: 'Addis Ababa, Ethiopia',
    title: 'Senior Software Engineer',
    technologies: ['PostgreSQL', 'gRPC', 'PHP', 'React', 'AWS', 'Datadog'],
    content: (
      <ul>
        <li>Owned a production real-money gaming platform end to end: loyalty, payouts, fraud, and reporting.</li>
        <li>
          Improved platform performance ~30% through database indexing, read/write separation, system-wide caching,
          pagination, transactional operations, and a redesign of the status-checking system.
        </li>
        <li>
          Reduced infrastructure costs ~35%, an estimated $100K per year, through database, caching, and resource
          optimization.
        </li>
        <li>
          Cut report generation on ~1 million record datasets from 2 hours to under 30 minutes by reworking data access
          and report processing.
        </li>
        <li>
          Designed a gRPC and Protocol Buffers service architecture for new gaming features, including PHP and React
          clients, shared abstractions, and PHAR packaging for production.
        </li>
        <li>
          Built fraud monitoring that scored gameplay activity, balances, wins and losses, active days, and transaction
          behavior to flag suspicious deposit and withdrawal patterns.
        </li>
        <li>Mentored 3 junior engineers on API development, debugging, code quality, and system design.</li>
      </ul>
    ),
  },
  {
    date: 'February 2023 – August 2023',
    company: 'Affiliate.com',
    location: 'Remote',
    title: 'Full Stack Developer (Contract)',
    note: 'Contract alongside Mereb Technologies',
    technologies: ['Node.js', 'tRPC', 'Prisma', 'React', 'Zod', 'GCS'],
    content: (
      <ul>
        <li>
          Migrated a legacy PHP API to Node.js and tRPC across campaigns, creatives, line items, P&L, affiliates, and
          dashboard functionality.
        </li>
        <li>
          Reimplemented complex legacy SQL behavior in Prisma while keeping business rules and data consistent between
          the legacy and new platforms running in parallel.
        </li>
        <li>
          Reduced report generation time ~40% by moving generation off the backend and into a Google Cloud Storage
          workflow.
        </li>
        <li>
          Rebuilt API validation in Zod without changing existing application behavior, and wrote unit and integration
          tests reaching ~85% coverage on migrated code.
        </li>
      </ul>
    ),
  },
  {
    date: 'Contract',
    company: 'Autobridge Systems',
    location: 'Addis Ababa, Ethiopia',
    title: 'Backend Engineer (Contract)',
    note: 'Government constituent platform',
    technologies: ['PostgreSQL', 'Node.js', 'Encryption'],
    content: (
      <ul>
        <li>
          Backend for complaints, document approvals, and internal communication, with access control and encryption
          around sensitive constituent data.
        </li>
        <li>
          Traced multi-minute slowdowns on incoming email records to missing indexes and improved those operations by
          more than 10x.
        </li>
        <li>Integrated AI services for threat detection and message classification in communication workflows.</li>
      </ul>
    ),
  },
  {
    date: 'February 2021 – April 2022',
    company: 'Eaglelion Systems Technology',
    location: 'Addis Ababa, Ethiopia',
    title: 'Frontend Developer',
    href: 'https://play.google.com/store/apps/details?id=com.eaglelionsystems.nedaj',
    technologies: ['React', 'Next.js', 'Tailwind CSS', 'Payment APIs'],
    content: (
      <ul>
        <li>
          Integrated Mastercard, Visa, Telebirr, and commercial bank payment APIs on the client of products that have
          handled more than 3 billion ETB and 100K+ downloads.
        </li>
        <li>
          Implemented payment workflows covering transaction states, callbacks, failures, retries, verification, and
          reconciliation across external providers.
        </li>
        <li>
          Replaced legacy SOAP integrations with REST APIs while keeping communication reliable against incomplete and
          inconsistent provider documentation.
        </li>
        <li>
          Raised the GTmetrix score from 45 to 97 and reduced page load times ~25% through code splitting, lazy loading,
          and asset optimization.
        </li>
      </ul>
    ),
  },
  {
    date: 'Contract',
    company: 'Upplai',
    location: 'Remote',
    title: 'Contract Software Engineer',
    note: 'AI resume platform · client project',
    href: 'https://www.upwork.com/freelancers/~01682245c0c04d20d0?p=1931660965484498944',
    technologies: ['Vue.js', 'Ruby', 'PostgreSQL', 'Tailwind CSS'],
    content: (
      <p>
        Worked on a platform for tailoring resumes to job descriptions, generating cover letters, and providing ATS
        scoring. Delivered as contract work, with the project recorded in my Upwork portfolio.
      </p>
    ),
  },
];
