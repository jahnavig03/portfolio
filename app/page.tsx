import Image from "next/image"
import {
  ArrowUpRightIcon,
  AwardIcon,
  BookOpenIcon,
  DownloadIcon,
  FlagIcon,
  GithubIcon,
  GraduationCapIcon,
  HeartIcon,
  LinkedinIcon,
  MailIcon,
  MapPinIcon,
  SparklesIcon,
  TrophyIcon,
  UsersIcon,
} from "lucide-react"
import { SideNav } from "@/components/side-nav"
import { GsapAnimations } from "@/components/gsap-animations"
import { Starfield } from "@/components/starfield"
import { AnimatedGrid } from "@/components/animated-grid"
import { FlipCard } from "@/components/flip-card"
import { TerminalHero } from "@/components/terminal-hero"
import { ExperienceTabs } from "@/components/experience-tabs"
import { PublicationsList } from "@/components/publications-list"
import { SkillsExplorer } from "@/components/skills-explorer"
import { MediumIcon } from "@/components/medium-icon"
import {
  achievements,
  education,
  experience,
  extracurricular,
  personal,
  publications,
  skillGroups,
} from "@/data/content"

const extracurricularIcons = {
  sparkles: SparklesIcon,
  users: UsersIcon,
  heart: HeartIcon,
  flag: FlagIcon,
} as const

function SectionHeading({
  index,
  title,
  slug,
}: {
  index: string
  title: string
  slug: string
}) {
  return (
    <div className="mb-12 flex items-center gap-4" data-animate="fade-up">
      <span className="font-mono text-base font-semibold text-primary sm:text-lg">{index}.</span>
      <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
      <span className="h-px flex-1 bg-border" />
      <span className="hidden font-mono text-xs text-muted-foreground sm:block">{`// ${slug}`}</span>
    </div>
  )
}

