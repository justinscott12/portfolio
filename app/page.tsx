import type { Metadata } from 'next';
import Hero from '@/components/Hero';
import ProjectCard from '@/components/ProjectCard';
import ExperienceCard from '@/components/ExperienceCard';
import EducationCard from '@/components/EducationCard';
import SkillsSection from '@/components/SkillsSection';
import SectionHeader from '@/components/SectionHeader';
import Image from 'next/image';
import Link from 'next/link';
import FdeSummaryList from '@/components/FdeSummaryList';
import { getAgentSystems, getHomepageProducts, getLeadCaseStudy } from '@/lib/featured';
import { CONTACT_EMAIL, CONTACT_MAILTO } from '@/lib/contact';
import { getAllExperiences } from '@/lib/experience';
import { getAllEducation } from '@/lib/education';
import { getAllSkills } from '@/lib/skills';

export const metadata: Metadata = {
  title: { absolute: 'Justin Scott — AI Engineer' },
  description:
    'I ship LLM features and agents, and prove they work with evals before a customer relies on them. LeaseTrace: 97% precision and recall on held-out leases, 0 fabricated citations. 4+ years at Idemia-NSS. Open to software, AI and forward deployed engineering roles, remote or hybrid.',
  alternates: { canonical: '/' },
  // OpenGraph/Twitter (incl. og.png + url) inherited from the root layout.
};

/**
 * "How I work with AI agents": concrete practice, each step backed by something on this site.
 * Keep it about practice, not a list of tools.
 */
const WORK_STEPS = [
  {
    title: 'Spec-driven development',
    body: "Every task starts as a written spec: requirements, what must not change, and the check that says it's done. At work that's Kiro's spec workflow; on my own projects it's a spec file Claude Code works from, not a long chat.",
  },
  {
    title: 'Evals for anything a model decides',
    body: 'If an LLM makes a call, it gets a labeled test set before it gets a feature. LeaseTrace and Prospector both have held-out evals, and I publish the failures with the score.',
  },
  {
    title: 'Small commits and tests',
    body: 'Tests run on every change and each commit does one thing, so a bad edit from an agent costs one revert, not an afternoon.',
  },
  {
    title: 'A person checks what matters',
    body: "I read the diff and check the result in a browser at phone and desktop widths. Risky steps stay with code or with me: LeaseTrace's model can't cite law, and Prospector can't send anything.",
  },
];

/** Homepage shows up to this many bullets per role (room for new Idemia achievements). */
const EXPERIENCE_BULLET_LIMIT = 6;

function ArrowRight() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

