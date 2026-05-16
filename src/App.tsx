import { useEffect, lazy, Suspense } from 'react';
import Lenis from 'lenis';
import { useStore } from './store/useStore';
import Hero, { Preloader } from './components/sections/Hero';

const Experience = lazy(() => import('./components/sections/Experience'));
const Skills     = lazy(() => import('./components/sections/Skills'));
const Projects   = lazy(() => import('./components/sections/Projects'));

// ── Minimal section loader fallback ───────────────────────────────────────────
const SectionLoader = () => (
  <div className="w-full h-48 flex items-center justify-center font-mono text-xs text-secondary/50">
    Loading...
  </div>
);

// ── Minimal footer ─────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer id="contact" className="w-full border-t border-white/5 py-16 px-8 md:px-16 bg-background">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-10">
        <div>
          <div className="font-mono text-[10px] text-accent tracking-widest uppercase mb-3">
            Open to Opportunities
          </div>
          <h2 className="text-3xl font-bold text-primary mb-2">Get In Touch</h2>
          <p className="text-secondary text-sm mb-5 max-w-sm leading-relaxed">
            Final-year CSE student & Director @ Mycrux. Available for full-stack engineering roles, research collaborations, and technical partnerships.
          </p>
          <div className="flex flex-col gap-2 font-mono text-sm">
            <a href="mailto:2200031522cseh@gmail.com" className="text-secondary hover:text-accent transition-colors">
              ✉ 2200031522cseh@gmail.com
            </a>
            <a href="tel:+917993584987" className="text-secondary hover:text-accent transition-colors">
              ✆ +91 7993584987
            </a>
          </div>
        </div>

        <div className="flex flex-col items-start md:items-end gap-5">
          <div className="flex flex-col items-start md:items-end gap-2">
            <div className="font-mono text-[10px] text-white/30 tracking-widest uppercase mb-1">Links</div>
            <div className="flex gap-5 flex-wrap">
              {[
                { label: 'GitHub',    href: 'https://github.com/dkoctober1' },
                { label: 'LinkedIn',  href: 'https://linkedin.com/in/kundan-d-07a6121a3/' },
                { label: 'Mycrux',   href: 'https://mycrux.in' },
                { label: 'Cruxy',    href: 'https://cruxy.mycrux.in' },
              ].map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-xs text-white/30 hover:text-accent transition-colors tracking-widest uppercase"
                >
                  ↗ {label}
                </a>
              ))}
            </div>
          </div>

          <div className="font-mono text-[10px] text-white/20 tracking-widest">
            © 2025 Dokuparthy Kundan · Portfolio v3.0
          </div>
          <div className="font-mono text-[10px] text-accent/40 tracking-widest">
            K L University · Director @ Mycrux Private Limited
          </div>
        </div>
      </div>
    </footer>
  );
}

// ── Navigation ─────────────────────────────────────────────────────────────────
function Navigation() {
  return (
    <nav className="fixed top-0 left-0 w-full p-6 z-40 flex justify-between items-center">
      <div className="font-mono text-sm tracking-widest uppercase text-primary/70 hover:text-accent transition-colors">
        DK<span className="text-accent">.</span>
      </div>
      <div className="flex gap-8 text-xs tracking-widest uppercase font-mono">
        {[
          ['About',    '#experience'],
          ['Skills',   '#skills'],
          ['Work',     '#work'],
          ['Contact',  '#contact'],
        ].map(([label, href]) => (
          <a key={label} href={href} className="text-secondary hover:text-accent transition-colors">
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}

// ── App root ────────────────────────────────────────────────────────────────────
export default function App() {
  const setMousePosition = useStore((s) => s.setMousePosition);
  const setIsLoading     = useStore((s) => s.setIsLoading);
  const setProgress      = useStore((s) => s.setProgress);

  // Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
      touchMultiplier: 2,
    });
    const raf = (time: number) => { lenis.raf(time); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    return () => { lenis.destroy(); };
  }, []);

  // Global mouse tracking
  useEffect(() => {
    const handler = (e: MouseEvent) => setMousePosition(e.clientX, e.clientY);
    window.addEventListener('mousemove', handler);
    return () => window.removeEventListener('mousemove', handler);
  }, [setMousePosition]);

  // Simulated asset preloader
  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      current += Math.random() * 12 + 2;
      if (current >= 100) {
        current = 100;
        clearInterval(interval);
        setTimeout(() => setIsLoading(false), 600);
      }
      setProgress(current);
    }, 180);
    return () => clearInterval(interval);
  }, [setProgress, setIsLoading]);

  return (
    <div className="relative w-full min-h-screen bg-background text-primary">
      {/* Preloader overlay */}
      <Preloader />

      {/* Navigation */}
      <Navigation />

      {/* Main content */}
      <main className="w-full overflow-hidden">
        {/* Hero + Particle Canvas */}
        <Hero />

        {/* Experience — lazy */}
        <Suspense fallback={<SectionLoader />}>
          <Experience />
        </Suspense>

        {/* Skills / Physics sandbox — lazy */}
        <Suspense fallback={<SectionLoader />}>
          <Skills />
        </Suspense>

        {/* Projects — lazy */}
        <Suspense fallback={<SectionLoader />}>
          <Projects />
        </Suspense>

        {/* Footer / Contact */}
        <Footer />
      </main>
    </div>
  );
}
