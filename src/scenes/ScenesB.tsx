import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValueEvent, type MotionValue } from "motion/react";
import { Gem, Hexagon, Layers, Aperture, Box } from "lucide-react";
import { Label, MaskedLines, FadeUp, HoloCard, TornEdge } from "@/components/ui";

/* ================= SCENE 04 — ABSTRACT OBJECT ARCHIVE =================
   Horizontal scroll-driven lateral camera pan: vertical scroll drives x. */
const ARCHIVE: { no: string; title: string; sub: string; kind: number }[] = [
  { no: "01", title: "Halo Study", sub: "Translucent ring · polished edge · rose refraction", kind: 0 },
  { no: "02", title: "Metallic Shards", sub: "Fractured planes · brushed obsidian · warm slate", kind: 1 },
  { no: "03", title: "Miniature Architecture", sub: "Stacked volumes · glass towers · ambient core", kind: 2 },
  { no: "04", title: "Organic Rings", sub: "Concentric soft forms · matte mauve · slow orbit", kind: 3 },
  { no: "05", title: "Translucent Artifact", sub: "Fluid cast · amber heart · suspended in space", kind: 4 },
];

function ArchiveArt({ kind, progress, factor }: { kind: number; progress: MotionValue<number>; factor: number }) {
  const y = useTransform(progress, [0, 1], [-30 * factor, 30 * factor]);
  const r = useTransform(progress, [0, 1], [-8 * factor, 10 * factor]);
  if (kind === 0)
    return (
      <motion.div style={{ y, rotate: r }} className="relative h-56 w-56 md:h-72 md:w-72" aria-hidden>
        <div className="absolute inset-0 rounded-full border-[14px] border-[#F5EDE8]/25 shadow-[inset_0_0_40px_rgba(255,107,139,.35),0_0_70px_rgba(255,107,139,.25)] backdrop-blur-[2px]" style={{ background: "conic-gradient(from 40deg, transparent, rgba(255,107,139,.35), transparent 40%, rgba(251,191,36,.3), transparent 75%)" }} />
        <div className="animate-spin-slow absolute inset-6 rounded-full border border-dashed border-[#FBBF24]/60" />
        <div className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-[#FF6B8B] to-[#FBBF24] opacity-80 blur-[2px]" />
      </motion.div>
    );
  if (kind === 1)
    return (
      <motion.div style={{ y, rotate: r }} className="relative h-56 w-56 md:h-72 md:w-72" aria-hidden>
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="metal absolute" style={{
            inset: `${8 + i * 16}%`, clipPath: "polygon(18% 0%, 100% 22%, 82% 100%, 0% 78%)",
            transform: `rotate(${i * 38 - 30}deg) scale(${1 - i * 0.16})`, opacity: 1 - i * 0.14,
          }} />
        ))}
        <div className="absolute inset-0 rounded-full shadow-[inset_0_0_80px_rgba(251,191,36,.18)]" />
      </motion.div>
    );
  if (kind === 2)
    return (
      <motion.div style={{ y, rotate: r }} className="relative flex h-56 items-end justify-center gap-2 md:h-72" aria-hidden>
        {[46, 78, 58, 95, 66, 84].map((h, i) => (
          <div key={i} className={i % 2 ? "metal" : "glass"} style={{ height: `${h}%`, width: `${11 + (i % 3) * 3}%`, transform: `skewY(${i % 2 ? -4 : 3}deg)` }}>
            <div className="mt-2 h-1.5 w-1.5 rounded-full bg-[#FBBF24] shadow-[0_0_10px_#FBBF24] mx-auto opacity-80" />
          </div>
        ))}
        <div className="absolute -bottom-4 left-1/2 h-px w-4/5 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#FF6B8B] to-transparent" />
      </motion.div>
    );
  if (kind === 3)
    return (
      <motion.div style={{ y, rotate: r }} className="relative h-56 w-56 md:h-72 md:w-72" aria-hidden>
        {[100, 76, 54, 34].map((s, i) => (
          <div key={i} className="animate-morph absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 border"
            style={{ width: `${s}%`, height: `${s}%`, borderColor: i % 2 ? "rgba(251,191,36,.5)" : "rgba(255,107,139,.55)", background: i === 3 ? "radial-gradient(circle,#FF6B8B55,transparent 70%)" : "transparent", animationDelay: `${i * 1.2}s` }} />
        ))}
      </motion.div>
    );
  return (
    <motion.div style={{ y, rotate: r }} className="relative h-56 w-56 md:h-72 md:w-72" aria-hidden>
      <div className="animate-morph absolute inset-4 opacity-90" style={{ background: "linear-gradient(145deg, rgba(245,237,232,.35), rgba(255,107,139,.28) 45%, rgba(251,191,36,.32))", boxShadow: "inset 0 0 50px rgba(255,255,255,.25), 0 30px 60px rgba(0,0,0,.5)", backdropFilter: "blur(3px)" }} />
      <div className="absolute left-1/2 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FBBF24] blur-md opacity-90 shadow-[0_0_50px_#FBBF24]" />
      <Hexagon className="animate-spin-rev absolute -right-2 -top-2 h-10 w-10 text-[#FF6B8B]/70" />
    </motion.div>
  );
}

