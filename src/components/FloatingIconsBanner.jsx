import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import {
  Atom,
  Bot,
  Code2,
  Cpu,
  Database,
  Gamepad2,
  GitBranch,
  Globe,
  Layers,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Terminal,
  Video,
  Workflow,
  Zap,
} from "lucide-react";

const FLOATING_ICONS = [
  { id: 1, icon: Smartphone, color: "#02569B", label: "Flutter", pos: { top: "10%", left: "8%" } },
  { id: 2, icon: Atom, color: "#0891B2", label: "React", pos: { top: "16%", right: "8%" } },
  { id: 3, icon: Terminal, color: "#3776AB", label: "Python", pos: { bottom: "14%", left: "9%" } },
  { id: 4, icon: Video, color: "#EF4444", label: "YouTube API", pos: { bottom: "12%", right: "10%" } },
  { id: 5, icon: GitBranch, color: "#F05032", label: "Git", pos: { top: "7%", left: "27%" }, hideSm: true },
  { id: 6, icon: Bot, color: "#f97316", label: "AI Agents", pos: { top: "8%", right: "26%" }, hideSm: true },
  { id: 7, icon: Gamepad2, color: "#2563EB", label: "SOS Arena", pos: { bottom: "9%", left: "26%" }, hideSm: true },
  { id: 8, icon: Sparkles, color: "#7C3AED", label: "FeedCrafts", pos: { top: "40%", left: "12%" }, hideSm: true },
  { id: 9, icon: ShieldCheck, color: "#10B981", label: "IP Recon", pos: { bottom: "20%", right: "24%" }, hideSm: true },
  { id: 10, icon: Database, color: "#4169E1", label: "Database", pos: { bottom: "7%", left: "49%" }, hideSm: true },
  { id: 11, icon: Layers, color: "#6366F1", label: "SaaS", pos: { top: "46%", right: "5%" } },
  { id: 12, icon: Code2, color: "#141517", label: "JavaScript", pos: { top: "56%", left: "4%" } },
  { id: 13, icon: Globe, color: "#0EA5E9", label: "Web Apps", pos: { top: "6%", left: "51%" }, hideSm: true },
  { id: 14, icon: Workflow, color: "#F59E0B", label: "Pipelines", pos: { top: "24%", right: "18%" }, hideSm: true },
  { id: 15, icon: Cpu, color: "#EC4899", label: "Automation", pos: { bottom: "32%", left: "20%" }, hideSm: true },
  { id: 16, icon: Zap, color: "#f97316", label: "Performance", pos: { bottom: "34%", right: "15%" }, hideSm: true },
];

function RepellingIcon({ mouseRef, item, index }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 20 });
  const springY = useSpring(y, { stiffness: 300, damping: 20 });

  useEffect(() => {
    const handleMove = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = mouseRef.current.x - cx;
      const dy = mouseRef.current.y - cy;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < 150) {
        const angle = Math.atan2(dy, dx);
        const force = (1 - distance / 150) * 50;
        x.set(-Math.cos(angle) * force);
        y.set(-Math.sin(angle) * force);
      } else {
        x.set(0);
        y.set(0);
      }
    };

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [x, y, mouseRef]);

  const IconComp = item.icon;
  // Deterministic per-icon duration so animation feels organic without Math.random() in render
  const floatDuration = 5.4 + ((index * 1.37) % 4.5);

  return (
    <motion.div
      ref={ref}
      className={`floating-icon-pos ${item.hideSm ? "floating-icon-hide-sm" : ""}`}
      style={{
        ...item.pos,
        x: springX,
        y: springY,
      }}
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        delay: index * 0.05,
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <motion.div
        className="floating-icon-card"
        title={item.label}
        aria-label={item.label}
        animate={{
          y: [0, -8, 0, 8, 0],
          x: [0, 6, 0, -6, 0],
          rotate: [0, 5, 0, -5, 0],
        }}
        transition={{
          duration: floatDuration,
          repeat: Infinity,
          repeatType: "mirror",
          ease: "easeInOut",
        }}
      >
        <IconComp size={28} style={{ color: item.color }} strokeWidth={1.8} />
      </motion.div>
    </motion.div>
  );
}

export default function FloatingIconsBanner({
  eyebrow = "Work",
  title = "Projects",
  subtitle = "Mobile games, video automation tools, and Python scripts I've built.",
  ctaText = "See projects ↓",
  onCtaClick,
}) {
  const mouseRef = useRef({ x: -9999, y: -9999 });

  const handleMouseMove = (e) => {
    mouseRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseLeave = () => {
    mouseRef.current = { x: -9999, y: -9999 };
  };

  return (
    <div
      className="floating-projects-stage"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="floating-projects-glow" aria-hidden="true" />

      <div className="floating-icons-layer" aria-hidden="true">
        {FLOATING_ICONS.map((item, idx) => (
          <RepellingIcon
            key={item.id}
            mouseRef={mouseRef}
            item={item}
            index={idx}
          />
        ))}
      </div>

      <motion.div
        className="floating-projects-content"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ type: "spring", bounce: 0, duration: 0.6 }}
      >
        <span className="section-eyebrow" style={{ marginBottom: "0.75rem" }}>
          {eyebrow}
        </span>

        <h2 className="floating-projects-title">{title}</h2>

        <p className="floating-projects-subtitle">{subtitle}</p>

        <button
          type="button"
          onClick={onCtaClick}
          className="btn-editorial floating-projects-cta"
        >
          {ctaText}
        </button>
      </motion.div>
    </div>
  );
}
