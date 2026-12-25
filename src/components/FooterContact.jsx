import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  AlertCircle,
  ArrowDownLeft,
  CheckCircle2,
  Send,
  X,
} from "lucide-react";
import MagneticButton from "./MagneticButton";
import { profile } from "../data/profile";

export default function FooterContact() {
  const footerRef = useRef(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [localTime, setLocalTime] = useState("");
  const [isMobile, setIsMobile] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    const updateClock = () => {
      const timeStr = new Date().toLocaleTimeString("en-US", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      });
      setLocalTime(`${timeStr} GMT+5:30`);
    };
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!modalOpen) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [modalOpen]);

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  const curveHeight = useTransform(smoothProgress, [0, 0.4], [isMobile ? 48 : 120, 0]);
  const titleY = useTransform(smoothProgress, [0.05, 0.5], [70, 0]);
  const titleOpacity = useTransform(smoothProgress, [0.05, 0.4], [0, 1]);
  const ruleScale = useTransform(smoothProgress, [0.2, 0.6], [0, 1]);
  const ctaScale = useTransform(smoothProgress, [0.2, 0.55], [0.65, 1]);
  const bottomY = useTransform(smoothProgress, [0.4, 0.8], [50, 0]);
  const bottomOpacity = useTransform(smoothProgress, [0.4, 0.7], [0, 1]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");

    if (!profile.web3formsAccessKey) {
      // No access key configured yet: open prefilled mailto as a helpful fallback
      const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name}`);
      const body = encodeURIComponent(
        `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
      );
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
      return;
    }

    const data = new FormData();
    data.append("access_key", profile.web3formsAccessKey);
    data.append("name", form.name);
    data.append("email", form.email);
    data.append("message", form.message);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      const json = await res.json();
      if (json.success) {
        setStatus("success");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const scrollToTop = () => {
    if (window.__smoothScrollTo) {
      window.__smoothScrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer id="contact" ref={footerRef} className="footer-contact">
      <motion.div
        style={{ height: isMobile ? 42 : curveHeight }}
        className="footer-curve-wrap"
      >
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="footer-curve-svg"
        >
          <path d="M0 120 Q720 0 1440 120 L1440 120 L0 120 Z" />
        </svg>
      </motion.div>

      <div className="container-editorial footer-inner">
        <motion.div
          style={{
            y: isMobile ? 0 : titleY,
            opacity: isMobile ? 1 : titleOpacity,
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <h2 className="text-display-xxl" style={{ color: "#fff" }}>
              Have something
            </h2>
            <h2
              className="text-display-xxl"
              style={{ color: "#fff", marginTop: "0.35rem" }}
            >
              in mind?
            </h2>
          </div>

          <ArrowDownLeft
            size={44}
            style={{
              color: "rgba(255,255,255,0.4)",
              marginTop: "0.75rem",
              flexShrink: 0,
            }}
          />
        </motion.div>

        <div className="footer-divider-wrap">
          <motion.div
            style={{
              scaleX: isMobile ? 1 : ruleScale,
              transformOrigin: "left",
            }}
            className="footer-rule"
          />
          <motion.div
            style={{ scale: isMobile ? 1 : ctaScale }}
            className="footer-cta-pos"
          >
            <MagneticButton
              strength={0.4}
              textStrength={0.2}
              onClick={() => setModalOpen(true)}
              className="btn-circular"
              aria-label="Open contact form"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") setModalOpen(true);
              }}
            >
              <span style={{ fontSize: "1.02rem", fontWeight: 500, textAlign: "center", padding: "0 0.5rem" }}>
                Write me
              </span>
            </MagneticButton>
          </motion.div>
        </div>

        <motion.div
          style={{
            y: isMobile ? 0 : bottomY,
            opacity: isMobile ? 1 : bottomOpacity,
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "1rem",
              marginBottom: "3.5rem",
            }}
          >
            <a href={`mailto:${profile.email}`} className="contact-pill-link">
              {profile.email}
            </a>
            {profile.phoneHref ? (
              <a href={profile.phoneHref} className="contact-pill-link">
                {profile.phone}
              </a>
            ) : (
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="contact-pill-link"
                style={{ background: "transparent", cursor: "pointer" }}
              >
                Send a message →
              </button>
            )}
          </div>

          <div className="footer-bottom-grid">
            <div>
              <span className="footer-meta-label">Built by</span>
              <span style={{ color: "#fff" }}>{profile.name}</span>
            </div>

            <div>
              <span className="footer-meta-label">India (IST)</span>
              <span className="text-mono" style={{ color: "#fff" }}>
                {localTime || "India (IST)"}
              </span>
            </div>

            <div style={{ justifySelf: "start" }}>
              <span className="footer-meta-label">Socials</span>
              <div style={{ display: "flex", alignItems: "center", gap: "1.25rem" }}>
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="footer-social-link"
                >
                  GitHub
                </a>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="footer-social-link"
                >
                  LinkedIn
                </a>
                <button
                  type="button"
                  onClick={scrollToTop}
                  className="footer-social-link"
                >
                  Top ↑
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {modalOpen && (
          <div className="modal-backdrop-wrap">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalOpen(false)}
              className="modal-backdrop"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
              className="modal-panel"
            >
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="modal-close"
                aria-label="Close"
              >
                <X size={24} />
              </button>

              <div style={{ marginBottom: "1.75rem" }}>
                <span
                  className="text-heading-sm"
                  style={{ color: "#999d9e", display: "block", marginBottom: "0.45rem" }}
                >
                  Contact
                </span>
                <h3
                  style={{
                    fontSize: "1.85rem",
                    fontWeight: 400,
                    color: "#fff",
                    letterSpacing: "-0.02em",
                  }}
                >
                  Send me a note.
                </h3>
              </div>

              {status === "success" ? (
                <div style={{ textAlign: "center", paddingBlock: "2rem" }}>
                  <CheckCircle2
                    size={48}
                    style={{ color: "#10B981", margin: "0 auto 1rem" }}
                  />
                  <h4
                    style={{
                      fontSize: "1.25rem",
                      color: "#fff",
                      fontWeight: 400,
                      marginBottom: "0.5rem",
                    }}
                  >
                    {profile.web3formsAccessKey
                      ? "Message sent"
                      : "Draft ready in your mail app"}
                  </h4>
                  <p style={{ color: "#999d9e", marginBottom: "1.5rem" }}>
                    {profile.web3formsAccessKey
                      ? "Thanks for writing. I'll reply soon."
                      : `Your email app should open with this message ready for ${profile.email}.`}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setStatus("");
                      setModalOpen(false);
                    }}
                    className="btn-editorial"
                    style={{ background: "#f97316", color: "#fff" }}
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  style={{ display: "flex", flexDirection: "column", gap: "1.15rem" }}
                >
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem" }}>
                    <label
                      htmlFor="modal-name"
                      className="text-heading-sm"
                      style={{ color: "#999d9e" }}
                    >
                      Name
                    </label>
                    <input
                      type="text"
                      id="modal-name"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className="input-editorial modal-input"
                    />
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem" }}>
                    <label
                      htmlFor="modal-email"
                      className="text-heading-sm"
                      style={{ color: "#999d9e" }}
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="modal-email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="your@email.com"
                      className="input-editorial modal-input"
                    />
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem" }}>
                    <label
                      htmlFor="modal-message"
                      className="text-heading-sm"
                      style={{ color: "#999d9e" }}
                    >
                      Message
                    </label>
                    <textarea
                      id="modal-message"
                      required
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="What are you working on?"
                      className="input-editorial modal-input"
                      style={{ resize: "vertical" }}
                    />
                  </div>

                  {status === "error" && (
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                        fontSize: "0.88rem",
                        color: "#f87171",
                      }}
                    >
                      <AlertCircle size={16} />
                      <span>
                        Couldn&apos;t send right now. Email {profile.email} directly.
                      </span>
                    </div>
                  )}

                  <div style={{ paddingTop: "0.5rem" }}>
                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="btn-editorial"
                      style={{
                        width: "100%",
                        background: "#f97316",
                        color: "#fff",
                      }}
                    >
                      <Send size={16} />
                      <span>
                        {status === "submitting" ? "Sending…" : "Send message"}
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </footer>
  );
}
