import { ArrowUpRight } from "lucide-react";
import { hero } from "../data/content";

export default function Header() {
  return (
    <header className="page-shell site-header">
      <a href="#hero" className="brand" aria-label={`${hero.name} — на главную`}>
        <span className="brand-mark" aria-hidden="true">
          {hero.initials}
        </span>
        <span>
          {hero.name}
          <span className="brand-caption"> / портфолио</span>
        </span>
      </a>

      <nav className="header-nav" aria-label="Основная навигация">
        <a href="#services">Чем занимаюсь</a>
        <a href="#projects">Проекты</a>
        <a href="#beyond">О подходе</a>
      </nav>

      <a className="header-cta" href="#contact">
        Связаться
        <ArrowUpRight size={16} aria-hidden="true" />
      </a>
    </header>
  );
}
