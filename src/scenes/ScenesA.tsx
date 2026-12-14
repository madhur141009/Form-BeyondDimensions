import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValueEvent } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, Plus } from "lucide-react";
import { ParticleRegen } from "@/components/CanvasFX";
import { MaskedLines, SplitChars, Label, CircularText, FadeUp } from "@/components/ui";
import { useState } from "react";

gsap.registerPlugin(ScrollTrigger);

/* ================= SCENE 01 — IMMERSIVE 3D OPENING ================= */
export function HeroScene() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 26 });

  // layers separate into depth planes as you scroll away
  const yTitle = useTransform(smooth, [0, 1], [0, -160]);
  const yBig = useTransform(smooth, [0, 1], [0, 120]);
  const scaleBig = useTransform(smooth, [0, 1], [1, 1.45]);
  const xLeft = useTransform(smooth, [0, 1], [0, -140]);
  const xRight = useTransform(smooth, [0, 1], [0, 140]);
  const fade = useTransform(smooth, [0.55, 0.98], [1, 0]);
  const ringScale = useTransform(smooth, [0, 1], [1, 1.9]);
  const ringOpacity = useTransform(smooth, [0, 0.8], [0.5, 0]);

  return (
    <section id="scene-01" ref={ref} className="relative h-[185vh]" aria-label="Opening">
      <div className="grain sticky top-0 flex h-[100svh] flex-col overflow-hidden">
        {/* corner micro-labels */}
        <motion.div style={{ x: xLeft, opacity: fade }} className="absolute left-5 top-24 z-20 font-mono text-[9px] leading-relaxed tracking-[0.28em] text-white/60 md:left-10 md:top-28 md:text-[10px]">
          FORM STUDIES<br />VOL. 01 — MMXXVI<br /><span className="text-[#FF6B8B]">● REC</span>
        </motion.div>
        <motion.div style={{ x: xRight, opacity: fade }} className="absolute right-5 top-24 z-20 text-right font-mono text-[9px] leading-relaxed tracking-[0.28em] text-white/60 md:right-10 md:top-28 md:text-[10px]">
          AN EXPLORATION OF<br />FORM · DIMENSION<br />& VISUAL RHYTHM
        </motion.div>

        {/* rotating decorative rings behind type */}
        <motion.div style={{ scale: ringScale, opacity: ringOpacity }} className="absolute left-1/2 top-1/2 z-[2] -translate-x-1/2 -translate-y-1/2" aria-hidden>
          <div className="animate-spin-slow h-[58vmin] w-[58vmin] rounded-full border border-dashed border-[#F5EDE8]/15" />
        </motion.div>
        <div className="absolute left-1/2 top-1/2 z-[2] -translate-x-1/2 -translate-y-1/2" aria-hidden>
          <CircularText text="FORM · DIMENSION · RHYTHM · LIGHT · STRUCTURE · FORM · DIMENSION · RHYTHM · LIGHT · STRUCTURE · " size={340} className="h-[46vmin] w-[46vmin] opacity-60" />
        </div>

        {/* plus marks at depth */}
        {["left-[12%] top-[30%]", "right-[14%] top-[38%]", "left-[20%] bottom-[24%]", "right-[22%] bottom-[30%]"].map((c, i) => (
          <motion.span key={i} style={{ y: yBig, opacity: fade }} className={`absolute z-[3] text-[#FBBF24]/70 ${c}`} aria-hidden>
            <Plus className="h-4 w-4" />
          </motion.span>
        ))}

        {/* monumental type — centre kept clear for the 3D sculpture behind (z-1) */}
        <motion.div style={{ y: yTitle, opacity: fade }} className="relative z-10 flex flex-1 flex-col items-center justify-center px-5 text-center">
          <Label className="mb-5 justify-center md:mb-7">Fragment № 01 — Visual Experiments</Label>
          <h1 className="font-serif font-light leading-[0.82]" style={{ textShadow: "0 6px 40px rgba(13,10,11,.85)" }}>
            <MaskedLines
              className="text-[clamp(3.4rem,13vw,11rem)]"
              lines={[<em key="a" className="italic text-[#F5EDE8]">Beyond</em>]}
            />
            <span className="block overflow-hidden">
              <span className="font-sans block text-[clamp(2.6rem,11.5vw,10rem)] font-semibold uppercase tracking-[0.02em] leading-[0.95]">
                <SplitChars text="DIMENSION" stagger={0.045} />
              </span>
            </span>
          </h1>
          <FadeUp delay={0.5} className="mt-6 max-w-md md:mt-8">
            <p className="font-serif text-[clamp(1.05rem,2.4vw,1.5rem)] italic leading-snug text-[#F5EDE8]/85">
              Somewhere between imagination<br className="hidden md:block" /> and structure.
            </p>
          </FadeUp>
        </motion.div>

        {/* bottom band: wrap-around paragraph (pretext) + scroll cue */}
        <motion.div style={{ opacity: fade }} className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-24 md:px-10 md:pb-16">
          <div className="flex items-end justify-between gap-6">
            <p className="hidden max-w-[340px] font-mono text-[10px] leading-[1.9] tracking-[0.08em] text-white/60 md:block">
              <span className="wrap-shape" aria-hidden />Objects of curiosity. Fragments of expression, arranged in space so light can argue with shadow — scroll, and the layers part.
            </p>
            <div className="flex flex-col items-center gap-2" aria-hidden>
              <span className="font-mono text-[9px] tracking-[0.35em] text-white/60">SCROLL — ENTER</span>
              <motion.span animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/5 backdrop-blur">
                <ArrowDown className="h-4 w-4 text-[#FBBF24]" />
              </motion.span>
            </div>
            <p className="hidden text-right font-mono text-[10px] leading-[1.9] tracking-[0.08em] text-white/60 md:block">
              40.7128° N<br />BEYOND ORDINARY<br />PERCEPTION →
            </p>
          </div>
        </motion.div>

        {/* giant background word that swells past the viewport */}
        <motion.span style={{ y: yBig, scale: scaleBig, opacity: fade }} aria-hidden
          className="text-outline-faint pointer-events-none absolute bottom-[6%] left-1/2 z-[1] -translate-x-1/2 whitespace-nowrap font-sans text-[22vw] font-bold uppercase leading-none">
          Form°
        </motion.span>
      </div>
    </section>
  );
}

