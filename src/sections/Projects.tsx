import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    name: "Medicare inpatient billing, 2013-2024",
    category: "Data Analysis",
    description:
      "2.1 million hospital-DRG records and $942bn of Medicare payments: hospitals now bill 6.09x what Medicare pays, and one DRG (sepsis) is 12% of all spend. Python and SQL star schema behind a Power BI report.",
    tech: ["Python", "SQL", "Power BI"],
    image: "images/cms-medicare.jpg",
    link: "https://cms-medicare-drg.surge.sh/",
  },
  {
    name: "Lending Club credit risk, 2016-2018",
    category: "Data Analysis",
    description:
      "1.37 million real loans and $20.9bn funded: default is 17% of resolved loans, and the pricing curve holds to grade E then breaks, with F and G charging 28-30% and returning 5.5% and 2.7%. Python, SQL star schema and Power BI.",
    tech: ["Python", "SQL", "Power BI"],
    image: "images/lending-club.jpg",
    link: "https://lending-club-credit-risk.surge.sh/",
  },
  {
    name: "Olist delivery and satisfaction",
    category: "Data Analysis",
    description:
      "99,441 real orders: a late delivery costs 1.7 review points and is six times more likely to get one or two stars, and 96.9% of customers never come back for a second order. Python, SQL with two fact tables, and Power BI.",
    tech: ["Python", "SQL", "Power BI"],
    image: "images/olist.jpg",
    link: "https://olist-delivery-analytics.surge.sh/",
  },
  {
    name: "RAG over the EU AI Act and NIST frameworks",
    category: "AI Engineering",
    description:
      "Retrieval-augmented answering over the EU AI Act and two NIST documents: 413 chunks and three retrievers (BM25, TF-IDF, LSA 300d) compared on 30 hand-written questions, with the questions every retriever gets wrong kept in the results.",
    tech: ["Python", "RAG", "scikit-learn"],
    image: "images/rag-eu-ai-act.jpg",
    link: "https://rag-eu-ai-act.surge.sh/",
  },
  {
    name: "Recycling stream sorting from a photo",
    category: "Computer Vision",
    description:
      "A MobileNetV3-Small classifier fine-tuned on TrashNet (2,527 images, six material classes) and exported to ONNX so it runs in the browser with no server. 83.6% accuracy and 0.809 macro F1 on 379 held-out images against a 23.5% baseline.",
    tech: ["PyTorch", "ONNX", "Computer Vision"],
    image: "images/recycling-cv.jpg",
    link: "https://recycling-cv.surge.sh/",
  },
  {
    name: "Aionvia: career planning for Arabic speakers",
    category: "Product",
    description:
      "A live bilingual Arabic/English career platform: skills centre, CV studio with an ATS check, and job and training feeds, with AI features running on Gemini and fallback providers. Built and run as an independent product on React, Supabase and Cloudflare Pages.",
    tech: ["React", "Supabase", "Cloudflare"],
    image: "images/aionvia.jpg",
    link: "https://aionvia.site",
  },
  {
    name: "EYE Workflow Hub",
    category: "Web Development",
    description:
      "The member platform for EYE Gharbia (Ministry of Youth and Sports): meeting sign-in and attendance, task submission, announcements, HR files and a unified calendar for 306 members across 4 committees, built in Arabic and RTL on React and Supabase.",
    tech: ["React", "Supabase", "RTL"],
    image: "images/eye-hub.jpg",
    link: "https://eye-gharbia.vercel.app/",
  },
  {
    name: "One-page website service for local businesses",
    category: "Service sample",
    description:
      "The service page for a one-page website package aimed at clinics, gyms, academies and restaurants in Tanta: services and prices, photos, a WhatsApp button, address on the map and opening hours. The dentist site shown on it is the sample build, in Arabic and RTL.",
    tech: ["HTML", "CSS", "RTL"],
    image: "images/tanta-service.jpg",
    link: "https://ahmed-ibrahim-tanta.surge.sh/",
  },
  {
    name: "Sales Performance Dashboard",
    category: "Data Visualization",
    description:
      "An interactive Power BI dashboard tracking weekly and monthly KPIs for a mock retail business, featuring executive summary, product breakdown, and customer segmentation views.",
    tech: ["Power BI", "Excel", "DAX"],
    image: "images/img-1.jpg",
    link: "",
  },
  {
    name: "HR Workflow Automation",
    category: "Automation",
    description:
      "A digital recruitment tracking system built for EYE Organization using Google Sheets and Forms, reducing manual follow-up time by 40% across 3 recruitment cycles.",
    tech: ["Google Sheets", "Google Forms"],
    image: "images/img-2.jpg",
    link: "",
  },
  {
    name: "Business Portfolio Website",
    category: "Web Development",
    description:
      "A responsive personal portfolio showcasing projects, skills, and certifications — built with web development fundamentals and hosted on GitHub Pages.",
    tech: ["HTML", "CSS", "JavaScript"],
    image: "images/img-3.jpg",
    link: "",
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

                {project.link ? (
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
                    Live site {"\u2192"}
                  </a>
                ) : null}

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
