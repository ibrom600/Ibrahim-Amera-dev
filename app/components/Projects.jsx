"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./css/Projects.module.css";

const projects = [
  {
    id: 1,
    title: "TopGate-shop",
    description:
      "Plateforme e-commerce complète avec panier, authentification et paiement en ligne. Interface moderne et réactive.",
    tags: [
      "React",
      "Tanstack Query",
      "zustand",
      "Tailwind",
      "TypeScript",
      "firebase",
    ],
    image: "/project1.jpg",
    color: "#6c63ff",
    links: {
      live: "https://topgate-web.netlify.app/",
      github: "https://github.com/ibrom600/topgate",
    },
  },
  {
    id: 2,
    title: "borcelle-shopify",
    description:
      "Application de gestion de projets avec tableau Kanban, suivi du temps et collaboration en équipe temps réel.",
    tags: ["React", "bootstrap", "context api", "aos animation"],
    image: "/project2.jpg",
    color: "#f50057",
    links: {
      live: "https://borcelle-shop.netlify.app/",
      github: "https://github.com/ibrom600/borcelle-shopify",
    },
  },
  {
    id: 3,
    title: "Avenix",
    description:
      "Application météo interactive avec animations dynamiques, prévisions sur 7 jours et cartes interactives.",
    tags: ["Next js", "React", "Framer Motion"],
    image: "/project3.jpg",
    color: "#00bcd4",
    links: {
      live: "https://avenixdevlopers.netlify.app/",
      github: "https://github.com/ibrom600/AVENIX",
    },
  },
  {
    id: 4,
    title: "Mr luxery dental lab menu",
    description:
      "Blog technique moderne avec MDX, recherche full-text, mode sombre et système de commentaires.",
    tags: ["Next.js", "MDX", "Tailwind", "Supabase"],
    image: "/project4.jpg",
    color: "#ff9800",
    links: {
      live: "https://mrluxury.great-site.net/",
      github: "",
    },
  },
  {
    id: 5,
    title: "resturant menu",
    description:
      "Réseau social minimaliste avec posts, stories, messagerie instantanée et notifications push.",
    tags: ["React", "Firebase", "Node.js", "WebSocket"],
    image: "/project5.jpg",
    color: "#4caf50",
    links: {
      live: "https://resturant-av.netlify.app/",
      github: "https://github.com/ibrom600/modern-resturant",
    },
  },
];

const filterTags = [
  "All",
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind",
  "zustand",
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.tags.includes(activeFilter));

  return (
    <section id="projects" className={`section ${styles.projects}`}>
      <div className="container">
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}>
          <span className="section-tag">Projects</span>
          <h2 className="section-title">
            My <span className="gradient-text">work</span>
          </h2>
          <p className="section-subtitle">
            A selection of projects I've worked on, demonstrating my expertise
            in front-end development.
          </p>
        </motion.div>

        <motion.div
          className={styles.filters}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}>
          {filterTags.map((tag) => (
            <button
              key={tag}
              className={`${styles.filterBtn} ${
                activeFilter === tag ? styles.filterActive : ""
              }`}
              onClick={() => setActiveFilter(tag)}>
              {tag}
            </button>
          ))}
        </motion.div>

        <motion.div className={styles.grid} layout>
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, i) => (
              <motion.div
                key={project.id}
                className={styles.projectCard}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}>
                <div
                  className={styles.projectImage}
                  style={{
                    background: `linear-gradient(135deg, ${project.color}22, ${project.color}44)`,
                  }}>
                  <div className={styles.projectOverlay}>
                    <div className={styles.projectLinks}>
                      <a
                        href={project.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.projectLink}>
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round">
                          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                          <polyline points="15 3 21 3 21 9"></polyline>
                          <line x1="10" y1="14" x2="21" y2="3"></line>
                        </svg>
                        Live
                      </a>
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.projectLink}>
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="currentColor">
                          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                        </svg>
                        Code
                      </a>
                    </div>
                  </div>
                  <div className={styles.projectIcon}>
                    <svg
                      width="48"
                      height="48"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke={project.color}
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round">
                      <polyline points="16 18 22 12 16 6"></polyline>
                      <polyline points="8 6 2 12 8 18"></polyline>
                    </svg>
                  </div>
                </div>
                <div className={styles.projectInfo}>
                  <h3 className={styles.projectTitle}>{project.title}</h3>
                  <p className={styles.projectDesc}>{project.description}</p>
                  <div className={styles.projectTags}>
                    {project.tags.map((tag) => (
                      <span key={tag} className={styles.projectTag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
