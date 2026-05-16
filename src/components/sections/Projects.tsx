import { Suspense, useState, useRef, useCallback } from 'react';
import { Canvas } from '@react-three/fiber';
import DistortionPlane from '../3d/DistortionPlane';

// ── Data ──────────────────────────────────────────────────────────────────────

interface Project {
  id:          string;
  index:       string;
  title:       string;
  category:    string;
  period:      string;
  description: string;
  bullets:     string[];
  stack:       string[];
  color:       string;
  github?:     string;
  live?:       string;
}

const PROJECTS: Project[] = [
  {
    id:          'ai-interview-platform',
    index:       '01',
    title:       'AI Interview Platform',
    category:    'AI · Full-Stack · Next.js',
    period:      'Nov 2024 – Mar 2025',
    description:
      'An AI-powered mock interview system with real-time voice interaction and intelligent scoring. Evaluates technical performance through live conversation flows.',
    bullets: [
      'Real-time voice delivery via VAPI AI for dynamic question-response capture.',
      'Firebase Auth + Google AI SDK for secure sessions and intelligent answer evaluation.',
      'Production-grade responsive UI in Next.js with session flow and scoring dashboard.',
    ],
    stack:  ['Next.js', 'Firebase Auth', 'Google AI SDK', 'VAPI AI', 'Tailwind CSS'],
    color:  '#00ffcc',
    github: 'https://github.com/dkoctober1/Ai_Interview_Platform',
  },
  {
    id:          'password-vault',
    index:       '02',
    title:       'Password Vault',
    category:    'Security · Cryptography · React',
    period:      'Mar 2025 – Jul 2025',
    description:
      'A zero-knowledge encrypted credentials manager using client-side AES encryption. The server never receives or stores plaintext secrets.',
    bullets: [
      'AES encryption via CryptoJS — all credentials encrypted before leaving the browser.',
      'Supabase backend for auth + Redux Toolkit for predictable vault state management.',
      'React Testing Library test suite validating vault integrity and edge-case handling.',
    ],
    stack:  ['React.js', 'Supabase', 'Redux Toolkit', 'AES / CryptoJS', 'RTL'],
    color:  '#c084fc',
    github: 'https://github.com/dkoctober1/password_vault',
  },
  {
    id:          'ai-notepad',
    index:       '03',
    title:       'AI Powered Notepad',
    category:    'AI · Productivity · React',
    period:      'Jan 2025 – Feb 2025',
    description:
      'An intelligent note-taking app with AI-assisted writing, one-click summarization, and smart auto-organization built for a distraction-free experience.',
    bullets: [
      'AI APIs for real-time writing assistance, tone suggestions, and auto-summarization.',
      'Real-time cross-session note syncing with clean local-first architecture.',
      'Category-based auto-organization, full-text search, and minimal responsive UI.',
    ],
    stack:  ['React.js', 'AI APIs', 'JavaScript', 'Real-time Sync', 'CSS'],
    color:  '#38bdf8',
    github: 'https://github.com/dkoctober1/Ai_Notepad',
  },
  {
    id:          'uber-clone',
    index:       '04',
    title:       'Uber Clone',
    category:    'Mobile · React Native · Maps',
    period:      'Dec 2024 – Jan 2025',
    description:
      'A functional ride-booking mobile app with live location tracking, interactive route mapping, fare estimation, and a complete end-to-end booking flow.',
    bullets: [
      'Google Maps API integration for live polyline routing and real-time location tracking.',
      'Fare estimation engine using distance data and dynamic surge multipliers.',
      'Full UI and booking flow in React Native targeting iOS and Android via Expo.',
    ],
    stack:  ['React Native', 'Expo', 'Google Maps API', 'Geolocation API', 'JavaScript'],
    color:  '#f59e0b',
    github: 'https://github.com/dkoctober1/uber_clone',
  },
];

// ── Icons ─────────────────────────────────────────────────────────────────────
const IconGitHub = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-[18px] h-[18px]">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const IconExternal = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-[16px] h-[16px]">
    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

