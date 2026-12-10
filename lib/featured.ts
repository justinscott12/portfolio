import { projects, type Project } from './projects';
import { prototypes } from './prototypes';

/**
 * Curated homepage lineups, in display order. Spans projects + prototypes
 * (structurally identical, so both render via ProjectCard). LeaseTrace is shown
 * separately as the lead case study.
 */
const LEAD_CASE_STUDY_ID = 'leasetrace';

/** Agents and the tooling that lets agents do real work. */
const AGENT_SYSTEM_IDS = ['prospector', 'modrinth-mcp', 'minecraft-mods'];

/** Shipped products with real users or a measured result. */
const PRODUCT_IDS = ['us-election-tracker', 'storm-replay'];

function pick(ids: string[]): Project[] {
  const all: Project[] = [...projects, ...prototypes];
  return ids
    .map((id) => all.find((item) => item.id === id))
    .filter((item): item is Project => Boolean(item));
}

export function getLeadCaseStudy(): Project {
  return pick([LEAD_CASE_STUDY_ID])[0];
}

export function getAgentSystems(): Project[] {
  return pick(AGENT_SYSTEM_IDS);
}

export function getHomepageProducts(): Project[] {
  return pick(PRODUCT_IDS);
}
