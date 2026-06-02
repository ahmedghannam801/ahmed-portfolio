import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    role: "Vice President of Human Resources",
    company: "EYE – Ministry of Youth & Sports",
    location: "Tanta, Egypt",
    date: "Jan 2025 – Present",
    bullets: [
      "Lead HR operations including recruitment, onboarding, and performance tracking for 200+ member organization",
      "Developed HR workflow templates improving process consistency across 5+ departments",
      "Coordinate youth initiatives and internal communications; managed 3 full recruitment cycles",
    ],
  },
  {
    role: "Supervisor – Community Services",
    company: "Care Service Company (Saint Catherine Hospital)",
    location: "Saint Catherine",
    date: "Jan 2021 – Jun 2025",
    bullets: [
      "Led cross-functional volunteer teams to plan and execute 15+ community workshops for 200+ participants",
      "Managed volunteer scheduling, performance tracking, and youth empowerment programs",
    ],
  },
  {
    role: "Sales Associate – Mobile Devices",
    company: "Mobile Phone Store",
    location: "Saint Catherine",
    date: "Previous Role",
    bullets: [
      "Increased monthly sales by 20% through consultative selling and targeted product recommendations",
      "Managed inventory coordination and built lasting relationships with 100+ regular clients",
    ],
  },
  {
    role: "Order Clerk",
    company: "Midan Al-Sham Restaurant",
    location: "Tanta",
    date: "Nov 2024 – Mar 2025",
    bullets: [
      "Operated POS system under high-volume conditions; reduced order processing time by 30% during peak hours",
    ],
  },
];

export default function Experience() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const revealItems = section.querySelectorAll(".reveal-item");
    const timelineLine = section.querySelector(".timeline-line");
    const cards = section.querySelectorAll(".exp-card");
    const nodes = section.querySelectorAll(".timeline-node");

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

    if (timelineLine) {
      gsap.fromTo(
        timelineLine,
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 1.5,
          ease: "power3.out",
          transformOrigin: "top center",
          scrollTrigger: {
            trigger: section,
            start: "top 70%",
            toggleActions: "play none none none",
          },
        }
      );
    }

    cards.forEach((card, i) => {
      const isLeft = i % 2 === 0;
      gsap.fromTo(
        card,
        { opacity: 0, x: isLeft ? -40 : 40 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    });

    nodes.forEach((node) => {
      gsap.fromTo(
        node,
        { scale: 0 },
        {
          scale: 1,
          duration: 0.5,
          ease: "back.out(2)",
          scrollTrigger: {
            trigger: node,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    });

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative bg-main"
      style={{ zIndex: 5, padding: "120px 32px" }}
    >
      <div className="max-w-[1280px] mx-auto">
        <p className="reveal-item section-label mb-4">EXPERIENCE</p>
        <h2
          className="reveal-item font-heading mb-20"
          style={{ fontSize: "clamp(36px, 5vw, 64px)", color: "#fbf3f3" }}
        >
          Career Path
        </h2>

        <div className="relative">
          {/* Central timeline line */}
          <div
            className="timeline-line hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] origin-top"
            style={{ background: "rgba(251,243,243,0.08)" }}
          />

          {/* Mobile timeline line */}
          <div
            className="md:hidden absolute left-4 top-0 bottom-0 w-[2px]"
            style={{ background: "rgba(251,243,243,0.08)" }}
          />

          <div className="space-y-16">
            {experiences.map((exp, i) => {
              const isLeft = i % 2 === 0;
              return (
                <div
                  key={exp.role}
                  className={`relative flex items-start ${isLeft ? "md:flex-row" : "md:flex-row-reverse"} flex-row`}
                >
                  {/* Timeline node */}
                  <div
                    className={`timeline-node absolute z-10 w-4 h-4 rounded-full ${isLeft ? "md:left-1/2 md:-translate-x-1/2" : "md:left-1/2 md:-translate-x-1/2"} left-4 -translate-x-1/2`}
                    style={{
                      background: "#e8a598",
                      boxShadow: "0 0 12px rgba(232,165,152,0.3)",
                      top: 24,
                    }}
                  />

                  {/* Connector line */}
                  <div
                    className={`hidden md:block absolute top-7 h-[1px] w-10 ${isLeft ? "left-1/2" : "right-1/2"}`}
                    style={{ background: "rgba(251,243,243,0.1)" }}
                  />

                  {/* Card */}
                  <div
                    className={`exp-card ml-12 md:ml-0 ${isLeft ? "md:mr-[calc(50%+40px)]" : "md:ml-[calc(50%+40px)]"} w-full md:max-w-[480px]`}
                    style={{
                      background: "rgba(251,243,243,0.03)",
                      border: "1px solid rgba(251,243,243,0.08)",
                      borderRadius: 20,
                      padding: 40,
                    }}
                  >
                    <h3
                      className="font-heading"
                      style={{ fontSize: 24, color: "#fbf3f3", lineHeight: 1.3 }}
                    >
                      {exp.role}
                    </h3>
                    <p
                      className="font-body font-medium mt-2"
                      style={{ fontSize: 16, color: "#e8a598" }}
                    >
                      {exp.company}
                    </p>
                    <p
                      className="font-mono mt-1"
                      style={{ fontSize: 13, color: "rgba(251,243,243,0.4)" }}
                    >
                      {exp.date} | {exp.location}
                    </p>

                    <ul className="mt-4 space-y-3">
                      {exp.bullets.map((bullet, j) => (
                        <li
                          key={j}
                          className="font-body flex items-start gap-3"
                          style={{ fontSize: 16, color: "rgba(251,243,243,0.6)", lineHeight: 1.7 }}
                        >
                          <span
                            className="flex-shrink-0 w-2 h-2 rounded-full mt-2"
                            style={{ background: "#e8a598" }}
                          />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