/* ================= SCENE 02 — PARTICLE REGENERATION ================= */
export function RegenScene() {
  const ref = useRef<HTMLElement>(null);
  const [pct, setPct] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => setPct(Math.round(v * 100)));

  const s1o = useTransform(scrollYProgress, [0, 0.12, 0.28, 0.4], [0, 1, 1, 0]);
  const s1y = useTransform(scrollYProgress, [0, 0.4], [50, -60]);
  const s2o = useTransform(scrollYProgress, [0.34, 0.48, 0.62, 0.74], [0, 1, 1, 0]);
  const s2y = useTransform(scrollYProgress, [0.34, 0.74], [60, -60]);
  const s3o = useTransform(scrollYProgress, [0.68, 0.82, 1], [0, 1, 1]);
  const s3y = useTransform(scrollYProgress, [0.68, 1], [60, 0]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [0.85, 1.25]);
  const draw = useTransform(scrollYProgress, [0.15, 0.85], [0, 1]);

  return (
    <section id="scene-02" data-regen ref={ref} className="relative h-[340vh]" aria-label="Particle regeneration">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <ParticleRegen className="absolute inset-0 h-full w-full" />

        <motion.span style={{ scale: bgScale }} aria-hidden className="text-outline-faint pointer-events-none absolute -right-[4%] top-[8%] z-0 font-sans text-[34vw] font-bold leading-none md:text-[24vw]">02</motion.span>

        {/* SVG construction lines drawn by scroll */}
        <svg viewBox="0 0 1440 800" preserveAspectRatio="none" className="absolute inset-0 h-full w-full opacity-70" aria-hidden>
          <motion.path d="M120,680 C420,240 1020,240 1320,680" fill="none" stroke="#FF6B8B" strokeWidth="1" strokeDasharray="4 6" style={{ pathLength: draw }} />
          <motion.path d="M720,90 L720,710" fill="none" stroke="rgba(251,191,36,.5)" strokeWidth="1" style={{ pathLength: draw }} />
          <motion.circle cx="720" cy="400" r="190" fill="none" stroke="rgba(245,237,232,.35)" strokeWidth="1" strokeDasharray="2 8" style={{ pathLength: draw }} />
        </svg>

        <div className="absolute left-5 top-24 z-10 md:left-10 md:top-28">
          <Label>Scene 02 — Regeneration</Label>
          <p className="mt-3 font-mono text-[10px] tracking-[0.25em] text-white/50">RECONSTRUCTION {String(pct).padStart(3, "0")}%</p>
          <div className="mt-3 h-px w-40 bg-white/15"><motion.div className="h-full origin-left bg-[#FF6B8B]" style={{ scaleX: scrollYProgress }} /></div>
        </div>
        <p className="absolute right-5 top-24 z-10 hidden text-right font-mono text-[10px] leading-relaxed tracking-[0.25em] text-white/50 md:right-10 md:top-28 md:block">
          PARTICLES — {`380`} UNITS<br />PATH: LEMNISCATE ∞
        </p>

        {/* stage 1 */}
        <motion.div style={{ opacity: s1o, y: s1y }} className="absolute inset-x-0 bottom-[16%] z-10 px-5 text-center md:bottom-[14%]">
          <h2 className="font-serif text-[clamp(2.2rem,7vw,5.5rem)] font-light leading-[0.95]">Emerging from <em className="italic text-[#FF6B8B]">darkness…</em></h2>
          <p className="mx-auto mt-4 max-w-sm font-mono text-[11px] leading-relaxed tracking-[0.06em] text-white/60">Fragments drift without order. Volume without intention.</p>
        </motion.div>
        {/* stage 2 */}
        <motion.div style={{ opacity: s2o, y: s2y }} className="absolute inset-x-0 top-[18%] z-10 px-5 text-center">
          <h2 className="font-sans text-[clamp(1.8rem,6vw,4.6rem)] font-medium uppercase leading-[0.95] tracking-tight">Particles find<br /><span className="text-outline">a path</span></h2>
        </motion.div>
        {/* stage 3 */}
        <motion.div style={{ opacity: s3o, y: s3y }} className="absolute inset-x-0 bottom-[12%] z-10 px-5 text-center">
          <h2 className="font-serif text-[clamp(2.2rem,7vw,5.5rem)] font-light italic leading-[0.95]">Form, remembered.</h2>
          <p className="mt-4 font-mono text-[10px] tracking-[0.3em] text-[#FBBF24]">REGENERATION COMPLETE — STRUCTURE ∞</p>
        </motion.div>
      </div>
    </section>
  );
}

