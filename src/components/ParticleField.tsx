import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";

const DESKTOP_COUNT = 700;
const MOBILE_COUNT = 420;

interface ParticlesProps {
  count: number;
  parallax: boolean;
  size: number;
}

function Particles({ count, parallax, size }: ParticlesProps) {
  const ref = useRef<THREE.Group>(null);
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!parallax) return;
    const onMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [parallax]);

  const { positions, colors } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const palette = [
      new THREE.Color("#B8C0E0"), // приглушённый светлый
      new THREE.Color("#7C3AED"), // акцент-фиолет
      new THREE.Color("#06B6D4"), // акцент-циан
    ];

    for (let i = 0; i < count; i++) {
      positions[i * 3 + 0] = (Math.random() - 0.5) * 14; // x
      positions[i * 3 + 1] = (Math.random() - 0.5) * 9; // y
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1; // z

      const c = palette[Math.floor(Math.random() * palette.length)];
      colors[i * 3 + 0] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    return { positions, colors };
  }, [count]);

  useFrame((state, delta) => {
    const group = ref.current;
    if (!group) return;

    // медленный дрейф
    group.rotation.y += delta * 0.02;
    group.rotation.x = Math.sin(state.clock.elapsedTime * 0.06) * 0.04;

    // лёгкий параллакс за мышью
    if (parallax) {
      group.position.x += (mouse.current.x * 0.35 - group.position.x) * 0.04;
      group.position.y += (mouse.current.y * 0.25 - group.position.y) * 0.04;
    }
  });

  return (
    <group ref={ref}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={size}
          vertexColors
          transparent
          opacity={0.8}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

/**
 * Particle-фон героя: медленный дрейф + параллакс за мышью.
 * На mobile — меньше частиц и без параллакса.
 * При prefers-reduced-motion не рендерится вовсе.
 */
export default function ParticleField() {
  const reduced = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);
  const [webglSupported, setWebglSupported] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      setWebglSupported(Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl")));
    } catch {
      setWebglSupported(false);
    }
  }, []);

  // Без WebGL остаётся CSS-фон секции — не ломаем страницу.
  if (reduced || !webglSupported) return null;

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 60 }}
        dpr={isMobile ? 1 : [1, 1.75]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <Particles
          count={isMobile ? MOBILE_COUNT : DESKTOP_COUNT}
          parallax={!isMobile}
          size={isMobile ? 0.055 : 0.04}
        />
      </Canvas>
    </div>
  );
}
