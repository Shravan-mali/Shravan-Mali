import { motion } from "framer-motion";
import {
  Atom,
  Code2,
  Database,
  Gamepad2,
  GitBranch,
  Globe,
  Layers,
  Monitor,
  Palette,
  Server,
  Shield,
  Smartphone,
  Sparkles,
  Terminal,
  Video,
} from "lucide-react";
import { profile, skillCategories, workflowTools } from "../data/profile";
import shravanPhoto from "../assets/shravan.jpg";

const iconMap = {
  code: Code2,
  react: Atom,
  terminal: Terminal,
  smartphone: Smartphone,
  server: Server,
  git: GitBranch,
  sparkles: Sparkles,
  video: Video,
  shield: Shield,
  layers: Layers,
  gamepad: Gamepad2,
  globe: Globe,
  palette: Palette,
  database: Database,
  monitor: Monitor,
};

const spring = { type: "spring", bounce: 0, duration: 0.5 };

export default function About() {
  return (
    <section id="about" className="editorial-section">
      <div className="container-editorial about-stack">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={spring}
        >
          <span className="section-eyebrow">About</span>
          <h2 className="text-display-xl text-ink" style={{ marginBottom: "0.75rem" }}>
            A bit about me
          </h2>
          <p className="text-body-large text-muted" style={{ maxWidth: "38rem" }}>
            What I build, what I use, and how I spend my coding time.
          </p>
        </motion.div>

        <div className="about-bio-grid">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...spring, delay: 0.08 }}
            style={{ display: "flex", flexDirection: "column", gap: "2.25rem" }}
          >
            <div>
              <h3 className="text-display-md text-ink" style={{ marginBottom: "0.35rem" }}>
                {profile.name}
              </h3>
              <p className="text-heading-sm text-accent">{profile.location}</p>
            </div>

            <p className="text-body-large text-muted" style={{ lineHeight: 1.72 }}>
              {profile.aboutBio}
            </p>

            <div>
              <span
                className="text-heading-sm text-muted"
                style={{ display: "block", marginBottom: "0.65rem" }}
              >
                Education
              </span>
              <p className="text-body text-ink" style={{ marginBottom: "0.2rem" }}>
                {profile.education.degree}
              </p>
              <p className="text-body-sm text-muted">{profile.education.institution}</p>
            </div>

            <div>
              <span
                className="text-heading-sm text-muted"
                style={{ display: "block", marginBottom: "0.65rem" }}
              >
                What I enjoy working on
              </span>
              <div style={{ display: "flex", flexDirection: "column" }}>
                {profile.interests.map((item, idx) => (
                  <span
                    key={item}
                    className="text-body text-muted"
                    style={{
                      paddingBlock: "0.75rem",
                      borderTop: idx === 0 ? "1px solid var(--border-subtle)" : "none",
                      borderBottom: "1px solid var(--border-subtle)",
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <p className="quote-block">{profile.note}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...spring, delay: 0.16 }}
            style={{ display: "flex", justifyContent: "center", width: "100%" }}
          >
            <div className="profile-card">
              <div className="profile-photo-stage">
                <div className="profile-photo-ring">
                  <img
                    src={shravanPhoto}
                    alt={profile.name}
                    className="profile-photo-img"
                  />
                </div>
                <span className="profile-photo-caption">
                  Flutter · React · Python
                </span>
              </div>

              <div className="profile-card-footer">
                <div>
                  <h4
                    className="text-body text-ink"
                    style={{ fontWeight: 500, lineHeight: 1.25 }}
                  >
                    {profile.name}
                  </h4>
                  <p className="text-body-sm text-muted">{profile.location}</p>
                </div>
                <div className="avail-badge">
                  <span className="dot-green pulse" />
                  <span>Open</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={spring}
        >
          <span className="section-eyebrow">Stack</span>
          <h3 className="text-display-md text-ink" style={{ marginBottom: "0.5rem" }}>
            What I use
          </h3>
          <p className="text-body text-muted" style={{ marginBottom: "2rem" }}>
            Languages, frameworks, and APIs from my recent projects.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "3rem" }}>
            {skillCategories.map((group) => (
              <div key={group.category}>
                <span
                  className="text-heading-sm text-muted"
                  style={{ display: "block", marginBottom: "0.9rem" }}
                >
                  {group.category}
                </span>
                <div className="hairline-grid">
                  {group.items.map((skill) => {
                    const Icon = iconMap[skill.key] || Code2;
                    return (
                      <div key={skill.name} className="tech-item">
                        <div className="tech-icon-wrap">
                          <Icon size={34} style={{ color: skill.color }} strokeWidth={1.7} />
                        </div>
                        <div>
                          <p
                            className="text-body text-ink"
                            style={{ marginBottom: "0.18rem", fontWeight: 500 }}
                          >
                            {skill.name}
                          </p>
                          <p className="text-heading-sm text-muted">{skill.tag}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={spring}
        >
          <span className="section-eyebrow">Setup</span>
          <h3 className="text-display-md text-ink" style={{ marginBottom: "0.5rem" }}>
            Daily tools
          </h3>
          <p className="text-body text-muted" style={{ marginBottom: "2rem" }}>
            The apps I keep open while building.
          </p>
          <div className="hairline-grid hairline-grid-wide">
            {workflowTools.map((tool) => {
              const Icon = iconMap[tool.key] || Code2;
              return (
                <div key={tool.name} className="tech-item">
                  <div className="tech-icon-wrap">
                    <Icon size={36} style={{ color: tool.color }} strokeWidth={1.7} />
                  </div>
                  <div>
                    <p
                      className="text-body text-ink"
                      style={{ marginBottom: "0.18rem", fontWeight: 500 }}
                    >
                      {tool.name}
                    </p>
                    <p className="text-heading-sm text-muted">{tool.role}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
