import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValueEvent, type MotionValue } from "motion/react";
import { ArrowUp, Asterisk } from "lucide-react";
import { EmberBurst } from "@/components/CanvasFX";
import { Label, MaskedLines, SplitChars, FadeUp } from "@/components/ui";
import { scrollToScene } from "@/components/Navigation";

/* ================= SCENE 07 — EXPERIMENTAL MOTION LAB ================= */
function Frag({ p, i }: { p: MotionValue<number>; i: number }) {
  const ang = (i / 9) * Math.PI * 2;
  const d = 14 + (i % 4) * 16;
  const x = useTransform(p, [0, 1], [0, Math.cos(ang) * d]);
  const y = useTransform(p, [0, 1], [0, Math.sin(ang) * d]);
  const r = useTransform(p, [0, 1], [0, (i % 2 ? -1 : 1) * (18 + i * 4)]);
  return <motion.div style={{ x, y, rotate: r }} className="aspect-square rounded-[4px] border border-[#FBBF24]/50 bg-[#22181D]" aria-hidden />;
}

export function MotionLabScene() {
  const ref = useRef<HTMLElement>(null);
  const [pct, setPct] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 70, damping: 26 });
  useMotionValueEvent(p, "change", (v) => setPct(Math.round(v * 100)));

  const ringRot = useTransform(p, [0, 1], [0, 540]);
  const ringRot2 = useTransform(p, [0, 1], [0, -380]);
  const blobScale = useTransform(p, [0, 1], [0.75, 1.25]);
  const skew = useTransform(p, [0, 1], [-4, 6]);
  const expand = useTransform(p, [0, 1], [0.4, 1.6]);
  const expandO = useTransform(p, [0, 0.7, 1], [0, 0.9, 0.25]);
  const trail = useTransform(p, [0.05, 0.85], [0, 1]);

  return (
    <section id="scene-07" ref={ref} className="relative overflow-hidden py-[22vh]" aria-label="Experimental motion lab">
      <div className="px-5 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Label>Scene 07 — Visual Experiments</Label>
            <MaskedLines className="mt-5 font-serif text-[clamp(2.2rem,6vw,5rem)] font-light leading-[1.0]"
              lines={[<>The Motion <em className="italic text-[#FF6B8B]">Laboratory</em></>]} />
          </div>
          <p className="font-mono text-[10px] tracking-[0.28em] text-white/50">INTENSITY {String(pct).padStart(3, "0")}%<br /><span className="text-[#FBBF24]">SCROLL = ENERGY IN</span></p>
        </div>
        <p className="mt-4 max-w-md font-mono text-[11px] leading-relaxed text-white/55">Each specimen obeys different physics. Scroll feeds them all — but none behave the same twice.</p>
      </div>

      <div className="relative mx-auto mt-[8vh] grid max-w-6xl grid-cols-1 gap-5 px-5 md:grid-cols-12 md:px-10">
        {/* EXP 01 — morphing fluid */}
        <div className="glass relative flex h-[320px] items-center justify-center overflow-hidden rounded-3xl md:col-span-5 md:h-[420px]" data-cursor="Morph">
          <motion.div style={{ scale: blobScale }} className="h-52 w-52 md:h-64 md:w-64" aria-hidden>
            <div className="animate-morph h-full w-full" style={{ background: "radial-gradient(circle at 32% 30%, #F5EDE8, #FF6B8B 38%, #7a2d49 68%, #22181D)", boxShadow: "inset -18px -18px 40px rgba(0,0,0,.45), 0 30px 60px rgba(255,107,139,.25)" }} />
          </motion.div>
          <span className="absolute left-4 top-4 font-mono text-[9px] tracking-[0.3em] text-white/60">EXP.01 — FLUID MORPH</span>
          <span className="absolute bottom-4 right-4 font-mono text-[9px] text-[#FBBF24]">border-radius ∞</span>
        </div>

        {/* EXP 02 — rotating rings */}
        <div className="relative flex h-[320px] items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-[#140F11]/70 md:col-span-4 md:h-[420px]" data-cursor="Orbit">
          <motion.svg style={{ rotate: ringRot }} viewBox="0 0 200 200" className="absolute h-64 w-64" aria-hidden>
            <circle cx="100" cy="100" r="88" fill="none" stroke="#FF6B8B" strokeWidth="1" strokeDasharray="6 10" />
            <circle cx="100" cy="100" r="64" fill="none" stroke="rgba(245,237,232,.4)" strokeWidth="1" />
            <circle cx="188" cy="100" r="5" fill="#FBBF24" />
          </motion.svg>
          <motion.svg style={{ rotate: ringRot2 }} viewBox="0 0 200 200" className="absolute h-44 w-44" aria-hidden>
            <circle cx="100" cy="100" r="90" fill="none" stroke="#FBBF24" strokeWidth="1" strokeDasharray="2 14" />
            <rect x="78" y="78" width="44" height="44" fill="none" stroke="rgba(255,107,139,.7)" transform="rotate(45 100 100)" />
          </motion.svg>
          <div className="h-4 w-4 rounded-full bg-[#F5EDE8] shadow-[0_0_24px_#fff]" aria-hidden />
          <span className="absolute left-4 top-4 font-mono text-[9px] tracking-[0.3em] text-white/60">EXP.02 — ORBITAL RINGS</span>
        </div>

        {/* EXP 03 — fragmenting grid */}
        <div className="glass relative flex h-[320px] flex-col items-center justify-center rounded-3xl p-8 md:col-span-3 md:h-[420px]" data-cursor="Scatter">
          <div className="grid w-40 grid-cols-3 gap-3">
            {Array.from({ length: 9 }, (_, i) => <Frag key={i} p={p} i={i} />)}
          </div>
          <p className="mt-8 text-center font-mono text-[9px] tracking-[0.3em] text-white/55">EXP.03 — FRAGMENT<br />SCATTER BY SCROLL</p>
        </div>

        {/* EXP 04 — particle trail path (SVG drawn by scroll) */}
        <div className="relative flex h-[260px] items-center justify-center overflow-hidden rounded-3xl border border-white/10 md:col-span-7" data-cursor="Trail">
          <svg viewBox="0 0 800 260" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
            <motion.path d="M-10,220 C180,60 320,240 480,120 C620,20 720,180 820,90" fill="none" stroke="#FF6B8B" strokeWidth="2" style={{ pathLength: trail }} />
            <motion.path d="M-10,240 C200,100 340,260 500,150 C640,60 730,200 820,120" fill="none" stroke="#FBBF24" strokeWidth="1" strokeDasharray="3 7" style={{ pathLength: trail }} />
          </svg>
          <div className="relative text-center">
            <p className="font-sans text-3xl font-semibold uppercase md:text-5xl">Trails of<br /><span className="text-outline">light</span></p>
            <p className="mt-3 font-mono text-[9px] tracking-[0.3em] text-white/50">EXP.04 — SVG PATH ENERGY</p>
          </div>
        </div>

        {/* EXP 05 — expanding distortion field + skewed type */}
        <div className="relative flex h-[260px] items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-[#22181D]/60 md:col-span-5" data-cursor="Distort">
          <motion.div style={{ scale: expand, opacity: expandO }} aria-hidden className="absolute h-40 w-40 rounded-full border border-dashed border-[#FF6B8B]/70" />
          <motion.div style={{ scale: expand, opacity: expandO }} aria-hidden className="absolute h-64 w-64 rounded-full border border-[#FBBF24]/40" />
          <motion.p style={{ skewX: skew }} className="relative font-serif text-4xl italic md:text-5xl">distorted<br />reality</motion.p>
          <span className="absolute bottom-4 left-4 font-mono text-[9px] tracking-[0.3em] text-white/50">EXP.05 — SKEW FIELD</span>
        </div>
      </div>
    </section>
  );
}

