import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Send } from "lucide-react";
import { findDirection } from "../data/directions";
import type { DirectionSlide } from "../data/directions";
import "../presentation.css";

/** Слайд получает задержку по порядку появления — анимация без JS-таймеров. */
function stagger(index: number): CSSProperties {
  return { "--i": index } as CSSProperties;
}

function SlideBody({ slide, number }: { slide: DirectionSlide; number: string }) {
  switch (slide.kind) {
    case "cover":
      return (
        <>
          <span className="vp-ghost-number" aria-hidden="true">
            {number}
          </span>
          <p className="vp-eyebrow reveal" style={stagger(0)}>
            {slide.eyebrow}
          </p>
          <h1 className="vp-title vp-title--cover reveal" style={stagger(1)}>
            {slide.title}
          </h1>
          {slide.lead && (
            <p className="vp-lead reveal" style={stagger(2)}>
              {slide.lead}
            </p>
          )}
          <p className="vp-hint keyboard-hint reveal" style={stagger(3)}>
            Листайте вниз или жмите →
          </p>
        </>
      );

    case "grid":
      return (
        <>
          <p className="vp-eyebrow reveal" style={stagger(0)}>
            {slide.eyebrow}
          </p>
          <h2 className="vp-title reveal" style={stagger(1)}>
            {slide.title}
          </h2>
          {slide.lead && (
            <p className="vp-lead vp-lead--tight reveal" style={stagger(2)}>
              {slide.lead}
            </p>
          )}
          <div className="vp-grid">
            {slide.items?.map((item, index) => (
              <article
                className="vp-card reveal"
                key={item.title}
                style={stagger(index + 3)}
              >
                <span className="vp-card-index">{String(index + 1).padStart(2, "0")}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </>
      );

    case "steps":
      return (
        <>
          <p className="vp-eyebrow reveal" style={stagger(0)}>
            {slide.eyebrow}
          </p>
          <h2 className="vp-title reveal" style={stagger(1)}>
            {slide.title}
          </h2>
          {slide.lead && (
            <p className="vp-lead vp-lead--tight reveal" style={stagger(2)}>
              {slide.lead}
            </p>
          )}
          <div className="vp-steps">
            {slide.items?.map((item, index) => (
              <article
                className="vp-step reveal"
                key={item.title}
                style={stagger(index + 3)}
              >
                <span className="vp-step-index">{String(index + 1).padStart(2, "0")}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </>
      );

    case "gallery":
      return (
        <>
          <p className="vp-eyebrow reveal" style={stagger(0)}>
            {slide.eyebrow}
          </p>
          <h2 className="vp-title reveal" style={stagger(1)}>
            {slide.title}
          </h2>
          <div className="vp-gallery">
            <figure className="vp-shot vp-shot--main reveal" style={stagger(2)}>
              <img src={slide.images?.[0]?.src} alt={slide.images?.[0]?.caption ?? ""} />
              <figcaption>{slide.images?.[0]?.caption}</figcaption>
            </figure>
            <div className="vp-shot-side">
              {slide.images?.slice(1).map((image, index) => (
                <figure
                  className="vp-shot reveal"
                  key={image.src}
                  style={stagger(index + 3)}
                >
                  <img src={image.src} alt={image.caption} />
                  <figcaption>{image.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </>
      );

    case "cta":
      return (
        <>
          <p className="vp-eyebrow reveal" style={stagger(0)}>
            {slide.eyebrow}
          </p>
          <h2 className="vp-title vp-title--cta reveal" style={stagger(1)}>
            {slide.title}
          </h2>
          {slide.lead && (
            <p className="vp-lead reveal" style={stagger(2)}>
              {slide.lead}
            </p>
          )}
          <a
            className="vp-button reveal"
            href={slide.cta?.href}
            target="_blank"
            rel="noopener noreferrer"
            style={stagger(3)}
          >
            <Send size={18} aria-hidden="true" />
            {slide.cta?.label}
            <ArrowRight size={18} aria-hidden="true" />
          </a>
          <a className="vp-text-link reveal" href="#/" style={stagger(4)}>
            Вернуться к направлениям
          </a>
        </>
      );
  }
}

export default function DirectionPage({ slug }: { slug?: string }) {
  const page = findDirection(slug);
  const containerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [revealed, setRevealed] = useState<Set<number>>(() => new Set([0]));
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!page) return;
    const previousTitle = document.title;
    const previousOverflow = document.body.style.overflow;
    document.title = `${page.title} — Lockins`;
    // Пока открыта презентация, страница за ней не прокручивается.
    document.body.style.overflow = "hidden";
    return () => {
      document.title = previousTitle;
      document.body.style.overflow = previousOverflow;
    };
  }, [page]);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const slides = Array.from(root.querySelectorAll<HTMLElement>(".vp-slide"));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const index = slides.indexOf(entry.target as HTMLElement);
          if (index < 0 || !entry.isIntersecting || entry.intersectionRatio < 0.55) continue;
          setActive(index);
          setRevealed((previous) => new Set(previous).add(index));
        }
      },
      { root, threshold: [0.55, 0.75] },
    );
    slides.forEach((slide) => observer.observe(slide));
    return () => observer.disconnect();
  }, [page]);

  const goTo = useCallback(
    (index: number) => {
      const root = containerRef.current;
      if (!root || !page) return;
      const next = Math.max(0, Math.min(page.slides.length - 1, index));
      root.scrollTo({
        top: next * root.clientHeight,
        behavior: reduceMotion ? "auto" : "smooth",
      });
      setActive(next);
      setRevealed((previous) => new Set(previous).add(next));
    },
    [page, reduceMotion],
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, [contenteditable]")) return;
      const forward = ["ArrowDown", "ArrowRight", "PageDown", " "];
      const backward = ["ArrowUp", "ArrowLeft", "PageUp"];
      if (forward.includes(event.key)) {
        event.preventDefault();
        goTo(active + 1);
      } else if (backward.includes(event.key)) {
        event.preventDefault();
        goTo(active - 1);
      } else if (event.key === "Home") {
        event.preventDefault();
        goTo(0);
      } else if (event.key === "End") {
        event.preventDefault();
        goTo(Number.MAX_SAFE_INTEGER);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active, goTo]);

  if (!page) {
    return (
      <div className="vp-missing">
        <h1>Направление не найдено</h1>
        <a href="#/">Вернуться на главную</a>
      </div>
    );
  }

  const total = page.slides.length;

  return (
    <div className="presentation" ref={containerRef}>
      {/* Прогресс, шапка и точки закреплены: контейнер слайдов скроллится сам. */}
      <div
        className="vp-progress"
        role="progressbar"
        aria-label="Прогресс презентации"
        aria-valuenow={active + 1}
        aria-valuemin={1}
        aria-valuemax={total}
        style={{ transform: `scaleX(${(active + 1) / total})` }}
      />

      <header className="vp-topbar">
        <a href="#/" className="vp-back">
          <ArrowLeft size={16} aria-hidden="true" />
          Все направления
        </a>
        <span className="vp-brand">
          LOCKINS <span>/ {page.number}</span>
        </span>
        <span className="vp-counter">
          {String(active + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
      </header>

      <nav className="vp-dots nav-dots" aria-label="Навигация по слайдам">
        {page.slides.map((slide, index) => (
          <button
            type="button"
            key={`${slide.kind}-${index}`}
            className={`vp-dot ${index === active ? "is-active" : ""}`}
            aria-label={`Слайд ${index + 1}: ${slide.title.replace("\n", " ")}`}
            aria-current={index === active}
            onClick={() => goTo(index)}
          />
        ))}
      </nav>

      {/*
        Свайпы на телефоне обрабатывает нативный scroll-snap контейнера —
       дополнительные JS-обработчики не нужны и мешают плавности.
      */}
      {page.slides.map((slide, index) => (
        <section
          key={`${slide.kind}-${index}`}
          className={`vp-slide vp-slide--${slide.kind} ${revealed.has(index) ? "is-active" : ""}`}
          aria-label={`${slide.eyebrow}: ${slide.title.replace("\n", " ")}`}
        >
          <div className="slide-content">
            <SlideBody slide={slide} number={page.number} />
          </div>
        </section>
      ))}

      <div className="vp-controls">
        <button
          type="button"
          onClick={() => goTo(active - 1)}
          disabled={active === 0}
          aria-label="Предыдущий слайд"
        >
          <ArrowLeft size={18} aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => goTo(active + 1)}
          disabled={active === total - 1}
          aria-label="Следующий слайд"
        >
          <ArrowRight size={18} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
