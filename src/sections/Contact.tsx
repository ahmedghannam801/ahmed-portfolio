import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mail, Phone, MapPin, Linkedin } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const contactInfo = [
  { icon: Mail, label: "ahmedghannam801@gmail.com", href: "mailto:ahmedghannam801@gmail.com" },
  { icon: Phone, label: "01027053876", href: "tel:01027053876" },
  { icon: MapPin, label: "Tanta, Egypt", href: null },
  { icon: Linkedin, label: "linkedin.com/in/ahmedebrahim2", href: "https://linkedin.com/in/ahmedebrahim2" },
];

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [focused, setFocused] = useState<string | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const leftCol = section.querySelector(".contact-left");
    const rightCol = section.querySelector(".contact-right");

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top 80%",
        toggleActions: "play none none none",
      },
    });

    if (leftCol) {
      gsap.set(leftCol, { opacity: 0, y: 40 });
      tl.to(leftCol, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" });
    }

    if (rightCol) {
      gsap.set(rightCol, { opacity: 0, y: 40 });
      tl.to(rightCol, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, "-=0.6");
    }

    return () => {
      tl.kill();
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder for form submission
    alert("Thank you for reaching out! I'll get back to you soon.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const inputStyle = (field: string) => ({
    background: "transparent",
    border: "none",
    borderBottom: `1px solid ${focused === field ? "#e8a598" : "rgba(251,243,243,0.15)"}`,
    padding: "16px 0",
    color: "#fbf3f3",
    fontFamily: "'DM Sans', sans-serif",
    fontSize: 16,
    width: "100%",
    outline: "none",
    transition: "border-color 0.3s",
    boxShadow: focused === field ? "0 2px 8px -2px rgba(232,165,152,0.15)" : "none",
  });

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative bg-main"
      style={{ zIndex: 5, padding: "120px 32px" }}
    >
      <div className="max-w-[1280px] mx-auto">
        <p className="reveal-item section-label mb-4">CONTACT</p>
        <h2
          className="reveal-item font-heading mb-20"
          style={{ fontSize: "clamp(36px, 5vw, 64px)", color: "#fbf3f3" }}
        >
          Get In Touch
        </h2>

        <div className="flex flex-col md:flex-row gap-16">
          {/* Left Column */}
          <div className="contact-left flex-[60]">
            <p
              className="font-body"
              style={{
                fontSize: 18,
                color: "rgba(251,243,243,0.6)",
                maxWidth: 400,
                lineHeight: 1.7,
              }}
            >
              I'm always open to discussing new opportunities, collaborations, or just having a
              conversation about data, AI, and technology.
            </p>

            <div className="mt-10 space-y-6">
              {contactInfo.map((item) => {
                const Icon = item.icon;
                const content = (
                  <div
                    className="flex items-center gap-4 group interactive"
                    style={{ transition: "transform 0.3s" }}
                  >
                    <Icon size={20} color="#e8a598" />
                    <span
                      className="font-body"
                      style={{
                        fontSize: 16,
                        color: "#fbf3f3",
                        transition: "color 0.3s",
                      }}
                    >
                      {item.label}
                    </span>
                  </div>
                );

                if (item.href) {
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="block"
                      onMouseEnter={(e) => {
                        const el = e.currentTarget;
                        el.style.transform = "translateX(4px)";
                        const text = el.querySelector("span");
                        if (text) text.style.color = "#e8a598";
                      }}
                      onMouseLeave={(e) => {
                        const el = e.currentTarget;
                        el.style.transform = "translateX(0)";
                        const text = el.querySelector("span");
                        if (text) text.style.color = "#fbf3f3";
                      }}
                    >
                      {content}
                    </a>
                  );
                }

                return <div key={item.label}>{content}</div>;
              })}
            </div>
          </div>

          {/* Right Column — Form */}
          <div className="contact-right flex-[40]">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div>
                <input
                  type="text"
                  placeholder="Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  onFocus={() => setFocused("name")}
                  onBlur={() => setFocused(null)}
                  style={inputStyle("name")}
                  required
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  onFocus={() => setFocused("email")}
                  onBlur={() => setFocused(null)}
                  style={inputStyle("email")}
                  required
                />
              </div>
              <div>
                <input
                  type="text"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  onFocus={() => setFocused("subject")}
                  onBlur={() => setFocused(null)}
                  style={inputStyle("subject")}
                  required
                />
              </div>
              <div>
                <textarea
                  placeholder="Message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  onFocus={() => setFocused("message")}
                  onBlur={() => setFocused(null)}
                  style={{
                    ...inputStyle("message"),
                    minHeight: 120,
                    resize: "vertical",
                  }}
                  required
                />
              </div>

              <button
                type="submit"
                className="interactive w-full font-body font-medium"
                style={{
                  background: "#fbf3f3",
                  color: "#0a0a0c",
                  padding: 16,
                  borderRadius: 9999,
                  fontSize: 16,
                  border: "none",
                  transition: "all 0.3s",
                  marginTop: 32,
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
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
