import { useState } from "react";
import { motion } from "framer-motion";
import { Award, Eye } from "lucide-react";
import ProtectedPdfModal from "./ProtectedPdfModal";
import { certificates } from "../data/profile";

const spring = { type: "spring", bounce: 0, duration: 0.5 };

export default function Certificates() {
  const [activeDoc, setActiveDoc] = useState(null);

  return (
    <section id="certificates" className="editorial-section">
      <div className="container-editorial">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={spring}
          className="section-header"
        >
          <span className="section-eyebrow">Certificates</span>
          <h2 className="text-display-xl text-ink" style={{ marginBottom: "0.75rem" }}>
            Courses &amp; certifications
          </h2>
          <p className="text-body-large text-muted" style={{ maxWidth: "40rem" }}>
            Verified certificates I&apos;ve completed along the way. Open any card for a
            view-only preview.
          </p>
        </motion.div>

        <div className="certs-grid">
          {certificates.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...spring, delay: idx * 0.08 }}
              className="cert-card"
            >
              <div className="cert-card-top">
                <div className="cert-issuer-wrap">
                  <span
                    className="cert-icon-box"
                    style={{
                      color: cert.accent,
                      background: `${cert.accent}14`,
                      border: `1px solid ${cert.accent}33`,
                    }}
                  >
                    <Award size={20} />
                  </span>
                  <div>
                    <p className="cert-issuer">{cert.issuer}</p>
                    <p className="text-mono cert-date">{cert.date}</p>
                  </div>
                </div>
              </div>

              <h3 className="cert-title">{cert.title}</h3>
              <p className="cert-subtitle">{cert.subtitle}</p>
              <p className="cert-summary">{cert.summary}</p>

              {cert.pdfFile && (
                <div className="cert-footer">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveDoc({
                        title: cert.title,
                        meta: `${cert.issuer} · ${cert.date}`,
                        pdfFile: cert.pdfFile,
                      })
                    }
                    className="cert-view-btn"
                  >
                    <Eye size={15} />
                    <span>View certificate</span>
                  </button>
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </div>

      <ProtectedPdfModal item={activeDoc} onClose={() => setActiveDoc(null)} />
    </section>
  );
}
