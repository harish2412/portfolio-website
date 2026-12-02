import Image from "next/image";
import type { CSSProperties } from "react";
import ContactForm from "@/components/ContactForm";
import HeroSpotlight from "@/components/HeroSpotlight";
import { ArrowIcon, FileIcon, GitHubIcon, LinkedInIcon, MailIcon } from "@/components/Icons";
import ProjectCard from "@/components/ProjectCard";
import Section from "@/components/Section";
import { FilterStatus, SkillChip, SkillFilterProvider } from "@/components/SkillFilter";
import { projects, usesSkill } from "@/data/projects";
import { awards, currently, education, experience, profile, SITE_URL, skills, volunteering } from "@/data/site";
import { hasResume, resumeHref } from "@/lib/resume";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  url: SITE_URL,
  image: `${SITE_URL}/harish.jpg`,
  sameAs: [profile.github, profile.linkedin],
};

const highlights = [
  { value: "2nd place", label: "Google MLOps Expo 2025" },
  { value: "92.36%", label: "Top 1 accuracy across 5,000 faces" },
  { value: "44.96%", label: "Execution accuracy on Spider" },
];

const filterSkills = skills.flatMap((g) => g.items).filter((skill) => projects.some((p) => usesSkill(p, skill)));

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

const iconLink =
  "grid h-11 w-11 place-items-center rounded-full border border-line text-muted transition-colors hover:border-fg/30 hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />

      <SkillFilterProvider>
        <main id="main">
          <section id="top" className="relative overflow-hidden">
            <div aria-hidden="true" className="hero-backdrop absolute inset-0" />
            <div aria-hidden="true" className="hero-dots absolute inset-0" />
            <HeroSpotlight />

            <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-14 pt-14 sm:px-8 md:grid-cols-[1.4fr_1fr] md:pb-20 md:pt-20">
              <div>
                <p className="rise inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-1.5 font-mono text-xs text-muted">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-70 motion-safe:animate-ping" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  {profile.seeking}
                </p>

                <h1 className="mt-6 text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">{profile.name}</h1>
                <p className="rise mt-3 font-mono text-sm uppercase tracking-[0.2em] text-brand" style={delay(80)}>
                  {profile.role} · {profile.location}
                </p>

                <p className="rise mt-7 max-w-xl text-xl leading-relaxed sm:text-2xl" style={delay(160)}>
                  {profile.summary}
                </p>
                <p className="rise mt-4 max-w-xl leading-relaxed text-muted" style={delay(220)}>
                  {profile.status} {profile.availability}
                </p>

                <div className="rise mt-9 flex flex-wrap items-center gap-3" style={delay(300)}>
                  <a
                    href="#projects"
                    className="rounded-full bg-fg px-6 py-3 text-sm font-semibold text-bg transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  >
                    See my projects
                  </a>
                  <a
                    href="#contact"
                    className="rounded-full border border-line bg-surface px-6 py-3 text-sm font-semibold transition-colors hover:border-fg/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  >
                    Get in touch
                  </a>
                  {hasResume && (
                    <a href={resumeHref} aria-label="Resume as PDF" className={iconLink}>
                      <FileIcon />
                    </a>
                  )}
                  <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={iconLink}>
                    <GitHubIcon />
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className={iconLink}
                  >
                    <LinkedInIcon />
                  </a>
                </div>
              </div>

              <div className="rise order-first justify-self-start md:order-none md:justify-self-end" style={delay(120)}>
                <div className="relative h-28 w-28 overflow-hidden rounded-3xl border border-line bg-raised shadow-[0_30px_60px_-30px_rgba(0,0,0,0.45)] sm:h-44 sm:w-44 sm:rounded-[2rem] md:h-80 md:w-72">
                  <Image
                    src="/harish.jpg"
                    alt={`Portrait of ${profile.name}`}
                    fill
                    priority
                    sizes="(min-width: 768px) 288px, 176px"
                    className="object-cover object-[55%_40%]"
                  />
                </div>
              </div>
            </div>

            <div className="relative mx-auto max-w-6xl px-5 pb-12 sm:px-8">
              <dl className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
                {highlights.map((h, i) => (
                  <div key={h.label} data-reveal style={delay(i * 90)} className="flex flex-col bg-surface px-6 py-5">
                    <dt className="text-sm text-muted">{h.label}</dt>
                    <dd className="order-first text-2xl font-semibold tracking-tight">{h.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          <Section
            id="projects"
            eyebrow="Projects"
            title="Selected work"
            intro="ML, LLM, and data projects. Each card links to its repo, where the README explains the method and where every number comes from."
          >
            <div data-reveal className="mb-8">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-muted">Filter by skill</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {filterSkills.map((skill) => (
                  <SkillChip key={skill} skill={skill} />
                ))}
              </div>
              <div className="mt-2">
                <FilterStatus />
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {projects.map((p, i) => (
                <ProjectCard
                  key={p.slug}
                  project={p}
                  lone={projects.length % 2 === 1 && i === projects.length - 1}
                  delay={(i % 2) * 90}
                />
              ))}
            </div>
          </Section>

          <div className="border-y border-line bg-surface/60">
            <Section id="experience" eyebrow="Work" title="Experience">
              <ol className="relative grid gap-10 border-l border-line pl-6 sm:pl-8">
                {experience.map((job, i) => (
                  <li key={job.title} data-reveal style={delay((i % 2) * 90)} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[1.85rem] top-2 h-3 w-3 rounded-full border-2 border-brand bg-bg sm:-left-[2.35rem]"
                    />
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h3 className="text-lg font-semibold">{job.title}</h3>
                      <span className="font-mono text-xs uppercase tracking-wider text-brand">{job.when}</span>
                    </div>
                    <p className="text-muted">{job.org}</p>
                    <ul className="mt-3 max-w-3xl space-y-2 leading-relaxed">
                      {job.points.map((point) => (
                        <li key={point} className="flex gap-3">
                          <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-fg/40" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>

              <div data-reveal className="mt-12">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-muted">Volunteering</h3>
                {volunteering.map((v) => (
                  <div key={v.title} className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <p>
                      <span className="font-semibold">{v.title}</span>
                      <span className="text-muted">, {v.org}</span>
                    </p>
                    <span className="font-mono text-xs uppercase tracking-wider text-brand">{v.when}</span>
                  </div>
                ))}
              </div>
            </Section>
          </div>

          <Section id="skills" eyebrow="Skills" title="Tools I use">
            <div data-reveal className="-mt-4 mb-4">
              <FilterStatus showLink />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              {skills.map((s, i) => (
                <div key={s.group} data-reveal style={delay((i % 2) * 90)} className="rounded-2xl border border-line bg-surface p-6">
                  <h3 className="font-semibold">{s.group}</h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {s.items.map((item) => (
                      <li key={item}>
                        <SkillChip skill={item} />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Section>

          <div className="border-y border-line bg-surface/60">
            <Section id="about" eyebrow="About" title="A bit about me">
              <div className="grid gap-12 md:grid-cols-[1.3fr_1fr]">
                <div data-reveal className="space-y-5 text-lg leading-relaxed">
                  <p>{profile.summary}</p>
                  <p className="text-muted">{profile.focus}</p>
                  <ul className="space-y-3 pt-2 text-base">
                    {currently.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div data-reveal style={delay(90)} className="space-y-8">
                  <div>
                    <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-muted">Education</h3>
                    {education.map((e) => (
                      <div key={e.school} className="mt-3">
                        <p className="font-semibold">{e.school}</p>
                        <p className="text-muted">{e.degree}</p>
                        <p className="text-sm text-muted">{e.when}</p>
                      </div>
                    ))}
                  </div>
                  <div>
                    <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                      Awards and certifications
                    </h3>
                    <ul className="mt-3 space-y-3">
                      {awards.map((a) => (
                        <li key={a.title}>
                          <p className="font-semibold">{a.title}</p>
                          <p className="text-sm text-muted">{a.detail}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Section>
          </div>

          <Section
            id="contact"
            eyebrow="Contact"
            title="Get in touch"
            intro={`I am open to full time AI, ML, and data roles. ${profile.availability} Send a note here or reach me directly.`}
          >
            <div className="grid gap-10 md:grid-cols-[1fr_1.5fr]">
              <ul data-reveal className="space-y-3">
                {[
                  { href: `mailto:${profile.email}`, label: profile.email, icon: <MailIcon /> },
                  { href: profile.linkedin, label: "LinkedIn", icon: <LinkedInIcon /> },
                  { href: profile.github, label: "GitHub", icon: <GitHubIcon /> },
                ].map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      {...(link.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                      className="group inline-flex items-center gap-3 break-all text-fg hover:text-brand"
                    >
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line text-muted group-hover:text-brand">
                        {link.icon}
                      </span>
                      {link.label}
                      <ArrowIcon className="h-4 w-4 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
                    </a>
                  </li>
                ))}
              </ul>
              <div data-reveal style={delay(90)}>
                <ContactForm />
              </div>
            </div>
          </Section>
        </main>
      </SkillFilterProvider>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm text-muted sm:px-8">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <a href="#top" className="-my-2 py-2 hover:text-fg">
            Back to top
          </a>
        </div>
      </footer>
    </>
  );
}