// ── Per-card WebGL Canvas ─────────────────────────────────────────────────────
function ProjectCanvas({ color, isHovered }: { color: string; isHovered: boolean }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 2], fov: 50 }}
      style={{ background: 'transparent', display: 'block' }}
      gl={{ antialias: false, alpha: true }}
    >
      <Suspense fallback={null}>
        <DistortionPlane texture={null} isHovered={isHovered} color={color} />
      </Suspense>
    </Canvas>
  );
}

// ── Link button (minimalist icon) ─────────────────────────────────────────────
function LinkIcon({
  href, title, icon, accentColor,
}: {
  href: string; title: string; icon: React.ReactNode; accentColor: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      title={title}
      onClick={(e) => e.stopPropagation()}
      className="relative flex items-center justify-center w-8 h-8 border border-white/12 text-white/40 backdrop-blur-sm bg-black/50 transition-all duration-300 hover:text-white hover:border-white/40 group/link"
      style={{ '--accent': accentColor } as React.CSSProperties}
    >
      <span className="relative z-10">{icon}</span>
      {/* Accent fill on hover */}
      <span
        className="absolute inset-0 opacity-0 group-hover/link:opacity-100 transition-opacity duration-300"
        style={{ background: accentColor + '18' }}
      />
    </a>
  );
}

