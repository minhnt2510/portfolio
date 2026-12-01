"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import * as THREE from "three";
import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, extend, useFrame, useThree, type ThreeEvent, type ThreeElement } from "@react-three/fiber";
import { Environment, Lightformer, RoundedBox, QuadraticBezierLine, useTexture } from "@react-three/drei";
import {
  BallCollider,
  CuboidCollider,
  Physics,
  RigidBody,
  useRopeJoint,
  useSphericalJoint,
  type RapierRigidBody,
  type RigidBodyProps,
} from "@react-three/rapier";
import { MeshLineGeometry, MeshLineMaterial } from "meshline";
import { bandTexture, cardBackTexture, cardOverlayTexture } from "@/lib/canvasTextures";
import { ensureFonts } from "@/lib/fonts";
import { profile } from "@/data/profile";
import { music } from "@/lib/music";

extend({ MeshLineGeometry, MeshLineMaterial });
declare module "@react-three/fiber" {
  interface ThreeElements {
    meshLineGeometry: ThreeElement<typeof MeshLineGeometry>;
    meshLineMaterial: ThreeElement<typeof MeshLineMaterial>;
  }
}

export type ScanInfo = { hovering: boolean; progress: number };

type Props = {
  locked: boolean;
  onToggleLock: () => void;
  onScan?: (s: ScanInfo) => void;
};

