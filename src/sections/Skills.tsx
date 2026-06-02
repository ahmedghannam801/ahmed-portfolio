import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  BarChart3,
  Table,
  Database,
  Code,
  FileCode,
  Briefcase,
  Users,
  Megaphone,
  TrendingUp,
  Brain,
  Shield,
  Globe,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const skills = [
  { icon: BarChart3, name: "Power BI", desc: "DAX, Data Modeling, Power Query, KPI Dashboards" },
  { icon: Table, name: "Excel", desc: "Pivot Tables, VLOOKUP, Advanced Formulas, Dashboards" },
  { icon: Database, name: "SQL", desc: "Querying, Filtering, Joins, Data Manipulation" },
  { icon: Code, name: "Python", desc: "Pandas, NumPy, Data Analysis basics" },
  { icon: FileCode, name: "HTML & CSS", desc: "Responsive web development fundamentals" },
  { icon: Briefcase, name: "Microsoft Office", desc: "Word, Excel, PowerPoint proficiency" },
  { icon: Users, name: "HR Operations", desc: "Recruitment support, Performance follow-up" },
  { icon: Megaphone, name: "Digital Marketing", desc: "Marketing fundamentals & CX strategy" },
  { icon: TrendingUp, name: "Data Analytics", desc: "120+ hours of specialized training" },
  { icon: Brain, name: "AI & Machine Learning", desc: "AI applications & sustainability" },
  { icon: Shield, name: "Cybersecurity", desc: "Security awareness & best practices" },
  { icon: Globe, name: "Languages", desc: "Arabic (Native) & English (Professional)" },
];

export default function Skills() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const revealItems = section.querySelectorAll(".reveal-item");
    const cards = section.querySelectorAll(".skill-card");

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top 80%",
        toggleActions: "play none none none",
      },
    });

    tl.fromTo(
      revealItems[0],
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
    ).fromTo(
      revealItems[1],
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
      "-=0.4"
    );

    gsap.fromTo(
      cards,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.08,
        duration: 0.8,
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
      id="skills"
      className="relative bg-main"
      style={{ zIndex: 5, padding: "120px 32px" }}
    >
      <div className="max-w-[1280px] mx-auto">
        <p className="reveal-item section-label mb-4">SKILLS</p>
        <h2
          className="reveal-item font-heading mb-20"
          style={{ fontSize: "clamp(36px, 5vw, 64px)", color: "#fbf3f3" }}
        >
          The Toolkit
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill) => {
            const Icon = skill.icon;
            return (
              <div
                key={skill.name}
                className="skill-card golden-shimmer group"
                style={{
                  padding: 32,
                  borderRadius: 16,
                  border: "1px solid rgba(251,243,243,0.06)",
                  background: "rgba(251,243,243,0.02)",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget;
                  el.style.borderColor = "rgba(251,243,243,0.12)";
                  el.style.transform = "translateY(-4px)";
                  const iconCircle = el.querySelector(".icon-circle") as HTMLElement;
                  if (iconCircle) {
                    iconCircle.style.boxShadow = "0 0 20px rgba(232,165,152,0.2)";
                  }
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget;
                  el.style.borderColor = "rgba(251,243,243,0.06)";
                  el.style.transform = "translateY(0)";
                  const iconCircle = el.querySelector(".icon-circle") as HTMLElement;
                  if (iconCircle) {
                    iconCircle.style.boxShadow = "none";
                  }
                }}
              >
                <div
                  className="icon-circle w-16 h-16 rounded-full flex items-center justify-center mx-auto transition-shadow duration-300"
                  style={{
                    background: "rgba(232,165,152,0.08)",
                    border: "1px solid rgba(232,165,152,0.15)",
                  }}
                >
                  <Icon size={32} color="#e8a598" />
                </div>
                <h3
                  className="font-body font-medium text-center mt-4"
                  style={{ fontSize: 16, color: "#fbf3f3" }}
                >
                  {skill.name}
                </h3>
                <p
                  className="font-body text-center mt-2"
                  style={{ fontSize: 14, color: "rgba(251,243,243,0.5)" }}
                >
                  {skill.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