/* ================= SCENE 03 — TYPOGRAPHIC PLAYGROUND =================
   ScrollTrigger (GSAP) scrubs rows 2 & 4; Motion drives the rest.
   Different mechanisms per row: slide-L, slide-R (gsap),’char stagger,
   vertical rotate, outline→solid fill, giant background scale. */
export function TypoScene() {
  const ref = useRef<HTMLElement>(null);
  const gsapScope = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const bgScale = useTransform(scrollYProgress, [0, 1], [0.8, 1.35]);
  const rotY = useTransform(scrollYProgress, [0, 1], [-6, 84]);
  const fillO = useTransform(scrollYProgress, [0.35, 0.6], [0, 1]);
  const scaleWord = useTransform(scrollYProgress, [0.1, 0.9], [1, 1.22]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".typo-gsap-l", { xPercent: -14 }, {
        xPercent: 4, ease: "none",
        scrollTrigger: { trigger: gsapScope.current, start: "top bottom", end: "bottom top", scrub: 1 },
      });
      gsap.fromTo(".typo-gsap-r", { xPercent: 10 }, {
        xPercent: -10, ease: "none",
        scrollTrigger: { trigger: gsapScope.current, start: "top bottom", end: "bottom top", scrub: 1 },
      });
      gsap.fromTo(".typo-gsap-rot", { rotate: -4 }, {
        rotate: 4, ease: "none",
        scrollTrigger: { trigger: gsapScope.current, start: "top bottom", end: "bottom top", scrub: 1 },
      });
    }, gsapScope);
    return () => ctx.revert();
  }, []);

  return (
    <section id="scene-03" ref={ref} className="relative overflow-hidden py-[22vh]" aria-label="Typographic playground">
      <motion.span style={{ scale: bgScale }} aria-hidden className="text-outline-faint pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap font-serif text-[30vw] italic leading-none">type</motion.span>

      <div ref={gsapScope} className="relative z-10">
        <div className="px-5 md:px-10">
          <Label>The Art of Composition — Scene 03</Label>
          <MaskedLines className="mt-6 font-serif text-[clamp(2rem,5.5vw,4.5rem)] font-light leading-[1.02]"
            lines={[<>Words behave like <em className="italic text-[#FF6B8B]">objects</em> here —</>, <>they slide, turn &amp; change skin.</>]} />
        </div>

        {/* vertical rotating word (Motion) */}
        <motion.span style={{ rotate: rotY }} aria-hidden className="absolute right-[4%] top-[16%] z-0 hidden origin-center font-mono text-[11px] tracking-[0.5em] text-[#FBBF24] md:block" >
          STRUCTURE — STRUCTURE —
        </motion.span>

        <div className="mt-[10vh] space-y-[4vh]">
          {/* row 1 — GSAP slide L, serif italic */}
          <div className="typo-gsap-l whitespace-nowrap font-serif text-[clamp(3rem,12vw,10rem)] font-light italic leading-none text-[#F5EDE8]">
            form&nbsp;form&nbsp;form&nbsp;<span className="text-[#FF6B8B]">form</span>
          </div>
          {/* row 2 — GSAP slide R, outlined sans */}
          <div className="typo-gsap-r whitespace-nowrap text-right font-sans text-[clamp(2.6rem,10vw,8.5rem)] font-semibold uppercase leading-none">
            <span className="text-outline">RHYTHM&nbsp;RHYTHM&nbsp;</span>
          </div>
          {/* row 3 — char stagger + perspective scale */}
          <motion.div style={{ scale: scaleWord }} className="px-5 text-center md:px-10">
            <SplitChars text="DIMENSION" className="font-sans text-[clamp(2.4rem,9vw,7.5rem)] font-semibold uppercase tracking-tight" stagger={0.05} />
          </motion.div>
          {/* row 4 — GSAP gentle rotate + outline→solid crossfade */}
          <div className="typo-gsap-rot relative py-2 text-center font-serif text-[clamp(2.8rem,11vw,9rem)] font-light leading-none">
            <span className="text-outline-rose">light &amp; shadow</span>
            <motion.span style={{ opacity: fillO }} className="absolute inset-0 italic text-[#F5EDE8]">light &amp; shadow</motion.span>
          </div>
          {/* row 5 — marquee-like mono strip */}
          <div className="overflow-hidden border-y border-white/10 py-3">
            <motion.p animate={{ x: ["0%", "-50%"] }} transition={{ repeat: Infinity, duration: 22, ease: "linear" }}
              className="whitespace-nowrap font-mono text-[11px] tracking-[0.35em] text-white/55">
              {Array(4).fill("OBJECTS OF CURIOSITY — FRAGMENTS OF EXPRESSION — BEYOND THE BOUNDARIES OF ORDINARY PERCEPTION — ").join("")}
            </motion.p>
          </div>
          <div className="mx-auto max-w-xl px-5 pt-[4vh] text-center">
            <FadeUp>
              <p className="font-serif text-xl italic leading-relaxed text-white/75 md:text-2xl">
                “An exploration of form, dimension and visual rhythm — where every letter earns its place in space.”
              </p>
              <p className="mt-4 font-mono text-[10px] tracking-[0.3em] text-white/40">— EDITORIAL NOTE, FRAGMENT №01</p>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}
