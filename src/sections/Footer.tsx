import { Linkedin, Github, Mail } from "lucide-react";

const socialLinks = [
  { icon: Linkedin, href: "https://linkedin.com/in/ahmedebrahim2", label: "LinkedIn" },
  { icon: Github, href: "https://github.com", label: "GitHub" },
  { icon: Mail, href: "mailto:ahmedghannam801@gmail.com", label: "Email" },
];

export default function Footer() {
  return (
    <footer
      className="relative bg-main"
      style={{
        zIndex: 5,
        padding: "60px 32px",
        borderTop: "1px solid rgba(251,243,243,0.06)",
      }}
    >
      <div className="max-w-[1280px] mx-auto text-center">
        <p
          className="font-body"
          style={{ fontSize: 14, color: "rgba(251,243,243,0.3)" }}
        >
          &copy; 2025 Ahmed Sobhy. Crafted with passion &amp; data.
        </p>

        <div className="flex items-center justify-center gap-4 mt-6">
          {socialLinks.map((social) => {
            const Icon = social.icon;
            return (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="interactive flex items-center justify-center w-9 h-9 rounded-full"
                style={{
                  border: "1px solid rgba(251,243,243,0.1)",
                  transition: "all 0.3s",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget;
                  el.style.borderColor = "#e8a598";
                  const icon = el.querySelector("svg");
                  if (icon) icon.style.color = "#e8a598";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget;
                  el.style.borderColor = "rgba(251,243,243,0.1)";
                  const icon = el.querySelector("svg");
                  if (icon) icon.style.color = "rgba(251,243,243,0.5)";
                }}
                aria-label={social.label}
              >
                <Icon size={16} color="rgba(251,243,243,0.5)" style={{ transition: "color 0.3s" }} />
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
}
