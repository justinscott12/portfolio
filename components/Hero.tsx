import { proofPoints } from '@/lib/proof';
import { CONTACT_MAILTO } from '@/lib/contact';

function PinIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4 text-accent"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line-light dark:border-line">
      {/* Atmosphere: faded grid + a single restrained accent glow */}
      <div
        aria-hidden="true"
        className="bg-grid pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_60%_55%_at_50%_0%,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-72 w-[44rem] -translate-x-1/2 rounded-full bg-accent/15 blur-3xl dark:bg-accent/20"
      />

      <div className="relative mx-auto max-w-5xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
        <div className="max-w-3xl">
          <div className="rise flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-accent-strong dark:text-accent-soft">
            <span className="h-px w-6 bg-accent" aria-hidden="true" />
            Open to forward deployed and AI engineer roles
          </div>

          <h1 className="rise rise-1 mt-5 font-display text-5xl font-bold tracking-tight text-ink dark:text-paper sm:text-6xl">
            Justin Scott
          </h1>

          <p className="rise rise-1 mt-2 font-display text-xl font-semibold text-accent-strong dark:text-accent-soft sm:text-2xl">
            Software engineer · LLM features and agents
          </p>

          <p className="rise rise-2 mt-5 text-xl leading-8 text-ink/80 dark:text-paper/80 sm:text-2xl sm:leading-9">
            I take a loosely defined problem, build the software that solves it,
            and{' '}
            <span className="font-medium text-ink dark:text-paper">
              measure how often it&apos;s right
            </span>{' '}
            before anyone relies on it.
          </p>

          <p className="rise rise-3 mt-5 max-w-2xl text-base leading-7 text-ink/60 dark:text-paper/60">
            I fell in love with the ability to create software, not the process
            of coding. AI agents let me spend my time on what to build and
            whether it works. I&apos;ve been at Idemia-NSS for 4+ years (intern
            from 2022, full-time since 2024), where I build with Amazon Kiro; on
            my own projects I use Claude Code and build the MCP servers my
            agents need.
          </p>

          <p className="rise rise-3 mt-4 flex items-center gap-1.5 text-sm font-medium text-ink/60 dark:text-paper/60">
            <PinIcon />
            St. Petersburg, FL · Remote or hybrid
          </p>

          <div className="rise rise-4 mt-8 flex flex-wrap items-center gap-3">
            <a href={CONTACT_MAILTO} className="btn btn-primary">
              Email me about a role
            </a>
            <a href="/projects/leasetrace" className="btn btn-secondary">
              Read the LeaseTrace case study
            </a>
          </div>
        </div>

        <dl className="rise rise-4 mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line-light bg-line-light dark:border-line dark:bg-line lg:grid-cols-4">
          {proofPoints.map((point) => (
            <div
              key={point.label}
              className="flex flex-col-reverse justify-end bg-paper-2 px-5 py-5 dark:bg-surface"
            >
              <dt className="mt-1 text-sm leading-snug text-ink/60 dark:text-paper/60">
                {point.label}
              </dt>
              <dd className="font-display text-3xl font-bold tracking-tight text-ink dark:text-paper">
                {point.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
