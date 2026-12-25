import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { profile } from "../data/profile";

const SPLASH_DURATION = 2000;

function CodingSplashGraphic() {
  return (
    <motion.svg
      width="180"
      height="136"
      viewBox="0 0 180 136"
      fill="none"
      className="splash-svg-graphic"
      initial={{ opacity: 0, scale: 0.88, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden="true"
    >
      {/* Subtle floating accent sparks */}
      <motion.circle
        cx="26"
        cy="34"
        r="5"
        fill="#fed7aa"
        animate={{ y: [0, -6, 0], scale: [1, 1.15, 1] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.circle
        cx="158"
        cy="28"
        r="4"
        fill="#f97316"
        animate={{ y: [0, -7, 0], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 1.9, repeat: Infinity, ease: "easeInOut", delay: 0.25 }}
      />
      <motion.rect
        x="148"
        y="84"
        width="10"
        height="10"
        rx="2.5"
        fill="#fb923c"
        opacity="0.7"
        animate={{ rotate: [0, 45, 0], y: [0, 4, 0] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "153px 89px" }}
      />

      {/* Code Editor Window */}
      <motion.g
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <rect
          x="28"
          y="22"
          width="124"
          height="84"
          rx="12"
          fill="#ffffff"
          stroke="#161618"
          strokeWidth="2.5"
        />
        {/* Header bar */}
        <path
          d="M28 34C28 27.3726 33.3726 22 40 22H140C146.627 22 152 27.3726 152 34V42H28V34Z"
          fill="#f7f4f0"
        />
        <line x1="28" y1="42" x2="152" y2="42" stroke="#161618" strokeWidth="2" />

        {/* Traffic dots */}
        <circle cx="42" cy="32" r="3.2" fill="#f97316" />
        <circle cx="53" cy="32" r="3.2" fill="#fb923c" />
        <circle cx="64" cy="32" r="3.2" fill="#d6d3d1" />

        {/* Animated Code Lines */}
        <motion.rect
          x="42"
          y="54"
          height="5.5"
          rx="2.75"
          fill="#f97316"
          initial={{ width: 0 }}
          animate={{ width: 34 }}
          transition={{ duration: 0.45, delay: 0.2, ease: "easeOut" }}
        />
        <motion.rect
          x="82"
          y="54"
          height="5.5"
          rx="2.75"
          fill="#161618"
          initial={{ width: 0 }}
          animate={{ width: 46 }}
          transition={{ duration: 0.45, delay: 0.35, ease: "easeOut" }}
        />

        <motion.rect
          x="52"
          y="67"
          height="5.5"
          rx="2.75"
          fill="#d6d3d1"
          initial={{ width: 0 }}
          animate={{ width: 62 }}
          transition={{ duration: 0.45, delay: 0.5, ease: "easeOut" }}
        />

        <motion.rect
          x="52"
          y="80"
          height="5.5"
          rx="2.75"
          fill="#fb923c"
          initial={{ width: 0 }}
          animate={{ width: 28 }}
          transition={{ duration: 0.4, delay: 0.65, ease: "easeOut" }}
        />
        <motion.rect
          x="86"
          y="80"
          height="5.5"
          rx="2.75"
          fill="#161618"
          initial={{ width: 0 }}
          animate={{ width: 38 }}
          transition={{ duration: 0.4, delay: 0.78, ease: "easeOut" }}
        />

        {/* Blinking terminal cursor */}
        <motion.rect
          x="42"
          y="92"
          width="8"
          height="4.5"
          rx="1.5"
          fill="#f97316"
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 0.75, repeat: Infinity }}
        />

        {/* Laptop stand / base */}
        <path
          d="M16 112C16 109.791 17.7909 108 20 108H160C162.209 108 164 109.791 164 112V114C164 117.314 161.314 120 158 120H22C18.6863 120 16 117.314 16 114V112Z"
          fill="#161618"
        />
        <rect x="74" y="108" width="32" height="4" rx="2" fill="#f97316" />
      </motion.g>
    </motion.svg>
  );
}

export default function Preloader({ load, onComplete }) {
  const [size, setSize] = useState({
    width: typeof window !== "undefined" ? window.innerWidth : 0,
    height: typeof window !== "undefined" ? window.innerHeight : 0,
  });
  const [exiting, setExiting] = useState(false);
  const completedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  const finish = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    onCompleteRef.current?.();
  }, []);

  useEffect(() => {
    const updateSize = () =>
      setSize({ width: window.innerWidth, height: window.innerHeight });
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  useEffect(() => {
    if (!load) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return undefined;
    }
    const timer = setTimeout(() => setExiting(true), SPLASH_DURATION);
    return () => clearTimeout(timer);
  }, [load, finish]);

  useEffect(() => {
    if (!exiting || !load) return undefined;
    const safety = setTimeout(() => finish(), 1200);
    return () => clearTimeout(safety);
  }, [exiting, load, finish]);

  useEffect(() => {
    document.body.style.overflow = load ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [load]);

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
      transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1], delay: 0.18 },
    },
  };

  if (!load) return null;

  return (
    <motion.div
      key="developerfolio-splash"
      className="curtain-overlay preloader-overlay"
      variants={{
        initial: { top: 0 },
        exit: {
          top: "-100vh",
          transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.12 },
          transitionEnd: { display: "none" },
        },
      }}
      initial="initial"
      animate={exiting ? "exit" : "initial"}
      onAnimationComplete={(def) => {
        if (def === "exit") finish();
      }}
    >
      {size.width > 0 && (
        <>
          <div className="splash-glow" aria-hidden="true" />

          <motion.div
            className="splash-center"
            initial={{ opacity: 0, y: 16 }}
            animate={
              exiting
                ? { opacity: 0, y: -18, transition: { duration: 0.28 } }
                : { opacity: 1, y: 0, transition: { duration: 0.4 } }
            }
          >
            <CodingSplashGraphic />

            <motion.div
              className="splash-title-container"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="splash-bracket">&lt;</span>
              <span className="splash-name">{profile.name}</span>
              <span className="splash-bracket">/&gt;</span>
            </motion.div>

            <div className="splash-progress-track" aria-hidden="true">
              <motion.div
                className="splash-progress-bar"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: SPLASH_DURATION / 1000, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </motion.div>

          <svg
            className="curtain-svg"
            style={{
              height: `calc(100% + ${curve}px)`,
              fill: "#ffffff",
            }}
          >
            <motion.path
              variants={pathVariants}
              initial="initial"
              animate={exiting ? "exit" : "initial"}
            />
          </svg>
        </>
      )}
    </motion.div>
  );
}
