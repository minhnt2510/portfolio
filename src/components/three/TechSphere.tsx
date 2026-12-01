"use client";
import * as THREE from "three";
import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, type ThreeEvent } from "@react-three/fiber";
import { Billboard, Text, Float, Icosahedron, MeshDistortMaterial } from "@react-three/drei";
import { sphereWords } from "@/data/skills";

function Word({ children, position }: { children: string; position: THREE.Vector3 }) {
  const ref = useRef<THREE.Mesh>(null!);
  const [hovered, setHovered] = useState(false);
  const color = useMemo(() => new THREE.Color(), []);
  useEffect(() => {
    if (!hovered) return;
    document.body.dataset.cursor = "pointer";
    return () => {
      delete document.body.dataset.cursor;
    };
  }, [hovered]);
  useFrame((_, dt) => {
    const mat = ref.current.material as THREE.MeshBasicMaterial;
    mat.color.lerp(color.set(hovered ? "#ffc857" : "#d8f6ff"), 0.15);
    const s = THREE.MathUtils.damp(ref.current.scale.x, hovered ? 1.6 : 1, 10, dt);
    ref.current.scale.setScalar(s);
  });
  return (
    <Billboard position={position}>
      <Text
        ref={ref}
        font="/fonts/SpaceGrotesk-Bold.woff"
        fontSize={0.3}
        letterSpacing={-0.02}
        anchorX="center"
        anchorY="middle"
        onPointerOver={(e: ThreeEvent<PointerEvent>) => {
          e.stopPropagation();
          setHovered(true);
        }}
        onPointerOut={() => setHovered(false)}
      >
        {children}
      </Text>
    </Billboard>
  );
}

function Cloud({ radius = 3.3 }) {
  const group = useRef<THREE.Group>(null!);
  const drag = useRef({ active: false, x: 0, y: 0, vx: 0.15, vy: 0 });
  const words = useMemo(() => {
    const n = sphereWords.length;
    const phi = Math.PI * (3 - Math.sqrt(5));
    return sphereWords.map((w, i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = phi * i;
      return { w, pos: new THREE.Vector3(Math.cos(th) * r, y, Math.sin(th) * r).multiplyScalar(radius) };
    });
  }, [radius]);

  useFrame((state, dt) => {
    const d = drag.current;
    if (!d.active) {
      d.vx = THREE.MathUtils.damp(d.vx, 0.15 + state.pointer.x * 0.25, 2, dt);
      d.vy = THREE.MathUtils.damp(d.vy, -state.pointer.y * 0.2, 2, dt);
    }
    group.current.rotation.y += d.vx * dt;
    group.current.rotation.x += d.vy * dt;
  });

  const onDown = (e: ThreeEvent<PointerEvent>) => {
    drag.current.active = true;
    drag.current.x = e.clientX;
    drag.current.y = e.clientY;
    (e.target as Element)?.setPointerCapture?.(e.pointerId);
  };
  const onMove = (e: ThreeEvent<PointerEvent>) => {
    const d = drag.current;
    if (!d.active) return;
    d.vx = (e.clientX - d.x) * 0.25;
    d.vy = (e.clientY - d.y) * 0.25;
    d.x = e.clientX;
    d.y = e.clientY;
  };
  const onUp = () => {
    drag.current.active = false;
  };

  return (
    <group ref={group}>
      <mesh onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerLeave={onUp}>
        <sphereGeometry args={[radius + 0.6, 24, 24]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
      {words.map((w) => (
        <Word key={w.w} position={w.pos}>
          {w.w}
        </Word>
      ))}
    </group>
  );
}

export default function TechSphere() {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [lite] = useState(() => typeof window !== "undefined" && window.matchMedia("(max-width: 760px), (pointer: coarse)").matches);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "100px" });
    if (wrap.current) io.observe(wrap.current);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={wrap} className="h-full w-full">
      {(visible || !lite) && (
      <Canvas dpr={lite ? 1 : [1, 1.75]} camera={{ position: [0, 0, typeof window !== "undefined" && window.innerWidth < 760 ? 14.5 : 11], fov: 45 }} frameloop={visible ? "always" : "never"}>
        <ambientLight intensity={0.6} />
        <pointLight position={[5, 5, 5]} intensity={80} color="#5ce1ff" />
        <pointLight position={[-5, -3, 2]} intensity={60} color="#ff3d7f" />
        <Float speed={2} rotationIntensity={1.2} floatIntensity={0.6}>
          <Icosahedron args={[1.35, 8]}>
            <MeshDistortMaterial color="#0f2b4a" emissive="#1b6fa8" emissiveIntensity={0.6} roughness={0.15} metalness={0.7} distort={0.38} speed={2.2} />
          </Icosahedron>
        </Float>
        <Cloud />
      </Canvas>
      )}
    </div>
  );
}
