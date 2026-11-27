"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import * as THREE from "three";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Center, Float, Sparkles, Stars, Text3D } from "@react-three/drei";
import { EffectComposer, Bloom, ChromaticAberration, Noise, Vignette } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import { createCountdown, filmBorderTexture, filmFrameTexture } from "@/lib/canvasTextures";
import { ensureFonts } from "@/lib/fonts";
import { media } from "@/data/media";
import { profile } from "@/data/profile";

/**
 * Shared timeline object mutated by the DOM layer (wheel / skip / enter) and read by the scene.
 *  p: 0..1 overall progress of the reel. leaving: 0..1 exit animation.
 */
export type IntroCtl = { p: number; speed: number; leaving: number; boost: number };

const FRAMES = 30;
const HELIX_R = 3.4;
const HELIX_TURNS = 2.6;
const HELIX_H = 14;

export default function IntroScene({ ctl }: { ctl: React.RefObject<IntroCtl> }) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    ensureFonts().then(() => setReady(true));
  }, []);
  return (
    <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0, 9], fov: 45, near: 0.1, far: 200 }} gl={{ antialias: false, alpha: true }}>
      <color attach="background" args={["#020309"]} />
      <fog attach="fog" args={["#020309", 10, 34]} />
      <ambientLight intensity={0.4} />
      <pointLight position={[0, 2, 6]} intensity={60} color="#ffd9a0" />
      <pointLight position={[-6, -3, -2]} intensity={40} color="#5ce1ff" />
      <Stars radius={60} depth={40} count={3500} factor={3} fade speed={1.5} />
      <Sparkles count={120} scale={[16, 10, 10]} size={2.4} speed={0.5} color="#ffd9a0" />
      {ready && (
        <Suspense fallback={null}>
          <Rig ctl={ctl} />
          <Countdown ctl={ctl} />
          <FilmReel ctl={ctl} />
          <WelcomeTitle ctl={ctl} />
          <ProjectorBeam ctl={ctl} />
        </Suspense>
      )}
      <EffectComposer multisampling={0}>
        <Bloom intensity={1.1} luminanceThreshold={0.25} luminanceSmoothing={0.3} mipmapBlur />
        <ChromaticAberration blendFunction={BlendFunction.NORMAL} offset={new THREE.Vector2(0.0012, 0.0008)} radialModulation={false} modulationOffset={0} />
        <Noise opacity={0.07} />
        <Vignette eskil={false} offset={0.2} darkness={0.85} />
      </EffectComposer>
    </Canvas>
  );
}

/* ───────────── camera choreography ───────────── */
function Rig({ ctl }: { ctl: React.RefObject<IntroCtl> }) {
  const { camera, pointer } = useThree();
  const look = useMemo(() => new THREE.Vector3(), []);
  useFrame((state, dt) => {
    const c = ctl.current!;
    // auto advance + wheel boost
    c.speed = THREE.MathUtils.damp(c.speed, 0.075 + c.boost, 3, dt);
    c.boost = THREE.MathUtils.damp(c.boost, 0, 2.5, dt);
    c.p = Math.min(1, c.p + c.speed * dt);
    const p = c.p;
    const t = state.clock.elapsedTime;

    // phase A (0-.22): countdown close-up · B (.22-.75): travel along the reel · C (.75-1): title
    const a = THREE.MathUtils.smoothstep(p, 0.18, 0.3);
    const cpos = new THREE.Vector3();
    if (p < 0.75) {
      const k = THREE.MathUtils.smoothstep(p, 0.22, 0.75);
      const ang = k * Math.PI * 2 * 1.2 + Math.PI * 0.5;
      const r = THREE.MathUtils.lerp(9, 8.2, a);
      cpos.set(Math.cos(ang) * r * a, THREE.MathUtils.lerp(0, -HELIX_H / 2 + k * HELIX_H * 0.9, a) * 0.55, THREE.MathUtils.lerp(9, Math.sin(ang) * r, a));
      look.set(0, cpos.y * 0.6, 0);
    } else {
      const k = THREE.MathUtils.smoothstep(p, 0.75, 1);
      cpos.set(Math.sin(t * 0.15) * 1.2 * k, 0.4 * (1 - k) + 0.2, THREE.MathUtils.lerp(10, 11.5, k));
      look.set(0, 0, 0);
    }
    // exit dive
    const lv = c.leaving;
    cpos.z -= lv * lv * 10.5;
    cpos.x += pointer.x * 0.5;
    cpos.y += pointer.y * 0.35;
    camera.position.lerp(cpos, 1 - Math.pow(0.02, dt));
    camera.lookAt(look);
    (camera as THREE.PerspectiveCamera).fov = 45 + lv * 35;
    camera.updateProjectionMatrix();
  });
  return null;
}

