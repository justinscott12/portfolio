export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  link?: string;
  githubLink?: string;
  /** Label for `link` (default "Visit site"). */
  linkLabel?: string;
  /** Set when `link` is not a live product (a recorded replay, a store profile), so no "Live" badge shows. */
  notLive?: boolean;
  /** Internal case-study page, e.g. "/projects/us-election-tracker". */
  caseStudy?: string;
  /** Screenshot in /public/projects (16:9 WebP). Omit for repos with no live site. */
  image?: string;
  imageAlt?: string;
  /** Short label shown on the branded cover when there's no screenshot. */
  kicker?: string;
  /** One-line proof point (users, downloads, tests…) shown under the title. Keep it verifiable. */
  proof?: string;
  /**
   * Optional case-study summary in the shape a hiring team reads fastest:
   * the problem, what I built, how I checked it works, and the result.
   * When present, cards show this instead of `description`.
   */
  fde?: FdeSummary;
  featured: boolean;
}

export interface FdeSummary {
  problem: string;
  built: string;
  checked: string;
  result: string;
}

/*
 * Election-site users from Google Analytics: 7K active users in the 30 days ~Oct 19 – Nov 18, 2026
 * (1m 30s average engagement). Other proof figures: mod downloads from
 * Modrinth (Dec 8, 2026: 10,517 across 4 projects; Advancement Tracker 6,049);
 * MCP server listed on npm and the official MCP Registry, 300+ npm downloads a month (Dec 2026).
 * LeaseTrace figures from its README/evals page (Nov 2, 2026): 13 held-out leases x3 = 39 runs, Opus 5.5 medium;
 *   first set (9) 100%, hard set (4) 92.9%, all 97.0% precision and recall.
 * Election load test (p95 1.6 s -> 102 ms) and refresh cadence from the election-tracker repo notes.
 * Avery Light FX from Google Analytics (Nov 2, 2026): 1.7K active users in calendar 2025, traffic concentrated Oct–Dec.
 */
