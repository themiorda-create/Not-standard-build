import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { Cursor } from "@/components/Cursor";
import { SmoothScroll } from "@/components/SmoothScroll";
import { SplitReveal, FadeIn, ClipReveal, Magnetic } from "@/components/Reveal";
import { ScheduleModal } from "@/components/ScheduleModal";

import heroImg from "@/assets/hero-mockup.jpg";
import work1 from "@/assets/work-1.jpg";
import work2 from "@/assets/work-2.jpg";
import work3 from "@/assets/work-3.jpg";
import aboutImg from "@/assets/about.jpg";

gsap.registerPlugin(ScrollTrigger);

/* ---------------- Schedule Context ---------------- */
const ScheduleCtx = {
  open: () => window.dispatchEvent(new CustomEvent("open-schedule")),
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "not-standard — AI Automation & Web Development Studio" },
      {
        name: "description",
        content:
          "An editorial studio designing calm, cinematic digital experiences. AI automation, agents and custom web development for ambitious teams.",
      },
      { property: "og:title", content: "not-standard — AI Automation & Web Development Studio" },
      {
        property: "og:description",
        content:
          "An editorial studio designing calm, cinematic digital experiences. AI automation, agents and custom web development for ambitious teams.",
      },
    ],
  }),
  component: Home,
});

/* ---------------- Nav ---------------- */
function Nav() {
  const [t, setT] = useState("");
  useEffect(() => {
    const upd = () => {
      const d = new Date();
      setT(
        d.toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Asia/Karachi",
        }) + " PKT"
      );
    };
    upd();
    const id = setInterval(upd, 15000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-40 mix-blend-difference">
      <div className="container-editorial flex items-center justify-between py-6 text-[color:var(--paper)]">
        <a href="#top" data-cursor="HOME" className="font-display text-lg tracking-tight">
          Not-Standard build
        </a>
        <nav className="hidden md:flex items-center gap-10 font-mono text-[11px] tracking-[0.18em] uppercase">
          <a href="#work" data-cursor="VIEW">Work</a>
          <a href="#services" data-cursor="EXPLORE">Services</a>
          <a href="#process" data-cursor="EXPLORE">Process</a>
          <a href="#contact" data-cursor="OPEN">Contact</a>
        </nav>
        <div className="hidden md:flex items-center gap-6">
          <span className="font-mono text-[11px] tracking-[0.18em] uppercase opacity-60 tick">{t}</span>
          <button
            onClick={() => ScheduleCtx.open()}
            data-cursor="BOOK"
            className="inline-flex font-mono text-[11px] tracking-[0.18em] uppercase items-center gap-2"
          >
            Book a call <span aria-hidden>↗</span>
          </button>
        </div>
      </div>
    </header>
  );
}