/* ================= SCENE 08 — IMMERSIVE DEPTH GALLERY ================= */
function GalleryFrame({ className, style, children, caption, no }: { className?: string; style?: React.CSSProperties; children: React.ReactNode; caption: string; no: string }) {
  return (
    <figure className={className} style={style}>
      <div className="glass group relative overflow-hidden rounded-2xl p-2" data-cursor="Frame">
        <div className="relative overflow-hidden rounded-xl transition-transform duration-700 group-hover:scale-[1.04]">{children}</div>
      </div>
      <figcaption className="mt-3 flex items-baseline justify-between px-1">
        <span className="font-serif text-xl italic">{caption}</span>
        <span className="font-mono text-[9px] tracking-[0.25em] text-[#FBBF24]">{no}</span>
      </figcaption>
    </figure>
  );
}

export function DepthGalleryScene() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 60, damping: 26 });
  const y1 = useTransform(p, [0, 1], [90, -90]);
  const y2 = useTransform(p, [0, 1], [160, -50]);
  const y3 = useTransform(p, [0, 1], [40, -140]);
  const y4 = useTransform(p, [0, 1], [180, -80]);
  const r2 = useTransform(p, [0, 1], [-4, 3]);
  const expandScale = useTransform(p, [0.3, 0.75], [0.92, 1.12]);

  return (
    <section id="scene-08" ref={ref} className="relative overflow-hidden py-[18vh]" aria-label="Immersive depth gallery">
      <div className="px-5 md:px-10">
        <Label>Scene 08 — Spatial Explorations</Label>
        <MaskedLines className="mt-5 font-serif text-[clamp(2.4rem,7vw,6rem)] font-light leading-[0.98]"
          lines={[<>A gallery with</>, <em key="b" className="italic text-[#FF6B8B]">no walls.</em>]} />
      </div>

      <div className="relative mx-auto mt-[6vh] flex max-w-7xl flex-col gap-10 px-5 md:block md:h-[125vh] md:px-10">
        {/* F1 tall sunset — slides up */}
        <motion.div style={{ y: y1 }} className="relative z-[1] md:absolute md:left-[2%] md:top-[2%] md:w-[34%]">
          <GalleryFrame caption="Horizon, remembered" no="GAL.01" className="">
            <div className="relative aspect-[3/4]" style={{ background: "linear-gradient(180deg,#2E2027 0%,#8a3a56 42%,#FF6B8B 62%,#FBBF24 88%,#140F11 100%)" }}>
              <div className="absolute left-1/2 top-[46%] h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F5EDE8] opacity-90 blur-[1px] shadow-[0_0_60px_#FBBF24]" aria-hidden />
              <div className="absolute inset-x-0 bottom-0 h-16" style={{ background: "linear-gradient(180deg,transparent,#0D0A0B)" }} aria-hidden />
            </div>
          </GalleryFrame>
        </motion.div>

        {/* F2 blueprint — rotates in */}
        <motion.div style={{ y: y2, rotate: r2 }} className="relative z-[3] md:absolute md:left-[42%] md:top-[16%] md:w-[30%]">
          <GalleryFrame caption="Blueprint for a dream" no="GAL.02">
            <div className="relative aspect-square bg-[#140F11]">
              <svg viewBox="0 0 300 300" className="h-full w-full" aria-hidden>
                <circle cx="150" cy="150" r="110" fill="none" stroke="#FF6B8B" strokeWidth="1" strokeDasharray="4 6" />
                <circle cx="150" cy="150" r="70" fill="none" stroke="#FBBF24" strokeWidth="1" />
                <path d="M40,150 L260,150 M150,40 L150,260" stroke="rgba(245,237,232,.35)" strokeWidth="1" />
                <rect x="100" y="100" width="100" height="100" fill="none" stroke="rgba(245,237,232,.6)" transform="rotate(45 150 150)" />
              </svg>
              <span className="absolute bottom-3 left-3 font-mono text-[8px] tracking-[0.25em] text-white/50">FIG. A — ORBIT GEOMETRY</span>
            </div>
          </GalleryFrame>
        </motion.div>

        {/* F3 wide field — expands toward viewer */}
        <motion.div style={{ y: y3, scale: expandScale }} className="relative z-[2] md:absolute md:left-[30%] md:top-[52%] md:w-[52%]">
          <GalleryFrame caption="Field of quiet signals" no="GAL.03">
            <div className="relative aspect-[16/8] overflow-hidden" style={{ background: "radial-gradient(ellipse at 30% 60%, #FF6B8B55, transparent 55%), radial-gradient(ellipse at 75% 30%, #FBBF2433, transparent 50%), #22181D" }}>
              {[12, 28, 44, 62, 80, 92].map((l, i) => (
                <span key={i} className="absolute rounded-full bg-[#F5EDE8]" style={{ left: `${l}%`, top: `${18 + (i * 17) % 55}%`, width: i % 2 ? 4 : 7, height: i % 2 ? 4 : 7, boxShadow: "0 0 16px #FF6B8B", animation: `pulseGlow ${2 + i * 0.4}s ease-in-out infinite` }} aria-hidden />
              ))}
              <p className="absolute bottom-3 left-4 font-mono text-[8px] tracking-[0.25em] text-white/50">SIGNAL MAP — DEPTH 03</p>
            </div>
          </GalleryFrame>
        </motion.div>

        {/* F4 small object — fast parallax */}
        <motion.div style={{ y: y4 }} className="relative z-[4] md:absolute md:right-[3%] md:top-[6%] md:w-[22%]">
          <GalleryFrame caption="Small infinity" no="GAL.04">
            <div className="relative flex aspect-square items-center justify-center bg-[#0D0A0B]">
              <div className="animate-morph h-24 w-24" style={{ background: "linear-gradient(140deg,#F5EDE8,#FF6B8B 55%,#FBBF24)", boxShadow: "0 0 50px rgba(255,107,139,.45)" }} aria-hidden />
            </div>
          </GalleryFrame>
        </motion.div>

        <p aria-hidden className="text-outline-faint pointer-events-none absolute -bottom-6 left-1/2 hidden -translate-x-1/2 whitespace-nowrap font-sans text-[11vw] font-bold uppercase leading-none md:block">Depth × Depth</p>
      </div>
    </section>
  );
}

