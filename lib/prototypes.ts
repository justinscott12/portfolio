import type { FdeSummary } from './projects';

export interface Prototype {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  link?: string;
  githubLink?: string;
  /** Label for `link` (default "Visit site"). */
  linkLabel?: string;
  /** Optional screenshot (16:9 WebP in /public/projects). Most prototypes have no live site. */
  image?: string;
  imageAlt?: string;
  /** Short label shown on the branded cover when there's no screenshot. */
  kicker?: string;
  /** One-line proof point shown under the title. Keep it verifiable. */
  proof?: string;
  /** Optional problem / built / checked / result summary (see Project.fde). */
  fde?: FdeSummary;
  featured: boolean;
}

/*
 * Prospector figures from workspace/prospector docs/PROGRESS.md (Nov 2, 2026): 39 tests; full 20-site
 * fixture draft eval: 18 drafts, 0 citing a defect that wasn't planted (the independent auditor
 * flagged 1 true claim, so the reported fabrication rate there is 6%). Public since Dec 10, 2026:
 * github.com/justinscott12/prospector, replay at justinscott12.github.io/prospector.
 */
export const prototypes: Prototype[] = [
  {
    id: 'prospector',
    title: 'Prospector',
    proof: '39 tests · 18 eval drafts, none citing a defect that was not there',
    description:
      'A LangGraph agent that finds local businesses with weak websites, audits each site in a headless browser, ranks the leads and drafts outreach. It stops for my approval on the shortlist and on every draft, and it has no send tool.',
    fde: {
      problem:
        'Finding small businesses that need a better website meant hours of opening sites on a phone and taking notes.',
      built:
        'A LangGraph agent: one audit subgraph per site in parallel, a ranking step, and drafts where every claim must cite an audit finding. Two human approval steps, no send tool.',
      checked:
        'A fixture web of 20 invented businesses with planted defects. Code checks every citation and a second model checks each claim against its finding.',
      result:
        'Every check at 100% precision and recall on the fixture web; 18 drafts, none citing a defect that was not there.',
    },
    techStack: ['LangGraph', 'Python', 'Claude', 'Playwright', 'SQLite checkpoints', 'Evals'],
    link: 'https://justinscott12.github.io/prospector/',
    linkLabel: 'Watch a recorded run',
    githubLink: 'https://github.com/justinscott12/prospector',
    kicker: 'LangGraph agent',
    featured: true,
  },
  {
    id: 'tee-alert',
    title: 'Tee Alert',
    proof: 'Runs on my own phone',
    description:
      "Watches my St. Pete municipal golf course's public foreUP tee sheet and pings my phone the moment a cancellation opens a time I want. An Expo app sets the window; a GitHub Actions poller checks every minute with backoff on errors and pushes alerts through ntfy, so it works with the phone locked.",
    techStack: ['TypeScript', 'Expo', 'React Native', 'GitHub Actions', 'ntfy', 'Polling + backoff'],
    githubLink: 'https://github.com/justinscott12/tee-alert',
    kicker: 'Personal tool',
    featured: true,
  },
  {
    id: 'world-wide-canvas',
    title: 'World Wide Canvas',
    proof: '65 unit tests · open source',
    description:
      'Shared, anonymous real-time pixel canvas with a 262,144² cell world. Streams 256×256 chunks like map tiles, bounds memory with LRU eviction that never drops in-flight paints, and rate-limits each visitor by IP with token buckets.',
    techStack: ['TypeScript', 'Node.js', 'WebSockets', 'SQLite', 'Canvas 2D', 'Vite'],
    githubLink: 'https://github.com/justinscott12/world-wide-canvas',
    kicker: 'Real-time systems',
    featured: true,
  },
  {
    id: 'otto',
    title: 'Otto — Vehicle Maintenance',
    description:
      'B2C mobile-first app (Expo) + Fastify API for car maintenance reminders and service history. Decodes VINs via NHTSA vPIC, runs an offline SQLite garage with a calibration wizard, supports due-by-mileage AND due-by-date logic, local notifications, and receipt photos. Optional cloud sync, Stripe Pro tier, and PDF export. Monorepo with shared Zod schemas between mobile and API.',
    techStack: ['TypeScript', 'Expo', 'React Native', 'Fastify', 'SQLite', 'Zod', 'Stripe', 'AWS S3'],
    featured: true,
  },
  {
    id: 'beat-sync-clips',
    title: 'Beat-Sync Clips',
    description:
      'SaaS prototype: "one video from your clips, cut to the beat." Upload a track plus video clips, librosa transient detection drives cut points, FFmpeg renders a single MP4 (9:16 or original aspect) with optional flash/zoom on cuts. Next.js + Tailwind frontend with Clerk auth, FastAPI backend handing off to RQ + Redis workers, Postgres for state, S3-compatible object storage, Stripe Checkout + webhooks, and slowapi rate limits.',
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'FastAPI', 'Python', 'PostgreSQL', 'Redis', 'RQ', 'FFmpeg', 'librosa', 'Stripe', 'Clerk', 'S3'],
    featured: true,
  },
  {
    id: 'golf-swing-ai',
    title: 'Golf Swing AI',
    description:
      'Personal iOS app (Expo) + local Node server for golf swing analysis. Records 120/240 fps slo-mo on phone, compares side-by-side against baseline swings, and gets Claude-only vision coaching feedback. Server runs FFmpeg locally over LAN; designed to keep video processing on-device and on-network rather than in the cloud.',
    techStack: ['TypeScript', 'Expo', 'React Native', 'Node.js', 'FFmpeg', 'Claude', 'Vision'],
    featured: true,
  },
  {
    id: 'monthly-money',
    title: 'Monthly Money',
    description:
      'Local-first CLI + web UI that turns one month of bank statements into a report card. Upload PDF or CSV statements, enter income, get F → S letter grades per spending category and savings rate. Claude (no GPT) parses the statements and categorizes rows; grading itself is deterministic against a YAML benchmarks file so results are reproducible.',
    techStack: ['Node.js', 'TypeScript', 'Claude', 'PDF Parsing', 'YAML', 'CLI', 'Web UI'],
    featured: true,
  },
  {
    id: 'golfcaddie',
    title: 'AI Golf Caddie',
    description: 'Phone web app that plans each hole before a round (tee shot, approach, chip) and updates the plan during play from photos, distances, weather and lie. A LangGraph agent runs the steps; a vision model reads the course photos.',
    techStack: ['Next.js 15', 'React 19', 'FastAPI', 'LangGraph', 'LangChain', 'PostgreSQL', 'pgvector', 'TypeScript', 'Tailwind CSS 4'],
    githubLink: 'https://github.com/justinscott12/ai-golf-caddie',
    featured: true,
  },
  {
    id: 'credfinder',
    title: 'CredFinder',
    description: 'Agent that finds hardcoded credentials in a repository, moves them into environment variables and rewrites the code that used them.',
    techStack: ['Python', 'LangChain', 'LangGraph', 'OpenAI API', 'GitPython', 'YAML', 'CLI'],
    featured: true,
  },
  {
    id: 'pdftoolkit',
    title: 'PDF Toolkit',
    description: 'Free PDF tools (merge, split, compress, rotate, extract pages, watermark, convert) that run entirely in the browser, so files never leave the device.',
    techStack: ['Next.js 16', 'TypeScript', 'React 19', 'pdf-lib', 'pdfjs-dist', 'jspdf', 'Tailwind CSS', 'shadcn/ui'],
    featured: true,
  },
  {
    id: 'walrus',
    title: 'Walrus',
    description: 'Tracks wallet addresses on BTC, ETH, SOL, BSC and Polygon and sends alerts on new transactions through Telegram, Discord, email, SMS or push. Spring Boot API, Next.js web app, Expo mobile app.',
    techStack: ['Java', 'Spring Boot', 'PostgreSQL', 'Next.js', 'React Native', 'Expo', 'TypeScript', 'Stripe', 'WebSocket', 'JWT'],
    featured: true,
  },
  {
    id: 'movefinder',
    title: 'MoveFinder',
    description: 'Describe where you want to live in plain words; the model pulls out the criteria, code ranks US cities from a fixed dataset, and the results show on a map. Then the same for neighborhoods in the city you pick.',
    techStack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind', 'OpenAI', 'Mapbox GL JS', 'REST API'],
    featured: true,
  },
  {
    id: 'personal-finance-dashboard',
    title: 'Personal Finance Dashboard',
    description: 'Personal-finance scenario dashboard with interactive sliders (salary, rent, expenses), plus a Model Context Protocol server that lets an AI assistant answer natural-language questions — savings rate, rent affordability, scenario comparisons — via typed tools (get_financial_snapshot, calculate_scenario, compare_scenarios).',
    techStack: ['MCP', 'Next.js', 'TypeScript', 'Python', 'React', 'Tailwind'],
    githubLink: 'https://github.com/justinscott12/personal-finance-dashboard',
    kicker: 'MCP server',
    featured: true,
  },
];

export function getAllPrototypes(): Prototype[] {
  return prototypes;
}

export function getFeaturedPrototypes(): Prototype[] {
  return prototypes.filter(prototype => prototype.featured);
}