// ── Single project card ───────────────────────────────────────────────────────
function ProjectCard({ project }: { project: Project }) {
  const [hovered,  setHovered]  = useState(false);
  const [expanded, setExpanded] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const r = cardRef.current.getBoundingClientRect();
    cardRef.current.style.setProperty('--mx', `${e.clientX - r.left}px`);
    cardRef.current.style.setProperty('--my', `${e.clientY - r.top}px`);
  }, []);

  return (
    <article
      ref={cardRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={handleMouseMove}
      className="group relative flex flex-col border border-white/8 bg-[#0d0d0d] overflow-hidden transition-all duration-500"
      style={{
        '--mx': '50%',
        '--my': '50%',
        borderColor: hovered ? project.color + '40' : 'rgba(255,255,255,0.08)',
        transition: 'border-color 0.4s ease',
      } as React.CSSProperties}
    >
      {/* Cursor-proximity radial glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(320px circle at var(--mx) var(--my), ${project.color}0e, transparent 70%)`,
        }}
      />

      {/* ── GLSL Canvas preview ── */}
      <div className="relative w-full overflow-hidden" style={{ aspectRatio: '16/9' }}>
        <ProjectCanvas color={project.color} isHovered={hovered} />

        {/* Top-left meta badges */}
        <div className="absolute top-0 left-0 p-3 z-10 flex items-start gap-2 flex-wrap pointer-events-none">
          <span className="font-mono text-[9px] tracking-[0.2em] uppercase px-2 py-1 bg-black/70 backdrop-blur-md border border-white/10 text-white/50">
            {project.category}
          </span>
          <span className="font-mono text-[9px] tracking-widest px-2 py-1 bg-black/50 backdrop-blur-md border border-white/6 text-white/25">
            {project.period}
          </span>
        </div>

        {/* Top-right action links — slide in on hover */}
        <div className="absolute top-3 right-3 z-10 flex gap-1.5 translate-y-[-8px] opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          {project.github && (
            <LinkIcon href={project.github} title="View Source on GitHub" icon={<IconGitHub />} accentColor={project.color} />
          )}
          {project.live && (
            <LinkIcon href={project.live} title="Open Live Demo" icon={<IconExternal />} accentColor={project.color} />
          )}
        </div>

        {/* Bottom gradient to card body */}
        <div
          aria-hidden
          className="absolute bottom-0 left-0 right-0 h-12 pointer-events-none"
          style={{ background: 'linear-gradient(to bottom, transparent, #0d0d0d)' }}
        />
      </div>

      {/* ── Card body ── */}
      <div className="relative z-[2] flex flex-col flex-1 p-5 gap-4">
        {/* Title row */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-baseline gap-3">
            <span
              className="font-mono text-xs font-bold opacity-40 flex-shrink-0"
              style={{ color: project.color }}
            >
              {project.index}
            </span>
            <h3 className="text-[15px] font-bold text-white leading-snug tracking-tight">
              {project.title}
            </h3>
          </div>

          {/* Expand toggle */}
          <button
            onClick={() => setExpanded((v) => !v)}
            aria-label={expanded ? 'Collapse details' : 'Expand details'}
            className="flex-shrink-0 font-mono text-[9px] tracking-widest uppercase px-2 py-1 border border-white/10 text-white/25 hover:border-white/30 hover:text-white/60 transition-colors"
          >
            {expanded ? '–' : '+'}
          </button>
        </div>

        {/* Description */}
        <p className="text-[13px] text-white/45 leading-relaxed">{project.description}</p>

        {/* Expandable bullet details */}
        <div
          className="transition-all duration-500"
          style={{ maxHeight: expanded ? '300px' : '0px', overflow: 'hidden' }}
        >
          <div className="pt-1 pb-3 space-y-2 border-t border-white/5 mt-1">
            {project.bullets.map((b, i) => (
              <div key={i} className="flex items-start gap-2.5">
                <span
                  className="flex-shrink-0 font-mono text-xs mt-0.5"
                  style={{ color: project.color }}
                >
                  →
                </span>
                <span className="text-[12px] text-white/35 leading-relaxed">{b}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Stack tags + inline links */}
        <div className="flex items-end justify-between gap-3 mt-auto pt-2 border-t border-white/5">
          {/* Tags */}
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tag) => (
              <span
                key={tag}
                className="font-mono text-[10px] px-2 py-0.5 border border-white/6 text-white/30 transition-colors duration-300 group-hover:border-white/14 group-hover:text-white/50"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Compact icon links (always visible) */}
          <div className="flex gap-2 flex-shrink-0">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                title="GitHub"
                onClick={(e) => e.stopPropagation()}
                className="text-white/20 hover:text-white/70 transition-colors duration-200"
              >
                <IconGitHub />
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                title="Live Demo"
                onClick={(e) => e.stopPropagation()}
                className="text-white/20 hover:text-white/70 transition-colors duration-200"
              >
                <IconExternal />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Bottom accent line — grows on hover */}
      <div
        className="absolute bottom-0 left-0 h-[2px] transition-all duration-500 ease-out"
        style={{
          width:      hovered ? '100%' : '0%',
          background: project.color,
          boxShadow:  hovered ? `0 0 12px ${project.color}` : 'none',
        }}
      />
    </article>
  );
}

// ── Section ───────────────────────────────────────────────────────────────────
export default function Projects() {
  return (
    <section id="work" className="w-full py-24 px-8 md:px-16 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-3">
          <span className="font-mono text-[11px] text-[#00ffcc] tracking-[0.3em]">04.</span>
          <h2 className="text-3xl font-bold text-white tracking-tight">Selected Projects</h2>
          <div className="flex-1 h-px bg-white/5 ml-4" />
        </div>
        <p className="font-mono text-[11px] text-white/25 mb-12 ml-10 tracking-widest">
          HOVER TO ACTIVATE SHADER · CLICK [ + ] FOR DETAILS · ↗ FOR REPOSITORY
        </p>

        {/* Responsive 2-col grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* Footer row */}
        <div className="mt-10 flex items-center justify-between">
          <a
            href="https://github.com/dkoctober1"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 font-mono text-[11px] text-white/25 hover:text-[#00ffcc] transition-colors tracking-widest uppercase"
          >
            <IconGitHub />
            View all on GitHub
          </a>
          <div className="font-mono text-[10px] text-white/15 tracking-widest">
            {PROJECTS.length} PROJECTS · FULL-STACK · AI · SECURITY · MOBILE
          </div>
        </div>
      </div>
    </section>
  );
}
