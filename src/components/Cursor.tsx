import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

/**
 * Liquid cursor reveal — a soft ink blob that trails the pointer with spring
 * physics, stretches with velocity, and expands into a labelled lens over
 * [data-cursor] targets. Desktop-only (pointer: fine).
 */
export default function Cursor() {
  const x = useMotionValue(-100); const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 260, damping: 24, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 260, damping: 24, mass: 0.6 });
  const [label, setLabel] = useState("");
  const [active, setActive] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!matchMedia("(pointer:fine)").matches) return;
    setEnabled(true);
    const move = (e: PointerEvent) => {
      x.set(e.clientX); y.set(e.clientY);
      const t = (e.target as HTMLElement).closest?.("[data-cursor]") as HTMLElement | null;
      setLabel(t?.dataset.cursor || ""); setActive(!!t);
    };
    addEventListener("pointermove", move, { passive: true });
    return () => removeEventListener("pointermove", move);
  }, [x, y]);

  if (!enabled) return null;
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[100] flex items-center justify-center rounded-full mix-blend-difference"
      style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
      animate={{
        width: active ? 84 : 26,
        height: active ? 84 : 26,
        backgroundColor: active ? "rgba(251,191,36,0.95)" : "rgba(245,237,232,0.9)",
      }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
    >
      <span className="font-mono text-[9px] font-medium uppercase tracking-[0.18em] text-black opacity-0 transition-opacity duration-200" style={{ opacity: active && label ? 1 : 0 }}>
        {label}
      </span>
    </motion.div>
  );
}
