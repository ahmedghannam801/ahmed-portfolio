import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const certifications = [
  { name: "AI & Sustainability", provider: "LinkedIn Learning" },
  { name: "Effective Leadership", provider: "HP LIFE" },
  { name: "Cybersecurity Awareness", provider: "HP LIFE" },
  { name: "AI for Beginners", provider: "HP LIFE" },
  { name: "Tech for Non-Techies", provider: "Digitera / iCareer" },
  { name: "CIB Summer Program", provider: "Green Finance & Sustainability" },
  { name: "1 Million Prompters", provider: "Dubai AI Center" },
  { name: "Digital Marketing", provider: "ITI / Mahara Tech" },
  { name: "Customer Experience (CX)", provider: "HP LIFE" },
  { name: "Web Development Fundamentals", provider: "SprintUp" },
  { name: "Programming Basics", provider: "Mindluster" },
  { name: "ICDL & Financial Literacy", provider: "Edraak | EBSM" },
];

export default function Certifications() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const revealItems = section.querySelectorAll(".reveal-item");
    const cards = section.querySelectorAll(".cert-card");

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
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.06,
        duration: 0.6,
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
      id="certifications"
      className="relative bg-main"
      style={{ zIndex: 5, padding: "120px 32px" }}
    >
      <div className="max-w-[1280px] mx-auto">
        <p className="reveal-item section-label mb-4">CERTIFICATIONS</p>
        <h2
          className="reveal-item font-heading mb-20"
          style={{ fontSize: "clamp(36px, 5vw, 64px)", color: "#fbf3f3" }}
        >
          Credentials
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map((cert) => (
            <div
              key={cert.name}
              className="cert-card flex items-center gap-4"
              style={{
                background: "rgba(251,243,243,0.02)",
                border: "1px solid rgba(251,243,243,0.06)",
                borderRadius: 16,
                padding: 28,
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.borderColor = "rgba(251,243,243,0.12)";
                const icon = el.querySelector(".cert-icon") as HTMLElement;
                if (icon) icon.style.boxShadow = "0 0 16px rgba(232,165,152,0.2)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.borderColor = "rgba(251,243,243,0.06)";
                const icon = el.querySelector(".cert-icon") as HTMLElement;
                if (icon) icon.style.boxShadow = "none";
              }}
            >
              <div
                className="cert-icon flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-shadow duration-300"
                style={{ background: "rgba(232,165,152,0.08)" }}
              >
                <Check size={20} color="#e8a598" />
              </div>
              <div className="min-w-0">
                <h3
                  className="font-body font-medium truncate"
                  style={{ fontSize: 15, color: "#fbf3f3" }}
                >
                  {cert.name}
                </h3>
                <p
                  className="font-body truncate"
                  style={{ fontSize: 13, color: "rgba(251,243,243,0.4)" }}
                >
                  {cert.provider}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
