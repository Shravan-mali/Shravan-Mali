import { motion } from "framer-motion";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";
import MagneticButton from "./MagneticButton";
import { profile } from "../data/profile";

const spring = { type: "spring", bounce: 0, duration: 0.55 };

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { ...spring, delay },
});

export default function Hero() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = id === "home" ? 0 : el.offsetTop - 24;
    if (window.__smoothScrollTo) {
      window.__smoothScrollTo(top);
    } else {
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="hero-section">
      <div className="container-editorial">
        <div className="hero-grid">
          <motion.div {...fadeUp(0)}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.55rem",
                marginBottom: "1.5rem",
              }}
            >
              <span
                className="dot-blue"
                style={{ width: "9px", height: "9px" }}
              />
              <span className="text-heading-sm text-muted">{profile.eyebrow}</span>
            </div>

            <h1 className="text-display-xl text-ink" style={{ marginBottom: "1.25rem" }}>
              {profile.heroTitleStart}
              <br />
              <span style={{ color: "var(--accent-blue)" }}>
                {profile.heroTitleHighlight}
              </span>
            </h1>

            <h2
              className="text-heading-md text-muted"
              style={{ marginBottom: "1.5rem", maxWidth: "40rem" }}
            >
              {profile.headline}
            </h2>

            <p
              className="text-body-large text-muted"
              style={{ maxWidth: "40rem", marginBottom: "2.5rem" }}
            >
              {profile.bio}
            </p>

            <div
              style={{
                display: "flex",
                gap: "1.5rem",
                alignItems: "center",
                flexWrap: "wrap",
              }}
            >
              <MagneticButton
                className="btn-circular"
                strength={0.4}
                textStrength={0.2}
                onClick={() => scrollTo("contact")}
                aria-label="Message me"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") scrollTo("contact");
                }}
              >
                <span style={{ fontSize: "1.02rem", fontWeight: 500 }}>Message me</span>
                <span style={{ fontSize: "0.85rem", opacity: 0.9, marginTop: "2px" }}>
                  →
                </span>
              </MagneticButton>

              <button
                type="button"
                onClick={() => scrollTo("projects")}
                className="btn-outline-editorial"
              >
                See my work ↓
              </button>
            </div>
          </motion.div>

          <motion.div {...fadeUp(0.15)} className="hero-meta-col">
            <div className="hero-meta-stack">
              <div>
                <span
                  className="text-heading-sm text-muted"
                  style={{ display: "block", marginBottom: "0.35rem" }}
                >
                  Based in
                </span>
                <span className="text-body text-ink">{profile.location}</span>
              </div>

              <div>
                <span
                  className="text-heading-sm text-muted"
                  style={{ display: "block", marginBottom: "0.35rem" }}
                >
                  Status
                </span>
                <div style={{ display: "flex", alignItems: "center", gap: "0.55rem" }}>
                  <span
                    className="dot-green pulse"
                    style={{ width: "8px", height: "8px" }}
                  />
                  <span className="text-body text-ink">{profile.status}</span>
                </div>
              </div>

              <div
                style={{
                  paddingTop: "1.5rem",
                  borderTop: "1px solid var(--border-subtle)",
                }}
              >
                <span
                  className="text-heading-sm text-muted"
                  style={{ display: "block", marginBottom: "0.95rem" }}
                >
                  Links
                </span>
                <div style={{ display: "flex", gap: "1.75rem", flexWrap: "wrap" }}>
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="social-inline-link"
                  >
                    <GithubIcon size={16} />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="social-inline-link"
                  >
                    <LinkedinIcon size={16} />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
