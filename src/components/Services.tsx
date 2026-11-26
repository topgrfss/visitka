import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, BarChart3, Factory, Signpost } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { services, servicesSection } from "../data/content";
import type { Service } from "../data/content";
import Backdrop from "./Backdrop";
import TiltCard from "./TiltCard";

// Three.js тяжёлый — грузим его только когда блок направлений близко к экрану.
const ParticleField = lazy(() => import("./ParticleField"));

const ICONS: Record<Service["icon"], LucideIcon> = {
  sign: Signpost,
  factory: Factory,
  chart: BarChart3,
};

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const Icon = ICONS[service.icon];
  const reduceMotion = useReducedMotion();
  const external = service.href.startsWith("http");

  return (
    <motion.article
      initial={reduceMotion ? "show" : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "-40px" }}
      variants={{
        hidden: { opacity: 0, y: 16 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: reduceMotion ? 0 : 0.45, delay: reduceMotion ? 0 : index * 0.06 },
        },
      }}
    >
      <TiltCard className="service-card h-full">
        <div className="service-visual" data-index={index} aria-hidden="true">
          <span className="service-number">НАПРАВЛЕНИЕ / 0{index + 1}</span>
          <span className="service-icon">
            <Icon size={34} strokeWidth={1.6} />
          </span>
        </div>

        <div className="service-content">
          <h3>{service.title}</h3>
          <p>
            {service.lines[0]} {service.lines[1]}
          </p>

          <div className="service-tags" aria-label="Темы направления">
            {service.tags.map((tag) => (
              <span key={tag} className="service-tag">
                {tag}
              </span>
            ))}
          </div>

          <a
            href={service.href}
            className="service-link"
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
          >
            {service.cta}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </TiltCard>
    </motion.article>
  );
}

export default function Services() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [showParticles, setShowParticles] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShowParticles(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id={servicesSection.id} className="section services-section">
      <Backdrop variant="blueprint" />
      {showParticles && (
        <Suspense fallback={null}>
          <ParticleField />
        </Suspense>
      )}
      <div className="page-shell relative z-10">
        <motion.div
          className="section-heading"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: reduceMotion ? 0 : 0.5 }}
        >
          <p className="eyebrow">{servicesSection.eyebrow}</p>
          <h2 className="section-title">{servicesSection.title}</h2>
          <p className="section-description">{servicesSection.subtitle}</p>
        </motion.div>

        <div className="services-grid">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
