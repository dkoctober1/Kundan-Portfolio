import { Suspense, lazy } from 'react';
import { Canvas } from '@react-three/fiber';
import { PerspectiveCamera } from '@react-three/drei';
import { useStore } from '../../store/useStore';

const ParticleGrid = lazy(() => import('../3d/ParticleGrid'));

const BOOTSTRAP_LINES = [
  '> KERNEL INITIALIZED...              [OK]',
  '> LOADING SECURITY MODULES...        [OK]',
  '> MOUNTING ENCRYPTED VOLUMES...      [OK]',
  '> AUTHENTICATING IDENTITY...         [OK]',
  '> ESTABLISHING SECURE CHANNEL...     [OK]',
  '> BOOTSTRAPPING INTERFACE...         [OK]',
];

// ---------- PRELOADER ----------
export function Preloader() {
  const isLoading = useStore((s) => s.isLoading);
  const progress  = useStore((s) => s.progress);

  if (!isLoading) return null;

  const lineIndex  = Math.floor((progress / 100) * BOOTSTRAP_LINES.length);
  const activeLine = BOOTSTRAP_LINES[Math.min(lineIndex, BOOTSTRAP_LINES.length - 1)];

  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0a0a0a] select-none overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none opacity-10 overflow-hidden font-mono text-[10px] leading-4 text-accent"
        style={{ wordBreak: 'break-all' }}
      >
        {Array.from({ length: 60 }).map((_, i) => (
          <span key={i}>{Math.random().toString(2).slice(2, 14)} </span>
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center gap-8 w-full max-w-lg px-6">
        <div className="text-[10px] font-mono text-secondary tracking-widest uppercase mb-2">
          DK // SYSTEM BOOTSTRAP v3.0
        </div>

        <div className="w-full h-[1px] bg-white/10 relative overflow-hidden">
          <div
            className="absolute top-0 left-0 h-full bg-accent transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="text-6xl font-mono font-bold text-primary glow-text tabular-nums">
          {Math.min(Math.floor(progress), 100).toString().padStart(3, '0')}
          <span className="text-accent text-3xl">%</span>
        </div>

        <div className="w-full font-mono text-xs space-y-1">
          {BOOTSTRAP_LINES.slice(0, lineIndex + 1).map((line, i) => (
            <div
              key={i}
              className={i === lineIndex ? 'text-accent animate-pulse' : 'text-secondary/60'}
            >
              {line}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ---------- HERO SECTION ----------
export default function Hero() {
  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden flex items-center">
      {/* 3D Canvas background */}
      <div className="absolute inset-0 z-0">
        <Canvas>
          <PerspectiveCamera makeDefault position={[0, 0, 10]} fov={50} />
          <Suspense fallback={null}>
            <ParticleGrid />
          </Suspense>
        </Canvas>
      </div>

      {/* Gradient vignette */}
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-background via-background/70 to-transparent pointer-events-none" />
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-background via-transparent to-background/60 pointer-events-none" />

      {/* Split-screen text columns */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-8 md:px-16 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* Left column — identity */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="font-mono text-xs text-accent tracking-[0.3em] uppercase">
              Online // Open to Opportunities
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-primary leading-none">
            Dokuparthy
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-white">
              Kundan
            </span>
          </h1>

          <div className="font-mono text-secondary text-sm border-l-2 border-accent/40 pl-4 leading-relaxed">
            Full-Stack Engineer · AI Builder · Director @ Mycrux
            <br />
            K L University, Vijayawada · CGPA 9.14
          </div>

          <div className="flex items-center gap-4 mt-2">
            <a
              href="#work"
              className="px-6 py-3 bg-accent/10 border border-accent/40 text-accent font-mono text-xs tracking-widest uppercase hover:bg-accent/20 transition-all"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="px-6 py-3 border border-white/10 text-secondary font-mono text-xs tracking-widest uppercase hover:border-white/40 hover:text-primary transition-all"
            >
              Contact
            </a>
          </div>
        </div>

        {/* Right column — terminal/stats */}
        <div className="hidden md:flex flex-col gap-4 font-mono text-xs text-secondary">
          <div className="glass-panel p-5 space-y-2">
            <div className="text-accent mb-3 text-[10px] tracking-widest">SYSTEM STATUS</div>
            {[
              ['ROLE',      'Director · Full-Stack Engineer'],
              ['STACK',     'MERN · Spring Boot · Java · Python'],
              ['COMPANY',   'Mycrux Private Limited'],
              ['LOCATION',  'Khammam, Telangana'],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4">
                <span className="text-white/30 w-24 flex-shrink-0">{k}</span>
                <span className="text-primary/80 text-right">{v}</span>
              </div>
            ))}
          </div>

          <div className="glass-panel p-5 space-y-2">
            <div className="text-accent mb-3 text-[10px] tracking-widest">METRICS</div>
            {[
              ['CGPA',          '9.14 / 10'],
              ['PROJECTS',      '4 Shipped'],
              ['CERTIFICATIONS','4 Active'],
              ['TECH STACK',    '15+ Technologies'],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4">
                <span className="text-white/30 w-28 flex-shrink-0">{k}</span>
                <span className="text-primary/80 text-right">{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 font-mono text-[10px] text-white/30 tracking-widest uppercase animate-bounce">
        <span>Scroll</span>
        <div className="w-[1px] h-8 bg-gradient-to-b from-white/30 to-transparent" />
      </div>
    </section>
  );
}
