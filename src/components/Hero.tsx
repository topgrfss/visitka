import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, Check, Send } from "lucide-react";
import { hero } from "../data/content";

const content = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.08,
    },
  },
};

const reveal = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="hero" className="page-shell hero">
      <motion.div
        className="hero-copy"
        variants={content}
        initial={reduceMotion ? "show" : "hidden"}
        animate="show"
      >
        <motion.p variants={reveal} className="hero-status">
          {hero.status}
        </motion.p>

        <motion.h1 variants={reveal} className="hero-title">
          <span>
            {hero.name}
            <span className="hero-title-accent">.</span>
          </span>
        </motion.h1>

        <motion.p variants={reveal} className="hero-role">
          {hero.role}
        </motion.p>

        <motion.p variants={reveal} className="hero-tagline">
          {hero.tagline}
        </motion.p>

        <motion.div variants={reveal} className="hero-actions">
          <a className="button button-primary" href={hero.primaryCta.href}>
            {hero.primaryCta.label}
            <ArrowRight size={17} aria-hidden="true" />
          </a>
          <a
            className="button button-secondary"
            href={hero.secondaryCta.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Send size={16} aria-hidden="true" />
            {hero.secondaryCta.label}
          </a>
        </motion.div>

        <motion.p variants={reveal} className="hero-note">
          {hero.note}
        </motion.p>
      </motion.div>

      <motion.div
        className="hero-art-wrap"
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: reduceMotion ? 0 : 0.8,
          delay: reduceMotion ? 0 : 0.18,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <div className="hero-art" aria-label={`Монограмма ${hero.initials}`}>
          <div className="art-topline">
            <span>Рекламные проекты</span>
            <span>RU / 01</span>
          </div>
          <span className="art-monogram" aria-hidden="true">
            {hero.initials}
          </span>
          <span className="art-sticker" aria-hidden="true">
            ИДЕЯ
            <br />
            → РЕЗУЛЬТАТ
          </span>
          <div className="art-bottomline">
            <span>Макет + производство</span>
            <span>
              <Check size={14} aria-hidden="true" />
              Digital / 01
            </span>
          </div>
        </div>
      </motion.div>

      <a href="#services" className="hero-scroll" aria-label="Прокрутить к направлениям">
        <ArrowDown size={16} aria-hidden="true" />
        <span>Листайте</span>
      </a>
    </section>
  );
}
