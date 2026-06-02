import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const internships = [
  { name: "Data Analytics Training", provider: "ITIDA & NTI", duration: "120 hrs" },
  { name: "Data Analysis Training", provider: "KenKo, ITIDA & Creativa", duration: "Completed" },
  { name: "Intro to Data Analysis", provider: "Tharaa", duration: "Excel, Power BI" },
  { name: "Freelancing Training", provider: "ITIDA Gigs / eYouth", duration: "Completed" },
];

export default function Internships() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const revealItems = section.querySelectorAll(".reveal-item");
    const cards = section.querySelectorAll(".intern-card");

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
        stagger: 0.12,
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
      id="internships"
      className="relative bg-main"
      style={{ zIndex: 5, padding: "120px 32px" }}
    >
      <div className="max-w-[1280px] mx-auto">
        <p className="reveal-item section-label mb-4">INTERNSHIPS &amp; TRAINING</p>
        <h2
          className="reveal-item font-heading mb-20"
          style={{ fontSize: "clamp(36px, 5vw, 64px)", color: "#fbf3f3" }}
        >
          The Forge
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {internships.map((intern) => (
            <div
              key={intern.name}
              className="intern-card"
              style={{
                background: "linear-gradient(135deg, rgba(244,166,199,0.08), rgba(232,196,217,0.04))",
                border: "1px solid rgba(244,166,199,0.12)",
                borderLeft: "3px solid #e8a598",
                borderRadius: 20,
                padding: 40,
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.borderColor = "rgba(244,166,199,0.25)";
                el.style.transform = "translateY(-4px)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.borderColor = "rgba(244,166,199,0.12)";
                el.style.borderLeft = "3px solid #e8a598";
                el.style.transform = "translateY(0)";
              }}
            >
              <h3
                className="font-body font-medium"
                style={{ fontSize: 18, color: "#fbf3f3" }}
              >
                {intern.name}
              </h3>
              <p
                className="font-body mt-2"
                style={{ fontSize: 14, color: "#e8a598" }}
              >
                {intern.provider}
              </p>
              <span
                className="inline-block mt-4 font-mono"
                style={{
                  background: "rgba(232,165,152,0.1)",
                  color: "#e8a598",
                  padding: "4px 12px",
                  borderRadius: 9999,
                  fontSize: 12,
                }}
              >
                {intern.duration}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
