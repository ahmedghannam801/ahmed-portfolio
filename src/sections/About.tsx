import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const bioText =
  "I'm Ahmed Ebrahim Sobhy, a passionate Data Analytics & AI enthusiast currently pursuing my B.Sc. in Business Information Systems. With hands-on experience across 6+ internships in data analysis, HR operations, and business intelligence, I bridge the gap between raw data and actionable insights. I specialize in Power BI, Python, SQL, and Excel — turning complex datasets into compelling stories that drive decisions. When I'm not analyzing data, you'll find me exploring AI applications, volunteering in community initiatives, or pushing the boundaries of what's possible with technology.";

const stats = [
  { value: "6+", numeric: 6, suffix: "+", label: "Internships & Training Programs" },
  { value: "3", numeric: 3, suffix: "", label: "Major Projects Completed" },
  { value: "15+", numeric: 15, suffix: "+", label: "Community Workshops Led" },
  { value: "200+", numeric: 200, suffix: "+", label: "Volunteers & Participants Managed" },
];

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const bioRef = useRef<HTMLParagraphElement>(null);
  const [displayedBio, setDisplayedBio] = useState("");
  const [hasTyped, setHasTyped] = useState(false);
  const statRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const revealItems = section.querySelectorAll(".reveal-item");

    // Section entrance
    const entranceTl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top 80%",
        toggleActions: "play none none none",
      },
    });

    entranceTl.fromTo(
      revealItems[0],
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
    );

    if (revealItems[1]) {
      entranceTl.fromTo(
        revealItems[1],
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
        "-=0.45"
      );
    }

    // Typewriter trigger
    const typewriterTrigger = ScrollTrigger.create({
      trigger: section,
      start: "top 60%",
      onEnter: () => {
        if (hasTyped) return;
        setHasTyped(true);
        let idx = 0;
        const interval = setInterval(() => {
          setDisplayedBio(bioText.slice(0, idx + 1));
          idx++;
          if (idx >= bioText.length) clearInterval(interval);
        }, 30);
      },
      once: true,
    });

    // Stats animation
    const statTrigger = ScrollTrigger.create({
      trigger: section,
      start: "top 60%",
      onEnter: () => {
        stats.forEach((stat, i) => {
          const el = statRefs.current[i];
          if (!el) return;
          const obj = { val: 0 };
          gsap.to(obj, {
            val: stat.numeric,
            duration: 2,
            ease: "power2.out",
            delay: i * 0.1,
            onUpdate: () => {
              if (stat.suffix === "+") {
                el.textContent = Math.round(obj.val) + "+";
              } else {
                el.textContent = Math.round(obj.val).toString();
              }
            },
          });
        });
      },
      once: true,
    });

    return () => {
      entranceTl.kill();
      typewriterTrigger.kill();
      statTrigger.kill();
    };
  }, [hasTyped]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative bg-main"
      style={{ zIndex: 5, padding: "120px 32px" }}
    >
      <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row gap-16">
        {/* Left Column */}
        <div className="flex-[60]">
          <p className="reveal-item section-label mb-4">ABOUT ME</p>
          <h2
            className="reveal-item font-heading mb-8"
            style={{ fontSize: "clamp(36px, 4vw, 48px)", lineHeight: 1.2, color: "#fbf3f3" }}
          >
            The Keeper of Secrets
          </h2>
          <p
            ref={bioRef}
            className="font-body"
            style={{
              fontSize: 18,
              lineHeight: 1.7,
              color: "rgba(251,243,243,0.7)",
              minHeight: "200px",
            }}
          >
            {displayedBio}
            {!hasTyped && <span className="animate-pulse">|</span>}
          </p>
        </div>

        {/* Right Column — Stats */}
        <div className="flex-[40] grid grid-cols-2 gap-8 content-start">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="reveal-item"
              style={{
                borderTop: "1px solid rgba(251,243,243,0.1)",
                paddingTop: 16,
              }}
            >
              <span
                ref={(el) => { statRefs.current[i] = el; }}
                className="font-heading block"
                style={{ fontSize: 64, color: "#fbf3f3", lineHeight: 1.1 }}
              >
                0
              </span>
              <span
                className="font-body block mt-2"
                style={{ fontSize: 14, color: "rgba(251,243,243,0.5)" }}
              >
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
