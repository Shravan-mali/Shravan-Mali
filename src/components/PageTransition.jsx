import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import projects from "../data/projects";

const routeTitles = {
  "/": "Home",
  "/about": "About",
  "/experience": "Experience",
  "/certificates": "Certificates",
  "/project": "Projects",
  "/contact": "Contact",
};

export default function PageTransition({ children, isInitialLoading }) {
  const location = useLocation();
  const [size, setSize] = useState({
    width: typeof window !== "undefined" ? window.innerWidth : 0,
    height: typeof window !== "undefined" ? window.innerHeight : 0,
  });
  const [visible, setVisible] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [label, setLabel] = useState("");
  const firstRun = useRef(true);
  const lastPath = useRef(location.pathname);

  useEffect(() => {
    const onResize = () =>
      setSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (isInitialLoading || firstRun.current) {
      firstRun.current = false;
      lastPath.current = location.pathname;
      return undefined;
    }
    if (location.pathname === lastPath.current) return undefined;
    lastPath.current = location.pathname;

    const scrollTarget = location.state?.scrollTo || "";

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      if (!scrollTarget) {
        window.scrollTo(0, 0);
        window.__smoothScrollTo?.(0, true);
      }
      return undefined;
    }

    const sectionTitles = {
      home: "Home",
      about: "About",
      experience: "Experience",
      certificates: "Certificates",
      projects: "Projects",
      "projects-list": "Projects",
      contact: "Contact",
    };

    let nextLabel =
      (scrollTarget && sectionTitles[scrollTarget]) || routeTitles[location.pathname];
    if (!nextLabel && location.pathname.startsWith("/project/")) {
      const slug = location.pathname.replace("/project/", "");
      const match = projects.find((p) => p.id === slug);
      nextLabel = match ? match.name : "Project";
    }

    if (!scrollTarget) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      window.__smoothScrollTo?.(0, true);
    }

    const startTimer = setTimeout(() => {
      setLabel(nextLabel || "Portfolio");
      setExiting(false);
      setVisible(true);
    }, 0);
    const exitTimer = setTimeout(() => setExiting(true), 220);
    return () => {
      clearTimeout(startTimer);
      clearTimeout(exitTimer);
    };
  }, [location.pathname, location.state, isInitialLoading]);

  useEffect(() => {
    if (!visible) return undefined;
    document.body.style.overflow = "hidden";
    const safety = setTimeout(() => setVisible(false), 1300);
    return () => {
      document.body.style.overflow = "";
      clearTimeout(safety);
    };
  }, [visible]);

  const curve = Math.min(300, Math.max(130, size.width * 0.28));
  const pathVariants = {
    initial: {
      d: `M0 0 L${size.width} 0 L${size.width} ${size.height} Q${size.width / 2} ${
        size.height + curve
      } 0 ${size.height} L0 0`,
      transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] },
    },
    exit: {
      d: `M0 0 L${size.width} 0 L${size.width} ${size.height} Q${
        size.width / 2
      } ${size.height} 0 ${size.height} L0 0`,
      transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1], delay: 0.2 },
    },
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {visible && size.width > 0 && (
          <motion.div
            key="route-curtain"
            className="curtain-overlay route-curtain-overlay"
            variants={{
              initial: { top: 0 },
              exit: {
                top: "-100vh",
                transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.15 },
                transitionEnd: { display: "none" },
              },
            }}
            initial="initial"
            animate={exiting ? "exit" : "initial"}
            onAnimationComplete={(def) => {
              if (def === "exit") setVisible(false);
            }}
          >
            <motion.div
              className="curtain-label-wrap"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={
                exiting
                  ? { opacity: 0, scale: 0.95, transition: { duration: 0.25 } }
                  : { opacity: 1, scale: 1, transition: { duration: 0.2 } }
              }
            >
              <span className="curtain-dot" />
              <p className="curtain-text">{label}</p>
            </motion.div>
            <svg
              className="curtain-svg"
              style={{
                height: `calc(100% + ${curve}px)`,
                fill: "var(--canvas-dark)",
              }}
            >
              <motion.path
                variants={pathVariants}
                initial="initial"
                animate={exiting ? "exit" : "initial"}
              />
            </svg>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          type: "spring",
          damping: 25,
          stiffness: 200,
          delay: visible ? 0.35 : 0.05,
        }}
      >
        {children}
      </motion.div>
    </>
  );
}
