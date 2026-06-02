import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GraduationCap } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const coursework = [
  "Database Systems",
  "Business Intelligence",
  "Information Systems Analysis",
  "Programming",
  "Data Analytics & AI for Business",
];

export default function Education() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const revealItems = section.querySelectorAll(".reveal-item");
    const card = section.querySelector(".edu-card");
    const timelineLine = section.querySelector(".timeline-line");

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
    )
      .fromTo(
        revealItems[1],
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
        "-=0.4"
      )
      .fromTo(
        card,
        { opacity: 0, y: 40, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 1, ease: "power3.out" },
        "-=0.3"
      );

    if (timelineLine) {
      gsap.fromTo(
        timelineLine,
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 70%",
            toggleActions: "play none none none",
          },
        }
      );
    }

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="education"
      className="relative bg-main"
      style={{ zIndex: 5, padding: "120px 32px" }}
    >
      <div className="max-w-[1280px] mx-auto text-center">
        <p className="reveal-item section-label mb-4">EDUCATION</p>
        <h2
          className="reveal-item font-heading mb-20"
          style={{ fontSize: "clamp(36px, 5vw, 64px)", color: "#fbf3f3" }}
        >
          Academic Journey
        </h2>

        {/* Timeline */}
        <div className="relative flex justify-center">
          {/* Vertical line */}
          <div
            className="timeline-line absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] origin-top"
            style={{ background: "rgba(251,243,243,0.08)" }}
          />

          {/* Node dot */}
          <div
            className="absolute left-1/2 -translate-x-1/2 top-8 w-3 h-3 rounded-full"
            style={{
              background: "#e8a598",
              boxShadow: "0 0 12px rgba(232,165,152,0.3)",
            }}
          />

          {/* Education Card */}
          <div
            className="edu-card relative text-left w-full"
            style={{
              background: "rgba(251,243,243,0.03)",
              border: "1px solid rgba(251,243,243,0.08)",
              borderRadius: 24,
              padding: 60,
              marginTop: 60,
              transition: "all 0.4s ease",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget;
              el.style.borderColor = "rgba(251,243,243,0.15)";
              el.style.boxShadow = "0 0 40px rgba(232,165,152,0.05)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget;
              el.style.borderColor = "rgba(251,243,243,0.08)";
              el.style.boxShadow = "none";
            }}
          >
            <div className="flex flex-col md:flex-row gap-8 items-start">
              {/* Icon */}
              <div
                className="flex-shrink-0 w-20 h-20 rounded-full flex items-center justify-center"
                style={{ background: "rgba(232,165,152,0.1)" }}
              >
                <GraduationCap size={48} color="#e8a598" />
              </div>

              {/* Content */}
              <div className="flex-1">
                <h3
                  className="font-heading"
                  style={{ fontSize: "clamp(24px, 3vw, 32px)", color: "#fbf3f3", lineHeight: 1.3 }}
                >
                  B.Sc. in Business Information Systems (BIS)
                </h3>
                <p
                  className="font-body mt-3"
                  style={{ fontSize: 18, color: "rgba(251,243,243,0.6)" }}
                >
                  Higher Institute of Engineering and Information Technology — Kafr El-Sheikh, Egypt
                </p>
                <p
                  className="font-mono mt-2"
                  style={{ fontSize: 14, color: "rgba(251,243,243,0.4)" }}
                >
                  Sep 2024 – Jun 2028 (Expected)
                </p>

                {/* Coursework tags */}
                <div className="flex flex-wrap gap-2 mt-6">
                  {coursework.map((course) => (
                    <span
                      key={course}
                      className="font-body font-medium"
                      style={{
                        background: "rgba(232,165,152,0.08)",
                        color: "#e8a598",
                        padding: "6px 16px",
                        borderRadius: 9999,
                        fontSize: 13,
                        border: "1px solid rgba(232,165,152,0.15)",
                      }}
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