export default function Lanyard({ locked, onToggleLock, onScan, active = true }: Props & { active?: boolean }) {
  const [fontsReady, setFontsReady] = useState(false);
  useEffect(() => {
    ensureFonts().then(() => setFontsReady(true));
  }, []);
  return (
    <Canvas
      camera={{ position: [0, 0, 11.5], fov: 25 }}
      dpr={typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches ? [1, 1.5] : [1, 1.75]}
      frameloop={active ? "always" : "never"}
      gl={{ alpha: true, antialias: true }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={Math.PI * 0.6} />
      <directionalLight position={[3, 4, 6]} intensity={2.2} color="#bff4ff" />
      {fontsReady && (
        <Physics gravity={[0, -40, 0]} timeStep={1 / 60} interpolate>
          <Band locked={locked} onScan={onScan} />
        </Physics>
      )}
      <Padlock locked={locked} onToggle={onToggleLock} />
      <ResponsiveCamera />
      <Environment resolution={256}>
        <color attach="background" args={["#000"]} />
        <Lightformer intensity={2} color="white" position={[0, -1, 5]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
        <Lightformer intensity={3} color="#5ce1ff" position={[-1, -1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
        <Lightformer intensity={3} color="#ffc857" position={[1, 1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
        <Lightformer intensity={10} color="white" position={[-10, 0, 14]} rotation={[0, Math.PI / 2, Math.PI / 3]} scale={[100, 10, 1]} />
      </Environment>
    </Canvas>
  );
}

/** Moves the camera closer on narrow (portrait) screens so the card stays big. */
function ResponsiveCamera() {
  const { camera, size } = useThree();
  useEffect(() => {
    const aspect = size.width / size.height;
    camera.position.z = aspect < 0.8 ? 9.2 : 11.5;
    camera.updateProjectionMatrix();
  }, [camera, size]);
  return null;
}

/* ───────────────────────────── card face shader ───────────────────────────── */
const frontVert = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vN;
  varying vec3 vV;
  void main(){
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position,1.0);
    vN = normalize(normalMatrix * normal);
    vV = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`;
const frontFrag = /* glsl */ `
  uniform sampler2D uPhoto;
  uniform sampler2D uHero;
  uniform sampler2D uOverlay;
  uniform vec2 uMouse;
  uniform float uLens;   // 0..1 lens open
  uniform float uFull;   // 0..1 full transformation
  uniform float uTime;
  uniform float uBeat;
  varying vec2 vUv;
  varying vec3 vN;
  varying vec3 vV;

  float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }

  void main(){
    vec2 uv = vUv;
    vec2 d = (uv - uMouse) * vec2(1.0, 1.406);
    float dist = length(d);
    float r = mix(uLens * 0.24, 1.9, uFull);
    float wob = 0.008 * sin(atan(d.y, d.x) * 9.0 + uTime * 4.0) * (1.0 - uFull);
    float inLens = 1.0 - smoothstep(r - 0.012 + wob, r + wob, dist);

    // lens refraction
    vec2 huv = uv - (uv - uMouse) * 0.09 * inLens * (1.0 - uFull);
    // glitch tearing while transforming
    float tear = step(0.985, hash(vec2(floor(uv.y * 60.0), floor(uTime * 12.0)))) * (uLens * (1.0 - uFull));
    huv.x += tear * 0.03;

    vec3 photo = texture2D(uPhoto, uv).rgb;
    vec3 heroR = texture2D(uHero, huv + vec2(0.004 * inLens, 0.0)).rgb;
    vec3 heroG = texture2D(uHero, huv).rgb;
    vec3 heroB = texture2D(uHero, huv - vec2(0.004 * inLens, 0.0)).rgb;
    vec3 hero = vec3(heroR.r, heroG.g, heroB.b);

    // HUD inside lens: scanlines + sweeping bar + grid
    float scan = 0.9 + 0.1 * sin(uv.y * 900.0 - uTime * 18.0);
    float sweep = smoothstep(0.03, 0.0, abs(fract(uv.y * 0.8 - uTime * 0.45) - 0.5));
    vec2 gq = abs(fract(uv * vec2(14.0, 20.0)) - 0.5);
    float grid = smoothstep(0.48, 0.5, max(gq.x, gq.y)) * 0.12;
    hero = hero * scan + vec3(0.35, 0.9, 1.0) * (sweep * 0.35 + grid) * (1.0 - uFull * 0.7);
    hero *= 1.0 + uBeat * 0.25;

    vec3 col = mix(photo, hero, inLens);

    // ring at lens edge
    float ring = smoothstep(0.018, 0.0, abs(dist - r - wob)) * uLens * (1.0 - uFull);
    col += ring * vec3(0.45, 0.95, 1.0) * 2.2;
    // little tick marks around the ring
    float ticks = step(0.92, fract(atan(d.y, d.x) * 6.0 + uTime)) * smoothstep(0.03, 0.0, abs(dist - r - 0.03)) * uLens * (1.0 - uFull);
    col += ticks * vec3(1.0, 0.8, 0.35);

    // holographic foil sheen (view dependent)
    float fres = pow(1.0 - max(dot(normalize(vN), normalize(vV)), 0.0), 2.0);
    vec3 irid = 0.5 + 0.5 * cos(6.2831 * (uv.x * 0.6 + uv.y * 0.9 + fres * 2.0 + uTime * 0.05) + vec3(0.0, 2.1, 4.2));
    float band = smoothstep(0.25, 0.0, abs(fract(uv.x + uv.y * 0.6 - fres * 1.5 - uTime * 0.04) - 0.5));
    col += irid * (0.05 + fres * 0.35) * (0.4 + band);

    vec4 ov = texture2D(uOverlay, uv);
    col = mix(col, ov.rgb, ov.a * (1.0 - uFull * 0.35));

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

const segmentProps: RigidBodyProps = { type: "dynamic", canSleep: true, colliders: false, angularDamping: 4, linearDamping: 4 };
const CARD_W = 1.6;
const CARD_H = 2.25;
const LOCK_TARGET = new THREE.Vector3(0, -0.25, 0);

function Band({ locked, onScan }: { locked: boolean; onScan?: (s: ScanInfo) => void }) {
  const band = useRef<THREE.Mesh<MeshLineGeometry, MeshLineMaterial>>(null!);
  const fixed = useRef<RapierRigidBody>(null!);
  const j1 = useRef<any>(null!);
  const j2 = useRef<any>(null!);
  const j3 = useRef<any>(null!);
  const card = useRef<RapierRigidBody>(null!);
  const cardGroup = useRef<THREE.Group>(null!);

  const vec = useMemo(() => new THREE.Vector3(), []);
  const ang = useMemo(() => new THREE.Vector3(), []);
  const rot = useMemo(() => new THREE.Vector3(), []);
  const dir = useMemo(() => new THREE.Vector3(), []);
  const q = useMemo(() => new THREE.Quaternion(), []);
  const qId = useMemo(() => new THREE.Quaternion(), []);
  const tmp = useMemo(() => new THREE.Vector3(), []);

  const { width, height } = useThree((s) => s.size);
  const [curve] = useState(
    () => new THREE.CatmullRomCurve3([new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()]),
  );
  const [dragged, drag] = useState<false | THREE.Vector3>(false);
  const [hovered, hover] = useState(false);

  const [photo, hero] = useTexture([profile.avatar, profile.avatarHero]);
  useMemo(() => {
    [photo, hero].forEach((t) => {
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 8;
    });
  }, [photo, hero]);
  const bandTex = useMemo(() => bandTexture(), []);
  const overlay = useMemo(() => cardOverlayTexture(), []);
  const back = useMemo(() => cardBackTexture(), []);

  const uniforms = useMemo(
    () => ({
      uPhoto: { value: photo },
      uHero: { value: hero },
      uOverlay: { value: overlay },
      uMouse: { value: new THREE.Vector2(0.5, 0.65) },
      uLens: { value: 0 },
      uFull: { value: 0 },
      uTime: { value: 0 },
      uBeat: { value: 0 },
    }),
    [photo, hero, overlay],
  );
  const frontMat = useRef<THREE.ShaderMaterial>(null);
  const mouseTarget = useRef(new THREE.Vector2(0.5, 0.65));
  const scanT = useRef(0);
  const lastReport = useRef(-1);

  useRopeJoint(fixed, j1, [[0, 0, 0], [0, 0, 0], 1]);
  useRopeJoint(j1, j2, [[0, 0, 0], [0, 0, 0], 1]);
  useRopeJoint(j2, j3, [[0, 0, 0], [0, 0, 0], 1]);
  useSphericalJoint(j3, card, [[0, 0, 0], [0, CARD_H / 2 + 0.17, 0]]);

  useEffect(() => {
    if (hovered && !locked) {
      document.body.dataset.cursor = dragged ? "grabbing" : "grab";
      return () => {
        delete document.body.dataset.cursor;
      };
    }
    if (hovered && locked) {
      document.body.dataset.cursor = "scan";
      return () => {
        delete document.body.dataset.cursor;
      };
    }
  }, [hovered, dragged, locked]);

  // wake everything up when unlocking so it swings again
  useEffect(() => {
    if (!locked) [card, j1, j2, j3, fixed].forEach((r) => r.current?.wakeUp());
    else drag(false);
  }, [locked]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    // always talk to the live material's uniforms (R3F may hand the material its own copy)
    const U = (frontMat.current?.uniforms ?? uniforms) as typeof uniforms;
    U.uTime.value += dt;
    U.uBeat.value = music.level(state.clock.elapsedTime);

    if (dragged && !locked && card.current) {
      vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera);
      dir.copy(vec).sub(state.camera.position).normalize();
      vec.add(dir.multiplyScalar(state.camera.position.length()));
      [card, j1, j2, j3, fixed].forEach((r) => r.current?.wakeUp());
      card.current.setNextKinematicTranslation({ x: vec.x - dragged.x, y: vec.y - dragged.y, z: vec.z - dragged.z });
    }

    if (locked && card.current) {
      const t = card.current.translation();
      tmp.set(t.x, t.y, t.z).lerp(LOCK_TARGET, 1 - Math.pow(0.002, dt));
      card.current.setNextKinematicTranslation(tmp);
      const r = card.current.rotation();
      q.set(r.x, r.y, r.z, r.w).slerp(qId, 1 - Math.pow(0.004, dt));
      card.current.setNextKinematicRotation(q);
    }

    if (fixed.current && j1.current && j2.current && j3.current && card.current) {
      [j1, j2].forEach((ref) => {
        if (!ref.current.lerped) ref.current.lerped = new THREE.Vector3().copy(ref.current.translation());
        const clamped = Math.max(0.1, Math.min(1, ref.current.lerped.distanceTo(ref.current.translation())));
        ref.current.lerped.lerp(ref.current.translation(), Math.min(1, dt * (10 + clamped * (50 - 10))));
      });
      curve.points[0].copy(j3.current.translation());
      curve.points[1].copy(j2.current.lerped);
      curve.points[2].copy(j1.current.lerped);
      curve.points[3].copy(fixed.current.translation());
      band.current.geometry.setPoints(curve.getPoints(32));
      if (!locked) {
        ang.copy(card.current.angvel() as THREE.Vector3);
        rot.copy(card.current.rotation() as unknown as THREE.Vector3);
        card.current.setAngvel({ x: ang.x, y: ang.y - rot.y * 0.25, z: ang.z }, true);
      }
    }

    // scan / transformation
    const scanning = locked && hovered;
    scanT.current = scanning ? scanT.current + dt : Math.max(0, scanT.current - dt * 3);
    const lensTarget = scanning ? 1 : 0;
    const fullTarget = scanT.current > 1.8 ? 1 : 0;
    U.uLens.value = THREE.MathUtils.damp(U.uLens.value, lensTarget, 6, dt);
    U.uFull.value = THREE.MathUtils.damp(U.uFull.value, fullTarget, fullTarget ? 2.2 : 5, dt);
    (U.uMouse.value as THREE.Vector2).lerp(mouseTarget.current, 1 - Math.pow(0.0005, dt));

    const prog = Math.round(Math.min(1, scanT.current / 1.8) * 20) / 20;
    const key = (scanning ? 1 : 0) * 100 + prog * 20;
    if (key !== lastReport.current) {
      lastReport.current = key;
      onScan?.({ hovering: scanning, progress: prog });
    }

    // gentle idle breathing on the visual group
    if (cardGroup.current) {
      const s = 1 + U.uFull.value * 0.04 + U.uBeat.value * 0.015;
      cardGroup.current.scale.setScalar(s);
    }
  });

  curve.curveType = "chordal";
  bandTex.wrapS = bandTex.wrapT = THREE.RepeatWrapping;

  const onMove = (e: ThreeEvent<PointerEvent>) => {
    if (e.uv) mouseTarget.current.set(e.uv.x, e.uv.y);
  };

  return (
    <>
      <group position={[0, 4, 0]}>
        <RigidBody ref={fixed} {...segmentProps} type="fixed" />
        <RigidBody position={[0.5, 0, 0]} ref={j1} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[1, 0, 0]} ref={j2} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[1.5, 0, 0]} ref={j3} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody
          position={[2, 0, 0]}
          ref={card}
          {...segmentProps}
          type={dragged || locked ? "kinematicPosition" : "dynamic"}
        >
          <CuboidCollider args={[CARD_W / 2, CARD_H / 2, 0.01]} />
          <group
            ref={cardGroup}
            onPointerOver={() => hover(true)}
            onPointerOut={() => hover(false)}
            onPointerUp={(e) => {
              (e.target as any)?.releasePointerCapture?.(e.pointerId);
              drag(false);
            }}
            onPointerDown={(e) => {
              if (locked || !card.current) return;
              (e.target as any)?.setPointerCapture?.(e.pointerId);
              drag(new THREE.Vector3().copy(e.point).sub(vec.copy(card.current.translation() as THREE.Vector3)));
            }}
          >
            {/* body */}
            <RoundedBox args={[CARD_W + 0.04, CARD_H + 0.04, 0.03]} radius={0.05} smoothness={4}>
              <meshPhysicalMaterial color="#0b1222" metalness={0.6} roughness={0.25} clearcoat={1} clearcoatRoughness={0.1} />
            </RoundedBox>
            {/* front */}
            <mesh position={[0, 0, 0.0165]} onPointerMove={onMove}>
              <planeGeometry args={[CARD_W, CARD_H]} />
              <shaderMaterial ref={frontMat} vertexShader={frontVert} fragmentShader={frontFrag} uniforms={uniforms} />
            </mesh>
            {/* back */}
            <mesh position={[0, 0, -0.0165]} rotation={[0, Math.PI, 0]}>
              <planeGeometry args={[CARD_W, CARD_H]} />
              <meshPhysicalMaterial map={back} roughness={0.35} metalness={0.2} clearcoat={1} />
            </mesh>
            {/* clip */}
            <group position={[0, CARD_H / 2 + 0.1, 0]}>
              <mesh>
                <boxGeometry args={[0.36, 0.14, 0.07]} />
                <meshStandardMaterial color="#c9d3e0" metalness={1} roughness={0.25} />
              </mesh>
              <mesh position={[0, 0.1, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.07, 0.022, 12, 24]} />
                <meshStandardMaterial color="#e6edf5" metalness={1} roughness={0.2} />
              </mesh>
            </group>
          </group>
        </RigidBody>
      </group>
      <mesh ref={band}>
        <meshLineGeometry />
        {/* @ts-expect-error meshline material args are optional at runtime */}
        <meshLineMaterial
          color="white"
          depthTest={false}
          resolution={new THREE.Vector2(width, height)}
          useMap={1}
          map={bandTex}
          repeat={new THREE.Vector2(-3, 1)}
          lineWidth={1}
        />
      </mesh>
      <LockBeam locked={locked} cardRef={card} />
    </>
  );
}

/* ───────────────────────────── energy beam padlock → card ───────────────────────────── */
const PADLOCK_POS = new THREE.Vector3(1.75, 1.55, 0.4);
function LockBeam({ locked, cardRef }: { locked: boolean; cardRef: React.RefObject<RapierRigidBody> }) {
  const line = useRef<any>(null);
  const op = useRef(0);
  const end = useMemo(() => new THREE.Vector3(), []);
  const mid = useMemo(() => new THREE.Vector3(), []);
  useFrame((_, dt) => {
    if (!line.current || !cardRef.current) return;
    op.current = THREE.MathUtils.damp(op.current, locked ? 1 : 0, 4, dt);
    const t = cardRef.current.translation();
    end.set(t.x, t.y + CARD_H / 2 + 0.1, t.z + 0.05);
    mid.copy(PADLOCK_POS).add(end).multiplyScalar(0.5).add(new THREE.Vector3(0, 0.6, 0.3));
    line.current.setPoints(PADLOCK_POS.clone().add(new THREE.Vector3(0, -0.2, 0)), end, mid);
    line.current.material.dashOffset -= dt * 1.5;
    line.current.material.opacity = op.current;
    line.current.visible = op.current > 0.02;
  });
  return (
    <QuadraticBezierLine
      ref={line}
      start={[0, 0, 0]}
      end={[0, 1, 0]}
      color="#5ce1ff"
      lineWidth={2.2}
      dashed
      dashScale={6}
      dashSize={0.6}
      gapSize={0.4}
      transparent
      opacity={0}
      depthTest={false}
    />
  );
}

/* ───────────────────────────── 3D padlock ───────────────────────────── */
function Padlock({ locked, onToggle }: { locked: boolean; onToggle: () => void }) {
  const group = useRef<THREE.Group>(null!);
  const shackle = useRef<THREE.Group>(null!);
  const body = useRef<THREE.MeshStandardMaterial>(null!);
  const [hovered, setHovered] = useState(false);
  const pulse = useRef(0);

  useEffect(() => {
    pulse.current = 1;
  }, [locked]);

  useEffect(() => {
    if (!hovered) return;
    document.body.dataset.cursor = "pointer";
    return () => {
      delete document.body.dataset.cursor;
    };
  }, [hovered]);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    if (!group.current) return;
    // keep the padlock inside narrow viewports
    PADLOCK_POS.x = Math.min(1.75, state.viewport.width / 2 - 0.45);
    group.current.position.set(PADLOCK_POS.x, PADLOCK_POS.y + Math.sin(t * 1.6) * 0.06, PADLOCK_POS.z);
    group.current.rotation.y = Math.sin(t * 0.8) * 0.35 + (hovered ? Math.sin(t * 8) * 0.04 : 0);
    group.current.rotation.z = Math.sin(t * 1.1) * 0.05;
    const targetScale = (hovered ? 0.44 : 0.38) * (1 + pulse.current * 0.25);
    group.current.scale.setScalar(THREE.MathUtils.damp(group.current.scale.x, targetScale, 10, dt));
    pulse.current = THREE.MathUtils.damp(pulse.current, 0, 5, dt);
    // shackle: open = raised & swung around the left leg
    const sy = THREE.MathUtils.damp(shackle.current.position.y, locked ? 0.36 : 0.62, 9, dt);
    shackle.current.position.y = sy;
    shackle.current.rotation.y = THREE.MathUtils.damp(shackle.current.rotation.y, locked ? 0 : -0.9, 9, dt);
    if (body.current) {
      const glow = locked ? 0.55 + Math.sin(t * 4) * 0.15 : hovered ? 0.35 : 0.08;
      body.current.emissiveIntensity = THREE.MathUtils.damp(body.current.emissiveIntensity, glow, 6, dt);
    }
  });

  return (
    <group
      ref={group}
      position={PADLOCK_POS.toArray()}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
      onClick={(e) => {
        e.stopPropagation();
        onToggle();
      }}
    >
      {/* hit area */}
      <mesh visible={false}>
        <boxGeometry args={[1.6, 2, 1]} />
      </mesh>
      {/* shackle, pivot on left leg */}
      <group ref={shackle} position={[-0.3, 0.62, 0]}>
        <group position={[0.3, 0, 0]}>
          <mesh position={[0, 0.25, 0]}>
            <torusGeometry args={[0.3, 0.075, 20, 40, Math.PI]} />
            <meshStandardMaterial color="#dfe7ef" metalness={1} roughness={0.18} />
          </mesh>
          <mesh position={[-0.3, 0.05, 0]}>
            <cylinderGeometry args={[0.075, 0.075, 0.42, 20]} />
            <meshStandardMaterial color="#dfe7ef" metalness={1} roughness={0.18} />
          </mesh>
          <mesh position={[0.3, 0.05, 0]}>
            <cylinderGeometry args={[0.075, 0.075, 0.42, 20]} />
            <meshStandardMaterial color="#dfe7ef" metalness={1} roughness={0.18} />
          </mesh>
        </group>
      </group>
      {/* body */}
      <RoundedBox args={[1, 0.86, 0.42]} radius={0.12} smoothness={5} position={[0, -0.05, 0]}>
        <meshStandardMaterial ref={body} color="#ffc857" metalness={0.95} roughness={0.22} emissive="#ff9d2e" emissiveIntensity={0.1} />
      </RoundedBox>
      {/* keyhole */}
      <mesh position={[0, 0.02, 0.215]}>
        <circleGeometry args={[0.085, 24]} />
        <meshBasicMaterial color={locked ? "#5ce1ff" : "#1a1206"} toneMapped={false} />
      </mesh>
      <mesh position={[0, -0.12, 0.215]}>
        <planeGeometry args={[0.07, 0.2]} />
        <meshBasicMaterial color={locked ? "#5ce1ff" : "#1a1206"} toneMapped={false} />
      </mesh>
      {/* engraved ring */}
      <mesh position={[0, -0.05, 0.213]}>
        <ringGeometry args={[0.3, 0.32, 48]} />
        <meshBasicMaterial color="#7a5414" />
      </mesh>
    </group>
  );
}
