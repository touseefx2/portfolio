import Image from "next/image";
import { education, experience, languages, marquee, profile, projects, skillGroups, type Project } from "@/data/profile";
import { Browser, Phone } from "./Devices";
import { Apple, ArrowDown, ArrowUpRight, Download, GitHub, LinkedIn, Mail, Pin, Play, WhatsApp } from "./Icons";
import { Reveal } from "./Reveal";

function Eyebrow({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <div className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-muted">
      <span className="text-accent">{n}</span>
      <span className="h-px w-8 bg-line" />
      {children}
    </div>
  );
}

/* ───────────────────────── Hero ───────────────────────── */

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 sm:pt-40">
      <div className="grid-bg pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <Reveal>
            {profile.available && (
              <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-3 py-1.5 text-xs text-muted">
                <span className="pulse-dot size-2 rounded-full bg-accent" />
                Available for new opportunities
              </div>
            )}
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="text-[clamp(2.5rem,5.6vw,4.6rem)] font-medium leading-[1] tracking-[-0.045em]">
              <span className="whitespace-nowrap">I build mobile apps</span>
              <br />
              <span className="whitespace-nowrap">
                people{" "}
                <span className="font-serif text-[1.08em] font-normal italic tracking-[-0.02em] text-accent">love</span>{" "}
                to use.
              </span>
            </h1>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted">
              Hi, I&apos;m <span className="text-fg">{profile.name}</span>, a {profile.role} based in{" "}
              {profile.location.split(",")[0]}. {profile.intro}
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-[#04130d] transition-all hover:shadow-[0_0_40px_-6px] hover:shadow-accent"
              >
                See my work
                <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" />
              </a>
              <a
                href={profile.resume}
                download
                className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-medium transition-colors hover:border-white/25 hover:bg-white/5"
              >
                <Download /> Download CV
              </a>
              <div className="ml-1 flex items-center gap-1">
                <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="rounded-full p-2.5 text-muted transition-colors hover:bg-white/5 hover:text-fg">
                  <GitHub />
                </a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="rounded-full p-2.5 text-muted transition-colors hover:bg-white/5 hover:text-fg">
                  <LinkedIn />
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.24}>
            <dl className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-line pt-8">
              {profile.stats.map((s) => (
                <div key={s.label}>
                  <dt className="text-4xl font-medium tracking-tight">
                    {s.value.replace(/\+$/, "")}
                    {s.value.endsWith("+") && <span className="text-accent">+</span>}
                  </dt>
                  <dd className="mt-1 text-xs leading-snug text-muted">{s.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal delay={0.1} y={40} className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-accent/25 via-transparent to-accent-deep/30 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10">
            <Image
              src={profile.photo}
              alt={profile.name}
              width={1000}
              height={1250}
              preload
              sizes="(min-width: 1024px) 440px, 90vw"
              className="h-auto w-full"
            />
            <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-bg via-bg/50 to-transparent" />
            <div className="absolute inset-x-5 bottom-5 flex items-end justify-between">
              <div>
                <div className="text-lg font-semibold">{profile.name}</div>
                <div className="flex items-center gap-1 text-xs text-muted">
                  <Pin className="size-3.5" /> {profile.location}
                </div>
              </div>
              <span className="rounded-full border border-white/15 bg-black/40 px-3 py-1 font-mono text-[11px] backdrop-blur">
                RN · Expo · Flutter
              </span>
            </div>
          </div>
          <div className="absolute -left-5 top-10 hidden rotate-[-6deg] rounded-2xl border border-white/10 bg-surface/90 px-4 py-3 shadow-2xl backdrop-blur sm:block">
            <div className="font-mono text-[10px] uppercase tracking-widest text-muted">Shipped to</div>
            <div className="mt-1 flex items-center gap-2 text-sm font-medium">
              <Apple /> App Store <span className="text-muted">·</span> <Play className="size-3.5" /> Play
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────────────────── Marquee ───────────────────────── */

export function Marquee() {
  const row = [...marquee, ...marquee];
  return (
    <div className="relative overflow-hidden border-y border-line py-6 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
      <div className="animate-marquee flex w-max gap-12 whitespace-nowrap">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-12 text-2xl font-medium tracking-tight text-white/30">
            {t}
            <span className="text-accent/60">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ───────────────────────── About + Skills ───────────────────────── */

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-28">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <Reveal>
            <Eyebrow n="01">About</Eyebrow>
            <h2 className="text-4xl font-medium leading-[1.05] tracking-[-0.035em] sm:text-5xl">
              From idea to the{" "}
              <span className="font-serif font-normal italic text-accent">app store</span>, end to end.
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="mt-8 space-y-5 text-[17px] leading-relaxed text-muted">
              {profile.about.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="mt-10 rounded-2xl border border-line bg-white/[0.02] p-5">
              <div className="font-mono text-[11px] uppercase tracking-widest text-muted">Education</div>
              <div className="mt-2 font-medium">{education.degree}</div>
              <div className="text-sm text-muted">
                {education.school} · {education.period}
              </div>
              <div className="mt-5 border-t border-line pt-5 font-mono text-[11px] uppercase tracking-widest text-muted">
                Languages
              </div>
              <dl className="mt-2 flex flex-wrap gap-x-8 gap-y-1">
                {languages.map((l) => (
                  <div key={l.name} className="flex items-baseline gap-2">
                    <dt className="font-medium">{l.name}</dt>
                    <dd className="text-sm text-muted">{l.level}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {skillGroups.map((g, i) => (
            <Reveal key={g.title} delay={0.05 * i}>
              <div className="h-full rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-white/15">
                <div className="mb-5 flex items-center justify-between">
                  <h3 className="font-medium">{g.title}</h3>
                  <span className="font-mono text-xs text-muted">0{i + 1}</span>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <li key={s} className="rounded-full border border-line bg-white/[0.03] px-3 py-1 text-[13px] text-fg/85">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Work ───────────────────────── */

function StoreLinks({ p }: { p: Project }) {
  const l = p.links ?? {};
  const items = [
    l.appStore && { href: l.appStore, label: "App Store", icon: <Apple className="size-3.5" /> },
    l.playStore && { href: l.playStore, label: "Google Play", icon: <Play className="size-3" /> },
    l.web && { href: l.web, label: "Live site", icon: <ArrowUpRight className="size-3.5" /> },
    l.github && { href: l.github, label: "Code", icon: <GitHub className="size-3.5" /> },
    ...(p.extraLinks ?? []).map((x) => ({
      href: x.href,
      label: x.label,
      icon:
        x.store === "apple" ? (
          <Apple className="size-3.5" />
        ) : x.store === "play" ? (
          <Play className="size-3" />
        ) : (
          <ArrowUpRight className="size-3.5" />
        ),
    })),
  ].filter(Boolean) as { href: string; label: string; icon: React.ReactNode }[];
  if (!items.length) return null;
  return (
    <div className="mt-5 flex flex-wrap gap-2">
      {items.map((it) => (
        <a
          key={it.label}
          href={it.href}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] px-3 py-1.5 text-xs font-medium transition-colors hover:bg-white/[0.12]"
        >
          {it.icon} {it.label}
        </a>
      ))}
    </div>
  );
}

function FeaturedCard({ p, i }: { p: Project; i: number }) {
  const [, glow] = p.colors;
  const shots = p.screenshots ?? [];
  return (
    <Reveal delay={(i % 2) * 0.08} className="h-full">
      <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface transition-all duration-500 hover:-translate-y-1 hover:border-white/15">
        <div className="relative h-80 overflow-hidden sm:h-96">
          <div
            className="absolute inset-0 opacity-50 transition-opacity duration-500 group-hover:opacity-80"
            style={{ background: `radial-gradient(ellipse at 50% 110%, ${glow}, transparent 70%)` }}
          />
          {p.web ? (
            <div className="absolute inset-x-8 top-10 transition-transform duration-700 group-hover:-translate-y-2">
              <Browser p={p} shot={shots[0]} />
            </div>
          ) : (
            <div className="absolute inset-x-0 top-10 flex justify-center gap-4">
              <div className="w-[38%] max-w-[190px] translate-y-10 -rotate-6 transition-transform duration-700 group-hover:translate-y-6 group-hover:-rotate-3">
                <Phone p={p} shot={shots[1] ?? shots[0]} />
              </div>
              <div className="w-[38%] max-w-[190px] rotate-3 transition-transform duration-700 group-hover:-translate-y-3 group-hover:rotate-1">
                <Phone p={p} shot={shots[0]} />
              </div>
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-surface to-transparent" />
        </div>

        <div className="flex flex-1 flex-col p-7 pt-3">
          <div className="flex items-center justify-between gap-4">
            <h3 className="text-2xl font-medium tracking-tight">{p.name}</h3>
            <span className="shrink-0 font-mono text-[11px] text-muted">{p.platform}</span>
          </div>
          <p className="mt-1 text-sm text-accent/90">{p.tagline}</p>
          <p className="mt-4 text-[15px] leading-relaxed text-muted">{p.description}</p>
          <div className="mt-auto pt-6">
            <ul className="flex flex-wrap gap-1.5">
              {p.tech.map((t) => (
                <li key={t} className="rounded-md border border-line px-2 py-0.5 font-mono text-[11px] text-fg/70">
                  {t}
                </li>
              ))}
            </ul>
            <StoreLinks p={p} />
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function Work() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);
  return (
    <section id="work" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-28">
      <Reveal>
        <Eyebrow n="02">Selected work</Eyebrow>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-2xl text-4xl font-medium leading-[1.05] tracking-[-0.035em] sm:text-5xl">
            Apps I&apos;ve built <span className="font-serif font-normal italic text-accent">from scratch</span>.
          </h2>
          <p className="max-w-sm text-muted">
            Real products used by real people — marketplaces, home services, restaurants, mobility and education.
          </p>
        </div>
      </Reveal>

      <div className="mt-14 grid gap-5 md:grid-cols-2">
        {featured.map((p, i) => (
          <FeaturedCard key={p.name} p={p} i={i} />
        ))}
      </div>

      <Reveal className="mt-20">
        <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-muted">More projects</h3>
        <ul className="divide-y divide-line border-y border-line">
          {rest.map((p) => {
            const href = p.links?.appStore ?? p.links?.playStore ?? p.links?.web;
            const Row = (
              <div className="grid grid-cols-[1fr_auto] items-center gap-4 py-5 transition-colors sm:grid-cols-[1.1fr_1.4fr_1fr_auto]">
                <div className="flex items-center gap-3">
                  <span className="size-2.5 shrink-0 rounded-full" style={{ background: p.colors[1] }} />
                  <span className="text-lg font-medium tracking-tight">{p.name}</span>
                </div>
                <span className="hidden text-sm text-muted sm:block">{p.tagline}</span>
                <span className="hidden font-mono text-xs text-muted sm:block">{p.tech.slice(0, 2).join(" · ")}</span>
                <ArrowUpRight className={`size-4 transition-all ${href ? "text-fg group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" : "text-white/15"}`} />
              </div>
            );
            return (
              <li key={p.name} className="group px-1 hover:bg-white/[0.02]">
                {href ? (
                  <a href={href} target="_blank" rel="noreferrer">
                    {Row}
                  </a>
                ) : (
                  Row
                )}
              </li>
            );
          })}
        </ul>
      </Reveal>
    </section>
  );
}

/* ───────────────────────── Experience ───────────────────────── */

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-28">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.6fr]">
        <Reveal>
          <div className="lg:sticky lg:top-28">
            <Eyebrow n="03">Experience</Eyebrow>
            <h2 className="text-4xl font-medium leading-[1.05] tracking-[-0.035em] sm:text-5xl">
              5+ years of <span className="font-serif font-normal italic text-accent">shipping</span>.
            </h2>
            <p className="mt-6 max-w-sm text-muted">
              Product companies and agencies across Islamabad and Lahore — plus leading a remote mobile team and freelance restaurant systems.
            </p>
          </div>
        </Reveal>

        <ol className="relative border-l border-line">
          {experience.map((job, i) => (
            <Reveal key={job.company} delay={i * 0.05}>
              <li className={`relative pl-8 ${i === experience.length - 1 ? "" : "pb-12"}`}>
                <span
                  className={`absolute -left-[5px] top-2 size-[9px] rounded-full ${i === 0 ? "pulse-dot bg-accent" : "bg-white/30"}`}
                />
                <div className="font-mono text-xs text-muted">
                  {job.period} · {job.location}
                </div>
                <h3 className="mt-2 text-xl font-medium tracking-tight">{job.role}</h3>
                <div className="text-accent/90">{job.company}</div>
                {job.note && <p className="mt-3 text-[15px] text-muted">{job.note}</p>}
                <ul className="mt-4 flex flex-wrap gap-2">
                  {job.projects.map((pr) => (
                    <li key={pr} className="rounded-full border border-line bg-white/[0.03] px-3 py-1 text-[13px] text-fg/80">
                      {pr}
                    </li>
                  ))}
                </ul>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ───────────────────────── Contact ───────────────────────── */

export function Contact() {
  const socials = [
    { href: `mailto:${profile.email}`, label: "Email", value: profile.email, icon: <Mail /> },
    { href: profile.whatsapp, label: "WhatsApp", value: profile.phone, icon: <WhatsApp /> },
    { href: profile.linkedin, label: "LinkedIn", value: "touseef-amjad", icon: <LinkedIn /> },
    { href: profile.github, label: "GitHub", value: "touseefx2", icon: <GitHub /> },
  ];
  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden px-6 py-32">
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-[420px] w-[900px] -translate-x-1/2 translate-y-1/2 rounded-full bg-accent/10 blur-[120px]" />
      <div className="relative mx-auto max-w-6xl">
        <Reveal>
          <Eyebrow n="04">Contact</Eyebrow>
          <h2 className="max-w-4xl text-[clamp(2.6rem,7vw,6rem)] font-medium leading-[0.95] tracking-[-0.045em]">
            Let&apos;s build something <span className="font-serif font-normal italic text-accent">great</span> together.
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <a
            href={`mailto:${profile.email}`}
            className="group mt-12 inline-flex max-w-full items-center gap-4 break-all border-b border-line pb-2 text-xl font-medium tracking-tight transition-colors hover:border-accent sm:text-4xl"
          >
            {profile.email}
            <span className="grid size-10 place-items-center rounded-full bg-accent text-[#04130d] transition-transform group-hover:rotate-45 sm:size-12">
              <ArrowUpRight className="size-5" />
            </span>
          </a>
        </Reveal>
        <Reveal delay={0.14}>
          <div className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-white/20"
              >
                <div className="flex items-center gap-3">
                  <span className="text-muted transition-colors group-hover:text-accent">{s.icon}</span>
                  <div>
                    <div className="text-sm font-medium">{s.label}</div>
                    <div className="max-w-[160px] truncate text-xs text-muted">{s.value}</div>
                  </div>
                </div>
                <ArrowUpRight className="size-4 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 text-xs text-muted">
        <span>
          © 2026 {profile.name}. Built with Next.js &amp; Tailwind.
        </span>
        <a href="#top" className="transition-colors hover:text-fg">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
