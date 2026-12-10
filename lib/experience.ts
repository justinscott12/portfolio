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
       * The homepage shows the first 6 bullets for this role (EXPERIENCE_BULLET_LIMIT in app/page.tsx).
       */
      'Led a migration of over a million legacy records to a new platform in four months. Every production change ran behind dry runs, reconciled counts and backups',
      'Found that the source data export had been silently truncated and drove a full re-export, recovering a large share of historical data that would otherwise never have been migrated',
      'Raised migration throughput about 6x by redesigning ingestion, and cut a key database check from over an hour to seconds',
      "Deliver about twice my team's expected sprint output, building daily with Amazon Kiro, including a Kiro hook that reviews the team's merge requests. Every change still goes through team review, testing and release",
      'Built hardware-integrated control services (relay control, event-driven microservices, queuing) for a physical access-control product, and ran end-to-end testing before a customer deployment',
      'Built advanced search (PostgreSQL views, range and wildcard queries) for a large identity-records platform, worked through customer-reported defects and hardened it against costly queries',
      'Engineering leadership and senior engineers have pointed to how quickly I adopted AI-assisted development',
      'Ship full-stack features in Angular, Spring Boot and PostgreSQL for enterprise clients in regulated industries',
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
      'Two-year internship alongside my last two years at West Virginia University, which turned into a full-time role',
      'Rebuilt the Jenkins CI/CD pipeline as modular, reusable stages, cutting build, test and deploy time by about 70% and making new pipelines quicker to set up',
      'Updated cross-platform mobile apps to current Android and iOS SDKs, including the biometric capture SDK, and set up local builds for both platforms',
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
      'Wrote Terraform for AWS that cut the time to stand up a new environment roughly in half',
      'Built GitLab CI/CD pipelines that deliver automatically to staging and production',
      'Wrote an MkDocs knowledge base of code patterns and runbooks for onboarding new contributors',
    ],
  },
];

export function getAllExperiences(): Experience[] {
  return experiences;
}

export function getExperienceById(id: string): Experience | undefined {
  return experiences.find((exp) => exp.id === id);
}
