import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Send } from "lucide-react";
import { telegramCta } from "../data/content";
import Backdrop from "./Backdrop";

export default function TelegramCTA() {
  const reduceMotion = useReducedMotion();

  return (
    <section id={telegramCta.id} className="section contact-section">
      <Backdrop variant="bloom" />
      <motion.div
        className="page-shell relative z-10 contact-card"
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: reduceMotion ? 0 : 0.55 }}
      >
        <div>
          <p className="eyebrow">Следующий шаг</p>
          <h2 className="section-title">{telegramCta.title}</h2>
          <p className="section-description">{telegramCta.text}</p>
          <span className="contact-handle">{telegramCta.handle}</span>
        </div>

        <a
          href={telegramCta.href}
          className="button contact-button"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Send size={17} aria-hidden="true" />
          {telegramCta.buttonLabel}
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </motion.div>
    </section>
  );
}