/* ---------------- Hero ---------------- */
function Hero() {
  const wrap = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLDivElement>(null);
  const blob1 = useRef<HTMLDivElement>(null);
  const blob2 = useRef<HTMLDivElement>(null);
  const heroTitle = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!wrap.current || !img.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        img.current,
        { scale: 0.82, y: 80, clipPath: "inset(10% 14% 10% 14% round 16px)" },
        {
          scale: 1,
          y: 0,
          clipPath: "inset(0% 0% 0% 0% round 4px)",
          ease: "none",
          scrollTrigger: {
            trigger: wrap.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.8,
          },
        }
      );

      // parallax blobs
      if (blob1.current)
        gsap.to(blob1.current, {
          yPercent: -40, xPercent: 15, ease: "none",
          scrollTrigger: { trigger: wrap.current, start: "top top", end: "bottom top", scrub: 1 },
        });
      if (blob2.current)
        gsap.to(blob2.current, {
          yPercent: -25, xPercent: -20, ease: "none",
          scrollTrigger: { trigger: wrap.current, start: "top top", end: "bottom top", scrub: 1.4 },
        });

      // title subtle letter drift on scroll
      if (heroTitle.current)
        gsap.to(heroTitle.current, {
          yPercent: -12, ease: "none",
          scrollTrigger: { trigger: wrap.current, start: "top top", end: "bottom top", scrub: 1 },
        });
    }, wrap);
    return () => ctx.revert();
  }, []);

  return (
    <section id="top" ref={wrap} className="relative pt-40 pb-24 overflow-hidden">
      {/* Floating blobs */}
      <div ref={blob1} className="blob blob-ember float-slow" style={{ width: 520, height: 520, top: -80, right: -120 }} aria-hidden />
      <div ref={blob2} className="blob blob-signal float-slower" style={{ width: 420, height: 420, bottom: -140, left: -100, opacity: 0.35 }} aria-hidden />

      <div className="container-editorial relative">
        <div className="flex items-center gap-3 mb-14">
          <span className="h-px w-10 bg-[color:var(--ink)]" />
          <span className="eyebrow">Studio · Est. 2021 · Available Q3</span>
          <span className="ml-3 inline-flex items-center gap-2 eyebrow">
            <span className="relative inline-flex h-2 w-2">
              <span className="absolute inset-0 rounded-full bg-[color:var(--accent)] opacity-70 animate-ping" />
              <span className="relative rounded-full h-2 w-2 bg-[color:var(--accent)]" />
            </span>
            Taking two more projects
          </span>
        </div>

        <h1 ref={heroTitle} className="font-display text-[13vw] md:text-[9.5vw] leading-[0.9] tracking-[-0.035em] max-w-[16ch]">
          <SplitReveal as="span" className="block">
            We design the
          </SplitReveal>
          <SplitReveal as="span" className="block italic text-[color:var(--mute)]" delay={0.05}>
            quiet software
          </SplitReveal>
          <SplitReveal as="span" className="block" delay={0.1}>
            behind loud ideas.
          </SplitReveal>
        </h1>

        <div className="mt-16 grid grid-cols-12 gap-6">
          <FadeIn className="col-span-12 md:col-span-5 md:col-start-8 text-[15px] leading-relaxed text-[color:var(--mute)]" delay={0.2}>
            Not-standard is an independent studio building AI automation systems,
            autonomous agents, and custom web experiences for ambitious teams.
            We make software that feels considered — not clever.
          </FadeIn>
        </div>

        <div className="mt-14 flex items-center gap-8 flex-wrap">
          <Magnetic>
            <button
              onClick={() => ScheduleCtx.open()}
              data-cursor="BOOK"
              className="group inline-flex items-center gap-4 rounded-full border border-[color:var(--ink)] bg-[color:var(--ink)] text-[color:var(--paper)] px-7 py-4 text-[12px] font-mono tracking-[0.22em] uppercase transition-transform"
            >
              <span>Book a discovery call</span>
              <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
            </button>
          </Magnetic>
          <Magnetic strength={0.2}>
            <a
              href="#work"
              data-cursor="VIEW"
              className="group inline-flex items-center gap-3 rounded-full border border-[color:var(--ink)] px-7 py-4 text-[12px] font-mono tracking-[0.22em] uppercase"
            >
              <span>View selected work</span>
              <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
            </a>
          </Magnetic>
          <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[color:var(--mute)]">
            Scroll · 06 chapters
          </span>
        </div>
      </div>

      <div ref={img} className="mt-24 container-editorial relative">
        <div className="relative sheen overflow-hidden rounded-md border border-[color:var(--line)] bg-[color:var(--card)]" style={{ boxShadow: "var(--shadow-editorial)" }}>
          <img
            src={heroImg}
            alt="AI automation dashboard mockup"
            width={1600}
            height={1104}
            className="w-full h-auto"
          />
          {/* corner labels */}
          <div className="absolute top-4 left-4 font-mono text-[10px] tracking-[0.2em] uppercase text-[color:var(--paper)] bg-[color:var(--ink)]/80 px-3 py-1.5 rounded-full backdrop-blur">
            Live · Nova AI Console
          </div>
          <div className="absolute bottom-4 right-4 font-mono text-[10px] tracking-[0.2em] uppercase text-[color:var(--ink)] bg-[color:var(--paper)]/85 px-3 py-1.5 rounded-full backdrop-blur">
            2025 · Case 01
          </div>
        </div>

        {/* Stats strip */}
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-[color:var(--line)] pt-8">
          {[
            { k: "Projects shipped", v: "42" },
            { k: "Avg. delivery", v: "11w" },
            { k: "Automation uptime", v: "99.4%" },
            { k: "Return clients", v: "76%" },
          ].map((s, i) => (
            <FadeIn key={s.k} delay={i * 0.05}>
              <div className="eyebrow mb-2">{s.k}</div>
              <div className="font-display text-3xl md:text-4xl tick">{s.v}</div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}


/* ---------------- Marquee ---------------- */
function Marquee() {
  const items = [
    "AI Automation",
    "Autonomous Agents",
    "Workflow Design",
    "Custom Web Development",
    "API Integrations",
    "Landing Craft",
    "Automation Consulting",
  ];
  const row = [...items, ...items];
  return (
    <section className="border-y border-[color:var(--line)] py-6 overflow-hidden bg-[color:var(--card)]">
      <div className="marquee font-display text-4xl md:text-6xl">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-16">
            <span>{t}</span>
            <span aria-hidden className="text-[color:var(--accent)]">✦</span>
          </span>
        ))}
      </div>
      <div className="marquee marquee-reverse font-display italic text-2xl md:text-4xl text-[color:var(--mute)] mt-4 opacity-70">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-14">
            <span>— {t}</span>
          </span>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Selected Work ---------------- */
type Project = {
  no: string;
  year: string;
  title: string;
  desc: string;
  services: string[];
  stack: string[];
  outcome: string;
  img: string;
  reverse?: boolean;
};
const projects: Project[] = [
  {
    no: "01",
    year: "2025",
    title: "Content Operations for Nova AI",
    desc: "A newsroom-grade content pipeline where a team of specialised agents drafts, edits, optimises and publishes — supervised by two humans.",
    services: ["AI Agents", "Workflow Automation", "Dashboard"],
    stack: ["Next.js", "OpenAI", "Temporal", "Postgres"],
    outcome: "9,800 tasks / month · 98.6% success",
    img: heroImg,
  },
  {
    no: "02",
    year: "2024",
    title: "Navio · Finance operations, simplified",
    desc: "A quiet, editorial marketing site and product surface for a fintech that closes the month in a click.",
    services: ["Landing Pages", "Web Development", "Motion"],
    stack: ["TanStack Start", "GSAP", "Vercel"],
    outcome: "+42% qualified demos in first quarter",
    img: work1,
    reverse: true,
  },
  {
    no: "03",
    year: "2024",
    title: "Field notes · API mesh for Merit",
    desc: "An integration layer that lets a 12-person team behave like 50 — routing customer signals across CRM, billing and support automatically.",
    services: ["API Integrations", "Automation Consulting"],
    stack: ["Node", "Supabase", "n8n"],
    outcome: "72 hrs/week reclaimed from manual ops",
    img: work2,
  },
  {
    no: "04",
    year: "2023",
    title: "Studio Kōan · Practice management",
    desc: "A calm interior for a busy architecture practice. Custom project system, invoicing agents, and a client portal that feels like paper.",
    services: ["Custom Web Development", "AI Automation"],
    stack: ["React", "tRPC", "Cloudflare"],
    outcome: "3.5× faster monthly billing cycle",
    img: work3,
    reverse: true,
  },
];

function Work() {
  return (
    <section id="work" className="py-32 md:py-48">
      <div className="container-editorial">
        <div className="grid grid-cols-12 gap-6 items-end mb-24">
          <div className="col-span-12 md:col-span-6">
            <span className="eyebrow">Chapter 01 · Selected Work</span>
            <SplitReveal
              as="h2"
              className="font-display text-[10vw] md:text-[6.5vw] leading-[0.95] mt-6"
            >
              A small library <span className="italic text-[color:var(--mute)]">of quiet things.</span>
            </SplitReveal>
          </div>
          <FadeIn className="col-span-12 md:col-span-4 md:col-start-9 text-[15px] leading-relaxed text-[color:var(--mute)]">
            Four projects, chosen for the tension between craft and consequence.
            Each one shipped, still running, still measured.
          </FadeIn>
        </div>

        <div className="space-y-40">
          {projects.map((p) => (
            <ProjectRow key={p.no} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectRow({ p }: { p: Project }) {
  const wrap = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  useEffect(() => {
    if (!wrap.current || !imgRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgRef.current,
        { yPercent: -8, scale: 1.12 },
        {
          yPercent: 8, scale: 1.12, ease: "none",
          scrollTrigger: { trigger: wrap.current, start: "top bottom", end: "bottom top", scrub: true },
        }
      );
    }, wrap);
    return () => ctx.revert();
  }, []);
  return (
    <article ref={wrap} className="grid grid-cols-12 gap-6 md:gap-10 items-center">
      <div className={`col-span-12 md:col-span-7 ${p.reverse ? "md:order-2" : ""}`}>
        <ClipReveal className="relative overflow-hidden rounded-md border border-[color:var(--line)] bg-[color:var(--card)] sheen group" >
          <img
            ref={imgRef}
            src={p.img}
            alt={p.title}
            loading="lazy"
            width={1600}
            height={1104}
            className="w-full h-auto transition-transform duration-700 group-hover:scale-[1.16]"
            data-cursor="OPEN"
          />
        </ClipReveal>
      </div>
      <div className={`col-span-12 md:col-span-4 ${p.reverse ? "md:order-1 md:col-start-2" : "md:col-start-9"}`}>
        <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.2em] uppercase text-[color:var(--mute)] mb-6">
          <span>{p.no} — Case</span>
          <span>{p.year}</span>
        </div>
        <SplitReveal as="h3" className="font-display text-3xl md:text-4xl leading-tight">
          {p.title}
        </SplitReveal>
        <FadeIn className="mt-5 text-[15px] leading-relaxed text-[color:var(--mute)]">
          {p.desc}
        </FadeIn>
        <div className="mt-8 grid grid-cols-2 gap-6 text-[13px]">
          <div>
            <div className="eyebrow mb-2">Services</div>
            <ul className="space-y-1">
              {p.services.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </div>
          <div>
            <div className="eyebrow mb-2">Stack</div>
            <ul className="space-y-1">
              {p.stack.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-[color:var(--line)]">
          <div className="eyebrow mb-2">Outcome</div>
          <p className="font-display text-2xl leading-snug">{p.outcome}</p>
        </div>
      </div>
    </article>
  );
}

/* ---------------- About ---------------- */
function About() {
  return (
    <section id="about" className="py-32 md:py-48 border-t border-[color:var(--line)]">
      <div className="container-editorial grid grid-cols-12 gap-6 md:gap-10">
        <div className="col-span-12 md:col-span-7">
          <span className="eyebrow">Chapter 02 · About</span>
          <SplitReveal
            as="h2"
            className="font-display text-[10vw] md:text-[6vw] leading-[0.95] mt-6 max-w-[14ch]"
          >
            A studio built <span className="italic text-[color:var(--mute)]">around attention.</span>
          </SplitReveal>
          <FadeIn className="mt-10 max-w-[52ch] text-[16px] leading-relaxed text-[color:var(--mute)]">
            We are six practitioners designers, engineers, and automation
            strategists working from Lisbon and Kyoto. We take on a small
            number of engagements each year so that our best hours belong to
            your project, not our pipeline.
          </FadeIn>
          <FadeIn className="mt-6 max-w-[52ch] text-[16px] leading-relaxed text-[color:var(--mute)]" delay={0.1}>
            The work sits between two disciplines: the patience of editorial
            design and the leverage of modern AI. We think both make software
            more human.
          </FadeIn>
        </div>
        <div className="col-span-12 md:col-span-4 md:col-start-9">
          <ClipReveal className="overflow-hidden rounded-md border border-[color:var(--line)]">
            <img src={aboutImg} alt="Studio interior" loading="lazy" className="w-full h-auto" />
          </ClipReveal>
          <div className="mt-6 grid grid-cols-2 gap-4 font-mono text-[11px] tracking-[0.18em] uppercase">
            <div>
              <div className="text-[color:var(--mute)]">Founded</div>
              <div className="mt-1">MMXXI</div>
            </div>
            <div>
              <div className="text-[color:var(--mute)]">Engagements / yr</div>
              <div className="mt-1">08 — 12</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Services ---------------- */
const services = [
  { n: "01", t: "AI Automation", d: "End-to-end automation systems that observe, decide and act — designed like an operating system, not a spreadsheet." },
  { n: "02", t: "AI Agents", d: "Purpose-built agents with narrow roles, transparent memory, and human-in-the-loop escalation you can actually trust." },
  { n: "03", t: "Workflow Automation", d: "Orchestration across the tools you already use. Fewer moving parts, more predictable outcomes." },
  { n: "04", t: "Custom Web Development", d: "Production-grade applications and interfaces, built for teams that care how software feels at 100k users." },
  { n: "05", t: "Landing Pages", d: "Editorial marketing surfaces that carry a brand — motion-first, performance-obsessed, quietly persuasive." },
  { n: "06", t: "API Integrations", d: "The connective tissue. Well-typed, observable, and boring in the best sense." },
  { n: "07", t: "Automation Consulting", d: "A two-week engagement to map what should be automated, what shouldn't, and where AI actually earns its keep." },
];

function Services() {
  return (
    <section id="services" className="py-32 md:py-48 border-t border-[color:var(--line)]">
      <div className="container-editorial">
        <div className="grid grid-cols-12 gap-6 mb-20">
          <div className="col-span-12 md:col-span-6">
            <span className="eyebrow">Chapter 03 · Services</span>
            <SplitReveal as="h2" className="font-display text-[10vw] md:text-[6.5vw] leading-[0.95] mt-6">
              Seven things <span className="italic text-[color:var(--mute)]">we do well.</span>
            </SplitReveal>
          </div>
        </div>

        <ul className="border-t border-[color:var(--line)]">
          {services.map((s) => (
            <li
              key={s.n}
              className="group grid grid-cols-12 gap-6 items-baseline py-10 border-b border-[color:var(--line)] transition-colors hover:bg-[color:var(--card)]"
              data-cursor="EXPLORE"
            >
              <div className="col-span-2 md:col-span-1 font-mono text-[11px] tracking-[0.2em] uppercase text-[color:var(--mute)]">
                {s.n}
              </div>
              <div className="col-span-10 md:col-span-5">
                <h3 className="font-display text-3xl md:text-5xl leading-tight transition-transform duration-500 group-hover:-translate-x-0 group-hover:translate-y-0">
                  {s.t}
                </h3>
              </div>
              <div className="col-span-12 md:col-span-5 md:col-start-8 text-[15px] leading-relaxed text-[color:var(--mute)]">
                {s.d}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------- Process ---------------- */
const process = [
  { n: "I", t: "Discover", d: "Two weeks of listening. We map the terrain, the goals, and the constraints — then agree on what would count as success." },
  { n: "II", t: "Design", d: "Interfaces, flows and system diagrams. Everything is prototyped in the browser before a single production line is written." },
  { n: "III", t: "Develop", d: "Small, senior team. Weekly releases. Code review by humans who will maintain it." },
  { n: "IV", t: "Automate", d: "We add the AI layer only where it earns its cost — with observable prompts, evals, and rollback." },
  { n: "V", t: "Launch", d: "A calm, coordinated release. Docs, dashboards, and a runbook your team can hold." },
  { n: "VI", t: "Optimise", d: "Ninety days of measurement and iteration. We leave when the system is quieter than we found it." },
];

function Process() {
  return (
    <section id="process" className="py-32 md:py-48 border-t border-[color:var(--line)]">
      <div className="container-editorial">
        <div className="grid grid-cols-12 gap-6 mb-20 items-end">
          <div className="col-span-12 md:col-span-6">
            <span className="eyebrow">Chapter 04 · Process</span>
            <SplitReveal as="h2" className="font-display text-[10vw] md:text-[6.5vw] leading-[0.95] mt-6">
              Six movements, <span className="italic text-[color:var(--mute)]">one tempo.</span>
            </SplitReveal>
          </div>
          <FadeIn className="col-span-12 md:col-span-4 md:col-start-9 text-[15px] leading-relaxed text-[color:var(--mute)]">
            An engagement lasts 10 – 14 weeks. Discovery is fixed price;
            everything after is a small, embedded team.
          </FadeIn>
        </div>

        <ol className="relative">
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-[color:var(--line)]" aria-hidden />
          {process.map((s, i) => (
            <li key={s.n} className="relative grid grid-cols-12 gap-6 py-14">
              <div className="col-span-12 md:col-span-5 md:text-right md:pr-16 order-2 md:order-1">
                {i % 2 === 0 ? (
                  <>
                    <div className="eyebrow">Step {s.n}</div>
                    <h3 className="font-display text-4xl md:text-6xl mt-3">{s.t}</h3>
                  </>
                ) : (
                  <FadeIn className="text-[15px] leading-relaxed text-[color:var(--mute)] md:pl-0">
                    {s.d}
                  </FadeIn>
                )}
              </div>
              <div className="col-span-12 md:col-span-2 order-1 md:order-2 flex md:justify-center">
                <span className="relative z-10 h-3 w-3 rounded-full bg-[color:var(--paper)] border border-[color:var(--ink)] mt-2 md:mt-4" />
              </div>
              <div className="col-span-12 md:col-span-5 md:pl-16 order-3">
                {i % 2 === 0 ? (
                  <FadeIn className="text-[15px] leading-relaxed text-[color:var(--mute)]">
                    {s.d}
                  </FadeIn>
                ) : (
                  <>
                    <div className="eyebrow">Step {s.n}</div>
                    <h3 className="font-display text-4xl md:text-6xl mt-3">{s.t}</h3>
                  </>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------- Testimonial ---------------- */
const quotes = [
  {
    q: "They arrived quietly, mapped a year of chaos in two weeks, and left us with a machine we understand. That is rarer than it should be.",
    who: "Iris Nakamura",
    role: "COO, Nova AI",
  },
  {
    q: "The site reads like a magazine and performs like a product. Our team keeps opening it just to look.",
    who: "Marc Delaunay",
    role: "Founder, Navio",
  },
  {
    q: "A small studio that behaves like a partner. We have doubled our throughput and halved the noise.",
    who: "Priya Shah",
    role: "Head of Ops, Merit",
  },
];

function Testimonials() {
  const wrap = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!wrap.current || !trackRef.current) return;
    const track = trackRef.current;
    const ctx = gsap.context(() => {
      const total = quotes.length;
      const distance = () => track.scrollWidth - window.innerWidth;
      const st = ScrollTrigger.create({
        trigger: wrap.current!,
        start: "top top",
        end: () => `+=${(total - 1) * window.innerHeight}`,
        pin: true,
        scrub: 0.8,
        animation: gsap.to(track, { x: () => -distance(), ease: "none" }),
        invalidateOnRefresh: true,
      });
      return () => st.kill();
    }, wrap);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={wrap}
      className="relative overflow-hidden bg-[color:var(--ink)] text-[color:var(--paper)]"
    >
      <div className="h-screen flex items-center">
        <div ref={trackRef} className="flex will-change-transform">
          {quotes.map((q, i) => (
            <div key={i} className="w-screen shrink-0 px-6 md:px-24 flex items-center">
              <div className="max-w-5xl">
                <span className="eyebrow" style={{ color: "rgba(247,246,242,0.6)" }}>
                  Testimonial · 0{i + 1} / 0{quotes.length}
                </span>
                <p className="font-display text-4xl md:text-7xl leading-[1.05] mt-8">
                  <span className="text-[color:var(--accent)]">“</span>
                  {q.q}
                  <span className="text-[color:var(--accent)]">”</span>
                </p>
                <div className="mt-10 flex items-center gap-4 font-mono text-[11px] tracking-[0.18em] uppercase">
                  <span>{q.who}</span>
                  <span className="opacity-40">/</span>
                  <span className="opacity-70">{q.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Experience ---------------- */
const timeline = [
  { y: "2025", t: "Awwwards Site of the Day — Nova AI Console" },
  { y: "2024", t: "Opened second studio, Kyoto" },
  { y: "2024", t: "Launched Aster Agents internal orchestration OS" },
  { y: "2023", t: "Featured, The Brand Identity — Studio Practices" },
  { y: "2022", t: "First AI engagement — Merit API mesh" },
  { y: "2021", t: "Not-Standard founded, PK" },
];

function Experience() {
  return (
    <section className="py-32 md:py-48 border-t border-[color:var(--line)]">
      <div className="container-editorial grid grid-cols-12 gap-6">
        <div className="col-span-12 md:col-span-4">
          <span className="eyebrow">Chapter 05 · Experience</span>
          <SplitReveal as="h2" className="font-display text-6xl md:text-7xl leading-[0.95] mt-6">
            Five years, <span className="italic text-[color:var(--mute)]">measured.</span>
          </SplitReveal>
        </div>
        <ul className="col-span-12 md:col-span-7 md:col-start-6 border-t border-[color:var(--line)]">
          {timeline.map((t) => (
            <li
              key={t.y + t.t}
              className="grid grid-cols-12 gap-6 items-baseline py-8 border-b border-[color:var(--line)]"
            >
              <span className="col-span-2 font-mono text-[11px] tracking-[0.2em] text-[color:var(--mute)]">
                {t.y}
              </span>
              <span className="col-span-10 font-display text-xl md:text-2xl leading-snug">
                {t.t}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------- Contact ---------------- */
function Contact() {
  return (
    <section id="contact" className="py-32 md:py-56 border-t border-[color:var(--line)]">
      <div className="container-editorial">
        <span className="eyebrow">Chapter 06 · Contact</span>
        <SplitReveal
          as="h2"
          className="font-display text-[12vw] md:text-[9vw] leading-[0.92] mt-10 max-w-[14ch]"
        >
          Let's make something <span className="italic text-[color:var(--mute)]">worth keeping.</span>
        </SplitReveal>

        <div className="mt-20 grid grid-cols-12 gap-6">
          <div className="col-span-12 md:col-span-6">
            <div className="eyebrow mb-3">Write</div>
            <a
              href="mailto:notstandardbuild@gmail.com"
              data-cursor="OPEN"
              className="font-display text-3xl md:text-5xl leading-tight underline-offset-[6px] hover:underline decoration-[1px]"
            >
              notstandardbuild@<br />gmail.com
            </a>
            <div className="eyebrow mt-14 mb-3">Elsewhere</div>
            <ul className="space-y-2 text-[15px]">
              <li><a data-cursor="OPEN" href="#" className="hover:text-[color:var(--accent)]">Read Journal ↗</a></li>
              <li><a data-cursor="OPEN" href="#" className="hover:text-[color:var(--accent)]">Are.na ↗</a></li>
              <li><a data-cursor="OPEN" href="#" className="hover:text-[color:var(--accent)]">Read.cv ↗</a></li>
              <li><a data-cursor="OPEN" href="#" className="hover:text-[color:var(--accent)]">LinkedIn ↗</a></li>
            </ul>
          </div>
          <div className="col-span-12 md:col-span-5 md:col-start-8 flex flex-col justify-between">
            <p className="text-[16px] leading-relaxed text-[color:var(--mute)] max-w-[42ch]">
              We take on a small number of new engagements each quarter. The
              best way in is a 30-minute discovery call — no deck, no pitch,
              just a conversation about what you're trying to do.
            </p>
            <div className="mt-12">
              <Magnetic>
                <button
                  onClick={() => ScheduleCtx.open()}
                  data-cursor="BOOK"
                  className="inline-flex items-center gap-4 rounded-full bg-[color:var(--ink)] text-[color:var(--paper)] px-8 py-5 text-[12px] font-mono tracking-[0.22em] uppercase"
                >
                  Book a discovery call <span aria-hidden>→</span>
                </button>
              </Magnetic>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Footer ---------------- */
function Footer() {
  return (
    <footer className="border-t border-[color:var(--line)] py-12">
      <div className="container-editorial flex flex-wrap gap-6 items-center justify-between font-mono text-[11px] tracking-[0.18em] uppercase text-[color:var(--mute)]">
        <div className="flex items-center gap-3 text-[color:var(--ink)]">
          <span className="font-display normal-case tracking-tight text-base">Not-Standard</span>
        </div>
        <nav className="flex flex-wrap gap-6">
          <a data-cursor="VIEW" href="#work">Work</a>
          <a data-cursor="EXPLORE" href="#services">Services</a>
          <a data-cursor="EXPLORE" href="#process">Process</a>
          <a data-cursor="OPEN" href="#contact">Contact</a>
        </nav>
        <span>© {new Date().getFullYear()} — PAKISTAN,HND</span>
      </div>
    </footer>
  );
}

/* ---------------- Page ---------------- */
function Home() {
  const [schedOpen, setSchedOpen] = useState(false);
  useEffect(() => {
    const onOpen = () => setSchedOpen(true);
    window.addEventListener("open-schedule", onOpen);
    return () => window.removeEventListener("open-schedule", onOpen);
  }, []);
  return (
    <div className="relative grain">
      <SmoothScroll />
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Work />
        <About />
        <Services />
        <Process />
        <Testimonials />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <ScheduleModal open={schedOpen} onClose={() => setSchedOpen(false)} />
    </div>
  );
}
