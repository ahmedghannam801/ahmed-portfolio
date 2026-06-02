import { useEffect, useRef, useState } from "react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        ref={headerRef}
        className="fixed top-0 left-0 w-full z-[1000] transition-all duration-300"
        style={{
          padding: "24px 32px",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          background: scrolled ? "rgba(10,10,12,0.6)" : "transparent",
        }}
      >
        <nav className="flex items-center justify-between max-w-[1280px] mx-auto" style={{ pointerEvents: "none" }}>
          <a
            href="#"
            className="font-body font-medium text-xl"
            style={{ color: "#fbf3f3", pointerEvents: "auto" }}
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            Ahmed Sobhy
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8" style={{ pointerEvents: "auto" }}>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="relative font-body font-medium text-base interactive group"
                style={{ color: "#fbf3f3", opacity: 0.7, transition: "opacity 0.3s" }}
                onMouseEnter={(e) => { (e.target as HTMLElement).style.opacity = "1"; }}
                onMouseLeave={(e) => { (e.target as HTMLElement).style.opacity = "0.7"; }}
              >
                {link.label}
                <span
                  className="absolute bottom-0 left-0 w-full h-[2px] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"
                  style={{ backgroundColor: "#e8a598" }}
                />
              </a>
            ))}
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden interactive flex flex-col gap-1.5"
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{ pointerEvents: "auto" }}
          >
            <span
              className="block w-6 h-[2px] transition-all duration-300"
              style={{
                backgroundColor: "#fbf3f3",
                transform: mobileOpen ? "rotate(45deg) translate(4px, 4px)" : "none",
              }}
            />
            <span
              className="block w-6 h-[2px] transition-all duration-300"
              style={{
                backgroundColor: "#fbf3f3",
                opacity: mobileOpen ? 0 : 1,
              }}
            />
            <span
              className="block w-6 h-[2px] transition-all duration-300"
              style={{
                backgroundColor: "#fbf3f3",
                transform: mobileOpen ? "rotate(-45deg) translate(4px, -4px)" : "none",
              }}
            />
          </button>
        </nav>
      </header>

      {/* Mobile Menu */}
      <div
        className="fixed inset-0 z-[999] flex flex-col items-center justify-center gap-8 md:hidden transition-all duration-500"
        style={{
          backgroundColor: "#0a0a0c",
          clipPath: mobileOpen
            ? "circle(150% at calc(100% - 50px) 40px)"
            : "circle(0% at calc(100% - 50px) 40px)",
          pointerEvents: mobileOpen ? "auto" : "none",
        }}
      >
        {navLinks.map((link, i) => (
          <a
            key={link.href}
            href={link.href}
            onClick={(e) => handleNavClick(e, link.href)}
            className="font-heading text-4xl interactive"
            style={{
              color: "#fbf3f3",
              opacity: 0.7,
              transition: "all 0.3s",
              transform: mobileOpen ? "translateY(0)" : "translateY(30px)",
              transitionDelay: `${i * 0.08}s`,
            }}
            onMouseEnter={(e) => {
              (e.target as HTMLElement).style.opacity = "1";
              (e.target as HTMLElement).style.transform = "translateX(10px)";
            }}
            onMouseLeave={(e) => {
              (e.target as HTMLElement).style.opacity = "0.7";
              (e.target as HTMLElement).style.transform = "translateX(0)";
            }}
          >
            {link.label}
          </a>
        ))}
      </div>
    </>
  );
}
