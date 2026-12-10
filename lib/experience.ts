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
       * ── 2025–2026 achievements go here ──
       * Add 3–5 bullets above the velocity bullet, each in one sentence shaped
       * problem → what I built → result, e.g.
       * '<Problem the team had>: built <what>, which <measurable result>',
       * Never name clients, projects, internal systems or coworkers.
       * The homepage shows up to 6 bullets for this role (EXPERIENCE_BULLET_LIMIT in app/page.tsx).
       */
      "Deliver about twice my team's expected sprint velocity (15–20 story points per iteration against a baseline of about 8), building daily with Amazon Kiro. Every production change still goes through team review, testing and release",
      'Engineering leadership and senior engineers have pointed to how quickly I adopted AI-assisted development',
      'Ship full-stack features in Angular, Spring Boot and PostgreSQL for enterprise clients in regulated industries',
      'Cut technical debt ~40% in three months by modernizing legacy Java services and tightening code standards',
      'Improved application performance ~30% through Spring Boot microservice design, PostgreSQL query tuning, and a reactive Angular frontend',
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
