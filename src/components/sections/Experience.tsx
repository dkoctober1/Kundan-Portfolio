import { useRef, useState } from 'react';

const EXPERIENCES = [
  {
    id: 'mycrux',
    role: 'Director',
    company: 'Mycrux Private Limited',
    period: '2024 – Present',
    type: 'Industry',
    description:
      'Founder and Director of Mycrux Private Limited, a technology company delivering modern web applications and SaaS solutions. Leading product strategy, technical architecture, and client delivery across multiple live products including mycrux.in and cruxy.mycrux.in.',
    stack: ['React.js', 'Node.js', 'Spring Boot', 'MongoDB', 'AWS', 'Docker'],
    metrics: { products: '2+ Live', role: 'Director', domain: 'Full-Stack SaaS' },
    links: [
      { label: 'mycrux.in', href: 'https://mycrux.in' },
      { label: 'cruxy.mycrux.in', href: 'https://cruxy.mycrux.in' },
    ],
  },
  {
    id: 'klu',
    role: 'B.Tech — Computer Science & Engineering',
    company: 'K L University, Vijayawada',
    period: '2022 – Present',
    type: 'Education',
    description:
      'Final-year B.Tech Computer Science student specializing in full-stack web architectures, cloud deployment, and secure systems. Consistently achieving academic excellence with a CGPA of 9.14, with hands-on research and development output including multiple shipped applications.',
    stack: ['Java (SE)', 'Python', 'React.js', 'Spring Boot', 'MERN Stack', 'AWS', 'Docker'],
    metrics: { cgpa: '9.14 / 10', standing: 'Final Year', pattern: 'CSE' },
  },
  {
    id: 'intermediate',
    role: 'Intermediate (MPC)',
    company: 'Sri Chaitanya Junior College',
    period: '2020 – 2022',
    type: 'Education',
    description:
      'Completed Intermediate education in the Mathematics, Physics, and Chemistry stream. Built a strong analytical and problem-solving foundation that directly feeds into current engineering and software development work.',
    stack: ['Mathematics', 'Physics', 'Chemistry', 'Problem Solving'],
    metrics: { percentage: '79%', stream: 'MPC', board: 'TS State Board' },
  },
  {
    id: 'certifications',
    role: 'Professional Certifications',
    company: 'Red Hat · Juniper Networks · EC-Council · Fintech',
    period: '2023 – 2024',
    type: 'Certifications',
    description:
      'Earned four industry-grade certifications spanning enterprise application development, networking, cybersecurity, and financial technology. These validate expertise across backend architecture (Red Hat), network fundamentals (Juniper), ethical hacking (EC-Council), and Fintech principles.',
    stack: ['Red Hat', 'Spring Boot', 'Ethical Hacking', 'Network Security', 'Fintech'],
    metrics: { certifications: '4 Active', bodies: 'Red Hat · EC-Council', domains: 'Dev · Security · Net' },
  },
];

const MACRO_METRICS = [
  { label: 'CGPA',              value: '9.14' },
  { label: 'Projects Shipped',  value: '4'    },
  { label: 'Certifications',    value: '4'    },
  { label: 'Core Technologies', value: '15+'  },
];

