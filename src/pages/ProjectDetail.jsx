import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Gamepad2,
  Lock,
  RotateCw,
  Sparkles,
  Terminal,
} from "lucide-react";
import MagneticButton from "../components/MagneticButton";
import projects from "../data/projects";

const spring = { type: "spring", bounce: 0, duration: 0.5 };

function countSOS(board) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  return lines.filter(
    ([a, b, c]) => board[a] === "S" && board[b] === "O" && board[c] === "S"
  ).length;
}

function SosPreview() {
  const [letter, setLetter] = useState("S");
  const [board, setBoard] = useState([
    "S",
    "O",
    "",
    "",
    "O",
    "",
    "",
    "",
    "S",
  ]);
  const sosCount = countSOS(board);

  const place = (idx) => {
    if (board[idx]) return;
    const next = [...board];
    next[idx] = letter;
    setBoard(next);
  };

  const reset = () => {
    setBoard(["S", "O", "", "", "O", "", "", "", "S"]);
  };

  return (
    <div className="case-window-body">
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "0.75rem",
          paddingBottom: "1rem",
          borderBottom: "1px solid rgba(255,255,255,0.1)",
          fontSize: "0.8rem",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <Gamepad2 size={16} style={{ color: "#f97316" }} />
          <span style={{ fontWeight: 700 }}>SOS ARENA — MINI PREVIEW</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem", color: "#9ca3af" }}>
          <span>
            SOS Formed: <strong style={{ color: "#10B981" }}>{sosCount}</strong>
          </span>
          <button
            type="button"
            onClick={reset}
            style={{
              background: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.15)",
              color: "#fff",
              borderRadius: "6px",
              padding: "0.25rem 0.65rem",
              fontSize: "0.74rem",
            }}
          >
            Reset
          </button>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          marginBlock: "1.5rem",
        }}
      >
        <div style={{ display: "flex", gap: "0.5rem", marginBottom: "0.5rem" }}>
          {["S", "O"].map((ch) => (
            <button
              key={ch}
              type="button"
              onClick={() => setLetter(ch)}
              style={{
                padding: "0.35rem 1.1rem",
                borderRadius: "8px",
                border: `1px solid ${letter === ch ? "#f97316" : "rgba(255,255,255,0.15)"}`,
                background: letter === ch ? "#f97316" : "rgba(255,255,255,0.05)",
                color: "#fff",
                fontWeight: 600,
                fontSize: "0.82rem",
              }}
            >
              Place {ch}
            </button>
          ))}
        </div>

        <div className="sos-board">
          {board.map((val, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => place(idx)}
              className="sos-cell"
              style={{
                color: val === "S" ? "#60a5fa" : val === "O" ? "#34d399" : "#fff",
              }}
            >
              {val || "·"}
            </button>
          ))}
        </div>
      </div>

      <div
        style={{
          paddingTop: "1rem",
          borderTop: "1px solid rgba(255,255,255,0.1)",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          gap: "0.5rem",
          fontSize: "0.78rem",
          color: "#9ca3af",
        }}
      >
        <span>Click an empty tile to complete S-O-S lines</span>
        <span style={{ color: "#10B981" }}>Offline & Online Ready ✓</span>
      </div>
    </div>
  );
}

