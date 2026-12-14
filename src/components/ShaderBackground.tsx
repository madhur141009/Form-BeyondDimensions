import { useEffect, useRef } from "react";

/**
 * ShaderGradient — grainy, animated, moving gradient rendered in raw WebGL.
 * Fixed behind everything (z-0). Palette & flow morph with global scroll progress,
 * so the "background" is never a static CSS colour.
 */
export default function ShaderBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false });
    if (!gl) return;

    const vert = `attribute vec2 p; void main(){ gl_Position=vec4(p,0.,1.); }`;
    const frag = `
      precision highp float;
      uniform vec2 uRes; uniform float uTime; uniform float uProgress;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
      float noise(vec2 p){
        vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y);
      }
      float fbm(vec2 p){
        float v=0., a=.5;
        for(int i=0;i<5;i++){ v+=a*noise(p); p*=2.03; a*=.5; }
        return v;
      }
      void main(){
        vec2 uv = gl_FragCoord.xy / uRes;
        vec2 p = uv; p.x *= uRes.x/uRes.y;
        float t = uTime*0.045 + uProgress*3.2;
        vec2 q = vec2(fbm(p*1.6 + vec2(t, -t*.7)), fbm(p*1.6 + vec2(-t*.6, t)));
        vec2 r = vec2(fbm(p*2.2 + 2.0*q + vec2(1.7+t*.5, 9.2)), fbm(p*2.2 + 2.0*q + vec2(8.3-t*.4, 2.8)));
        float f = fbm(p*2.4 + 2.4*r);

        vec3 c1 = vec3(0.051,0.039,0.043); // #0D0A0B
        vec3 c2 = vec3(0.133,0.094,0.114); // plum espresso
        vec3 c3 = vec3(1.0,0.42,0.545);    // rose coral
        vec3 c4 = vec3(0.984,0.749,0.141); // warm amber
        vec3 c5 = vec3(0.294,0.196,0.235); // warm slate-mauve

        vec3 col = mix(c1, c2, smoothstep(.15,.85,f));
        col = mix(col, c5, smoothstep(.45,.95, length(q)*.7) * .55);
        // rose glow drifting with scroll
        float rose = smoothstep(.25,.95, f*length(r));
        col = mix(col, c3, rose * (0.10 + uProgress*0.10) * smoothstep(.9,.2,uv.y));
        float amber = smoothstep(.65,.98, length(q)*length(r));
        col = mix(col, c4, amber * 0.10 * (0.5+0.5*sin(uProgress*6.28 + uv.x*3.)));
        // vignette
        float vig = smoothstep(1.25,.35, distance(uv, vec2(.5,.45)));
        col *= mix(.55, 1.05, vig);
        // animated grain
        col += (hash(gl_FragCoord.xy + fract(uTime)*100.) - .5) * .06;
        gl_FragColor = vec4(col,1.);
      }`;

    function compile(type: number, src: string) {
      const s = gl!.createShader(type)!;
      gl!.shaderSource(s, src); gl!.compileShader(s); return s;
    }
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, vert));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, frag));
    gl.linkProgram(prog); gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "uRes");
    const uTime = gl.getUniformLocation(prog, "uTime");
    const uProg = gl.getUniformLocation(prog, "uProgress");

    let raf = 0; let running = true; const start = performance.now();
    const resize = () => {
      const s = 0.45; // low-res for perf + softness
      canvas.width = Math.floor(innerWidth * s);
      canvas.height = Math.floor(innerHeight * s);
      gl!.viewport(0, 0, canvas.width, canvas.height);
    };
    resize(); addEventListener("resize", resize);

    const loop = (now: number) => {
      if (!running) return;
      raf = requestAnimationFrame(loop);
      const max = document.documentElement.scrollHeight - innerHeight;
      const prog2 = max > 0 ? scrollY / max : 0;
      gl!.uniform2f(uRes, canvas.width, canvas.height);
      gl!.uniform1f(uTime, (now - start) / 1000);
      gl!.uniform1f(uProg, prog2);
      gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, 4);
    };
    raf = requestAnimationFrame(loop);
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !running) { running = true; raf = requestAnimationFrame(loop); }
      else if (!e.isIntersecting) { running = false; cancelAnimationFrame(raf); }
    });
    io.observe(document.body);

    return () => { running = false; cancelAnimationFrame(raf); removeEventListener("resize", resize); io.disconnect(); gl.getExtension("WEBGL_lose_context")?.loseContext(); };
  }, []);

  return <canvas ref={ref} aria-hidden className="fixed inset-0 z-0 h-full w-full" style={{ imageRendering: "auto" }} />;
}