/* ================= SCENE 09 — CINEMATIC TRANSFORMATION =================
   Energy-wave sweep + ember burst dissolve → radial-mask new world. */
export function TransformationScene() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 65, damping: 26 });

  const oldO = useTransform(p, [0.08, 0.3], [1, 0]);
  const oldScale = useTransform(p, [0, 0.3], [1, 0.82]);
  const oldBlur = useTransform(p, [0, 0.3], ["blur(0px)", "blur(12px)"]);
  const waveX = useTransform(p, [0.12, 0.55], ["-45%", "165%"]);
  const wave2X = useTransform(p, [0.22, 0.62], ["-55%", "175%"]);
  const newReveal = useTransform(p, [0.42, 0.82], ["circle(12% at 50% 50%)", "circle(130% at 50% 50%)"]);
  const newO = useTransform(p, [0.42, 0.55], [0, 1]);
  const newScale = useTransform(p, [0.45, 1], [0.75, 1.55]);
  const sparkO = useTransform(p, [0.75, 0.92, 1], [1, 1, 0]);

  return (
    <section id="scene-09" data-ember ref={ref} className="relative h-[320vh]" aria-label="Cinematic world transformation">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* OLD WORLD */}
        <motion.div style={{ opacity: oldO, scale: oldScale, filter: oldBlur }} className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center">
          <Label className="justify-center">Scene 09 — Transformation</Label>
          <h2 className="mt-6 font-serif text-[clamp(2.6rem,9vw,8rem)] font-light leading-[0.92]">The old world<br /><em className="italic text-[#FF6B8B]">falls apart…</em></h2>
          <p className="mt-5 font-mono text-[10px] tracking-[0.3em] text-white/50">STRUCTURE DISSOLVING INTO EMBERS</p>
        </motion.div>

        {/* EMBER LAYER */}
        <motion.div style={{ opacity: sparkO }} className="absolute inset-0 z-[3]">
          <EmberBurst className="h-full w-full" />
        </motion.div>

        {/* ENERGY WAVE SWEEPS */}
        <motion.div style={{ x: waveX }} aria-hidden className="pointer-events-none absolute inset-y-0 left-0 z-[4] w-[38vw] -skew-x-12 bg-gradient-to-r from-transparent via-[#FF6B8B]/55 to-transparent blur-[6px]" />
        <motion.div style={{ x: wave2X }} aria-hidden className="pointer-events-none absolute inset-y-0 left-0 z-[4] w-[22vw] -skew-x-12 bg-gradient-to-r from-transparent via-[#FBBF24]/70 to-transparent blur-[4px]" />

        {/* NEW WORLD — radial mask reveal */}
        <motion.div style={{ clipPath: newReveal, opacity: newO }} className="absolute inset-0 z-[5]">
          <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 50% 42%, #FBBF2428, transparent 45%), radial-gradient(circle at 78% 20%, #FF6B8B33, transparent 40%), linear-gradient(180deg,#22181D,#140F11 70%)" }} aria-hidden />
          <div className="relative flex h-full flex-col items-center justify-center px-5 text-center">
            <p className="font-mono text-[10px] tracking-[0.35em] text-[#FBBF24]">ENERGY WAVE COMPLETE — NEW WORLD IGNITED</p>
            <motion.h2 style={{ scale: newScale }} className="mt-5 whitespace-nowrap font-sans text-[clamp(2.4rem,9vw,8.5rem)] font-semibold uppercase leading-none">
              A <span className="font-serif normal-case italic text-[#FF6B8B]">new</span> world
            </motion.h2>
            <p className="mt-6 max-w-md font-serif text-xl italic text-white/75 md:text-2xl">Fragments travel. Light ignites. Everything<br className="hidden md:block" /> reorganises — calmly, inevitably.</p>
            <p className="mt-4 font-mono text-[10px] tracking-[0.3em] text-white/45">KEEP SCROLLING ↓ THE CALM AFTER THE WAVE</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ================= SCENE 10 — FINAL CINEMATIC SIGNATURE ================= */
