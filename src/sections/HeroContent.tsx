import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function HeroContent() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const portrait = portraitRef.current;
    if (!section || !content || !portrait) return;

    // Entrance animations
    const headline = content.querySelector(".hero-headline");
    const subheading = content.querySelector(".hero-subheading");
    const ctaGroup = content.querySelector(".hero-cta");

    const tl = gsap.timeline({ delay: 0.5 });

    if (headline) {
      gsap.set(headline, { opacity: 0, y: 40 });
      tl.to(headline, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" });
    }

    if (subheading) {
      gsap.set(subheading, { opacity: 0, y: 30 });
      tl.to(subheading, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, "-=0.5");
    }

    gsap.set(portrait, { opacity: 0, scale: 0.9 });
    tl.to(portrait, { opacity: 1, scale: 1, duration: 1.2, ease: "power2.out" }, "-=0.6");

    if (ctaGroup) {
      gsap.set(ctaGroup, { opacity: 0, y: 20 });
      tl.to(ctaGroup, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, "-=0.4");
    }

    // Scroll-driven fade out
    const scrollFade = gsap.to(content, {
      opacity: 0,
      y: -60,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });

    // Portrait parallax
    const portraitParallax = gsap.to(portrait, {
      y: -40,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });

    return () => {
      tl.kill();
      scrollFade.scrollTrigger?.kill();
      scrollFade.kill();
      portraitParallax.scrollTrigger?.kill();
      portraitParallax.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="hero-section relative"
      style={{ height: "100vh", zIndex: 1 }}
    >
      {/* Vignette overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(circle at 50% 50%, transparent 30%, rgba(10,10,12,0.4) 100%)",
          zIndex: 1,
          pointerEvents: "none",
        }}
      />

      <div
        ref={contentRef}
        className="hero-content relative flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16"
        style={{
          zIndex: 2,
          height: "100%",
          maxWidth: 1280,
          margin: "0 auto",
          padding: "0 32px",
        }}
      >
        {/* Portrait */}
        <div
          ref={portraitRef}
          className="flex-shrink-0 order-1 md:order-2"
          style={{
            width: 200,
            height: 200,
            borderRadius: "50%",
            overflow: "hidden",
            border: "3px solid rgba(251,243,243,0.15)",
            boxShadow: "0 0 60px rgba(232,165,152,0.2)",
          }}
        >
          <img
            src="/images/user-portrait.jpg"
            alt="Ahmed Sobhy"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center top",
            }}
          />
        </div>

        {/* Text content */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left order-2 md:order-1">
          <h1
            className="hero-headline font-heading hero-text-shadow"
            style={{
              fontSize: "clamp(48px, 8vw, 96px)",
              lineHeight: 1.1,
              color: "#fbf3f3",
            }}
          >
            Data &amp; AI Developer
          </h1>

          <p
            className="hero-subheading font-body mt-6"
            style={{
              fontSize: 18,
              lineHeight: 1.7,
              maxWidth: 560,
              color: "rgba(251,243,243,0.5)",
            }}
          >
            Transforming raw data into intelligent solutions. Business Information Systems student specializing in Data Analytics &amp; AI.
          </p>

          <div className="hero-cta flex flex-wrap gap-4 mt-8">
            <a
              href="#projects"
              className="interactive inline-flex items-center justify-center font-body font-medium"
              style={{
                background: "#fbf3f3",
                color: "#0a0a0c",
                padding: "12px 32px",
                borderRadius: 9999,
                fontSize: 16,
                transition: "all 0.3s",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.background = "#e8a598";
                el.style.boxShadow = "0 0 30px rgba(232,165,152,0.3)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.background = "#fbf3f3";
                el.style.boxShadow = "none";
              }}
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              View My Work
            </a>
            <a
              href="/Ahmed_CV.pdf"
              download
              className="interactive inline-flex items-center justify-center font-body font-medium"
              style={{
                background: "transparent",
                color: "#fbf3f3",
                padding: "12px 32px",
                borderRadius: 9999,
                fontSize: 16,
                border: "1px solid rgba(251,243,243,0.3)",
                transition: "all 0.3s",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.borderColor = "rgba(251,243,243,1)";
                el.style.color = "#fff";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.borderColor = "rgba(251,243,243,0.3)";
                el.style.color = "#fbf3f3";
              }}
            >
              Download CV
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
