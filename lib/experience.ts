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
       * The homepage shows the first 6 bullets for this role (EXPERIENCE_BULLET_LIMIT in app/page.tsx).
       */
      'Led a legacy data migration end to end: Owned the move of over a million legacy records into a new platform, from ingest and bad-data cleanup to fixing the tooling and process problems along the way, reaching near-full completion in four months',
      'Closed a source-data gap: Caught incomplete source data during validation and drove a full re-export that substantially expanded the historical data available to migrate',
      'Scaled ingestion about 6x: Redesigned the ingestion path to raise migration throughput about 6x, and cut a key database check from over an hour to seconds',
      "Partnered across teams and with program management: Brought scope and policy questions to the people who owned them, with the data they needed to decide, and helped another team diagnose a recurring workflow failure, handing over the root cause and the fix",
      "Delivered with AI-assisted development: Deliver about twice my team's expected sprint output building daily with Amazon Kiro, and built a Kiro hook that reviews the team's merge requests. Every change still goes through team review, testing and release",
      'Built hardware-integrated services: Designed event-driven microservices that drive physical devices, from the hardware investigation through end-to-end testing before a customer deployment',
      "Ran production changes safely: Put every production change behind dry runs, reconciled counts, test cases first and backups; added automatic safeguards that pause the migration to protect live systems; and wrote the runbooks and handoff that let a teammate keep it running while I was out",
      'Delivered across three programs: Closed 200+ tickets since 2023 across three production identity and records systems',
      "Built records-platform features: Advanced search (PostgreSQL views, range and wildcard queries), new request workflows with retry handling, administrator tools with audit trails, and single sign-on integration",
      'Delivered requirement changes: Reworked the core data model for a requirements change and verified compatibility across platform versions',
      'Led production investigations: Traced production issues across performance, correctness and workflow reliability to their root causes',
      'Documented for stakeholders: Wrote data-validation rules for multiple message types, plus technical design docs and diagrams for new features',
      'Recognized for AI adoption: Engineering leadership and senior engineers have pointed to how quickly I adopted AI-assisted development',
    ],
  },
  {
    id: 'idemia-nss-intern',
    company: 'Idemia-NSS',
    role: 'Software Engineering Intern',
    startDate: 'Mar 2022',
    endDate: 'Apr 2024',
    location: 'Morgantown, WV',
    type: 'Onsite',
    achievements: [
      'Interned for two years alongside school: Worked through my last two years at West Virginia University, which turned into a full-time role',
      'Rebuilt the CI/CD pipeline: Rebuilt the Jenkins pipeline as modular, reusable stages, cutting build, test and deploy time by about 70% and making new pipelines quicker to set up',
      'Integrated peripheral hardware: Brought physical devices into the platform, and built the REST APIs and persistence layer to manage them',
      'Built UI access controls: Added feature flags, role-based page access and responsive-design fixes to the Angular UI',
      'Supported deployment and operations: Updated installer scripts, configured Docker containers and built a logging-level configuration service',
      'Modernized the mobile apps: Updated cross-platform mobile apps to current Android and iOS SDKs, including a vendor capture SDK, and set up local builds for both platforms',
      'Strengthened security and accessibility: Cleaned up dependency risk, improved how credentials are handled, and shipped accessibility fixes in the Angular UI',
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
