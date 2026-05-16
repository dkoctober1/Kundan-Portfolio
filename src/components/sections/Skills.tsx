import { Suspense, lazy } from 'react';

const PhysicsSandbox = lazy(() => import('../3d/PhysicsSandbox'));

export default function Skills() {
  return (
    <section id="skills" className="relative w-full py-24 px-8 md:px-16 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="flex items-center gap-4 mb-4">
          <span className="font-mono text-accent text-xs tracking-widest">03.</span>
          <h2 className="text-3xl font-bold">Technical Stack</h2>
          <div className="flex-1 h-[1px] bg-white/5 ml-4" />
        </div>
        <p className="text-secondary text-sm font-mono mb-10 ml-10">
          Click any sphere to throw it — physics-driven tech sandbox
        </p>

        {/* Physics Canvas */}
        <div
          className="w-full border border-white/8 bg-surface/20 relative overflow-hidden"
          style={{ height: '520px' }}
        >
          {/* Corner accents */}
          <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-accent z-10" />
          <div className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-accent z-10" />
          <div className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-white/20 z-10" />
          <div className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-white/20 z-10" />

          <Suspense
            fallback={
              <div className="flex items-center justify-center h-full font-mono text-xs text-secondary">
                Loading Physics Engine...
              </div>
            }
          >
            <PhysicsSandbox />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
