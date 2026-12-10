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
 * - velocity: about twice the team's expected sprint output (Justin's own figure, Dec 2026; exact points kept off the site)
 * - enterprise: Idemia-NSS since May 2022 (intern → software engineer)
 * - LeaseTrace: 97.0% precision and recall on 13 held-out leases x3 runs, 0 fabricated citations
 *   (leasetrace README / evals page, Nov 2, 2026)
 */
export const proofPoints: ProofPoint[] = [
  { value: '97%', label: 'precision and recall on 13 held-out leases for LeaseTrace, my Claude lease checker' },
  { value: '7,000', label: 'users on my election-results site in the 30 days around the 2026 midterms' },
  { value: '10,500+', label: 'downloads of mods I keep current with a Claude Code and MCP pipeline' },
  { value: '~2x', label: "my team's expected sprint velocity at Idemia-NSS, building with Amazon Kiro" },
];
