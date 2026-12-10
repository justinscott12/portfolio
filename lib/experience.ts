export interface Experience {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  location: string;
  type: string;
  achievements: string[];
}

export const experiences: Experience[] = [
  {
    id: 'idemia-nss-engineer',
    company: 'Idemia-NSS',
    role: 'Software Engineer',
    startDate: 'Jun 2024',
    endDate: 'Present',
    location: 'St. Petersburg, FL',
    type: 'Remote',
    achievements: [
      /*
       * Approved for public use by Justin's employer (Dec 2026), on condition it stays generic:
       * never name clients, agencies, products, internal systems or coworkers.
       * A disclosure review (Dec 2026) removed exact counts, date ranges, deletions, the customer's
       * legacy-data failure and product-identifying detail. Keep multipliers and methods only.
       * Style: 'Bold label: scope and result' (ExperienceCard bolds the text before the first colon).
       * The homepage shows every bullet, in this order.
       */
      "Ship with AI agents daily: I build with Amazon Kiro at about twice my team's expected sprint output, and wrote a Kiro hook that reviews the team's merge requests. Every change still goes through team review, testing and release, and engineering leadership has pointed to how quickly I adopted AI-assisted development",
      'Owned a hardware-integrated feature end to end: Ran the hardware investigation and solution design for controlling physical devices in an access-control product, then built it across the stack (database tables, REST APIs, Angular screens, a relay service and an event-driven detection microservice with queuing) and led end-to-end testing ahead of a customer deployment',
      'Led a legacy data migration end to end: Owned the move of over a million legacy records into a new platform, from ingest and bad-data cleanup to fixing the tooling and process problems along the way, reaching near-full completion. Caught gaps in the source data during validation and drove a re-export that substantially expanded the historical data available to migrate',
      'Made the migration about 6x faster: Moved ingestion off cloud object storage onto a shared file system with filename-based routing, raising throughput about 6x, and rewrote a database check the migration depended on from about 100 minutes to 22 seconds (over 250x faster)',
      "Led production investigations: Traced hard production issues to root cause, including results that contradicted their own confidence scores, slow transactions and sign-in workflows that hung. When migration logs filled a server's disk to 94%, I freed 26 GB and made the feed compress its logs and stop itself before the disk can fill again",
      'Ran production changes safely: Required dry runs, reconciled counts, tests written first and backups for every production change; kept every feed under queue limits so it never slowed live traffic; and wrote the runbooks and handoff that let a teammate keep it running while I was out',
      'Partnered across teams and with program management: Brought scope and policy questions to the people who owned them, with the data they needed to decide, and helped another team diagnose a recurring workflow failure, handing over the root cause and the fix',
      'Built records-platform features: Advanced search (PostgreSQL views, range and wildcard queries), new request workflows with retry handling, administrator tools with audit trails, and single sign-on integration',
    ],
  },
  {
    id: 'idemia-nss-intern',
    company: 'Idemia-NSS',
    role: 'Software Engineering Intern',
    startDate: 'Mar 2022',
    endDate: 'Apr 2024',
    location: 'Morgantown, WV',
    type: 'Onsite · alongside my last two years at WVU, then hired full-time',
    achievements: [
      'Rebuilt the CI/CD pipeline: Rebuilt the Jenkins pipeline as modular, reusable stages, cutting build, test and deploy time by about 70% and making new pipelines quicker to set up',
      'Integrated field hardware: Connected multiple vendors\' devices to the platform behind a common device-management layer, so the product is not tied to one hardware vendor',
      'Hardened the UI and dependencies: Added feature flags, role-based page access, and responsive-design and accessibility fixes to the Angular UI; cleaned up dependency risk and improved how credentials are handled',
      'Modernized the mobile apps: Updated cross-platform mobile apps to current Android and iOS SDKs, including a third-party SDK, and set up local builds for both platforms',
      'Supported deployment and operations: Updated installer scripts, configured Docker containers and built a logging-level configuration service',
    ],
  },
  {
    id: 'river-point',
    company: 'River Point Technology',
    role: 'Software Engineering Intern',
    startDate: 'May 2021',
    endDate: 'Aug 2021',
    location: 'Washington, PA',
    type: 'Hybrid',
    achievements: [
      'Automated infrastructure: Wrote Terraform for AWS that cut the time to stand up a new environment roughly in half',
      'Built continuous delivery: Set up GitLab CI/CD pipelines that deploy automatically to staging and production',
      'Documented for new contributors: Wrote an MkDocs knowledge base of code patterns and runbooks for onboarding',
    ],
  },
];

export function getAllExperiences(): Experience[] {
  return experiences;
}

export function getExperienceById(id: string): Experience | undefined {
  return experiences.find((exp) => exp.id === id);
}