/* ───────────── film-leader countdown ───────────── */
function Countdown({ ctl }: { ctl: React.RefObject<IntroCtl> }) {
  const cd = useMemo(() => createCountdown(), []);
  const border = useMemo(() => filmBorderTexture(), []);
  const g = useRef<THREE.Group>(null!);
  const mat = useRef<THREE.MeshBasicMaterial>(null!);
  const bmat = useRef<THREE.MeshBasicMaterial>(null!);
  useFrame((state) => {
    const p = ctl.current!.p;
    cd.draw(Math.min(2.99, (p / 0.22) * 3));
    const fade = 1 - THREE.MathUtils.smoothstep(p, 0.2, 0.3);
    mat.current.opacity = fade * (0.92 + Math.random() * 0.08);
    bmat.current.opacity = fade;
    g.current.visible = fade > 0.01;
    g.current.position.y = Math.sin(state.clock.elapsedTime * 30) * 0.008; // projector jitter
    g.current.scale.setScalar(1 + (1 - fade) * 0.6);
  });
  return (
    <group ref={g} position={[0, 0, 2.2]}>
      <mesh>
        <planeGeometry args={[4.4, 2.75]} />
        <meshBasicMaterial ref={mat} map={cd.tex} transparent toneMapped={false} />
      </mesh>
      <mesh position={[0, 0, 0.01]}>
        <planeGeometry args={[5.2, 3.86]} />
        <meshBasicMaterial ref={bmat} map={border} transparent />
      </mesh>
    </group>
  );
}

/* ───────────── the helix film reel ───────────── */
function useFrameTextures() {
  const [photo, setPhoto] = useState<HTMLImageElement | null>(null);
  useEffect(() => {
    const img = new Image();
    img.onload = () => setPhoto(img);
    img.src = profile.avatar;
  }, []);
  const gen = useMemo(() => Array.from({ length: 8 }, (_, i) => filmFrameTexture(i, photo)), [photo]);
  const [videos, setVideos] = useState<(THREE.Texture | null)[]>(() => media.filmVideos.map(() => null));
  useEffect(() => {
    const els: HTMLVideoElement[] = [];
    media.filmVideos.forEach((src, i) => {
      const v = document.createElement("video");
      v.crossOrigin = "anonymous";
      v.muted = true;
      v.loop = true;
      v.playsInline = true;
      v.preload = "auto";
      v.src = src;
      v.addEventListener(
        "playing",
        () => {
          const t = new THREE.VideoTexture(v);
          t.colorSpace = THREE.SRGBColorSpace;
          setVideos((prev) => prev.map((p, k) => (k === i ? t : p)));
        },
        { once: true },
      );
      v.play().catch(() => {});
      els.push(v);
    });
    return () => els.forEach((v) => { v.pause(); v.removeAttribute("src"); v.load(); });
  }, []);
  return { gen, videos };
}

function FilmReel({ ctl }: { ctl: React.RefObject<IntroCtl> }) {
  const group = useRef<THREE.Group>(null!);
  const border = useMemo(() => filmBorderTexture(), []);
  const { gen, videos } = useFrameTextures();

  const frames = useMemo(() => {
    const arr: { pos: THREE.Vector3; rotY: number; tilt: number }[] = [];
    for (let i = 0; i < FRAMES; i++) {
      const k = i / (FRAMES - 1);
      const ang = k * Math.PI * 2 * HELIX_TURNS;
      const y = -HELIX_H / 2 + k * HELIX_H;
      arr.push({ pos: new THREE.Vector3(Math.cos(ang) * HELIX_R, y, Math.sin(ang) * HELIX_R), rotY: -ang + Math.PI / 2, tilt: Math.atan2(HELIX_H, 2 * Math.PI * HELIX_R * HELIX_TURNS) });
    }
    return arr;
  }, []);

  const mats = useRef<THREE.MeshBasicMaterial[]>([]);
  useFrame((state, dt) => {
    const c = ctl.current!;
    const p = c.p;
    const appear = THREE.MathUtils.smoothstep(p, 0.16, 0.3);
    const gather = THREE.MathUtils.smoothstep(p, 0.72, 0.95);
    group.current.rotation.y += dt * (0.12 + c.speed * 4 + gather * 0.25);
    group.current.position.y = THREE.MathUtils.lerp(-2, 0, appear) + (1 - gather) * 0;
    const s = THREE.MathUtils.lerp(0.6, 1, appear) * THREE.MathUtils.lerp(1, 1.55, gather) * (1 + c.leaving * 1.4);
    group.current.scale.set(s, THREE.MathUtils.lerp(1, 0.32, gather) * s, s);
    mats.current.forEach((m) => m && (m.opacity = appear * (1 - c.leaving)));
  });

  return (
    <group ref={group}>
      {frames.map((f, i) => {
        const vid = videos[i % videos.length];
        const tex = i % 3 === 1 && vid ? vid : gen[i % gen.length];
        return (
          <group key={i} position={f.pos} rotation={[0, f.rotY, 0]}>
            <group rotation={[0, 0, f.tilt * 0.4]}>
              <mesh>
                <planeGeometry args={[1.9, 1.19]} />
                <meshBasicMaterial ref={(m) => { if (m) mats.current[i * 2] = m; }} map={tex} transparent toneMapped={false} />
              </mesh>
              <mesh position={[0, 0, 0.005]}>
                <planeGeometry args={[2.2, 1.63]} />
                <meshBasicMaterial ref={(m) => { if (m) mats.current[i * 2 + 1] = m; }} map={border} side={THREE.DoubleSide} transparent />
              </mesh>
            </group>
          </group>
        );
      })}
    </group>
  );
}