export function FinaleScene() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 60, damping: 26 });
  const scale = useTransform(p, [0, 1], [0.85, 1.08]);
  const ringR = useTransform(p, [0, 1], [0, 120]);

  return (
    <footer id="scene-10" ref={ref} className="grain relative overflow-hidden pt-[20vh]" aria-label="Final impressions">
      {/* converging sculpture */}
      <motion.div style={{ scale }} className="relative mx-auto flex h-[320px] w-[320px] items-center justify-center md:h-[420px] md:w-[420px]" aria-hidden>
        <motion.div style={{ rotate: ringR }} className="absolute inset-0">
          <svg viewBox="0 0 400 400" className="h-full w-full">
            <circle cx="200" cy="200" r="190" fill="none" stroke="rgba(255,107,139,.5)" strokeDasharray="3 9" />
            <circle cx="200" cy="200" r="150" fill="none" stroke="rgba(251,191,36,.45)" strokeDasharray="14 10" />
            <circle cx="200" cy="200" r="112" fill="none" stroke="rgba(245,237,232,.3)" />
          </svg>
        </motion.div>
        <div className="animate-morph h-36 w-36 md:h-48 md:w-48" style={{ background: "radial-gradient(circle at 35% 30%, #F5EDE8, #FF6B8B 42%, #8a3a56 72%, #22181D)", boxShadow: "inset -16px -16px 36px rgba(0,0,0,.5), 0 0 90px rgba(255,107,139,.35)" }} />
        <div className="animate-spin-slow absolute inset-8 rounded-full border-t border-[#FBBF24]/70" />
        {Array.from({ length: 12 }, (_, i) => (
          <motion.span key={i}
            initial={{ x: Math.cos(i) * 190, y: Math.sin(i * 2) * 150, opacity: 0 }}
            whileInView={{ x: Math.cos(i * 1.7) * 120, y: Math.sin(i * 1.7) * 95, opacity: 1 }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ duration: 1.6, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-1/2 top-1/2 h-1.5 w-1.5 rounded-full bg-[#FBBF24] shadow-[0_0_12px_#FBBF24]" />
        ))}
      </motion.div>

      <div className="relative z-10 px-5 pb-10 pt-[4vh] text-center">
        <Label className="justify-center">Scene 10 — Final Impressions</Label>
        <h2 className="mt-6 leading-[0.85]">
          <MaskedLines className="font-serif text-[clamp(3.2rem,12vw,10rem)] font-light italic" lines={[<span key="f">Final</span>]} />
          <span className="block overflow-hidden"><SplitChars text="IMPRESSIONS" className="font-sans text-[clamp(2.4rem,10vw,8.5rem)] font-semibold uppercase tracking-tight" stagger={0.04} /></span>
        </h2>
        <FadeUp delay={0.3} className="mx-auto mt-7 max-w-lg">
          <p className="font-serif text-xl italic leading-relaxed text-white/75 md:text-2xl">
            Somewhere between imagination and structure,<br />the journey rests — for now.
          </p>
          <p className="mt-4 font-mono text-[10px] leading-[1.9] tracking-[0.18em] text-white/45">
            OBJECTS OF CURIOSITY · FRAGMENTS OF EXPRESSION<br />BEYOND THE BOUNDARIES OF ORDINARY PERCEPTION
          </p>
        </FadeUp>

        <FadeUp delay={0.45} className="mt-12 flex justify-center">
          <button onClick={() => scrollToScene("scene-01")} data-cursor="Again ↑"
            className="group flex items-center gap-3 rounded-full border border-white/25 bg-white/5 px-6 py-3 font-mono text-[10px] tracking-[0.3em] backdrop-blur transition-colors hover:border-[#FBBF24] hover:text-[#FBBF24]">
            BEGIN AGAIN <ArrowUp className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </FadeUp>
      </div>

      {/* minimal footer */}
      <div className="relative z-10 border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-7 font-mono text-[9px] tracking-[0.25em] text-white/45 md:flex-row md:px-10">
          <span className="flex items-center gap-2 text-white/70"><Asterisk className="h-4 w-4 animate-spin-slow text-[#FBBF24]" aria-hidden /> FORM° — MMXXVI</span>
          <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {(["scene-01", "scene-04", "scene-05", "scene-08"] as const).map((id) => (
              <button key={id} onClick={() => scrollToScene(id)} data-cursor="Go" className="uppercase transition-colors hover:text-[#FBBF24]">
                {id === "scene-01" ? "Opening" : id === "scene-04" ? "Archive" : id === "scene-05" ? "Keepsakes" : "Gallery"}
              </button>
            ))}
          </nav>
          <span>AN EXPLORATION OF FORM, DIMENSION & RHYTHM</span>
        </div>
        <p aria-hidden className="text-outline-faint pointer-events-none select-none text-center font-sans text-[16vw] font-bold uppercase leading-[0.75] opacity-60">Fin.</p>
      </div>
    </footer>
  );
}
