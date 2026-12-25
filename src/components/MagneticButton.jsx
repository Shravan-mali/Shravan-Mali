import { useRef, useState } from "react";
import { motion } from "framer-motion";

export default function MagneticButton({
  children,
  className = "",
  style = {},
  strength = 0.35,
  textStrength = 0.15,
  onClick,
  ...rest
}) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMove = (e) => {
    if (!ref.current) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    setPos({
      x: (e.clientX - (left + width / 2)) * strength,
      y: (e.clientY - (top + height / 2)) * strength,
    });
  };

  const ratio = strength === 0 ? 0 : textStrength / strength;

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => setPos({ x: 0, y: 0 })}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 160, damping: 14, mass: 0.1 }}
      className={className}
      style={{ touchAction: "none", ...style }}
      onClick={onClick}
      {...rest}
    >
      <motion.div
        animate={{ x: pos.x * ratio, y: pos.y * ratio }}
        transition={{ type: "spring", stiffness: 160, damping: 14, mass: 0.1 }}
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
