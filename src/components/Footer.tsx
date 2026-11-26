import { Globe, MessagesSquare, Send } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { footer } from "../data/content";
import type { Social } from "../data/content";

const ICONS: Record<Social["icon"], LucideIcon> = {
  telegram: Send,
  globe: Globe,
  message: MessagesSquare,
};

export default function Footer() {
  return (
    <footer className="page-shell site-footer">
      <p>
        © {footer.year} {footer.name}
      </p>

      <nav aria-label="Соцсети" className="social-links">
        {footer.socials.map((social) => {
          const Icon = ICONS[social.icon];
          return (
            <a
              key={social.label}
              href={social.href}
              aria-label={social.label}
              className="social-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon size={17} aria-hidden="true" />
            </a>
          );
        })}
      </nav>
    </footer>
  );
}
