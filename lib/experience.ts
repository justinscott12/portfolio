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
       * Figures come from Justin's own work records; keep them as written.
       * The homepage shows the first 6 bullets for this role (EXPERIENCE_BULLET_LIMIT in app/page.tsx).
       */
      'Led the migration of about 1.5 million legacy biometric transactions into a new system in four months, bringing 2019–2026 to 99.85% complete. Every production change ran behind dry runs, confirmed counts and backups, including removing 61,448 records that did not belong',
      'Found that the legacy source export had been silently cut off at a spreadsheet row limit, with two years missing entirely. A full re-export came to 28.8M rows against 12.6M; without it, about half the older data would never have been migrated',
      'Raised migration throughput from about 50 to about 300 transactions a minute by moving ingestion to a shared file system with filename-based routing, and cut a database check from about 100 minutes to 22 seconds',
      'Designed and built barrier-arm and traffic-light control for vehicle lanes in an access-control product: hardware investigation, a relay service, an exit-detection microservice and per-lane queuing, then end-to-end lane testing ahead of a customer site deployment',
      'Built advanced search for a government biometric records system (PostgreSQL views, date and numeric ranges, wildcard name search), then fixed 15+ customer-reported search defects and added limits to protect database performance',
      "Built a Kiro hook that reviews the team's merge requests, and a hot-patch script that speeds up dev testing",
      "Deliver about twice my team's expected sprint velocity (15–20 story points per iteration against a baseline of about 8), building daily with Amazon Kiro. Every production change still goes through team review, testing and release",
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
      'Rebuilt the Jenkins CI/CD pipeline as modular, reusable components, cutting build, test, and deploy times 70% and making pipelines easier to maintain and onboard onto',
      'Modernized multi-platform mobile apps to current Android and iOS SDKs',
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
      'Wrote Terraform infrastructure-as-code for AWS, halving the time to stand up a new environment',
      'Automated continuous delivery to staging and production with GitLab CI/CD pipelines',
      'Built an MkDocs engineering knowledge base of code patterns and runbooks for new contributors',
    ],
  },
];

export function getAllExperiences(): Experience[] {
  return experiences;
}

export function getExperienceById(id: string): Experience | undefined {
  return experiences.find((exp) => exp.id === id);
}
