import { useCallback, useEffect, useRef, useState } from "react";

export default function ProjectCursorCard({
  projectName,
  children,
  className = "",
  cursorColor = "#f97316",
}) {
  const wrapRef = useRef(null);
  const cursorRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef(null);

  useEffect(() => {
    const lerp = (a, b, t) => a + (b - a) * t;
    const loop = () => {
      currentRef.current.x = lerp(currentRef.current.x, targetRef.current.x, 0.16);
      currentRef.current.y = lerp(currentRef.current.y, targetRef.current.y, 0.16);
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${currentRef.current.x}px, ${currentRef.current.y}px) translate(-50%, -50%)`;
      }
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const onMove = useCallback((e) => {
    if (!wrapRef.current) return;
    const rect = wrapRef.current.getBoundingClientRect();
    targetRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }, []);

  const onEnter = useCallback((e) => {
    if (!wrapRef.current) return;
    const rect = wrapRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    targetRef.current = { x, y };
    currentRef.current = { x, y };
    setHovered(true);
  }, []);

  const onLeave = useCallback(() => setHovered(false), []);

  return (
    <div
      ref={wrapRef}
      onMouseMove={onMove}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className={`project-cursor-wrap ${className}`}
    >
      {children}
      <div
        ref={cursorRef}
        className="morph-cursor"
        style={{
          backgroundColor: cursorColor,
          width: hovered ? 138 : 0,
          height: hovered ? 138 : 0,
          opacity: hovered ? 1 : 0,
        }}
      >
        <span
          className="text-mono"
          style={{
            fontSize: "0.72rem",
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            color: "#fff",
            lineHeight: 1.2,
          }}
        >
          {projectName}
        </span>
        <span
          className="text-mono"
          style={{
            fontSize: "0.62rem",
            color: "rgba(255,255,255,0.82)",
            letterSpacing: "0.14em",
            marginTop: "0.2rem",
          }}
        >
          OPEN →
        </span>
      </div>
    </div>
  );
}