function ExperienceCard({ exp }: { exp: (typeof EXPERIENCES)[0] }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const r = cardRef.current.getBoundingClientRect();
    cardRef.current.style.setProperty('--mx', `${e.clientX - r.left}px`);
    cardRef.current.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onClick={() => setExpanded((v) => !v)}
      className="relative cursor-pointer border border-white/8 bg-surface/40 backdrop-blur-sm p-6 group transition-all duration-500 hover:border-accent/30"
      style={{ '--mx': '50%', '--my': '50%' } as React.CSSProperties}
    >
      {/* Proximity glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(220px circle at var(--mx) var(--my), rgba(0,255,204,0.07), transparent 70%)',
        }}
      />

      {/* Corner accents */}
      <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-accent/60" />
      <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-white/20" />

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="font-mono text-[10px] text-accent tracking-widest uppercase mb-1">
              {exp.type} · {exp.period}
            </div>
            <h3 className="text-lg font-bold text-primary">{exp.role}</h3>
            <div className="text-secondary text-sm">{exp.company}</div>
          </div>
          <div className="font-mono text-xs text-white/20 border border-white/10 px-2 py-1 flex-shrink-0">
            {expanded ? '[ – ]' : '[ + ]'}
          </div>
        </div>

        {/* Collapsed preview */}
        {!expanded && (
          <p className="text-secondary/60 text-xs leading-relaxed line-clamp-2">
            {exp.description}
          </p>
        )}

        {/* Expandable content */}
        <div
          className="transition-all duration-500"
          style={{ maxHeight: expanded ? '600px' : '0px', overflow: 'hidden' }}
        >
          <p className="text-secondary text-sm leading-relaxed mb-4">{exp.description}</p>

          {/* Product links (if any) */}
          {exp.links && (
            <div className="flex gap-3 mb-4">
              {exp.links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="font-mono text-[10px] text-accent/70 hover:text-accent border border-accent/25 px-3 py-1 transition-colors"
                >
                  ↗ {l.label}
                </a>
              ))}
            </div>
          )}

          {/* Metrics row */}
          <div className="grid grid-cols-3 gap-4 mb-4 pt-4 border-t border-white/5">
            {Object.entries(exp.metrics).map(([k, v]) => (
              <div key={k}>
                <div className="font-mono text-xs text-accent">{v}</div>
                <div className="font-mono text-[10px] text-white/30 uppercase tracking-wider">{k}</div>
              </div>
            ))}
          </div>

          {/* Stack tags */}
          <div className="flex flex-wrap gap-2">
            {exp.stack.map((t) => (
              <span
                key={t}
                className="font-mono text-[10px] px-2 py-1 border border-accent/25 text-accent/80 bg-accent/5"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="w-full bg-background py-24 px-8 md:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-4 mb-16">
          <span className="font-mono text-accent text-xs tracking-widest">02.</span>
          <h2 className="text-3xl font-bold">Experience & Education</h2>
          <div className="flex-1 h-[1px] bg-white/5 ml-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-12 items-start">
          {/* ── LEFT sticky ── */}
          <div className="md:sticky md:top-24 flex flex-col gap-6">
            <div className="glass-panel p-6">
              <div className="font-mono text-[10px] text-accent tracking-widest uppercase mb-4">
                Career Record
              </div>
              {MACRO_METRICS.map(({ label, value }) => (
                <div key={label} className="flex justify-between items-end py-3 border-b border-white/5">
                  <span className="text-secondary text-xs">{label}</span>
                  <span className="font-mono text-xl font-bold text-primary">{value}</span>
                </div>
              ))}
            </div>

            <div className="glass-panel p-6 font-mono text-xs text-secondary space-y-2">
              <div className="text-accent text-[10px] tracking-widest uppercase mb-3">
                Current Status
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                <span className="text-primary">Director @ Mycrux Pvt Ltd</span>
              </div>
              <div className="text-white/40 pl-4">Final Year CSE · K L University</div>
              <div className="text-white/40 pl-4">Khammam, Telangana</div>
              <div className="text-white/40 pl-4">MERN · Spring Boot · Java · AWS</div>
            </div>

            {/* Certifications badge list */}
            <div className="glass-panel p-6 font-mono text-xs space-y-3">
              <div className="text-accent text-[10px] tracking-widest uppercase mb-1">
                Certifications
              </div>
              {[
                'Red Hat Enterprise App Dev',
                'Juniper Networks Associate',
                'Certified Ethical Hacker',
                'Fintech Professional',
              ].map((cert) => (
                <div key={cert} className="flex items-start gap-2">
                  <span className="text-accent mt-0.5">✓</span>
                  <span className="text-secondary/80">{cert}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── RIGHT scrollable cards ── */}
          <div className="flex flex-col gap-4">
            {EXPERIENCES.map((exp) => (
              <ExperienceCard key={exp.id} exp={exp} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
