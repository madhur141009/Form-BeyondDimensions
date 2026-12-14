import { Suspense, lazy, useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ShaderBackground from "@/components/ShaderBackground";
import Cursor from "@/components/Cursor";
import Navigation from "@/components/Navigation";
import { HeroScene, RegenScene, TypoScene } from "@/scenes/ScenesA";
import { ArchiveScene, KeepsakeScene, LayeredScene } from "@/scenes/ScenesB";
import { MotionLabScene, DepthGalleryScene, TransformationScene, FinaleScene } from "@/scenes/ScenesC";
import { Asterisk } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

// 3D is expensive — load it after first paint, behind everything (z-1)
const Scene3D = lazy(() => import("@/components/Scene3D"));

export default function App() {
  const [intro, setIntro] = useState(true);

  /* Lenis smooth scroll, synced to GSAP ticker so ScrollTrigger stays exact */
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.25, smoothWheel: true, touchMultiplier: 1.4 });
    (window as any).__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    let raf = 0;
    const rafLoop = (t: number) => { lenis.raf(t); raf = requestAnimationFrame(rafLoop); };
    // gsap ticker drives lenis; rAF loop is NOT used to avoid double-driving
    void rafLoop; void raf;
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      (window as any).__lenis = undefined;
    };
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setIntro(false), matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1500);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#0D0A0B] text-[#F5EDE8]">
      {/* fixed atmosphere stack: shader gradient (z-0) → 3D flythrough (z-1) → content (z-10) → UI (z-50+) */}
      <ShaderBackground />
      <Suspense fallback={null}>
        <Scene3D />
      </Suspense>

      <Cursor />
      <Navigation />

      {/* cinematic intro curtain */}
      <AnimatePresence>
        {intro && (
          <motion.div
            initial={{ clipPath: "inset(0 0 0 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-[#0D0A0B]"
            aria-hidden
          >
            <Asterisk className="animate-spin-slow h-8 w-8 text-[#FBBF24]" />
            <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7 }}
              className="mt-4 font-serif text-4xl italic md:text-6xl">Beyond Dimensions</motion.p>
            <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.35, duration: 1, ease: "easeInOut" }}
              className="mt-6 h-px w-48 origin-left bg-gradient-to-r from-[#FF6B8B] to-[#FBBF24]" />
            <p className="mt-4 font-mono text-[9px] tracking-[0.4em] text-white/50">FORM · DIMENSION · RHYTHM · LIGHT</p>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="relative z-10">
        <HeroScene />
        <RegenScene />
        <TypoScene />
        <ArchiveScene />
        <KeepsakeScene />
        <LayeredScene />
        <MotionLabScene />
        <DepthGalleryScene />
        <TransformationScene />
        <FinaleScene />
      </main>
    </div>
  );
}