export function ArchiveScene() {
  const outer = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [travel, setTravel] = useState(0);
  const [idx, setIdx] = useState(0);
  const { scrollYProgress } = useScroll({ target: outer, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 80, damping: 28 });
  const x = useTransform(smooth, [0, 1], [0, -travel]);
  useMotionValueEvent(scrollYProgress, "change", (v) => setIdx(Math.min(4, Math.floor(v * 5))));

  useEffect(() => {
    const measure = () => { if (track.current) setTravel(Math.max(0, track.current.scrollWidth - innerWidth + 40)); };
    measure(); addEventListener("resize", measure);
    const t = setTimeout(measure, 400);
    return () => { removeEventListener("resize", measure); clearTimeout(t); };
  }, []);

  return (
    <section id="scene-04" ref={outer} className="relative h-[340vh]" aria-label="Object archive">
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
        <div className="absolute left-5 top-24 z-20 md:left-10 md:top-28">
          <Label>Scene 04 — The Object Archive</Label>
          <p className="mt-2 font-mono text-[10px] tracking-[0.25em] text-white/50">LATERAL CAMERA → <span className="text-[#FBBF24]">0{idx + 1} / 05</span></p>
        </div>
        <p className="absolute right-5 top-24 z-20 hidden font-mono text-[10px] tracking-[0.25em] text-white/40 md:right-10 md:top-28 md:block">SCROLL ↓ TRAVEL →</p>
        <div className="absolute inset-x-5 top-[19%] z-10 h-px bg-white/10 md:inset-x-10"><motion.div className="h-full origin-left bg-gradient-to-r from-[#FF6B8B] to-[#FBBF24]" style={{ scaleX: smooth }} /></div>

        <motion.div ref={track} style={{ x }} className="flex w-max items-center gap-[6vw] px-[8vw] will-change-transform">
          {ARCHIVE.map((a, i) => (
            <article key={a.no} className="relative flex w-[82vw] shrink-0 flex-col items-center text-center sm:w-[58vw] lg:w-[44vw]" aria-label={`${a.title}`}>
              <span aria-hidden className="text-outline-faint absolute -top-16 left-1/2 -translate-x-1/2 font-sans text-[9rem] font-bold leading-none md:text-[13rem]">{a.no}</span>
              <div className="relative z-10 mb-4 flex h-60 items-center justify-center md:h-80" data-cursor="View">
                <ArchiveArt kind={a.kind} progress={smooth} factor={i % 2 ? -1 : 1} />
              </div>
              <p className="font-mono text-[9px] tracking-[0.3em] text-[#FF6B8B]">ARCHIVE № {a.no} — FORM STUDY</p>
              <h3 className="mt-2 font-serif text-[clamp(1.8rem,4vw,3.2rem)] font-light italic leading-tight">{a.title}</h3>
              <p className="mt-2 max-w-xs font-mono text-[10px] leading-relaxed tracking-[0.08em] text-white/55">{a.sub}</p>
            </article>
          ))}
          <div className="flex w-[60vw] shrink-0 flex-col items-center text-center lg:w-[36vw]">
            <Aperture className="animate-spin-slow h-16 w-16 text-[#FBBF24]" aria-hidden />
            <p className="mt-6 font-serif text-3xl italic">The collection<br />never closes.</p>
            <p className="mt-3 font-mono text-[10px] tracking-[0.25em] text-white/45">KEEP SCROLLING →</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ================= SCENE 05 — DIGITAL KEEPSAKE ================= */
const KEEPSAKES = [
  { no: "№ 01", name: "Rose Relic", note: "Glass · ember core", grad: "linear-gradient(150deg,#3a1e28,#FF6B8B33 45%,#140F11)", icon: Gem },
  { no: "№ 02", name: "Amber Relic", note: "Metal · warm halo", grad: "linear-gradient(150deg,#33260c,#FBBF2433 45%,#140F11)", icon: Box },
  { no: "№ 03", name: "Plum Relic", note: "Paper · soft shadow", grad: "linear-gradient(150deg,#22181D,#7c5a6e55 50%,#0D0A0B)", icon: Layers },
];

export function KeepsakeScene() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 70, damping: 26 });

  const frameScale = useTransform(p, [0, 0.25], [0.82, 1]);
  const panelLX = useTransform(p, [0.2, 0.55], [0, -70]);
  const panelRX = useTransform(p, [0.2, 0.55], [0, 70]);
  const panelTY = useTransform(p, [0.2, 0.55], [0, -46]);
  const panelBY = useTransform(p, [0.2, 0.55], [0, 46]);
  const glowRose = useTransform(p, [0, 0.5, 1], [0.25, 0.6, 0.15]);
  const glowAmber = useTransform(p, [0, 0.5, 1], [0.1, 0.35, 0.55]);
  const titleO = useTransform(p, [0.38, 0.55, 0.78, 0.92], [0, 1, 1, 0]);
  const cardsY = useTransform(p, [0.3, 0.62], [90, 0]);
  const cardsO = useTransform(p, [0.3, 0.5, 0.9, 1], [0, 1, 1, 0.25]);
  const dissolve = useTransform(p, [0.86, 1], [1, 0]);

  const dots = useMemo(() => Array.from({ length: 26 }, (_, i) => ({ left: `${(i * 37) % 96}%`, top: `${(i * 53) % 92}%`, d: (i % 5) * 0.7, s: i % 3 === 0 })), []);

  return (
    <section id="scene-05" ref={ref} className="relative py-24 md:h-[300vh] md:py-0" aria-label="Digital keepsakes">
      <div className="flex flex-col items-center justify-center px-5 md:sticky md:top-0 md:h-[100svh] md:overflow-hidden">
        {/* lighting shifts with scroll */}
        <motion.div style={{ opacity: glowRose }} aria-hidden className="absolute left-[8%] top-[10%] h-[46vmin] w-[46vmin] rounded-full bg-[#FF6B8B] blur-[120px]" />
        <motion.div style={{ opacity: glowAmber }} aria-hidden className="absolute bottom-[6%] right-[6%] h-[42vmin] w-[42vmin] rounded-full bg-[#FBBF24] blur-[120px]" />
        {dots.map((d, i) => (
          <span key={i} aria-hidden className="absolute rounded-full" style={{ left: d.left, top: d.top, width: d.s ? 5 : 3, height: d.s ? 5 : 3, background: d.s ? "#FBBF24" : "#FF6B8B", boxShadow: "0 0 12px currentColor", animation: `pulseGlow 2.6s ease-in-out ${d.d}s infinite` }} />
        ))}

        <motion.div style={{ scale: frameScale, opacity: dissolve }} className="relative z-10 w-full max-w-5xl">
          <div className="mb-5 flex items-end justify-between">
            <div><Label>Scene 05 — Digital Keepsakes</Label><p className="mt-2 font-mono text-[10px] tracking-[0.25em] text-white/50">ILLUMINATED FRAME — LAYERED GLASS</p></div>
            <p className="hidden font-mono text-[10px] tracking-[0.25em] text-white/40 md:block">HOVER TO TILT ✦ HOLO FOIL</p>
          </div>

          {/* glass frame that opens into depth planes */}
          <div className="relative" style={{ perspective: 1200 }}>
            <motion.div style={{ x: panelLX }} aria-hidden className="glass absolute -inset-y-4 left-0 z-0 w-10 rounded-l-2xl md:w-16" />
            <motion.div style={{ x: panelRX }} aria-hidden className="glass absolute -inset-y-4 right-0 z-0 w-10 rounded-r-2xl md:w-16" />
            <motion.div style={{ y: panelTY }} aria-hidden className="glass absolute -inset-x-2 -top-5 z-0 h-9 rounded-t-2xl" />
            <motion.div style={{ y: panelBY }} aria-hidden className="glass absolute -inset-x-2 -bottom-5 z-0 h-9 rounded-b-2xl" />
            <div aria-hidden className="absolute -inset-px z-0 rounded-3xl border border-[#FBBF24]/40 shadow-[0_0_60px_rgba(251,191,36,.15)]" />

            <div className="glass relative z-10 rounded-3xl p-5 md:p-9">
              <motion.div style={{ opacity: titleO }} className="pointer-events-none absolute inset-x-0 -top-3 z-20 text-center">
                <span className="bg-[#140F11] px-4 font-serif text-[clamp(1.4rem,3.5vw,2.4rem)] italic text-[#F5EDE8]">keepsakes, in suspension</span>
              </motion.div>

              <motion.div style={{ y: cardsY, opacity: cardsO }} className="grid grid-cols-1 gap-4 pt-4 sm:grid-cols-3 md:gap-6">
                {KEEPSAKES.map((k, i) => (
                  <KeepsakeCard key={k.no} k={k} p={p} flip={[-16, 0, 16][i]} />
                ))}
              </motion.div>

              <p className="mt-6 text-center font-mono text-[9px] tracking-[0.3em] text-white/40">FRAME OPENS → PANELS SEPARATE → KEEPSAKES EMERGE → STRUCTURE DISSOLVES</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
function KeepsakeCard({ k, p, flip }: { k: (typeof KEEPSAKES)[number]; p: MotionValue<number>; flip: number }) {
  const rotateY = useTransform(p, [0.35, 0.75], [0, flip]);
  const Icon = k.icon;
  return (
    <motion.div style={{ rotateY }} className="[transform-style:preserve-3d]">
      <HoloCard label="Tilt ✦" className="border border-white/15 shadow-2xl">
        <div className="relative aspect-[16/9] p-5 sm:aspect-[4/5]" style={{ background: k.grad }}>
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] tracking-[0.3em] text-[#FBBF24]">{k.no}</span>
            <span className="font-mono text-[9px] tracking-[0.2em] text-white/45">FORM°/ARC</span>
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="glass flex h-24 w-24 items-center justify-center rounded-full md:h-28 md:w-28">
              <Icon className="h-10 w-10 text-[#F5EDE8]" strokeWidth={1} aria-hidden />
            </div>
          </div>
          <div className="absolute inset-x-5 bottom-5">
            <p className="h-px w-full bg-gradient-to-r from-[#FF6B8B] to-[#FBBF24] opacity-70" aria-hidden />
            <p className="mt-3 font-serif text-2xl italic">{k.name}</p>
            <p className="font-mono text-[9px] tracking-[0.2em] text-white/55">{k.note.toUpperCase()}</p>
          </div>
          <span className="absolute right-4 top-4 rotate-6 font-mono text-[8px] tracking-[0.25em] text-white/50">✦ HOLO</span>
        </div>
      </HoloCard>
    </motion.div>
  );
}

/* ================= SCENE 06 — LAYERED PAPER & GLASS ================= */
export function LayeredScene() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 70, damping: 26 });
  const rotateX = useTransform(p, [0, 1], [14, -4]);
  const l1x = useTransform(p, [0, 1], [-120, 0]);
  const l3x = useTransform(p, [0, 1], [120, 0]);
  const l5y = useTransform(p, [0, 1], [100, 0]);
  const reveal = useTransform(p, [0.25, 0.7], ["circle(18% at 50% 45%)", "circle(120% at 50% 45%)"]);
  const textY1 = useTransform(p, [0, 1], [60, -60]);
  const textY2 = useTransform(p, [0, 1], [-40, 40]);

  return (
    <section id="scene-06" ref={ref} className="relative overflow-hidden py-[24vh]" aria-label="Layered paper and glass world">
      <TornEdge />
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <Label>Scene 06 — Material Stories</Label>
        <MaskedLines className="mt-6 font-serif text-[clamp(2.2rem,6vw,5rem)] font-light leading-[1.0]"
          lines={[<>Paper, glass &amp; <em className="italic text-[#FBBF24]">metal light</em> —</>, <>a world built in layers.</>]} />
      </div>

      <div className="relative mx-auto mt-[10vh] max-w-5xl px-5" style={{ perspective: 1400 }}>
        <motion.div style={{ rotateX, transformStyle: "preserve-3d" }} className="relative">
          {/* layer 1 — deep metal sheet, enters left */}
          <motion.div style={{ x: l1x }} className="metal relative z-[1] flex h-[300px] items-center justify-between rounded-2xl p-6 md:h-[340px] md:p-10">
            <span className="font-mono text-[10px] tracking-[0.3em] text-white/60">L-01 · METALLIC SHEET</span>
            <span className="font-sans text-[16vw] font-bold leading-none text-white/10 md:text-[7rem]">01</span>
          </motion.div>
          {/* layer 2 — glass, text lives here */}
          <motion.div style={{ y: textY1 }} className="glass relative z-[3] -mt-16 ml-[6%] w-[88%] rounded-2xl p-6 md:-mt-24 md:p-10">
            <p className="font-mono text-[10px] tracking-[0.3em] text-[#FF6B8B]">L-02 · FROSTED GLASS — TEXT PLANE</p>
            <p className="mt-3 max-w-md font-serif text-2xl italic leading-snug md:text-3xl">“Surfaces enter from different directions, separate, and unfold — new compositions emerge from behind existing layers.”</p>
          </motion.div>
          {/* layer 3 — paper, enters right */}
          <motion.div style={{ x: l3x }} className="relative z-[2] -mt-10 ml-auto w-[72%] rounded-2xl p-6 shadow-2xl md:-mt-14 md:p-8"
            >
            <div className="absolute inset-0 rounded-2xl" style={{ background: "linear-gradient(140deg,#EFE6DC,#D8C9BB 55%,#B9A08D)", clipPath: "polygon(0 4%, 96% 0, 100% 92%, 3% 100%)" }} aria-hidden />
            <div className="relative text-[#22181D]">
              <p className="font-mono text-[10px] tracking-[0.3em]">L-03 · TEXTURED PAPER</p>
              <p className="mt-2 font-mono text-[11px] leading-relaxed opacity-70">Warm fibre, torn edge, soft shadow.<br />The oldest surface in the stack.</p>
            </div>
          </motion.div>
          {/* layer 4 — clip-path radial reveal panel */}
          <motion.div style={{ clipPath: reveal }} className="relative z-[4] -mt-12 flex h-[260px] items-center justify-center rounded-2xl md:-mt-16 md:h-[300px]"
            >
            <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 50% 40%, #FF6B8B 0%, #8a3a56 34%, #22181D 68%, #140F11 100%)" }} aria-hidden />
            <div className="relative text-center">
              <p className="font-mono text-[10px] tracking-[0.35em] text-white/70">L-04 · REVEAL FIELD</p>
              <p className="mt-2 font-sans text-3xl font-semibold uppercase md:text-5xl">Beyond<br />Surfaces</p>
            </div>
          </motion.div>
          {/* layer 5 — architectural outline */}
          <motion.div style={{ y: l5y }} className="relative z-[2] mx-auto -mt-8 w-[86%] rounded-2xl border border-[#FBBF24]/35 bg-[#140F11]/70 p-6 backdrop-blur md:p-8">
            <div className="flex items-center justify-between">
              <p className="font-mono text-[10px] tracking-[0.3em] text-[#FBBF24]">L-05 · GEOMETRIC STRUCTURE</p>
              <Layers className="h-4 w-4 text-white/50" aria-hidden />
            </div>
            <div className="mt-4 grid grid-cols-4 gap-2" aria-hidden>
              {[0, 1, 2, 3].map((i) => <div key={i} className="h-10 rounded-sm border border-white/15 md:h-14" style={{ background: i % 2 ? "rgba(255,107,139,.18)" : "rgba(251,191,36,.14)", transform: `translateY(${i % 2 ? 8 : -4}px)` }} />)}
            </div>
          </motion.div>
          {/* text drifting between planes */}
          <motion.p style={{ y: textY2 }} aria-hidden className="pointer-events-none absolute -left-2 top-[46%] z-[5] hidden -rotate-90 font-mono text-[10px] tracking-[0.5em] text-white/50 md:block">BETWEEN PLANES —</motion.p>
        </motion.div>
      </div>

      <div className="mx-auto mt-[10vh] max-w-xl px-5 text-center">
        <FadeUp><p className="font-serif text-xl italic text-white/70 md:text-2xl">“Depth is not behind the surface. Depth is the surface, repeated.”</p></FadeUp>
      </div>
    </section>
  );
}
