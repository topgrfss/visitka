import { motion, useReducedMotion } from "framer-motion";
import { beyond, beyondSection } from "../data/content";
import Backdrop from "./Backdrop";

function StatBadge({ value, label }: { value: string; label: string }) {
  return (
    <div className="stat-card">
      <p className="stat-value">{value}</p>
      <p className="stat-label">{label}</p>
    </div>
  );
}

export default function Beyond() {
  const reduceMotion = useReducedMotion();

  return (
    <section id={beyondSection.id} className="section about-section">
      <Backdrop variant="contour" numeral="03" />
      <div className="page-shell relative z-10 about-layout">
        <motion.div
          className="about-copy"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: reduceMotion ? 0 : 0.5 }}
        >
          <p className="eyebrow">{beyondSection.eyebrow}</p>
          <h2 className="section-title">{beyondSection.title}</h2>
          {beyond.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </motion.div>

        <motion.div
          className="stats-grid"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: reduceMotion ? 0 : 0.5, delay: reduceMotion ? 0 : 0.1 }}
        >
          {beyond.stats.map((stat) => (
            <StatBadge key={stat.label} value={stat.value} label={stat.label} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
