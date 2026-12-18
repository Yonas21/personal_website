import {TimelineItem} from './dataDef';

// Dates follow LinkedIn (linkedin.com/in/yonasalem21). Keep public/assets/resume.pdf in sync with this file.
export const experience: TimelineItem[] = [
  {
    date: 'December 2025 – Present',
    company: 'TPK Synergy Limited',
    location: 'Remote',
    title: 'Senior Full Stack Engineer',
    note: 'Amazon seller analytics: marketplace, FBA, finance, PPC, inventory',
    technologies: ['Node.js', 'PostgreSQL', 'BullMQ', 'Redis', 'React', 'Amazon SP-API'],
    content: (
      <ul>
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
          service, including VAT-aware margin calculations and region-specific marketplace logic.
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
        <li>
          Built dashboard features including Top Sellers search and export, performance metrics, disbursement views, FBA
          shipment workflows, and multi-marketplace settings.
        </li>
      </ul>
    ),
  },
  {
    date: 'December 2025 – October 2026',
    company: 'Cake.Shop',
    location: 'Remote · Sydney, Australia',
    title: 'Full-Stack Software Engineer (Contract)',
    note: 'Contract alongside TPK Synergy Limited',
    technologies: ['Next.js', 'TypeScript', 'Node.js', 'AWS', 'Claude', 'Gemini', 'MCP', 'Xero'],
    content: (
      <ul>
        <li>
          Architected and built an AI-powered, multi-tenant advertising platform with Next.js, TypeScript, and AWS.
        </li>
        <li>Integrated Amazon DSP, Magnite, SpringServe, and Google DV360 for campaign management and reporting.</li>
        <li>Built an AI Copilot on Claude, Gemini, and MCP for campaign planning and optimization.</li>
        <li>Developed automated billing, reconciliation, and approval workflows with a Xero integration.</li>
        <li>Implemented conversion tracking through GA4, CM360, and Shopify.</li>
        <li>Engineered authentication, role-based access control, and tenant-level data isolation.</li>
        <li>Managed AWS infrastructure, CI/CD pipelines, automated testing, and production deployments.</li>
      </ul>
    ),
  },
  {
    date: 'April 2022 – November 2025',
    company: 'Mereb Technologies',
    location: 'Addis Ababa, Ethiopia',
    title: 'Senior Full Stack Developer',
    note: 'Progressed from Full Stack Developer to Senior Full Stack Developer',
    technologies: ['PostgreSQL', 'gRPC', 'PHP', 'React', 'AWS', 'Datadog'],
    content: (
      <ul>
        <li>Owned a production real-money gaming platform end to end: loyalty, payouts, fraud, and reporting.</li>
        <li>
          Led full-lifecycle delivery of a software integrity and security suite for a major client, including a diff
          tool and source-file hashing, coordinating directly with the client and a team of developers.
        </li>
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
        <li>Automated game validation, reporting, and S3 cold-storage backups, cutting manual verification ~60%.</li>
        <li>
          Ran deployments and monitoring across test and production with Datadog, CloudWatch, EC2, load balancers, and
          proxy-based traffic management.
        </li>
        <li>Mentored 3 junior engineers on API development, debugging, code quality, and system design.</li>
      </ul>
    ),
  },
  {
    date: 'February 2023 – September 2023',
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
        <li>Built React and Tailwind CSS dashboards for reporting and data visualization.</li>
      </ul>
    ),
  },
  {
    date: 'March 2021 – April 2022',
    company: 'EagleLion System Technology',
    location: 'Addis Ababa, Ethiopia',
    title: 'Frontend Developer',
    href: 'https://play.google.com/store/apps/details?id=com.eaglelionsystems.nedaj',
    technologies: ['React', 'Next.js', 'Tailwind CSS', 'Material UI', 'Payment APIs'],
    content: (
      <ul>
        <li>
          Integrated Mastercard, Visa, Telebirr, and commercial bank payment APIs into products with 100K+ downloads and
          more than 3 billion ETB in transaction volume.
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
        <li>
          Built responsive React and Next.js interfaces with Tailwind CSS and Material UI, connected to backend APIs and
          external services.
        </li>
      </ul>
    ),
  },
];