/* ───────────── 3D WELCOME title ───────────── */
function WelcomeTitle({ ctl }: { ctl: React.RefObject<IntroCtl> }) {
  const g = useRef<THREE.Group>(null!);
  const mat = useRef<THREE.MeshPhysicalMaterial>(null!);
  const sub = useRef<THREE.Group>(null!);
  useFrame((state) => {
    const c = ctl.current!;
    const k = THREE.MathUtils.smoothstep(c.p, 0.7, 0.92);
    const t = state.clock.elapsedTime;
    g.current.position.set(0, 0.35, THREE.MathUtils.lerp(-14, 0, k));
    g.current.rotation.set(THREE.MathUtils.lerp(-0.9, 0, k) + state.pointer.y * -0.12, THREE.MathUtils.lerp(1.4, 0, k) + state.pointer.x * 0.25, 0);
    if (mat.current) {
      mat.current.opacity = k;
      mat.current.emissiveIntensity = 0.35 + Math.sin(t * 2) * 0.12 + c.leaving * 3;
    }
    sub.current.position.y = -1.25 + Math.sin(t) * 0.03;
  });
  return (
    <group ref={g}>
      <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.35}>
        <Center>
          <Text3D
            font="/fonts/helvetiker_bold.typeface.json"
            size={1.25}
            height={0.38}
            curveSegments={10}
            bevelEnabled
            bevelThickness={0.05}
            bevelSize={0.03}
            bevelSegments={5}
            letterSpacing={0.04}
          >
            WELCOME
            <meshPhysicalMaterial
              ref={mat}
              color="#eaf6ff"
              metalness={0.9}
              roughness={0.18}
              clearcoat={1}
              emissive="#2a8fb3"
              emissiveIntensity={0.4}
              transparent
              iridescence={1}
              iridescenceIOR={1.6}
            />
          </Text3D>
        </Center>
      </Float>
      <group ref={sub}>
        <Center>
          <Text3D font="/fonts/helvetiker_bold.typeface.json" size={0.22} height={0.04} letterSpacing={0.12}>
            TO THE WORLD OF NGUYEN TAN MINH
            <meshStandardMaterial color="#ffc857" emissive="#ffb43a" emissiveIntensity={0.9} toneMapped={false} />
          </Text3D>
        </Center>
      </group>
    </group>
  );
}

/* ───────────── projector light cone ───────────── */
function ProjectorBeam({ ctl }: { ctl: React.RefObject<IntroCtl> }) {
  const m = useRef<THREE.ShaderMaterial>(null!);
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uO: { value: 1 } }), []);
  useFrame((s) => {
    const u = (m.current?.uniforms ?? uniforms) as typeof uniforms;
    u.uTime.value = s.clock.elapsedTime;
    u.uO.value = 0.55 + 0.45 * (1 - THREE.MathUtils.smoothstep(ctl.current!.p, 0.3, 0.5)) - ctl.current!.leaving;
  });
  return (
    <mesh position={[0, 0, 9]} rotation={[Math.PI / 2, 0, 0]}>
      <coneGeometry args={[3.2, 14, 48, 1, true]} />
      <shaderMaterial
        ref={m}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        side={THREE.DoubleSide}
        uniforms={uniforms}
        vertexShader={`varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);} `}
        fragmentShader={`varying vec2 vUv; uniform float uTime; uniform float uO;
          void main(){ float flick = 0.85 + 0.15*sin(uTime*47.0)*sin(uTime*13.0);
            float dust = fract(sin(dot(floor(vUv*vec2(80.0,40.0)+uTime*2.0), vec2(12.9,78.2)))*43758.5);
            float a = pow(vUv.y,2.2)*0.12*flick + step(0.995,dust)*0.15*vUv.y;
            gl_FragColor = vec4(vec3(1.0,0.86,0.6)*a*uO, a*uO); }`}
      />
    </mesh>
  );
}
