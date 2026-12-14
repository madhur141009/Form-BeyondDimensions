import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "motion/react";
import { X, ArrowUpRight, Asterisk } from "lucide-react";
import { cn } from "@/utils/cn";

export const SCENES = [
  { id: "scene-01", no: "01", label: "Opening" },
  { id: "scene-02", no: "02", label: "Regeneration" },
  { id: "scene-03", no: "03", label: "Typography" },
  { id: "scene-04", no: "04", label: "Object Archive" },
  { id: "scene-05", no: "05", label: "Digital Keepsakes" },
  { id: "scene-06", no: "06", label: "Paper & Glass" },
  { id: "scene-07", no: "07", label: "Motion Lab" },
  { id: "scene-08", no: "08", label: "Depth Gallery" },
  { id: "scene-09", no: "09", label: "Transformation" },
  { id: "scene-10", no: "10", label: "Final Impressions" },
];

export function scrollToScene(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const lenis = (window as any).__lenis;
  if (lenis) lenis.scrollTo(el, { duration: 1.6 });
  else el.scrollIntoView({ behavior: "smooth" });
}

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  useEffect(() => {
    const els = SCENES.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(SCENES.findIndex((s) => s.id === e.target.id)); }),
      { rootMargin: "-45% 0px -45% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      {/* top hairline progress */}
      <motion.div className="fixed left-0 top-0 z-[60] h-[2px] w-full origin-left bg-gradient-to-r from-[#FF6B8B] via-[#FBBF24] to-[#FF6B8B]" style={{ scaleX }} aria-hidden />

      <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 py-4 mix-blend-difference md:px-10 md:py-6">
        <button onClick={() => scrollToScene("scene-01")} data-cursor="Top" className="flex items-center gap-2 text-[#F5EDE8]" aria-label="Back to opening">
          <Asterisk className="h-5 w-5 animate-spin-slow text-[#FBBF24]" />
          <span className="font-mono text-[11px] tracking-[0.32em]">FORM°</span>
          <span className="hidden font-mono text-[9px] tracking-[0.2em] opacity-60 sm:inline">EST. IN IMAGINATION</span>
        </button>

        <div className="hidden items-center gap-8 font-mono text-[10px] uppercase tracking-[0.24em] text-[#F5EDE8]/80 lg:flex">
          <span className="opacity-60">Form Studies</span>
          <span className="opacity-60">Visual Experiments</span>
          <span>Beyond Dimensions</span>
        </div>

        <button onClick={() => setOpen(true)} data-cursor="Index" className="group flex items-center gap-3 text-[#F5EDE8]" aria-label="Open scene index" aria-expanded={open}>
          <span className="font-mono text-[10px] uppercase tracking-[0.28em]">Index</span>
          <span className="flex flex-col gap-[5px]">
            <span className="block h-px w-7 bg-current transition-all group-hover:w-9" />
            <span className="block h-px w-5 bg-current transition-all group-hover:w-9" />
          </span>
        </button>
      </header>

      {/* right rail — scene dots */}
      <nav aria-label="Scene progress" className="fixed right-4 top-1/2 z-50 hidden -translate-y-1/2 flex-col items-center gap-3 mix-blend-difference md:flex lg:right-7">
        {SCENES.map((s, i) => (
          <button key={s.id} onClick={() => scrollToScene(s.id)} aria-label={`Scene ${s.no} ${s.label}`} data-cursor={s.no}
            className="group flex items-center gap-2">
            <span className={cn("font-mono text-[9px] tracking-widest transition-all", i === active ? "text-[#FBBF24] opacity-100" : "text-white opacity-0 group-hover:opacity-70")}>{s.no}</span>
            <span className={cn("block rounded-full transition-all duration-500", i === active ? "h-6 w-[3px] bg-[#FBBF24]" : "h-[3px] w-[3px] bg-white/60 group-hover:bg-white")} />
          </button>
        ))}
      </nav>

      {/* bottom-left live scene readout */}
      <div className="pointer-events-none fixed bottom-5 left-5 z-50 hidden mix-blend-difference md:block lg:left-10" aria-hidden>
        <p className="font-mono text-[10px] tracking-[0.3em] text-white/70">
          SCENE <span className="text-[#FBBF24]">{SCENES[active].no}</span> / 10 — {SCENES[active].label.toUpperCase()}
        </p>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "circle(0% at 92% 6%)" }}
            animate={{ clipPath: "circle(150% at 92% 6%)" }}
            exit={{ clipPath: "circle(0% at 92% 6%)" }}
            transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[90] flex flex-col bg-[#140F11]/97 backdrop-blur-xl"
            role="dialog" aria-modal="true" aria-label="Scene index"
          >
            <div className="flex items-center justify-between px-5 py-4 md:px-10 md:py-6">
              <span className="font-mono text-[11px] tracking-[0.32em]">FORM° — INDEX</span>
              <button onClick={() => setOpen(false)} aria-label="Close index" data-cursor="Close" className="flex items-center gap-2 font-mono text-[11px] tracking-[0.25em]"><span>Close</span><X className="h-5 w-5" /></button>
            </div>
            <nav className="flex flex-1 flex-col justify-center gap-1 px-6 md:px-16">
              {SCENES.map((s, i) => (
                <motion.button key={s.id}
                  initial={{ y: 28, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.15 + i * 0.05, duration: 0.5 }}
                  onClick={() => { setOpen(false); setTimeout(() => scrollToScene(s.id), 350); }}
                  data-cursor="Go"
                  className="group flex items-baseline gap-4 border-b border-white/8 py-2 text-left md:gap-8 md:py-2.5">
                  <span className="font-mono text-[10px] text-[#FF6B8B]">{s.no}</span>
                  <span className="font-serif text-[clamp(1.5rem,4.5vh,2.6rem)] font-light leading-none text-[#F5EDE8] transition-all group-hover:translate-x-2 group-hover:italic group-hover:text-[#FBBF24]">{s.label}</span>
                  <ArrowUpRight className="ml-auto h-5 w-5 opacity-0 transition-opacity group-hover:opacity-100" />
                </motion.button>
              ))}
            </nav>
            <p className="px-6 pb-8 font-mono text-[10px] tracking-[0.25em] text-white/40 md:px-16">AN EXPLORATION OF FORM, DIMENSION & VISUAL RHYTHM — MMXXVI</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
