import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    name: "Sales Performance Dashboard",
    category: "Data Visualization",
    description:
      "An interactive Power BI dashboard tracking weekly and monthly KPIs for a mock retail business, featuring executive summary, product breakdown, and customer segmentation views.",
    tech: ["Power BI", "Excel", "DAX"],
    image: "/images/img-1.jpg",
  },
  {
    name: "HR Workflow Automation",
    category: "Automation",
    description:
      "A digital recruitment tracking system built for EYE Organization using Google Sheets and Forms, reducing manual follow-up time by 40% across 3 recruitment cycles.",
    tech: ["Google Sheets", "Google Forms"],
    image: "/images/img-2.jpg",
  },
  {
    name: "Business Portfolio Website",
    category: "Web Development",
    description:
      "A responsive personal portfolio showcasing projects, skills, and certifications — built with web development fundamentals and hosted on GitHub Pages.",
    tech: ["HTML", "CSS", "JavaScript"],
    image: "/images/img-3.jpg",
  },
];

export default function Projects() {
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
      { opacity: 0, y: 50, scale: 0.95 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        stagger: 0.2,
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
      id="projects"
      className="relative bg-main"
      style={{ zIndex: 5, padding: "120px 32px" }}
    >
      <div className="max-w-[1280px] mx-auto">
        <p className="reveal-item section-label mb-4">PROJECTS</p>
        <h2
          className="reveal-item font-heading mb-20"
          style={{ fontSize: "clamp(36px, 5vw, 64px)", color: "#fbf3f3" }}
        >
          Featured Work
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.name}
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
                const img = el.querySelector(".project-img") as HTMLElement;
                if (img) img.style.transform = "scale(1.05)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.transform = "translateY(0)";
                el.style.boxShadow = "none";
                const img = el.querySelector(".project-img") as HTMLElement;
                if (img) img.style.transform = "scale(1)";
              }}
            >
              {/* Image */}
              <div className="relative h-[55%] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.name}
                  className="project-img w-full h-full object-cover transition-transform duration-600"
                />
              </div>

              {/* Content */}
              <div
                className="absolute bottom-0 left-0 right-0 p-8"
                style={{ background: "rgba(10,10,12,0.85)" }}
              >
                <h3
                  className="font-heading"
                  style={{ fontSize: 24, color: "#fbf3f3" }}
                >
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

                <p
                  className="font-body mt-3"
                  style={{ fontSize: 16, color: "rgba(251,243,243,0.6)" }}
                >
                  {project.description}
                </p>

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
          ))}
        </div>
      </div>
    </section>
  );
}
