import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type CoverKind = "line" | "bars" | "donut" | "funnel" | "table" | "gauge";

type DashProject = {
  name: string;
  category: string;
  description: string;
  tech: string[];
  image?: string;
  cover: CoverKind;
  link?: string;
};

const INK = "#fbf3f3";
const DIM = "rgba(251,243,243,0.4)";
const HAIR = "rgba(251,243,243,0.14)";
const PINK = "#e8a598";
const GOLD = "#d4a574";

function Cover({ kind }: { kind: CoverKind }) {
  return (
    <svg
      viewBox="0 0 400 240"
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      style={{ display: "block" }}
    >
      <rect width="400" height="240" fill="#0b0c10" />
      <rect x="0" y="0" width="400" height="30" fill="#101218" />
      <circle cx="16" cy="15" r="3" fill={PINK} opacity="0.8" />
      <circle cx="27" cy="15" r="3" fill={GOLD} opacity="0.6" />
      <circle cx="38" cy="15" r="3" fill={DIM} />
      <rect x="330" y="11" width="54" height="8" rx="4" fill={HAIR} />

      {kind === "line" ? (
        <>
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x={16 + i * 124} y={44} width="112" height="42" rx="8" fill="#15171d" stroke={HAIR} />
              <rect x={26 + i * 124} y={54} width="34" height="5" rx="2.5" fill={DIM} />
              <rect x={26 + i * 124} y={65} width="58" height="11" rx="3" fill={INK} opacity="0.85" />
            </g>
          ))}
          <rect x="16" y="98" width="368" height="126" rx="10" fill="#15171d" stroke={HAIR} />
          <path
            d="M32 196 L70 186 L108 190 L146 174 L184 178 L222 158 L260 164 L298 148 L336 140 L368 132"
            fill="none"
            stroke={PINK}
            strokeWidth="2.4"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <path
            d="M32 196 L70 186 L108 190 L146 174 L184 178 L222 158 L260 164 L298 148 L336 140 L368 132 L368 210 L32 210 Z"
            fill={PINK}
            opacity="0.12"
          />
          <path d="M32 202 L368 158" fill="none" stroke={GOLD} strokeWidth="1.4" strokeDasharray="4 4" opacity="0.8" />
        </>
      ) : null}

      {kind === "bars" ? (
        <>
          <rect x="16" y="44" width="368" height="180" rx="10" fill="#15171d" stroke={HAIR} />
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i}>
              <rect x="30" y={66 + i * 30} width="70" height="6" rx="3" fill={DIM} />
              <rect
                x="110"
                y={63 + i * 30}
                width={210 - i * 34}
                height="12"
                rx="4"
                fill={i === 0 ? PINK : i === 1 ? GOLD : "rgba(232,165,152,0.45)"}
              />
              <rect x="334" y={63 + i * 30} width="34" height="12" rx="3" fill={INK} opacity="0.6" />
            </g>
          ))}
        </>
      ) : null}

      {kind === "donut" ? (
        <>
          <rect x="16" y="44" width="368" height="180" rx="10" fill="#15171d" stroke={HAIR} />
          <circle cx="120" cy="134" r="52" fill="none" stroke="#22252d" strokeWidth="18" />
          <circle cx="120" cy="134" r="52" fill="none" stroke={PINK} strokeWidth="18" strokeDasharray="128 327" transform="rotate(-90 120 134)" />
          <circle cx="120" cy="134" r="52" fill="none" stroke={GOLD} strokeWidth="18" strokeDasharray="72 327" strokeDashoffset="-128" transform="rotate(-90 120 134)" />
          <circle cx="120" cy="134" r="52" fill="none" stroke="rgba(251,243,243,0.25)" strokeWidth="18" strokeDasharray="52 327" strokeDashoffset="-200" transform="rotate(-90 120 134)" />
          <rect x="196" y="70" width="60" height="6" rx="3" fill={DIM} />
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <circle cx="202" cy={98 + i * 26} r="4" fill={i === 0 ? PINK : i === 1 ? GOLD : "rgba(251,243,243,0.35)"} />
              <rect x="214" y={94 + i * 26} width={78 - i * 8} height="7" rx="3.5" fill={DIM} />
              <rect x="330" y={94 + i * 26} width="26" height="7" rx="3.5" fill={INK} opacity="0.55" />
            </g>
          ))}
        </>
      ) : null}

      {kind === "funnel" ? (
        <>
          <rect x="16" y="44" width="368" height="180" rx="10" fill="#15171d" stroke={HAIR} />
          {[0, 1, 2, 3, 4].map((i) => {
            const w = 300 - i * 52;
            return (
              <g key={i}>
                <rect
                  x={200 - w / 2}
                  y={62 + i * 30}
                  width={w}
                  height="20"
                  rx="5"
                  fill={i === 0 ? PINK : i === 1 ? GOLD : "rgba(232,165,152,0.35)"}
                  opacity={0.9 - i * 0.1}
                />
                <rect x="330" y={68 + i * 30} width="28" height="7" rx="3.5" fill={DIM} />
              </g>
            );
          })}
        </>
      ) : null}

      {kind === "table" ? (
        <>
          <rect x="16" y="44" width="368" height="180" rx="10" fill="#15171d" stroke={HAIR} />
          <rect x="30" y="58" width="90" height="6" rx="3" fill={DIM} />
          <rect x="250" y="58" width="40" height="6" rx="3" fill={DIM} />
          <rect x="320" y="58" width="50" height="6" rx="3" fill={DIM} />
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i}>
              <rect x="30" y={78 + i * 26} width={80 - i * 6} height="7" rx="3.5" fill="rgba(251,243,243,0.6)" />
              <rect x="150" y={78 + i * 26} width={60 + i * 12} height="7" rx="3.5" fill={i % 2 === 0 ? PINK : GOLD} opacity="0.8" />
              <rect x="250" y={78 + i * 26} width="34" height="7" rx="3.5" fill={INK} opacity="0.5" />
              <rect x="320" y={78 + i * 26} width="46" height="7" rx="3.5" fill={DIM} />
              <rect x="30" y={94 + i * 26} width="336" height="1" fill={HAIR} />
            </g>
          ))}
        </>
      ) : null}

      {kind === "gauge" ? (
        <>
          <rect x="16" y="44" width="368" height="180" rx="10" fill="#15171d" stroke={HAIR} />
          <path d="M90 180 A 80 80 0 0 1 250 180" fill="none" stroke="#22252d" strokeWidth="16" strokeLinecap="round" />
          <path d="M90 180 A 80 80 0 0 1 205 118" fill="none" stroke={PINK} strokeWidth="16" strokeLinecap="round" />
          <circle cx="170" cy="180" r="6" fill={INK} opacity="0.7" />
          <rect x="268" y="80" width="90" height="9" rx="4" fill={INK} opacity="0.75" />
          <rect x="268" y="98" width="66" height="7" rx="3.5" fill={DIM} />
          <rect x="268" y="130" width="90" height="7" rx="3.5" fill={GOLD} opacity="0.85" />
          <rect x="268" y="146" width="52" height="7" rx="3.5" fill={DIM} />
          <rect x="268" y="176" width="76" height="7" rx="3.5" fill={PINK} opacity="0.8" />
        </>
      ) : null}
    </svg>
  );
}