function FeedCraftsWorkflowPreview() {
  const steps = [
    { step: "01. Topic & Script", state: "Done", detail: "Generated retention-focused hook & beats", color: "#10B981" },
    { step: "02. Media & Voice", state: "Done", detail: "Assembled visual timeline + narration sync", color: "#10B981" },
    { step: "03. YouTube Metadata", state: "Ready", detail: "Title, tags, description & thumbnail bound", color: "#f97316" },
    { step: "04. Publish & Analyze", state: "Scheduled", detail: "Queued via YouTube Data API + metrics hook", color: "#FFBD2E" },
  ];

  return (
    <div className="case-window-body">
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.5rem",
          color: "#60a5fa",
          fontSize: "0.8rem",
          marginBottom: "1.25rem",
        }}
      >
        <Sparkles size={16} />
        <span>[feedcrafts] YouTube workflow stages:</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
        {steps.map((item) => (
          <div
            key={item.step}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "0.75rem",
              padding: "1rem 1.15rem",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "10px",
            }}
          >
            <div>
              <div style={{ color: "#fff", fontSize: "0.88rem", fontWeight: 600 }}>
                {item.step}
              </div>
              <div style={{ color: "#9ca3af", fontSize: "0.78rem", marginTop: "0.15rem" }}>
                {item.detail}
              </div>
            </div>
            <span
              style={{
                fontSize: "0.72rem",
                padding: "0.22rem 0.65rem",
                borderRadius: "9999px",
                color: item.color,
                background: `${item.color}1f`,
                border: `1px solid ${item.color}4d`,
              }}
            >
              {item.state}
            </span>
          </div>
        ))}
      </div>

      <div
        style={{
          marginTop: "1.5rem",
          paddingTop: "1rem",
          borderTop: "1px solid rgba(255,255,255,0.1)",
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "0.5rem",
          fontSize: "0.78rem",
          color: "#9ca3af",
        }}
      >
        <span>Workflow: Draft → Render → Upload → Stats</span>
        <span style={{ color: "#10B981" }}>Ready</span>
      </div>
    </div>
  );
}