export const projects: Project[] = [
  {
    id: 'leasetrace',
    title: 'LeaseTrace',
    proof: '0 fabricated citations across 39 eval runs, about $0.07 an audit with caching',
    description:
      'Checks a Florida residential lease against the landlord-tenant statute, clause by clause. Claude extracts facts with a quote for each; rules I wrote from the statute decide what is illegal, so every finding links to the lease text and the exact subsection. Measured on 13 held-out leases, with recorded audits that replay for free.',
    fde: {
      problem:
        'A model asked to review a lease will cite law confidently, and nothing tells you when it is wrong. My first version did exactly that.',
      built:
        'Claude extracts 21 facts, each with a quote from the lease. 18 rules I wrote from the statute decide what is a violation, and the model cannot cite anything.',
      checked:
        'Labeled leases split into tuning and held-out sets, each run three times. When the easy set hit 100%, I wrote a harder one.',
      result:
        '97% precision and recall on 13 held-out leases (92.9% on the hard set), 0 fabricated citations, about $0.07 an audit with prompt caching.',
    },
    techStack: ['Claude API', 'Structured outputs', 'TypeScript', 'Evals', 'React', 'GitHub Pages'],
    link: 'https://justinscott12.github.io/leasetrace/',
    linkLabel: 'Watch an audit',
    githubLink: 'https://github.com/justinscott12/leasetrace',
    caseStudy: '/projects/leasetrace',
    image: '/projects/leasetrace.webp',
    imageAlt: 'LeaseTrace: a lease excerpt marked with highlighter colors for a violation and two void terms, with the statute behind each',
    featured: true,
  },
  {
    id: 'storm-replay',
    title: 'Storm Replay',
    proof: 'Finds the Moore EF5 within 2 km of its surveyed touchdown',
    description:
      'Replays real NEXRAD Doppler radar of five famous tornadoes in the browser, with no backend. My own Archive II and bzip2 decoder runs in Web Workers, WebGL draws the radar, and an in-browser detector marks rotation over NWS warnings and damage paths.',
    fde: {
      problem:
        'NEXRAD radar archives are raw binary files. Watching a historic tornado on radar usually means desktop software.',
      built:
        'My own Archive II and bzip2 decoder in Web Workers, WebGL rendering, and a rotation detector, all in the browser with no backend.',
      checked:
        'Detections drawn over the NWS warnings and the surveyed damage paths for five tornadoes.',
      result: 'The detector places the Moore EF5 within 2 km of its surveyed touchdown.',
    },
    techStack: ['TypeScript', 'WebGL', 'Web Workers', 'MapLibre GL', 'Binary format decoding', 'GitHub Pages'],
    link: 'https://justinscott12.github.io/storm-replay/',
    linkLabel: 'Open the replay',
    githubLink: 'https://github.com/justinscott12/storm-replay',
    image: '/projects/storm-replay.webp',
    imageAlt: 'Storm Replay — Moore, Oklahoma radar velocity with the auto-detected rotation riding the damage path',
    featured: true,
  },
  {
    id: 'us-election-tracker',
    title: 'US Election Tracker',
    proof: 'About 7,000 users in the 30 days around the midterms, 1m 30s average engagement',
    description:
      'Ran live results for the 2026 midterms: 16 Senate, 15 governor and 21 House races refreshed about every 20 seconds from the NPR feed, behind a CDN cache that kept server load flat through the election-night spike. Races are called from the feed, from prediction markets at 99.5%, or by hand. Plus electoral maps for every presidential election since 1928, a demographics map, 51 state hubs, and two quizzes.',
    fde: {
      problem:
        'Election-night traffic arrives all at once, and results have to be current and right while it does.',
      built:
        'Results from the NPR feed about every 20 seconds behind a CDN cache. Races are called from the feed, from prediction markets at 99.5%, or by hand.',
      checked:
        'Load tests before launch took p95 from 1.6 s to 102 ms, plus a phone and desktop screenshot audit in light and dark.',
      result: 'About 7,000 users in the 30 days around the midterms, 1m 30s average engagement.',
    },
    techStack: ['Next.js', 'TypeScript', 'Interactive SVG maps', 'Prediction-market odds', 'Census & BLS data', 'Netlify'],
    link: 'https://us-election-tracker.com',
    image: '/projects/us-election-tracker.webp',
    imageAlt: 'US Election Tracker live results the day after the 2026 midterms: Senate seats won, control odds, poll closings and called races',
    featured: true,
  },
  {
    id: 'minecraft-mods',
    title: 'Mod release pipeline',
    proof: '10,500+ downloads, kept current with each Minecraft release',
    description:
      'Four quality-of-life Fabric mods, kept current with each Minecraft release through a Claude Code pipeline I built: a custom skill, an MCP decompiler server to diff versions, and my own MCP server to publish.',
    fde: {
      problem:
        'Every Minecraft release can break a mod, and I maintain four of them on my own time.',
      built:
        'A Claude Code skill that drives a decompiler MCP server to diff the two versions and check each mixin against the real bytecode, then my own MCP server publishes to Modrinth.',
      checked: 'Mixins validated against the new bytecode, then I playtest before anything is published.',
      result: '10,500+ downloads across four mods, each kept current with new releases.',
    },
    techStack: ['Claude Code skill', 'MCP', 'Java', 'Fabric', 'Mixins', 'Gradle'],
    link: 'https://modrinth.com/user/Froz3nKill3r69',
    linkLabel: 'See all four on Modrinth',
    notLive: true,
    kicker: 'Claude Code · MCP · Fabric',
    featured: true,
  },
  {
    id: 'modrinth-mcp',
    title: 'Modrinth MCP Server',
    proof: 'In the official MCP Registry · 300+ npm downloads a month',
    description:
      'MCP server that lets Claude and other AI assistants search Modrinth and publish mod releases. Listed in the official MCP Registry and installable as a Claude Code plugin. I ship my own mod updates with it.',
    fde: {
      problem: 'AI assistants had no way to publish a mod release to Modrinth.',
      built:
        'An open-source MCP server for searching Modrinth and creating projects and versions, also packaged as a Claude Code plugin.',
      checked: 'I publish my own mod releases through it.',
      result: 'Listed in the official MCP Registry, 300+ npm downloads a month.',
    },
    techStack: ['MCP', 'TypeScript', 'Node.js', 'Claude Code plugin', 'npm'],
    link: 'https://www.npmjs.com/package/@justinscott12/modrinth-mcp',
    linkLabel: 'View on npm',
    githubLink: 'https://github.com/justinscott12/modrinth-mcp',
    kicker: 'Model Context Protocol',
    featured: true,
  },
  {
    id: 'averylightfx',
    title: 'Avery Light FX',
    proof: '1,700+ visitors in the 2025 season',
    description:
      'Site for a drive-up Halloween and Christmas light show in Morgantown, WV: nightly hours, show status, directions, and Venmo donations for a local charity. One settings file switches the whole site between the Halloween and Christmas themes each season.',
    techStack: ['Next.js', 'TypeScript', 'Static export', 'Tailwind CSS', 'Google Analytics', 'GitHub Pages'],
    link: 'https://averylightfx.com/',
    image: '/projects/averylightfx.webp',
    imageAlt: 'Avery Light FX — Halloween light show site with show hours and the FM station for music',
    featured: true,
  },
  {
    id: 'dungeonhelper',
    title: 'DungeonHelper',
    description:
      'RAG assistant for Destiny 2 dungeon mechanics: OpenAI embeddings and Pinecone retrieval, streaming Claude answers, Zod validation, rate limiting and response caching.',
    techStack: ['RAG', 'OpenAI', 'Pinecone', 'Claude', 'Next.js', 'TypeScript'],
    kicker: 'RAG assistant',
    featured: false,
  },
];

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}

export function getAllProjects(): Project[] {
  return projects;
}

export function getProjectById(id: string): Project | undefined {
  return projects.find((project) => project.id === id);
}