const dashboards: DashProject[] = [
  {
    name: "Retail chain dashboard",
    category: "Power BI",
    description:
      "Six stores and three years of POS transactions on one page a store manager opens every morning: revenue against monthly target, category mix, and a store filter that redraws every panel. Sample data, and the page says so.",
    tech: ["Power BI", "DAX", "Data modelling"],
    cover: "line",
    link: "https://files.instinct.com/nd8e18jrz1pr-data-portfolio-twenty-samples/p/1",
  },
  {
    name: "Board pack, one page",
    category: "Power BI",
    description:
      "The quarter the way a board reads it: volume, price, mix, cost and margin together, with the plan line and the change against the previous period on the same screen.",
    tech: ["Power BI", "DAX"],
    cover: "gauge",
    link: "https://files.instinct.com/nd8e18jrz1pr-data-portfolio-twenty-samples/p/2",
  },
  {
    name: "Cleaning an export, before and after",
    category: "Excel",
    description:
      "A raw order export against the delivered table: name casing, date formats, duplicates, blank keys and out-of-range values, with every fix traceable to the rule that made it.",
    tech: ["Excel", "Power Query"],
    cover: "table",
    link: "https://files.instinct.com/nd8e18jrz1pr-data-portfolio-twenty-samples/p/5",
  },
  {
    name: "Data-quality audit dashboard",
    category: "Data quality",
    description:
      "1,284 checks over 12 tables before every load: pass rate per table, the rule families behind it, and what fails when a feed breaks. Filters run per batch.",
    tech: ["SQL", "Python", "Data quality"],
    cover: "bars",
    link: "https://files.instinct.com/nd8e18jrz1pr-data-portfolio-twenty-samples/p/15",
  },
  {
    name: "ATS CV rewrite",
    category: "CV",
    description:
      "One career rewritten so a parser reads every section: keyword coverage against the advert, before and after, and three layouts re-parsed once the design was applied. Fictional candidate.",
    tech: ["ATS", "CV", "Keyword mapping"],
    cover: "donut",
    link: "https://files.instinct.com/nd8e18jrz1pr-data-portfolio-twenty-samples/p/9",
  },
  {
    name: "One-page landing build",
    category: "Landing page",
    description:
      "A single HTML file, four breakpoints and no libraries: desktop and phone side by side, plus the wireframe the structure was agreed on before any colour. Fictional product.",
    tech: ["HTML", "CSS", "Responsive"],
    cover: "funnel",
    link: "https://files.instinct.com/nd8e18jrz1pr-data-portfolio-twenty-samples/p/12",
  },
  {
    name: "EYE membership dashboard",
    category: "Real work",
    description:
      "Real work for EYE, a volunteer youth organisation: 306 members across four committees and 93.3% retention, reported as counts and committees only, with no member names.",
    tech: ["Power BI", "Data modelling"],
    cover: "donut",
    link: "https://files.instinct.com/nd8e18jrz1pr-data-portfolio-twenty-samples/p/18",
  },
  {
    name: "EYE recruitment funnel",
    category: "Real work",
    description:
      "512 applications down to 168 active volunteers at three months, stage by stage, with the drop-off that matters marked so recruitment can act on it. Counts only, no names.",
    tech: ["Power BI", "Funnel analysis"],
    cover: "funnel",
    link: "https://files.instinct.com/nd8e18jrz1pr-data-portfolio-twenty-samples/p/20",
  },
];



