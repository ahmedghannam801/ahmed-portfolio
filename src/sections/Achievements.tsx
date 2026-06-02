import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const achievements = [
  { metric: "20%", description: "Increased monthly sales through consultative selling techniques" },
  { metric: "30%", description: "Reduced order processing time using POS system optimization" },
  { metric: "15+", description: "Youth workshops led for 200+ participants" },
  { metric: "15%", description: "Exceeded quarterly retail sales targets consistently" },
];

export default function Achievements() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const revealItems = section.querySelectorAll(".reveal-item");
    const cards = section.querySelectorAll(".achievement-card");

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
      { opacity: 0, scale: 0.9 },
      {
        opacity: 1,
        scale: 1,
        stagger: 0.15,
        duration: 0.8,
        ease: "back.out(1.2)",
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
      id="achievements"
      className="relative bg-main"
      style={{ zIndex: 5, padding: "120px 32px" }}
    >
      <div className="max-w-[1280px] mx-auto">
        <p className="reveal-item section-label mb-4">ACHIEVEMENTS</p>
        <h2
          className="reveal-item font-heading mb-20"
          style={{ fontSize: "clamp(36px, 5vw, 64px)", color: "#fbf3f3" }}
        >
          Highlights
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((ach) => (
            <div
              key={ach.metric}
              className="achievement-card text-center"
              style={{
                background: "linear-gradient(135deg, rgba(255,179,71,0.08), rgba(232,165,152,0.04))",
                border: "1px solid rgba(255,179,71,0.1)",
                borderRadius: 20,
                padding: 40,
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.borderColor = "rgba(255,179,71,0.2)";
                el.style.transform = "translateY(-4px)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.borderColor = "rgba(255,179,71,0.1)";
                el.style.transform = "translateY(0)";
              }}
            >
              <span
                className="font-heading block"
                style={{ fontSize: 56, color: "#ffb347", lineHeight: 1.1 }}
              >
                {ach.metric}
              </span>
              <p
                className="font-body mt-4"
                style={{ fontSize: 16, color: "rgba(251,243,243,0.6)" }}
              >
                {ach.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
