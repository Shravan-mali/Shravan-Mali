import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import FloatingIconsBanner from "./FloatingIconsBanner";
import ProjectCursorCard from "./ProjectCursorCard";
import projects from "../data/projects";

const spring = { type: "spring", bounce: 0, duration: 0.5 };

export default function Projects() {
  const scrollToList = () => {
    const el = document.getElementById("projects-list");
    if (!el) return;
    const top = el.offsetTop - 90;
    if (window.__smoothScrollTo) {
      window.__smoothScrollTo(top);
    } else {
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <section id="projects" className="editorial-section projects-section-wrap">
      <FloatingIconsBanner
        eyebrow="Work"
        title="Projects"
        subtitle="Mobile games, video automation tools, and Python scripts I've built. Move your cursor near the icons, then open any project below."
        ctaText="See projects ↓"
        onCtaClick={scrollToList}
      />

      <div id="projects-list" className="container-editorial projects-list-wrap">
        <div className="projects-stack">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...spring, delay: idx * 0.06 }}
            >
              <Link
                to={`/project/${project.id}`}
                className="project-card-link"
                aria-label={`View ${project.name} details`}
              >
                <ProjectCursorCard
                  projectName={project.cursorName}
                  cursorColor="#f97316"
                  className="project-case-card"
                >
                  <div className="project-case-top">
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.75rem",
                        flexWrap: "wrap",
                      }}
                    >
                      <span
                        className="project-badge"
                        style={{
                          color: project.badgeColor,
                          backgroundColor: `${project.badgeColor}1a`,
                          border: `1px solid ${project.badgeColor}4d`,
                        }}
                      >
                        {project.badge}
                      </span>
                      <span
                        className="text-mono text-muted"
                        style={{ fontSize: "0.76rem" }}
                      >
                        {project.metaLine}
                      </span>
                    </div>

                    <span className="project-read-more">
                      <span>View details</span>
                      <ArrowUpRight size={16} />
                    </span>
                  </div>

                  <h3 className="project-case-title">{project.name}</h3>
                  <p className="project-case-desc">{project.description}</p>

                  <div className="project-tags-row">
                    {project.tags.map((tag) => (
                      <span key={tag} className="project-tag-pill">
                        {tag}
                      </span>
                    ))}
                  </div>
                </ProjectCursorCard>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
