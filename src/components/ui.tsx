import { useRef, type ReactNode, type MouseEvent } from "react";
import { motion, useInView } from "motion/react";
import { cn } from "@/utils/cn";

/* Masked line-by-line reveal */
export function MaskedLines({ lines, className, delay = 0, as: _as }: { lines: ReactNode[]; className?: string; delay?: number; as?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-12% 0px" });
  return (
    <div ref={ref} className={className}>
      {lines.map((l, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
          <motion.span className="block will-change-transform"
            initial={{ y: "115%", rotate: 2 }}
            animate={inView ? { y: "0%", rotate: 0 } : {}}
            transition={{ duration: 0.95, delay: delay + i * 0.12, ease: [0.22, 1, 0.36, 1] }}>
            {l}
          </motion.span>
        </span>
      ))}
    </div>
  );
}

/* Character-by-character stagger */
export function SplitChars({ text, className, delay = 0, stagger = 0.035 }: { text: string; className?: string; delay?: number; stagger?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  return (
    <span ref={ref} className={cn("inline-block", className)} aria-label={text}>
      {text.split("").map((c, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em]" aria-hidden>
          <motion.span className="inline-block will-change-transform"
            initial={{ y: "110%", rotate: 6, opacity: 0 }}
            animate={inView ? { y: "0%", rotate: 0, opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: delay + i * stagger, ease: [0.22, 1, 0.36, 1] }}>
            {c === " " ? "\u00A0" : c}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export function Label({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.32em] text-[#FBBF24]", className)}>
      <span className="h-px w-8 bg-[#FF6B8B]" aria-hidden />{children}
    </p>
  );
}

export function FadeUp({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8% 0px" });
  return (
    <motion.div ref={ref} className={className}
      initial={{ y: 34, opacity: 0, filter: "blur(6px)" }}
      animate={inView ? { y: 0, opacity: 1, filter: "blur(0px)" } : {}}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

/* Torn-paper / organic clip divider (transition #3) */
export function TornEdge({ flip = false, className }: { flip?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden
      className={cn("pointer-events-none absolute inset-x-0 top-0 z-30 h-[54px] w-full md:h-[86px]", flip && "rotate-180", className)}>
      <path d="M0,0 L1440,0 L1440,18 C1300,52 1180,20 1040,44 C900,68 780,26 640,50 C500,74 380,30 240,54 C140,70 60,44 0,62 Z" fill="#0D0A0B" />
      <path d="M0,62 C60,44 140,70 240,54 C380,30 500,74 640,50 C780,26 900,68 1040,44 C1180,20 1300,52 1440,18" fill="none" stroke="rgba(255,107,139,.45)" strokeWidth="1.2" strokeDasharray="3 5" />
    </svg>
  );
}

/* Holographic foil card — Pokémon-style CSS holo + pointer tilt (3D flip) */
export function HoloCard({ children, className, label = "Tilt" }: { children: ReactNode; className?: string; label?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: MouseEvent) => {
    const el = ref.current!; const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${px * 100}%`); el.style.setProperty("--my", `${py * 100}%`);
    el.style.transform = `perspective(900px) rotateY(${(px - 0.5) * 22}deg) rotateX(${(0.5 - py) * 20}deg) scale(1.02)`;
  };
  const onLeave = () => { const el = ref.current!; el.style.transform = "perspective(900px) rotateY(0deg) rotateX(0deg)"; };
  return (
    <div ref={ref} data-cursor={label} onMouseMove={onMove} onMouseLeave={onLeave}
      className={cn("holo-card overflow-hidden rounded-2xl transition-transform duration-300 ease-out will-change-transform", className)}>
      {children}
    </div>
  );
}

/* Circular rotating text — "pretext" that wraps a form (SVG textPath) */
export function CircularText({ text, className, size = 300 }: { text: string; className?: string; size?: number }) {
  return (
    <svg viewBox={`0 0 ${size} ${size}`} className={cn("animate-spin-slow", className)} aria-hidden>
      <defs><path id="circ" d={`M ${size / 2},${size / 2} m -${size * 0.42},0 a ${size * 0.42},${size * 0.42} 0 1,1 ${size * 0.84},0 a ${size * 0.42},${size * 0.42} 0 1,1 -${size * 0.84},0`} /></defs>
      <text className="fill-[#F5EDE8]/70 font-mono uppercase" style={{ fontSize: size * 0.045, letterSpacing: "0.32em" }}>
        <textPath href="#circ">{text}</textPath>
      </text>
    </svg>
  );
}