function FeedCraftsPreview() {
  const [loaded, setLoaded] = useState(false);
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== "undefined" && window.innerWidth < 640
  );
  const [showEmbedOnMobile, setShowEmbedOnMobile] = useState(false);

  useEffect(() => {
    const update = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  if (isMobile && !showEmbedOnMobile) {
    return (
      <div className="fc-mobile-card">
        <span className="fc-mobile-pill text-mono">feedcrafts.in</span>
        <h3 className="fc-mobile-title">Built for creators, faster in one tab</h3>
        <p className="fc-mobile-desc">
          Draft, edit, automate, and publish YouTube videos with FeedCrafts. Open the
          live site for the full mobile experience.
        </p>
        <div className="fc-mobile-actions">
          <a
            href="https://feedcrafts.in"
            target="_blank"
            rel="noopener noreferrer"
            className="cert-view-btn"
          >
            <span>Open feedcrafts.in</span>
            <ArrowUpRight size={15} />
          </a>
          <button
            type="button"
            onClick={() => setShowEmbedOnMobile(true)}
            className="fc-mode-btn"
          >
            Load preview here
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fc-preview-shell">
      {isMobile && (
        <div className="fc-preview-toolbar">
          <button
            type="button"
            onClick={() => setShowEmbedOnMobile(false)}
            className="fc-mode-btn"
          >
            ← Back
          </button>
          <a
            href="https://feedcrafts.in"
            target="_blank"
            rel="noopener noreferrer"
            className="fc-open-link"
          >
            Open ↗
          </a>
        </div>
      )}

      <div
        className="fc-iframe-stage"
        style={{ height: "clamp(420px, 68dvh, 620px)" }}
      >
        {!loaded && (
          <div className="fc-loading-overlay text-mono">
            <span className="dot-blue ping" />
            <span>Connecting to feedcrafts.in…</span>
          </div>
        )}
        <iframe
          id="feedcrafts-preview-frame"
          src="https://feedcrafts.in"
          title="FeedCrafts Live Website"
          onLoad={() => setLoaded(true)}
          sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
          loading="lazy"
          style={{
            width: "100%",
            height: "100%",
            maxWidth: "none",
            border: 0,
            display: "block",
            background: "#fff",
          }}
        />
      </div>
    </div>
  );
}

function IpReconPreview() {
  return (
    <div className="case-window-body" style={{ padding: "1.25rem" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.5rem",
          color: "#10B981",
          fontSize: "0.78rem",
          marginBottom: "0.9rem",
          flexWrap: "wrap",
        }}
      >
        <Terminal size={15} />
        <span>kali@kali:~/cyber_toolkit$ python3 ip_recon_tool.py</span>
      </div>

      <pre
        style={{
          background: "#07080a",
          border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: "10px",
          padding: "1.1rem",
          fontSize: "clamp(0.66rem, 1.45vw, 0.8rem)",
          lineHeight: 1.55,
          color: "#e5e7eb",
          overflowX: "auto",
          margin: 0,
        }}
      >{`============================================================
        ADVANCED CYBER INTELLIGENCE TOOLKIT
============================================================
Choose Option : 2
Enter Public IP Address : 1.1.1.1

============================================================
              IP INTELLIGENCE REPORT
============================================================
IP Address        : 1.1.1.1
Hostname          : one.one.one.one

LOCATION
------------------------------------------------------------
Country           : Australia
Country Code      : AU
Region            : Queensland
City              : South Brisbane
ZIP Code          : 4101

COORDINATES
------------------------------------------------------------
Latitude          : -27.46333
Longitude         : 153.01666
Time Zone         : +10:00

NETWORK
------------------------------------------------------------
ASN               : AS13335
AS Name           : CloudFlare Inc
ISP               : N/A
Usage Type        : N/A

SECURITY
------------------------------------------------------------
Proxy             : False
Risk Score        : 10/100
Risk Level        : LOW

PERFORMANCE
------------------------------------------------------------
Response Time     : 0.51 sec
Generated Time    : 25-12-2026 03:50:04
============================================================

`}<span style={{ color: "#10B981" }}>{`[✓] TXT Report Saved  : ip_report.txt
[✓] JSON Report Saved : ip_report.json`}</span></pre>
    </div>
  );
}

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id) || projects[0];

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    window.__smoothScrollTo?.(0);
  }, [id]);

  return (
    <div className="case-page">
      <div className="container-editorial">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={spring}
          style={{ marginBottom: "2.5rem" }}
        >
          <Link to="/" state={{ scrollTo: "projects-list" }} className="back-link">
            <ArrowLeft size={16} />
            <span>All projects</span>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...spring, delay: 0.05 }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.85rem",
              flexWrap: "wrap",
              marginBottom: "0.9rem",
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
            <span className="text-mono text-muted" style={{ fontSize: "0.76rem" }}>
              {project.indexLabel} / 0{projects.length}
            </span>
          </div>

          <h1 className="text-display-xl text-ink" style={{ marginBottom: "0.9rem" }}>
            {project.name}
          </h1>

          <p
            className="text-heading-md text-muted"
            style={{ maxWidth: "48rem", fontWeight: 400 }}
          >
            {project.subtitle}
          </p>

          <div className="case-meta-grid">
            <div>
              <span className="section-eyebrow" style={{ marginBottom: "0.25rem" }}>
                Role
              </span>
              <span className="text-ink" style={{ fontWeight: 500 }}>
                {project.role}
              </span>
            </div>
            <div>
              <span className="section-eyebrow" style={{ marginBottom: "0.25rem" }}>
                Platform
              </span>
              <span className="text-ink" style={{ fontWeight: 500 }}>
                {project.platform}
              </span>
            </div>
            <div>
              <span className="section-eyebrow" style={{ marginBottom: "0.25rem" }}>
                Stack
              </span>
              <span className="text-ink" style={{ fontWeight: 500 }}>
                {project.stack}
              </span>
            </div>
            <div>
              <span className="section-eyebrow" style={{ marginBottom: "0.25rem" }}>
                {project.id === "ip-recon-tool" ? "Repository" : "Link"}
              </span>
              {project.linkUrl ? (
                <a
                  href={project.linkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent text-mono"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.3rem",
                    fontWeight: 500,
                  }}
                >
                  <span>{project.linkLabel}</span>
                  <ArrowUpRight size={14} />
                </a>
              ) : (
                <span className="text-muted text-mono">{project.linkLabel}</span>
              )}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...spring, delay: 0.1 }}
          className="case-window"
        >
          <div className="case-window-bar">
            <div className="traffic-lights">
              <span className="tl-dot" style={{ background: "#FF5F56" }} />
              <span className="tl-dot" style={{ background: "#FFBD2E" }} />
              <span className="tl-dot" style={{ background: "#27C93F" }} />
              <span
                className="text-mono text-muted"
                style={{ fontSize: "0.75rem", marginLeft: "0.65rem" }}
              >
                {project.id === "feedcrafts"
                  ? "feedcrafts.in"
                  : `${project.name} — Preview`}
              </span>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
              {project.id === "feedcrafts" ? (
                <>
                  <Lock size={13} style={{ color: "#10B981" }} />
                  <button
                    type="button"
                    onClick={() => {
                      const frame = document.getElementById("feedcrafts-preview-frame");
                      if (frame) frame.src = "https://feedcrafts.in";
                    }}
                    title="Reload preview"
                    style={{
                      background: "transparent",
                      border: "none",
                      color: "var(--muted-ink)",
                    }}
                  >
                    <RotateCw size={14} />
                  </button>
                  <a
                    href="https://feedcrafts.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Open in new tab"
                    style={{ color: "var(--muted-ink)" }}
                  >
                    <ExternalLink size={15} />
                  </a>
                </>
              ) : (
                <span
                  className="text-mono"
                  style={{
                    fontSize: "0.7rem",
                    padding: "0.2rem 0.55rem",
                    borderRadius: "4px",
                    background: "rgba(16,185,129,0.14)",
                    color: "#10B981",
                    border: "1px solid rgba(16,185,129,0.3)",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.3rem",
                  }}
                >
                  <CheckCircle2 size={12} />
                  <span>Preview</span>
                </span>
              )}
            </div>
          </div>

          {project.id === "sos-arena" && <SosPreview />}
          {project.id === "feedcrafts" && (
            <>
              <FeedCraftsPreview />
              <FeedCraftsWorkflowPreview />
            </>
          )}
          {project.id === "ip-recon-tool" && <IpReconPreview />}

          {project.linkUrl && (
            <div className="case-floating-cta">
              <a
                href={
                  project.id === "ip-recon-tool"
                    ? `${project.linkUrl}#readme`
                    : project.linkUrl
                }
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${project.name}`}
              >
                <MagneticButton
                  strength={0.38}
                  textStrength={0.2}
                  className="btn-circular"
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
                    <span style={{ fontSize: "1.05rem" }}>
                      {project.id === "ip-recon-tool" ? "Readme" : "Open site"}
                    </span>
                    <ArrowUpRight size={18} />
                  </div>
                </MagneticButton>
              </a>
            </div>
          )}
        </motion.div>

        <div className="case-narrative">
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={spring}
          >
            <span className="section-eyebrow" style={{ marginBottom: "1rem" }}>
              Why I built it
            </span>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {project.problem.map((para) => (
                <p
                  key={para}
                  className="text-body-large text-muted"
                  style={{ lineHeight: 1.75 }}
                >
                  {para}
                </p>
              ))}
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={spring}
          >
            <span className="section-eyebrow" style={{ marginBottom: "1rem" }}>
              How it works
            </span>
            <ul
              style={{
                listStyle: "none",
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
              }}
            >
              {project.approach.map((point) => (
                <li
                  key={point}
                  className="text-body-large text-muted"
                  style={{ display: "flex", alignItems: "flex-start", gap: "0.85rem" }}
                >
                  <span
                    style={{
                      color: project.badgeColor,
                      fontWeight: 700,
                      lineHeight: 1.5,
                    }}
                  >
                    •
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={spring}
          >
            <span className="section-eyebrow" style={{ marginBottom: "1rem" }}>
              Outcome
            </span>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {project.result.map((para) => (
                <p
                  key={para}
                  className="text-body-large text-muted"
                  style={{ lineHeight: 1.75 }}
                >
                  {para}
                </p>
              ))}
            </div>
          </motion.section>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={spring}
            className="case-metrics-grid"
          >
            {project.metrics.map((metric) => (
              <div key={metric.label}>
                <span
                  className="text-mono"
                  style={{
                    display: "block",
                    fontSize: "clamp(1.75rem, 3vw, 2.35rem)",
                    color: metric.color,
                    lineHeight: 1.15,
                  }}
                >
                  {metric.value}
                </span>
                <span
                  className="text-mono text-muted"
                  style={{
                    display: "block",
                    marginTop: "0.35rem",
                    fontSize: "0.72rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                  }}
                >
                  {metric.label}
                </span>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={spring}
            style={{
              paddingTop: "2.5rem",
              borderTop: "1px solid var(--border-subtle)",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "1rem",
            }}
          >
            <Link to="/" state={{ scrollTo: "projects-list" }} className="back-link">
              <ArrowLeft size={16} />
              <span>Back to projects</span>
            </Link>

            {project.linkUrl && (
              <a
                href={project.linkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-editorial"
              >
                <span>Open {project.name}</span>
                <ArrowUpRight size={16} />
              </a>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
