export interface ProofPoint {
  value: string;
  label: string;
}

/**
 * Hero proof strip — the four numbers a recruiter should see first. Keep every figure verifiable
 * and update them when they move (as of Dec 8, 2026):
 * - mod downloads: Modrinth API (Dec 8, 2026: 10,517 across 4 projects; Advancement Tracker 6,049)
 * - election-site users: Google Analytics 30-day view, ~Oct 19 – Nov 18, 2026: 7K active users,
 *   54K events, 1m 30s average engagement (peak ~2.6K on Nov 4). One date range, so no summing.
 * - velocity: 15–20 story points per iteration vs. a team baseline of about 8 (Justin's own figure, Dec 2026)
 * - enterprise: Idemia-NSS since Mar 2022 (intern → software engineer)
 */
export const proofPoints: ProofPoint[] = [
  { value: '10,500+', label: 'downloads of my Minecraft mods' },
  { value: '7,000', label: 'users on my live election site around the 2026 midterms' },
  { value: '~2x', label: "my team's expected sprint velocity at Idemia-NSS, building with Claude Code and Kiro" },
  { value: '4+ yrs', label: 'shipping enterprise software at Idemia-NSS' },
];