export default function Home() {
  const stats = [
    { value: publications.length, label: "research_papers" },
    { value: experience.length, label: "roles_held" },
    { value: extracurricular.length, label: "communities_led" },
    { value: achievements.length, label: "awards_won" },
  ]

  return (
    <>
      <SideNav
        github={personal.social.github}
        linkedin={personal.social.linkedin}
        medium={personal.social.medium}
      />
      <GsapAnimations />
      <Starfield />

      <main className="relative z-10 pt-14 md:ml-16 md:pt-0">
        {/* ============ 00 / HERO ============ */}
        <section
          id="home"
          className="relative flex min-h-screen items-center overflow-hidden bg-background py-20"
        >
          {/* Dynamic blueprint grid layer */}
          <AnimatedGrid />

          <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
            <div data-stagger>
              <p className="mb-4 font-mono text-sm text-accent">
                <span className="text-muted-foreground">$</span> initializing portfolio...
              </p>
              <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
                {personal.name.split(" ")[0]}
                <br />
                {personal.name.split(" ").slice(1).join(" ")}
                <span className="text-accent">_</span>
              </h1>
              <p className="mt-4 font-mono text-sm text-primary sm:text-base">
                ~/ai-engineer · ~/data-science · ~/machine-learning
              </p>

              {/* Catchy headline */}
              <p className="mt-6 text-xl font-semibold tracking-tight sm:text-2xl">
                I have a thing for <span className="text-accent">data</span>{" "}
                <span className="text-muted-foreground">;)</span>
              </p>

              <p className="mt-4 max-w-lg leading-relaxed text-muted-foreground">{personal.bio}</p>

              {/* Story hook + quote */}
              <div className="mt-6 border-l-2 border-accent pl-4">
                <p className="font-mono text-sm text-foreground">{personal.hook}</p>
                <p className="mt-1 max-w-md text-sm italic leading-relaxed text-muted-foreground">
                  &ldquo;{personal.quote}&rdquo;
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#experience"
                  className="inline-flex items-center gap-2 rounded bg-primary px-5 py-2.5 font-mono text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
                >
                  ./view_work.sh <ArrowUpRightIcon className="h-4 w-4" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded border-2 border-accent px-5 py-2.5 font-mono text-sm font-semibold text-accent transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  ./contact.sh
                </a>
                <a
                  href={personal.resumeUrl}
                  className="inline-flex items-center gap-2 px-3 py-2.5 font-mono text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  <DownloadIcon className="h-4 w-4" /> resume.pdf
                </a>
              </div>
              <p className="mt-8 flex items-center gap-2 font-mono text-xs text-muted-foreground">
                <MapPinIcon className="h-3.5 w-3.5" /> {personal.location} · scroll ↓ to explore
              </p>
            </div>

            <div data-animate="fade-right">
              <TerminalHero />
            </div>
          </div>
        </section>

        {/* ============ 01 / ABOUT ============ */}
        <section id="about" className="scroll-mt-14 py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <SectionHeading index="01" title="About Me" slug="whoami" />

            <div className="grid gap-12 lg:grid-cols-[280px_1fr]">
              <div data-animate="fade-left" className="mx-auto lg:mx-0">
                <div className="offset-frame group">
                  <Image
                    src={personal.photo}
                    alt={`Portrait of ${personal.name}`}
                    width={280}
                    height={330}
                    className="h-[330px] w-[280px] rounded border-2 border-border object-cover transition-transform duration-500 ease-out group-hover:-translate-x-1.5 group-hover:-translate-y-1.5 group-hover:scale-[1.01]"
                  />
                </div>
                <p className="mt-6 text-center font-mono text-xs text-muted-foreground lg:text-left">
                  {`> profile_photo.jpg`}
                </p>
              </div>

              <div>
                <div data-animate="fade-up" className="space-y-4 leading-relaxed text-muted-foreground">
                  <p>
                    I&apos;m an AI engineer and researcher who found my footing at the messy
                    intersection of data and language. Across an integrated M.Tech at VIT, research
                    internships, and industry roles, I&apos;ve moved from cleaning and modelling raw
                    data to building GenAI systems that reason, converse, and hold up in front of
                    real users.
                  </p>
                  <p>
                    Today I build enterprise conversational AI at Yellow.ai, where reliability
                    matters as much as capability. My approach is research-backed and
                    engineering-first: prototype fast, measure honestly, and ship models and
                    pipelines that stay dependable in production — work that has also led to four
                    peer-reviewed publications.
                  </p>
                </div>

                {/* Education */}
                {education.map((edu) => (
                  <div
                    key={edu.institution}
                    data-animate="fade-up"
                    className="mt-8 rounded border border-border bg-card p-5 transition-colors hover:border-primary"
                  >
                    <div className="flex items-start gap-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded border-2 border-primary text-primary">
                        <GraduationCapIcon className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-xs text-accent">education/</p>
                        <h3 className="mt-1 font-semibold">{edu.degree}</h3>
                        <p className="text-sm text-muted-foreground">
                          {edu.institution} · <span className="font-mono">{edu.period}</span>
                        </p>
                        <p className="mt-3 font-mono text-[11px] text-muted-foreground">
                          relevant_coursework:
                        </p>
                        <div data-stagger className="mt-2 flex flex-wrap gap-1.5">
                          {edu.coursework.map((course) => (
                            <span
                              key={course}
                              className="rounded border border-border bg-secondary px-2 py-0.5 font-mono text-[11px] text-secondary-foreground transition-colors hover:border-accent hover:text-accent"
                            >
                              {course}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Stats */}
                <div data-stagger className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded border border-border bg-card p-4 text-center"
                    >
                      <p className="font-mono text-3xl font-bold text-primary">
                        <span data-counter={stat.value}>0</span>
                      </p>
                      <p className="mt-1 font-mono text-[11px] text-muted-foreground">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============ 02 / EXPERIENCE ============ */}
        <section id="experience" className="scroll-mt-14 bg-secondary/40 py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <SectionHeading index="02" title="Experience" slug="career.log" />
            <div data-animate="fade-up">
              <ExperienceTabs jobs={experience} />
            </div>
          </div>
        </section>

        {/* ============ 03 / COMMUNITY — certificate flip cards ============ */}
        <section id="community" className="scroll-mt-14 py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <SectionHeading index="03" title="Leadership & Community" slug="certificates --verify" />

            <div data-stagger className="grid gap-6 sm:grid-cols-2">
              {extracurricular.map((item) => {
                const Icon = extracurricularIcons[item.icon as keyof typeof extracurricularIcons]
                return (
                  <FlipCard
                    key={item.role + item.organization}
                    title={item.role}
                    issuer={item.organization}
                    certificateUrl={item.certificate}
                    label={"label" in item ? (item as { label?: string }).label : undefined}
                    front={
                      <>
                        <div className="flex items-center justify-between">
                          <span className="flex h-10 w-10 items-center justify-center rounded border-2 border-accent text-accent">
                            <Icon className="h-5 w-5" />
                          </span>
                          <span className="font-mono text-xs text-muted-foreground">
                            {item.period}
                          </span>
                        </div>
                        <h3 className="mt-4 font-semibold">{item.role}</h3>
                        <p className="font-mono text-sm text-primary">@ {item.organization}</p>
                        <p className="mb-4 mt-2 text-sm leading-relaxed text-muted-foreground">
                          {item.description}
                        </p>
                      </>
                    }
                  />
                )
              })}
            </div>
          </div>
        </section>

        {/* ============ 04 / PUBLICATIONS ============ */}
        <section id="publications" className="scroll-mt-14 bg-secondary/40 py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <SectionHeading index="04" title="Research Publications" slug="selected papers" />

            <PublicationsList publications={publications} />
          </div>
        </section>

        {/* ============ 05 / SKILLS ============ */}
        <section id="skills" className="scroll-mt-14 py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <SectionHeading index="05" title="Skills" slug="tree ./skills" />
            <div data-animate="fade-up">
              <SkillsExplorer groups={skillGroups} />
            </div>
          </div>
        </section>

        {/* ============ 06 / AWARDS ============ */}
        <section id="awards" className="scroll-mt-14 bg-secondary/40 py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <SectionHeading index="06" title="Achievements" slug="wins.json" />

            <div data-stagger className="grid gap-6 md:grid-cols-3">
              {achievements.map((achievement) => (
                <FlipCard
                  key={achievement.title}
                  title={achievement.title}
                  issuer={achievement.organizer}
                  certificateUrl={achievement.certificate}
                  front={
                    <>
                      <div className="flex items-center justify-between">
                        <span className="flex h-10 w-10 items-center justify-center rounded border-2 border-amber-500 text-amber-500">
                          {achievement.result.includes("3") ? (
                            <AwardIcon className="h-5 w-5" />
                          ) : (
                            <TrophyIcon className="h-5 w-5" />
                          )}
                        </span>
                        <span className="rounded bg-accent px-2.5 py-1 font-mono text-xs font-bold text-accent-foreground">
                          {achievement.result}
                        </span>
                      </div>
                      <h3 className="mt-4 font-semibold">{achievement.title}</h3>
                      <p className="font-mono text-xs text-primary">{achievement.organizer}</p>
                      <p className="mb-4 mt-2 text-sm leading-relaxed text-muted-foreground">
                        {achievement.description}
                      </p>
                    </>
                  }
                />
              ))}
            </div>
          </div>
        </section>

        {/* ============ 07 / CONTACT ============ */}
        <section id="contact" className="scroll-mt-14 py-24">
          <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
            <div data-animate="fade-up">
              <p className="font-mono text-sm text-accent">
                <span className="text-muted-foreground">$</span> ./connect.sh --with me
              </p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                Get In Touch<span className="text-accent">_</span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted-foreground">
                I&apos;m always open to conversations — about AI and research roles, collaborations,
                or an interesting problem worth solving. Drop me a line and I&apos;ll get back to you.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={`mailto:${personal.email}`}
                  className="inline-flex items-center gap-2 rounded bg-primary px-6 py-3 font-mono text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
                >
                  <MailIcon className="h-4 w-4" /> email
                </a>
                <a
                  href={personal.social.linkedin}
                  className="inline-flex items-center gap-2 rounded border-2 border-border px-6 py-3 font-mono text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
                >
                  <LinkedinIcon className="h-4 w-4" /> linkedin
                </a>
                <a
                  href={personal.social.github}
                  className="inline-flex items-center gap-2 rounded border-2 border-border px-6 py-3 font-mono text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
                >
                  <GithubIcon className="h-4 w-4" /> github
                </a>
                <a
                  href={personal.social.medium}
                  className="inline-flex items-center gap-2 rounded border-2 border-border px-6 py-3 font-mono text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
                >
                  <MediumIcon className="h-4 w-4" /> medium
                </a>
                <a
                  href={personal.social.scholar}
                  className="inline-flex items-center gap-2 rounded border-2 border-border px-6 py-3 font-mono text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
                >
                  <BookOpenIcon className="h-4 w-4" /> scholar
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ============ FOOTER ============ */}
        <footer className="border-t border-border py-8">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 font-mono text-xs text-muted-foreground sm:flex-row sm:px-8">
            <p>
              © {new Date().getFullYear()} {personal.name} · all_rights_reserved
            </p>
            <p>
              built_with: [<span className="text-primary">next.js</span>,{" "}
              <span className="text-accent">tailwind</span>,{" "}
              <span className="text-primary">gsap</span>]
            </p>
          </div>
        </footer>
      </main>
    </>
  )
}