function DashCard({ project }: { project: DashProject }) {
  return (
    <div
      className="project-card group relative overflow-hidden"
      style={{
        borderRadius: 24,
        background: "linear-gradient(135deg, #f4a6c7, #e8c4d9)",
        minHeight: 400,
        transition: "all 0.4s ease",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget;
        el.style.transform = "translateY(-8px)";
        el.style.boxShadow = "0 20px 60px rgba(0,0,0,0.4)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget;
        el.style.transform = "translateY(0)";
        el.style.boxShadow = "none";
      }}
    >
      <div className="relative h-[55%] overflow-hidden">
        <div className="w-full h-full">
          <Cover kind={project.cover} />
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-8" style={{ background: "rgba(10,10,12,0.85)" }}>
        <h3 className="font-heading" style={{ fontSize: 24, color: "#fbf3f3" }}>
          {project.name}
        </h3>

        <span
          className="inline-block mt-2 font-body font-medium"
          style={{
            background: "rgba(232,165,152,0.15)",
            color: "#e8a598",
            padding: "4px 12px",
            borderRadius: 9999,
            fontSize: 12,
          }}
        >
          {project.category}
        </span>

        <p className="font-body mt-3" style={{ fontSize: 16, color: "rgba(251,243,243,0.6)" }}>
          {project.description}
        </p>

        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-4 font-body font-medium"
          style={{
            background: "rgba(251,243,243,0.1)",
            color: "#fbf3f3",
            padding: "8px 16px",
            borderRadius: 9999,
            fontSize: 13,
            textDecoration: "none",
          }}
        >
          Open the dashboard {"\u2192"}
        </a>

        <div className="flex flex-wrap gap-2 mt-4">
          {project.tech.map((t) => (
            <span
              key={t}
              className="font-mono"
              style={{
                border: "1px solid rgba(251,243,243,0.15)",
                color: "rgba(251,243,243,0.5)",
                padding: "4px 10px",
                borderRadius: 9999,
                fontSize: 12,
              }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function DashboardProjects() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const revealItems = section.querySelectorAll(".reveal-item");
    const cards = section.querySelectorAll(".project-card");

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top 80%",
        toggleActions: "play none none none",
      },
    });

    tl.fromTo(revealItems[0], { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" })
      .fromTo(revealItems[1], { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, "-=0.4")
      .fromTo(revealItems[2], { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, "-=0.4");

    gsap.fromTo(
      cards,
      { opacity: 0, y: 50, scale: 0.95 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        stagger: 0.15,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 70%",
          toggleActions: "play none none none",
        },
      }
    );

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="dashboards"
      className="relative bg-main"
      style={{ zIndex: 5, padding: "120px 32px" }}
    >
      <div className="max-w-[1280px] mx-auto">
        <p className="reveal-item section-label mb-4">DATA DASHBOARDS</p>
        <h2
          className="reveal-item font-heading mb-6"
          style={{ fontSize: "clamp(32px, 4.4vw, 56px)", color: "#fbf3f3" }}
        >
          Live dashboards
        </h2>
        <p
          className="reveal-item font-body mb-16 max-w-[760px]"
          style={{ fontSize: 17, lineHeight: 1.6, color: "rgba(251,243,243,0.6)" }}
        >
          Twenty pieces across six services, built as working pages rather than pictures of
          charts: each one opens with its own dataset behind it, and its filters recalculate
          the numbers on the page. The eight below are the strongest. The samples say so on
          their page; the two EYE pieces are real work, counts and committees only.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {dashboards.map((project) => (
            <DashCard key={project.name} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
