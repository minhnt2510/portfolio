"use client";
import * as THREE from "three";
import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { scrollState } from "@/lib/scroll";
import { music } from "@/lib/music";

const frag = /* glsl */ `
  precision highp float;
  uniform float uTime;
  uniform float uScroll;
  uniform float uVel;
  uniform float uBeat;
  uniform vec2 uRes;
  uniform vec2 uMouse;
  varying vec2 vUv;

  float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p){
    vec2 i = floor(p), f = fract(p);
    vec2 u = f*f*(3.0-2.0*f);
    return mix(mix(hash(i), hash(i+vec2(1,0)), u.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), u.x), u.y);
  }
  float fbm(vec2 p){ float v=0.0, a=0.5; for(int i=0;i<4;i++){ v+=a*noise(p); p*=2.03; a*=0.5; } return v; }

  void main(){
    vec2 uv = vUv;
    vec2 p = (uv - 0.5) * vec2(uRes.x/uRes.y, 1.0);
    float t = uTime * 0.04;
    vec2 m = (uMouse - 0.5) * 0.15;
    vec2 q = vec2(fbm(p*1.6 + t + m), fbm(p*1.6 - t + 3.1));
    float n = fbm(p*2.2 + q*1.8 + vec2(0.0, -uScroll*3.0));

    // palette drifts with the scroll position: cyan → violet → amber
    vec3 c1 = vec3(0.10, 0.55, 0.85);
    vec3 c2 = vec3(0.45, 0.20, 0.80);
    vec3 c3 = vec3(0.95, 0.55, 0.20);
    vec3 hue = mix(mix(c1, c2, smoothstep(0.0, 0.55, uScroll)), c3, smoothstep(0.55, 1.0, uScroll));

    vec3 col = vec3(0.012, 0.016, 0.035);
    col += hue * pow(n, 3.0) * (0.55 + uBeat * 0.6);
    col += vec3(0.9,0.95,1.0) * pow(q.x*q.y, 6.0) * 0.4;

    // stars with parallax by scroll
    vec2 sp = uv * vec2(uRes.x/uRes.y, 1.0) * 90.0 + vec2(0.0, uScroll * 120.0);
    float s = step(0.996, hash(floor(sp)));
    float tw = 0.5 + 0.5 * sin(uTime * 3.0 + hash(floor(sp)) * 50.0);
    col += s * tw * 0.7 * smoothstep(0.5, 0.0, length(fract(sp) - 0.5));

    // speed streaks from scroll velocity
    col += hue * smoothstep(0.995, 1.0, noise(vec2(uv.x * 220.0, uv.y * 2.0 + uTime))) * min(abs(uVel) * 0.02, 0.6);

    // vignette
    col *= smoothstep(1.25, 0.2, length(p));
    gl_FragColor = vec4(col, 1.0);
  }
`;

function Plane() {
  const mat = useRef<THREE.ShaderMaterial>(null!);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uVel: { value: 0 },
      uBeat: { value: 0 },
      uRes: { value: new THREE.Vector2(1, 1) },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
    }),
    [],
  );
  useFrame((state, dt) => {
    const u = (mat.current?.uniforms ?? uniforms) as typeof uniforms;
    u.uTime.value += dt;
    u.uScroll.value = THREE.MathUtils.damp(u.uScroll.value, scrollState.progress, 3, dt);
    u.uVel.value = THREE.MathUtils.damp(u.uVel.value, scrollState.velocity, 5, dt);
    u.uBeat.value = THREE.MathUtils.damp(u.uBeat.value, music.level(state.clock.elapsedTime), 10, dt);
    u.uRes.value.set(state.size.width, state.size.height);
    u.uMouse.value.lerp(new THREE.Vector2(state.pointer.x * 0.5 + 0.5, state.pointer.y * 0.5 + 0.5), 0.05);
  });
  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={mat}
        uniforms={uniforms}
        vertexShader="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }"
        fragmentShader={frag}
        depthWrite={false}
      />
    </mesh>
  );
}

export default function NebulaBackground() {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none">
      <Canvas dpr={typeof window !== "undefined" && window.innerWidth < 760 ? 0.5 : [0.6, 0.85]} gl={{ antialias: false, powerPreference: "low-power" }} eventSource={typeof document !== "undefined" ? document.body : undefined}>
        <Plane />
      </Canvas>
    </div>
  );
}