export default function Home() {
  const lead = getLeadCaseStudy();
  const agents = getAgentSystems();
  const products = getHomepageProducts();
  const experiences = getAllExperiences();
  const education = getAllEducation();
  const skills = getAllSkills();

  return (
    <>
      <Hero />

      {/* Lead case study */}
      <section
        id="work"
        className="scroll-mt-16 border-b border-line-light dark:border-line"
      >
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
          <div data-reveal>
            <SectionHeader
              eyebrow="Case study"
              title={`${lead.title}: an AI lease checker you can measure`}
              subtitle="Checks a Florida lease against the landlord-tenant statute, clause by clause."
            />
          </div>
          <div
            data-reveal
            data-reveal-delay="1"
            className="mt-10 grid grid-cols-1 gap-8 rounded-2xl border border-line-light bg-paper-2 p-5 dark:border-line dark:bg-surface sm:p-8 lg:grid-cols-[1.1fr_1fr]"
          >
            <div>
              {lead.fde && <FdeSummaryList summary={lead.fde} />}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link href="/projects/leasetrace" className="btn btn-primary">
                  Read the case study <ArrowRight />
                </Link>
                {lead.link && (
                  <a
                    href={lead.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                  >
                    {lead.linkLabel ?? 'Visit site'}
                  </a>
                )}
              </div>
            </div>
            {lead.image && (
              <div className="overflow-hidden rounded-xl border border-line-light dark:border-line lg:self-start">
                <Image
                  src={lead.image}
                  alt={lead.imageAlt ?? lead.title}
                  width={1200}
                  height={675}
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="h-auto w-full"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Agent systems */}
      <section
        id="agents"
        className="scroll-mt-16 border-b border-line-light bg-ink/[0.02] dark:border-line dark:bg-paper/[0.02]"
      >
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
          <div data-reveal>
            <SectionHeader
              eyebrow="Agent systems"
              title="Agents I've built and the tools they use"
              subtitle="A lead-finding agent that has to ask me before anything goes out, an MCP server in the official registry, and the release pipeline that keeps my mods current."
            />
          </div>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {agents.map((project, i) => (
              <div
                key={project.id}
                data-reveal
                data-reveal-delay={String(Math.min(i + 1, 3))}
                className="h-full"
              >
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section
        id="products"
        className="scroll-mt-16 border-b border-line-light dark:border-line"
      >
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
          <div data-reveal>
            <SectionHeader
              eyebrow="Products"
              title="Shipped and used"
            />
          </div>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {products.map((project, i) => (
              <div
                key={project.id}
                data-reveal
                data-reveal-delay={String(Math.min(i + 1, 3))}
                className="h-full"
              >
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
          <div data-reveal className="mt-10">
            <a
              href="/projects"
              className="link-accent inline-flex items-center gap-1.5 text-sm"
            >
              View all projects <ArrowRight />
            </a>
          </div>
        </div>
      </section>

      {/* How I work (anchor stays #about for the nav) */}
      <section
        id="about"
        className="scroll-mt-16 border-b border-line-light bg-ink/[0.02] dark:border-line dark:bg-paper/[0.02]"
      >
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
          <div data-reveal>
            <SectionHeader
              eyebrow="How I work"
              title="How I work with AI agents"
              subtitle="Amazon Kiro at work, Claude Code on my own projects. The practice is the same with both."
            />
          </div>

          <ol
            data-reveal
            data-reveal-delay="1"
            className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {WORK_STEPS.map((step, i) => (
              <li
                key={step.title}
                className="rounded-2xl border border-line-light bg-paper-2 p-6 dark:border-line dark:bg-surface"
              >
                <span className="font-display text-sm font-bold tabular-nums text-accent-strong dark:text-accent-soft">
                  0{i + 1}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold tracking-tight text-ink dark:text-paper">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70 dark:text-paper/70">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>

          <figure
            data-reveal
            data-reveal-delay="2"
            className="mt-8 rounded-2xl border border-accent/40 bg-accent/[0.06] p-6 sm:p-8"
          >
            <figcaption className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-strong dark:text-accent-soft">
              In practice · US Election Tracker, Oct 2026
            </figcaption>
            <p className="mt-3 max-w-4xl text-lg leading-8 text-ink/80 dark:text-paper/80">
              Three weeks before election night I took the site from audit to
              production in one session: baseline screenshots across phone,
              desktop, light and dark; a server pinned to UTC that exposed a
              hydration bug hitting every US visitor; a stale election-night
              header and an independent candidate drawn as a Republican, both
              caught before launch. It shipped as{' '}
              <strong className="font-semibold text-ink dark:text-paper">
                21 small, individually revertable commits
              </strong>{' '}
              with before/after evidence for every change.
            </p>
          </figure>
        </div>
      </section>

      {/* Experience */}
      <section
        id="experience"
        className="scroll-mt-16 border-b border-line-light dark:border-line"
      >
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
          <div data-reveal>
            <SectionHeader
              eyebrow="Experience"
              title="Where I've worked"
              subtitle="Enterprise software in regulated industries, plus CI/CD and infrastructure work."
            />
          </div>
          <ol data-reveal data-reveal-delay="1" className="mt-10 max-w-3xl">
            {experiences.map((experience) => (
              <ExperienceCard
                key={experience.id}
                experience={experience}
                limit={EXPERIENCE_BULLET_LIMIT}
              />
            ))}
          </ol>
        </div>
      </section>

      {/* Skills */}
      <section
        id="skills"
        className="scroll-mt-16 border-b border-line-light bg-ink/[0.02] dark:border-line dark:bg-paper/[0.02]"
      >
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
          <div data-reveal>
            <SectionHeader
              eyebrow="Skills"
              title="What I build with"
            />
          </div>
          <div
            data-reveal
            data-reveal-delay="1"
            className="mt-10 grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3"
          >
            {skills.map((category) => (
              <SkillsSection key={category.category} category={category} />
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section
        id="education"
        className="scroll-mt-16 border-b border-line-light dark:border-line"
      >
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
          <div data-reveal>
            <SectionHeader eyebrow="Education" title="Education" />
          </div>
          <div data-reveal data-reveal-delay="1" className="mt-8 max-w-2xl">
            {education.map((edu) => (
              <EducationCard key={edu.id} education={edu} maxHighlights={4} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-16">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
          <div
            data-reveal
            className="relative overflow-hidden rounded-3xl border border-line-light bg-paper-2 px-6 py-14 text-center dark:border-line dark:bg-surface sm:px-12"
          >
            <div
              aria-hidden="true"
              className="bg-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_50%_60%_at_50%_0%,black,transparent)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 h-56 w-[36rem] -translate-x-1/2 rounded-full bg-accent/15 blur-3xl dark:bg-accent/20"
            />
            <div className="relative mx-auto max-w-2xl">
              <div className="flex items-center justify-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-accent-strong dark:text-accent-soft">
                <span className="h-px w-6 bg-accent" aria-hidden="true" />
                Contact
              </div>
              <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-ink dark:text-paper sm:text-5xl">
                Hiring a software or AI engineer?
              </h2>
              <p className="mt-4 text-lg leading-8 text-ink/70 dark:text-paper/70">
                I&apos;m open to software engineer, AI engineer and forward
                deployed engineer roles, especially on teams building agents or
                LLM features.
                Remote, or hybrid from St. Petersburg, FL.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <a href={CONTACT_MAILTO} className="btn btn-primary">
                  <MailIcon /> Email me about a role
                </a>
                <a
                  href="https://www.linkedin.com/in/justin-scott12"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  LinkedIn
                </a>
              </div>
              <p className="mt-6 text-sm text-ink/60 dark:text-paper/60">
                <a href={CONTACT_MAILTO} className="link-accent">
                  {CONTACT_EMAIL}
                </a>{' '}
                ·{' '}
                <a
                  href="https://github.com/justinscott12"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-accent"
                >
                  GitHub
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
