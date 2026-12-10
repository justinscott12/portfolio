import type { FdeSummary } from '@/lib/projects';

const ROWS: { key: keyof FdeSummary; label: string }[] = [
  { key: 'problem', label: 'Problem' },
  { key: 'built', label: 'Built' },
  { key: 'checked', label: 'Checked' },
  { key: 'result', label: 'Result' },
];

/**
 * Problem → what I built → how I checked it → result, as a definition list.
 * `compact` is the card version; the full version is used for the lead case study.
 */
export default function FdeSummaryList({
  summary,
  compact = false,
}: {
  summary: FdeSummary;
  compact?: boolean;
}) {
  return (
    <dl className={compact ? 'mt-3 space-y-2.5' : 'mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2'}>
      {ROWS.map(({ key, label }) => (
        <div key={key} className={compact ? 'grid grid-cols-[4.5rem_1fr] gap-x-3' : ''}>
          <dt
            className={`font-semibold uppercase tracking-[0.12em] text-accent-strong dark:text-accent-soft ${
              compact ? 'pt-[0.2rem] text-[0.65rem]' : 'text-xs'
            }`}
          >
            {label}
          </dt>
          <dd
            className={
              compact
                ? 'text-sm leading-relaxed text-ink/75 dark:text-paper/75'
                : `mt-1.5 text-base leading-7 ${
                    key === 'result'
                      ? 'font-medium text-ink dark:text-paper'
                      : 'text-ink/75 dark:text-paper/75'
                  }`
            }
          >
            {summary[key]}
          </dd>
        </div>
      ))}
    </dl>
  );
}
