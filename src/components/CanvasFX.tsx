import { useEffect, useRef } from "react";

/* ---------- shared helpers ---------- */
function sectionProgress(el: HTMLElement) {
  const r = el.getBoundingClientRect();
  const total = r.height - innerHeight;
  if (total <= 0) return 0;
  return Math.min(1, Math.max(0, -r.top / total));
}
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * SCENE 02 — Particle Regeneration
 * Canvas particles travel from chaos → an ordered lemniscate / ring structure,
 * organised by the section's own scroll progress (staggered per-particle).
 */
export function ParticleRegen({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    let W = 0, H = 0, raf = 0, running = false;
    const mouse = { x: -9999, y: -9999 };
    const N = innerWidth < 768 ? 170 : 380;

    type P = { sx: number; sy: number; tx: number; ty: number; delay: number; size: number; hue: number; vx: number; vy: number };
    let parts: P[] = [];

    function build() {
      W = canvas.clientWidth; H = canvas.clientHeight;
      const dpr = Math.min(2, devicePixelRatio || 1);
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cx = W * 0.5, cy = H * 0.48;
      const R = Math.min(W, H) * 0.33;
      parts = Array.from({ length: N }, (_, i) => {
        // target: lemniscate + two rings, deterministically distributed
        const t = (i / N) * Math.PI * 2;
        let tx: number, ty: number;
        if (i % 5 === 0) { tx = cx + Math.cos(t * 2 + 1) * R * 0.9; ty = cy + Math.sin(t * 2 + 1) * R * 0.55; }
        else if (i % 5 === 1) { const a = t * 3; tx = cx + Math.cos(a) * R * 1.15; ty = cy + Math.sin(a) * R * 1.0; }
        else { const den = 1 + Math.sin(t) * Math.sin(t); tx = cx + (R * 1.25 * Math.cos(t)) / den; ty = cy + (R * 1.25 * Math.sin(t) * Math.cos(t)) / den; }
        return {
          sx: Math.random() * W, sy: Math.random() * H,
          tx, ty,
          delay: Math.random() * 0.55,
          size: 0.8 + Math.random() * 1.9,
          hue: Math.random(),
          vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4,
        };
      });
    }
    build();
    const onResize = () => build();
    addEventListener("resize", onResize);
    const onMove = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
    canvas.parentElement?.addEventListener("pointermove", onMove as any);

    const loop = () => {
      if (!running) return;
      raf = requestAnimationFrame(loop);
      const host = canvas.closest("[data-regen]") as HTMLElement | null;
      const p = host ? sectionProgress(host) : 0;
      ctx.clearRect(0, 0, W, H);
      const now = performance.now() / 1000;

      const pos: { x: number; y: number; t: number }[] = [];
      for (const pt of parts) {
        const local = ease(clamp01((p * 1.35 - pt.delay) / 0.45));
        // flowing drift along path after assembly
        const flow = local > 0.98 ? Math.sin(now * 0.7 + pt.tx * 0.01) * 6 : 0;
        let x = pt.sx + (pt.tx - pt.sx) * local + pt.vx * (1 - local) * Math.sin(now + pt.delay * 20) * 12 + flow;
        let y = pt.sy + (pt.ty - pt.sy) * local + pt.vy * (1 - local) * Math.cos(now + pt.delay * 20) * 12;
        // mouse repel (gentle)
        const dx = x - mouse.x, dy = y - mouse.y, d2 = dx * dx + dy * dy;
        if (d2 < 12000) { const d = Math.sqrt(d2) || 1; x += (dx / d) * (1 - d / 110) * 22; y += (dy / d) * (1 - d / 110) * 22; }
        pos.push({ x, y, t: local });
        const col = pt.hue > 0.82 ? "251,191,36" : pt.hue > 0.55 ? "255,107,139" : "245,237,232";
        ctx.beginPath();
        ctx.arc(x, y, pt.size * (0.6 + local * 0.7), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${col},${0.25 + local * 0.75})`;
        ctx.shadowColor = `rgba(${col},.8)`; ctx.shadowBlur = local * 9;
        ctx.fill(); ctx.shadowBlur = 0;
      }
      // connecting lines between assembled neighbours
      ctx.lineWidth = 0.6;
      for (let i = 0; i < pos.length; i += 2) {
        const a = pos[i]; if (a.t < 0.75) continue;
        for (let j = i + 2; j < pos.length; j += 3) {
          const b = pos[j]; if (b.t < 0.75) continue;
          const dx = a.x - b.x, dy = a.y - b.y, d2 = dx * dx + dy * dy;
          if (d2 < 2600) {
            ctx.strokeStyle = `rgba(255,140,160,${(1 - d2 / 2600) * 0.28})`;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
      }
    };
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting && !running) { running = true; raf = requestAnimationFrame(loop); } else if (!e.isIntersecting) { running = false; cancelAnimationFrame(raf); } }, { threshold: 0 });
    io.observe(canvas);

    return () => { running = false; cancelAnimationFrame(raf); removeEventListener("resize", onResize); canvas.parentElement?.removeEventListener("pointermove", onMove as any); io.disconnect(); };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden />;
}

/**
 * SCENE 09 — Spark / ember dissolve.
 * Glowing embers burst outward with scroll, then are pulled into a new ring
 * composition (dissolve → reconstitute transition).
 */
export function EmberBurst({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    let W = 0, H = 0, raf = 0, running = false;
    const N = innerWidth < 768 ? 140 : 320;
    type E = { a: number; sp: number; delay: number; size: number; amber: boolean; spin: number };
    const embers: E[] = Array.from({ length: N }, () => ({ a: Math.random() * Math.PI * 2, sp: 0.6 + Math.random() * 1.6, delay: Math.random() * 0.6, size: 0.8 + Math.random() * 2.6, amber: Math.random() > 0.45, spin: (Math.random() - 0.5) * 0.02 }));
    function size() { W = canvas.clientWidth; H = canvas.clientHeight; const dpr = Math.min(2, devicePixelRatio || 1); canvas.width = W * dpr; canvas.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    size(); addEventListener("resize", size);
    const loop = () => {
      if (!running) return; raf = requestAnimationFrame(loop);
      const host = canvas.closest("[data-ember]") as HTMLElement | null;
      const p = host ? sectionProgress(host) : 0;
      ctx.clearRect(0, 0, W, H);
      const cx = W / 2, cy = H / 2, R = Math.min(W, H) * 0.42;
      for (const e of embers) {
        const burst = clamp01((p * 1.3 - e.delay) / 0.4);
        const reform = clamp01((p - 0.55 - e.delay * 0.3) / 0.4);
        const dist = ease(burst) * R * 1.5 * e.sp * (1 - reform * 0.55);
        const ang = e.a + p * 1.4 + e.spin * burst * 60;
        const ringR = R * (1 + Math.sin(e.a * 5) * 0.12);
        const x = cx + Math.cos(ang) * (dist * (1 - reform) + ringR * reform);
        const y = cy + Math.sin(ang) * (dist * (1 - reform) + ringR * reform) * 0.72 - burst * (1 - reform) * 26;
        const alpha = Math.sin(Math.min(1, burst) * Math.PI * 0.5) * (0.9 - reform * 0.15) + reform * 0.5;
        const col = e.amber ? "251,191,36" : "255,107,139";
        ctx.beginPath(); ctx.arc(x, y, e.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${col},${Math.max(0, Math.min(1, alpha))})`;
        ctx.shadowColor = `rgba(${col},1)`; ctx.shadowBlur = 12; ctx.fill(); ctx.shadowBlur = 0;
        // ember trail
        if (burst > 0.1 && reform < 0.9) {
          ctx.strokeStyle = `rgba(${col},${alpha * 0.35})`; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - Math.cos(ang) * 14 * e.sp, y - Math.sin(ang) * 14 * e.sp + 8); ctx.stroke();
        }
      }
    };
    const io = new IntersectionObserver(([en]) => { if (en.isIntersecting && !running) { running = true; raf = requestAnimationFrame(loop); } else if (!en.isIntersecting) { running = false; cancelAnimationFrame(raf); } });
    io.observe(canvas);
    return () => { running = false; cancelAnimationFrame(raf); removeEventListener("resize", size); io.disconnect(); };
  }, []);
  return <canvas ref={ref} className={className} aria-hidden />;
}
