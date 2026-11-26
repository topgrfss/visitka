import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, CarFront, Globe, MessagesSquare } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { otherProjects, otherProjectsSection } from "../data/content";
import type { SmallProject } from "../data/content";
import Backdrop from "./Backdrop";

const ICONS: Record<SmallProject["icon"], LucideIcon> = {
  globe: Globe,
  car: CarFront,
  message: MessagesSquare,
};

function ProjectRow({ project, index }: { project: SmallProject; index: number }) {
  const Icon = ICONS[project.icon];
  const reduceMotion = useReducedMotion();

  return (
    <motion.a
      href={project.href}
      className="project-row"
      target="_blank"
      rel="noopener noreferrer"
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: reduceMotion ? 0 : 0.4, delay: reduceMotion ? 0 : index * 0.07 }}
    >
      <span className="project-icon" aria-hidden="true">
        <Icon size={21} strokeWidth={1.7} />
      </span>
      <span className="project-copy">
        <strong>{project.title}</strong>
        <span>{project.line}</span>
      </span>
      <ArrowUpRight className="project-arrow" size={19} aria-hidden="true" />
    </motion.a>
  );
}

export default function OtherProjects() {
  const reduceMotion = useReducedMotion();

  return (
    <section id={otherProjectsSection.id} className="section">
      <Backdrop variant="matrix" numeral="02" />
      <div className="page-shell relative z-10">
        <motion.div
          className="section-heading"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: reduceMotion ? 0 : 0.5 }}
        >
          <p className="eyebrow">{otherProjectsSection.eyebrow}</p>
          <h2 className="section-title">{otherProjectsSection.title}</h2>
        </motion.div>

        <div className="projects-list">
          {otherProjects.map((project, index) => (
            <ProjectRow key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
