import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Sparkles, MeshTransmissionMaterial } from "@react-three/drei";
import { useRef, useMemo } from "react";
import * as THREE from "three";

/**
 * One fixed WebGL stage (z-1, pointer-events-none).
 * Camera performs a continuous 3D flythrough driven by global scroll:
 * it dives through a tunnel of rings / sculptures placed along -Z.
 * Text always lives at z-10 above this layer.
 */
function scrollProgress() {
  const max = document.documentElement.scrollHeight - innerHeight;
  return max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
}

function Rig() {
  const { camera } = useThree();
  const look = useMemo(() => new THREE.Vector3(), []);
  useFrame((state) => {
    const p = scrollProgress();
    const t = state.clock.elapsedTime;
    const mobile = innerWidth < 768;
    const z = 8.5 - p * 34;
    const x = Math.sin(p * Math.PI * 5) * (mobile ? 0.25 : 0.7) + Math.sin(t * 0.18) * 0.12;
    const y = Math.cos(p * Math.PI * 4) * 0.45 + Math.sin(t * 0.22) * 0.08;
    camera.position.lerp(new THREE.Vector3(x, y, z), 0.06);
    look.set(x * 0.4, y * 0.4, z - 9);
    camera.lookAt(look);
  });
  return null;
}

function Tunnel() {
  const group = useRef<THREE.Group>(null!);
  const rings = useMemo(
    () =>
      Array.from({ length: 11 }, (_, i) => ({
        z: -i * 3.4 - 1,
        r: 2.4 + (i % 3) * 0.55,
        rotSpeed: (i % 2 ? -1 : 1) * (0.15 + i * 0.02),
        x: Math.sin(i * 1.7) * 1.1,
        y: Math.cos(i * 1.3) * 0.8,
        kind: i % 4,
      })),
    []
  );
  useFrame((_s, dt) => {
    group.current.children.forEach((c, i) => {
      c.rotation.x += dt * rings[i].rotSpeed * 0.6;
      c.rotation.y += dt * rings[i].rotSpeed * 0.35;
    });
  });
  return (
    <group ref={group}>
      {rings.map((r, i) => (
        <mesh key={i} position={[r.x, r.y, r.z]} rotation={[i * 0.6, i * 0.4, 0]}>
          {r.kind === 0 && <torusGeometry args={[r.r, 0.045, 16, 80]} />}
          {r.kind === 1 && <torusKnotGeometry args={[r.r * 0.55, 0.16, 90, 12]} />}
          {r.kind === 2 && <icosahedronGeometry args={[r.r * 0.5, 0]} />}
          {r.kind === 3 && <octahedronGeometry args={[r.r * 0.55, 0]} />}
          <meshStandardMaterial
            color={i % 3 === 0 ? "#FF6B8B" : i % 3 === 1 ? "#c9a0a8" : "#8a747e"}
            metalness={0.92}
            roughness={0.22}
            emissive={i % 4 === 0 ? "#FF6B8B" : "#000000"}
            emissiveIntensity={i % 4 === 0 ? 0.18 : 0}
            wireframe={r.kind >= 2}
            transparent
            opacity={0.9}
          />
        </mesh>
      ))}
    </group>
  );
}

function HeroSculpture() {
  const ref = useRef<THREE.Mesh>(null!);
  const ref2 = useRef<THREE.Mesh>(null!);
  useFrame((state, dt) => {
    const p = scrollProgress();
    ref.current.rotation.y += dt * 0.35;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.4) * 0.25;
    ref2.current.rotation.y -= dt * 0.5;
    ref2.current.rotation.z += dt * 0.2;
    // sculpture recedes & shrinks as hero leaves
    const s = Math.max(0.001, 1 - p * 6);
    ref.current.scale.setScalar(s);
    ref2.current.scale.setScalar(s);
    ref.current.position.z = -p * 10;
    ref2.current.position.z = -p * 10;
  });
  return (
    <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.6}>
      <group position={[0, 0.15, 0]}>
        <mesh ref={ref}>
          <torusKnotGeometry args={[1.05, 0.32, 140, 20]} />
          <MeshTransmissionMaterial
            color="#f3d9de"
            thickness={1.2}
            roughness={0.12}
            transmission={0.92}
            ior={1.4}
            chromaticAberration={0.06}
            backside
          />
        </mesh>
        <mesh ref={ref2} rotation={[0.6, 0, 0.4]}>
          <torusGeometry args={[1.95, 0.035, 12, 120]} />
          <meshStandardMaterial color="#FBBF24" metalness={1} roughness={0.15} emissive="#FBBF24" emissiveIntensity={0.25} />
        </mesh>
      </group>
    </Float>
  );
}

export default function Scene3D() {
  return (
    <div className="pointer-events-none fixed inset-0 z-[1] opacity-80" aria-hidden>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 8.5], fov: 52 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[6, 6, 6]} intensity={1.6} color="#ffd9e0" />
        <pointLight position={[-6, -3, 2]} intensity={22} color="#FF6B8B" />
        <pointLight position={[5, -4, -6]} intensity={18} color="#FBBF24" />
        <spotLight position={[0, 8, 4]} angle={0.5} intensity={30} color="#ffffff" />
        <HeroSculpture />
        <Tunnel />
        <Sparkles count={130} scale={[14, 9, 36]} position={[0, 0, -12]} size={3.2} speed={0.25} color="#FFB3C2" opacity={0.55} />
        <Sparkles count={60} scale={[10, 7, 20]} position={[0, 0, -6]} size={5} speed={0.15} color="#FBBF24" opacity={0.4} />
        <Rig />
      </Canvas>
    </div>
  );
}
