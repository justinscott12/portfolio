export interface SkillCategory {
  category: string;
  skills: string[];
}

/**
 * Grouped for a fast scan: LLM and agent work first, then the full-stack foundation.
 * Only list what's backed by work on this site.
 */
export const skills: SkillCategory[] = [
  {
    category: 'LLM systems & agents',
    skills: [
      'Evals (held-out sets, precision & recall)',
      'Claude API (structured outputs, prompt caching)',
      'LangGraph (fan-out, interrupts, checkpoints)',
      'MCP server development',
      'Claude Code (skills, subagents, hooks)',
      'Amazon Kiro (spec-driven development)',
      'RAG',
    ],
  },
  {
    category: 'Product & system design',
    skills: [
      'System design',
      'Real-time systems (WebSockets)',
      'API design',
      'UX & accessibility (WCAG)',
      'Performance & Core Web Vitals',
    ],
  },
  {
    category: 'Languages',
    skills: ['TypeScript', 'Java', 'Python', 'JavaScript', 'SQL', 'Bash'],
  },
  {
    category: 'Frameworks',
    skills: [
      'Next.js',
      'React',
      'Spring Boot',
      'Angular',
      'Node.js',
      'FastAPI',
      'React Native / Expo',
      'Tailwind CSS',
      'Fabric (Minecraft)',
    ],
  },
  {
    category: 'Data',
    skills: ['PostgreSQL', 'SQLite', 'pgvector', 'Redis', 'Pinecone'],
  },
  {
    category: 'Cloud & DevOps',
    skills: ['AWS', 'GCP', 'Netlify', 'Docker', 'Terraform', 'GitHub Actions', 'Jenkins', 'GitLab CI', 'Linux'],
  },
];

export function getAllSkills(): SkillCategory[] {
  return skills;
}

export function getAllSkillNames(): string[] {
  return skills.flatMap((category) => category.skills);
}
