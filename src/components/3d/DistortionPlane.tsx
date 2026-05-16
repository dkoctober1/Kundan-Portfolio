import { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// ── GLSL Shaders ──────────────────────────────────────────────────────────────

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform float uHover;
  uniform vec2  uResolution;
  uniform sampler2D uTexture;
  varying vec2 vUv;

  // ── Hash & simplex noise ──────────────────────────────────────────────────
  vec2 hash2(vec2 p) {
    p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
    return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
  }

  float noise(vec2 p) {
    const float K1 = 0.366025404;
    const float K2 = 0.211324865;
    vec2  i = floor(p + (p.x + p.y) * K1);
    vec2  a = p - i + (i.x + i.y) * K2;
    vec2  o = a.x > a.y ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec2  b = a - o + K2;
    vec2  c = a - 1.0 + 2.0 * K2;
    vec3  h = max(0.5 - vec3(dot(a,a), dot(b,b), dot(c,c)), 0.0);
    vec3  n = h*h*h*h * vec3(dot(a,hash2(i)), dot(b,hash2(i+o)), dot(c,hash2(i+1.0)));
    return dot(n, vec3(70.0));
  }

  float fbm(vec2 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p  = p * 2.0 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }

  // ── Chromatic aberration ──────────────────────────────────────────────────
  vec4 sampleChromaticAberration(sampler2D tex, vec2 uv, float strength) {
    float r = texture2D(tex, uv + vec2( strength, 0.0)).r;
    float g = texture2D(tex, uv                       ).g;
    float b = texture2D(tex, uv - vec2( strength, 0.0)).b;
    float a = texture2D(tex, uv).a;
    return vec4(r, g, b, a);
  }

  void main() {
    vec2 uv = vUv;

    // ── Wave-distortion driven by noise + hover ───────────────────────────
    float strength  = uHover * 0.045;
    float noiseVal  = fbm(uv * 3.5 + uTime * 0.25);
    float noiseVal2 = fbm(uv * 2.8 - uTime * 0.18 + vec2(4.3, 2.1));

    // Horizontal + vertical sine sweep
    float sineX = sin(uv.y * 10.0 + uTime * 1.8 + noiseVal * 3.0) * strength;
    float sineY = cos(uv.x *  9.0 + uTime * 1.4 + noiseVal2 * 3.0) * strength * 0.6;

    // Radial pulse expanding from center
    vec2  centred = uv - 0.5;
    float radius  = length(centred);
    float pulse   = sin(radius * 14.0 - uTime * 3.0) * uHover * 0.012;
    vec2  pulsDir = normalize(centred + 0.001);

    uv.x += sineX + noiseVal  * strength * 0.6 + pulsDir.x * pulse;
    uv.y += sineY + noiseVal2 * strength * 0.4 + pulsDir.y * pulse;
    uv    = clamp(uv, 0.001, 0.999);

    // ── Chromatic aberration on hover ─────────────────────────────────────
    float aberration = uHover * 0.006 + noiseVal * uHover * 0.004;
    vec4  col        = sampleChromaticAberration(uTexture, uv, aberration);

    // ── Cyan tint overlay on hover ────────────────────────────────────────
    float tint = uHover * 0.18;
    col.rgb    = mix(col.rgb, col.rgb + vec3(0.0, 0.4, 0.35) * tint, tint);

    // ── Scanline effect ───────────────────────────────────────────────────
    float scanline = sin(vUv.y * 220.0) * 0.03 * uHover;
    col.rgb -= scanline;

    // ── Edge vignette ─────────────────────────────────────────────────────
    float vig = smoothstep(0.0, 0.28, vUv.x)  * smoothstep(1.0, 0.72, vUv.x)
              * smoothstep(0.0, 0.28, vUv.y)  * smoothstep(1.0, 0.72, vUv.y);
    col.rgb  *= mix(1.0, vig * 1.05, 0.5);

    gl_FragColor = vec4(col.rgb, 1.0);
  }
`;

// ── Component ─────────────────────────────────────────────────────────────────
interface DistortionPlaneProps {
  texture:   THREE.Texture | null;
  isHovered: boolean;
  color:     string;
}

export default function DistortionPlane({ texture, isHovered, color }: DistortionPlaneProps) {
  const matRef        = useRef<THREE.ShaderMaterial>(null!);
  const targetHover   = useRef(0);
  const fallbackTex   = useRef<THREE.Texture | null>(null);

  // Build procedural fallback texture if none supplied
  useEffect(() => {
    const canvas = document.createElement('canvas');
    canvas.width  = 512;
    canvas.height = 320;
    const ctx = canvas.getContext('2d')!;

    // Dark gradient
    const g = ctx.createLinearGradient(0, 0, 512, 320);
    g.addColorStop(0, '#080808');
    g.addColorStop(1, color + '20');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 320);

    // Fine grid
    ctx.strokeStyle = color + '15';
    ctx.lineWidth   = 1;
    for (let x = 0; x < 512; x += 28) { ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x,320); ctx.stroke(); }
    for (let y = 0; y < 320; y += 28) { ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(512,y); ctx.stroke(); }

    // Center glow
    const r = ctx.createRadialGradient(256, 160, 0, 256, 160, 180);
    r.addColorStop(0, color + '50');
    r.addColorStop(1, 'transparent');
    ctx.fillStyle = r;
    ctx.fillRect(0, 0, 512, 320);

    // Circuit-trace corners
    ctx.strokeStyle = color + '70';
    ctx.lineWidth   = 1.5;
    [[16,16,72,16,72,46],[16,16,16,72,46,72]].forEach(([x1,y1,x2,y2,x3,y3]) => {
      ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2); ctx.lineTo(x3,y3); ctx.stroke();
    });
    const ex = 512, ey = 320;
    [[ex-16,ey-16,ex-72,ey-16,ex-72,ey-46],[ex-16,ey-16,ex-16,ey-72,ex-46,ey-72]].forEach(([x1,y1,x2,y2,x3,y3]) => {
      ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2); ctx.lineTo(x3,y3); ctx.stroke();
    });

    fallbackTex.current = new THREE.CanvasTexture(canvas);
    if (matRef.current) {
      matRef.current.uniforms.uTexture.value = texture ?? fallbackTex.current;
    }
  }, [color, texture]);

  const uniforms = useRef({
    uTime:       { value: 0 },
    uHover:      { value: 0 },
    uResolution: { value: new THREE.Vector2(512, 320) },
    uTexture:    { value: new THREE.Texture() },
  });

  useFrame(({ clock }) => {
    if (!matRef.current) return;
    targetHover.current   += ((isHovered ? 1 : 0) - targetHover.current) * 0.055;
    matRef.current.uniforms.uTime.value  = clock.getElapsedTime();
    matRef.current.uniforms.uHover.value = targetHover.current;
  });

  return (
    <mesh>
      <planeGeometry args={[2, 1.25, 1, 1]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms.current}
        transparent={false}
      />
    </mesh>
  );
}
