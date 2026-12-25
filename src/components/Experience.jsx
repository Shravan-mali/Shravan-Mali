import { useState } from "react";
import { motion } from "framer-motion";
import { Eye } from "lucide-react";
import ProtectedPdfModal from "./ProtectedPdfModal";
import { experiences } from "../data/profile";

const spring = { type: "spring", bounce: 0, duration: 0.5 };

export default function Experience() {
  const [activeDoc, setActiveDoc] = useState(null);

  return (
    <section id="experience" className="editorial-section">
      <div className="container-editorial">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={spring}
          className="section-header"
        >
          <span className="section-eyebrow">Experience</span>
          <h2 className="text-display-xl text-ink" style={{ marginBottom: "0.75rem" }}>
            Where I&apos;ve learned &amp; built
          </h2>
          <p className="text-body-large text-muted" style={{ maxWidth: "40rem" }}>
            15-day skill-based cybersecurity training with certificate attached below.
          </p>
        </motion.div>

        <div>
          {experiences.map((exp, idx) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...spring, delay: idx * 0.08 }}
              className="experience-row"
            >
              <div className="experience-top">
                <h3 className="text-heading-md text-ink" style={{ fontWeight: 500 }}>
                  {exp.company}
                </h3>
                <span className="text-heading-sm text-accent">{exp.period}</span>
              </div>

              <p className="text-body-large text-ink" style={{ marginBottom: "0.25rem" }}>
                {exp.title} · <span className="text-muted">{exp.type}</span>
              </p>

              <p className="text-body-sm text-muted" style={{ marginBottom: "1.4rem" }}>
                {exp.location}
              </p>

              {exp.description && (
                <p
                  className="text-body text-muted"
                  style={{ marginBottom: "1.25rem", maxWidth: "54rem" }}
                >
                  {exp.description}
                </p>
              )}

              <ul className="experience-bullets">
                {exp.bulletPoints.map((point) => (
                  <li key={point} className="text-body">
                    {point}
                  </li>
                ))}
              </ul>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: "1rem",
                }}
              >
                <div style={{ display: "flex", gap: "0.65rem", flexWrap: "wrap" }}>
                  {exp.skills.map((skill) => (
                    <span key={skill} className="skill-chip">
                      {skill}
                    </span>
                  ))}
                </div>

                {exp.certificatePdf && (
                  <button
                    type="button"
                    onClick={() =>
                      setActiveDoc({
                        title: exp.certificateTitle || `${exp.company} — Certificate`,
                        meta: `${exp.company} · ${exp.period}`,
                        pdfFile: exp.certificatePdf,
                      })
                    }
                    className="cert-view-btn"
                  >
                    <Eye size={15} />
                    <span>View certificate</span>
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <ProtectedPdfModal item={activeDoc} onClose={() => setActiveDoc(null)} />
    </section>
  );
}
