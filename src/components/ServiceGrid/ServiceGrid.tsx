import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import styles from "./ServiceGrid.module.scss";

interface Service {
  number: string;
  category: string;
  title: string;
  shortDescription: string;
  timeline: string;
  investment: string;
  description: string;
  features: string[];
}

interface ServiceGridProps {
  theme?: "dark" | "light";
}

const services: Service[] = [
  {
    number: "01",
    category: "Full-Stack Web Development",
    title: "Custom Web Development",

    shortDescription:
      "High-performance websites and applications engineered around your business goals, brand identity, and user experience.",

    timeline: "3 - 6 Weeks",

    investment: "Starting at $3,500",

    description:
      "We create custom digital experiences from the ground up. Every project is built with scalability, performance, and long-term growth in mind.",

    features: [
      "Custom UI/UX architecture",
      "Frontend & backend development",
      "Database and API integration",
      "Responsive mobile-first design",
      "Deployment and optimization",
    ],
  },

  {
    number: "02",
    category: "E-Commerce Solutions",
    title: "Online Stores That Convert",

    shortDescription:
      "Modern ecommerce platforms designed to create smooth shopping experiences and increase conversions.",

    timeline: "4 - 8 Weeks",

    investment: "Starting at $2,500",

    description:
      "We build ecommerce solutions focused on speed, usability, and helping businesses turn visitors into customers.",

    features: [
      "Shopify development",
      "Custom storefront design",
      "Payment integration",
      "Product management systems",
      "Conversion optimization",
    ],
  },

  {
    number: "03",
    category: "Business Automation",
    title: "Custom Software Solutions",

    shortDescription:
      "Powerful internal tools and systems that eliminate repetitive work and improve business efficiency.",

    timeline: "4 - 10 Weeks",

    investment: "Starting at $4,000",

    description:
      "We design and develop software solutions tailored specifically to your workflow and business requirements.",

    features: [
      "Custom dashboards",
      "CRM systems",
      "Automation workflows",
      "Third-party integrations",
      "Scalable architecture",
    ],
  },
];

function ServiceCard({
  service,
  theme,
  index,
}: {
  service: Service;
  theme: "dark" | "light";
  index: number;
}) {
  const [expanded, setExpanded] = useState(false);

  const glowRef = useRef<HTMLDivElement | null>(null);

  const target = useRef({
    x: 50,
    y: 50,
  });

  const current = useRef({
    x: 50,
    y: 50,
  });

  const frame = useRef<number>();

  useEffect(() => {
    const animate = () => {
      current.current.x += (target.current.x - current.current.x) * 0.08;

      current.current.y += (target.current.y - current.current.y) * 0.08;

      if (glowRef.current) {
        glowRef.current.style.left = `${current.current.x}%`;

        glowRef.current.style.top = `${current.current.y}%`;
      }

      frame.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (frame.current) cancelAnimationFrame(frame.current);
    };
  }, []);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();

    target.current = {
      x: ((e.clientX - rect.left) / rect.width) * 100,

      y: ((e.clientY - rect.top) / rect.height) * 100,
    };
  }

  const light = theme === "light";

  return (
    <motion.div
      className={light ? styles.serviceCardLight : styles.serviceCard}
      onClick={() => setExpanded(!expanded)}
      onMouseMove={handleMouseMove}
      initial={{
        opacity: 0,
        y: 30,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        margin: "-80px",
      }}
      transition={{
        duration: 0.7,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <div ref={glowRef} className={styles.cursorGlow} />

      <div className={styles.cardContent}>
        <div className={styles.cardTop}>
          <span className={light ? styles.numberLight : styles.number}>
            {service.number}
          </span>

          <span className={light ? styles.categoryLight : styles.category}>
            {service.category}
          </span>
        </div>

        <h2 className={light ? styles.titleLight : styles.title}>
          {service.title}
        </h2>

        <p className={light ? styles.shortLight : styles.short}>
          {service.shortDescription}
        </p>

        <div className={styles.metaRow}>
          <div>
            <span>Timeline</span>

            <strong>{service.timeline}</strong>
          </div>

          <div>
            <span>Investment</span>

            <strong>{service.investment}</strong>
          </div>
        </div>

        <AnimatePresence>
          {expanded && (
            <motion.div
              className={styles.expanded}
              initial={{
                opacity: 0,
                height: 0,
              }}
              animate={{
                opacity: 1,
                height: "auto",
              }}
              exit={{
                opacity: 0,
                height: 0,
              }}
              transition={{
                duration: 0.4,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <div className={styles.divider} />

              <p
                className={light ? styles.descriptionLight : styles.description}
              >
                {service.description}
              </p>

              <h4 className={light ? styles.subTitleLight : styles.subTitle}>
                What we deliver
              </h4>

              <ul>
                {service.features.map((item) => (
                  <li
                    key={item}
                    className={light ? styles.featureLight : styles.feature}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>

        <div className={light ? styles.expandLight : styles.expand}>
          <span>{expanded ? "Click to collapse" : "Click to expand"}</span>

          <motion.span
            animate={{
              y: expanded ? 0 : [0, 5, 0],
            }}
            transition={{
              duration: 1,
              repeat: expanded ? 0 : Infinity,
            }}
          >
            {expanded ? "↑" : "↓"}
          </motion.span>
        </div>
      </div>
    </motion.div>
  );
}

export function ServiceGrid({ theme = "dark" }: ServiceGridProps) {
  return (
    <section
      className={
        theme === "light" ? styles.serviceGridLight : styles.serviceGrid
      }
    >
      <div className={styles.wrapper}>
        {services.map((service, index) => (
          <ServiceCard
            key={service.number}
            service={service}
            theme={theme}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}

export default ServiceGrid;
