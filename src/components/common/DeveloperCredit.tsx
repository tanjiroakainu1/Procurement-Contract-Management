import { developer } from '../../data/developer';

type DeveloperCreditVariant = 'hero' | 'footer' | 'sidebar' | 'auth' | 'inline' | 'badge';

interface DeveloperCreditProps {
  variant?: DeveloperCreditVariant;
  className?: string;
}

export default function DeveloperCredit({ variant = 'inline', className = '' }: DeveloperCreditProps) {
  if (variant === 'hero') return <DeveloperHero className={className} />;
  if (variant === 'footer') return <DeveloperFooter className={className} />;
  if (variant === 'sidebar') return <DeveloperSidebar className={className} />;
  if (variant === 'auth') return <DeveloperAuth className={className} />;
  if (variant === 'badge') return <DeveloperBadge className={className} />;
  return <DeveloperInline className={className} />;
}

function DeveloperAvatar({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const sizes = {
    sm: 'h-9 w-9 text-xs',
    md: 'h-14 w-14 text-base',
    lg: 'h-20 w-20 text-xl',
  };

  return (
    <div className={`developer-avatar ${sizes[size]}`}>
      <span className="developer-avatar-ring" />
      <span className="relative z-10 font-bold tracking-tight">{developer.initials}</span>
    </div>
  );
}

function DeveloperHero({ className }: { className?: string }) {
  return (
    <section className={`py-16 sm:py-20 ${className ?? ''}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="developer-hero-card">
          <div className="pointer-events-none absolute -left-20 top-0 h-56 w-56 rounded-full bg-primary-400/20 blur-3xl" />
          <div className="pointer-events-none absolute -right-20 bottom-0 h-56 w-56 rounded-full bg-ocean-400/15 blur-3xl" />

          <div className="relative grid items-center gap-10 lg:grid-cols-5 lg:gap-12">
            <div className="flex flex-col items-center text-center lg:col-span-2 lg:items-start lg:text-left">
              <span className="developer-badge-pill">✦ Crafted with precision</span>
              <DeveloperAvatar size="lg" />
              <h2 className="mt-5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                {developer.name}
              </h2>
              <p className="mt-1 bg-gradient-to-r from-primary-600 via-teal-600 to-ocean-600 bg-clip-text text-sm font-bold uppercase tracking-wider text-transparent sm:text-base">
                {developer.role}
              </p>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-600">{developer.title}</p>
              <p className="mt-2 text-sm italic text-primary-700/80">&ldquo;{developer.tagline}&rdquo;</p>
            </div>

            <div className="lg:col-span-3">
              <h3 className="text-lg font-bold text-slate-900">The mind behind PCMS</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                From the <strong>Emerald Blue</strong> design system to the floating <strong>Emerald AI</strong> chatbot,
                every portal, chart, and workflow in this system was designed and built end-to-end by{' '}
                <strong className="text-primary-700">{developer.name}</strong> — blending procurement domain logic
                with modern full-stack craftsmanship.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {developer.stack.map((tech) => (
                  <span key={tech} className="developer-tech-pill">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {developer.highlights.map((item) => (
                  <div key={item} className="developer-stat-pill">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-primary-600">Built</span>
                    <span className="mt-0.5 text-xs font-semibold text-slate-800">{item}</span>
                  </div>
                ))}
              </div>

              <p className="mt-6 text-xs text-slate-500">
                {developer.edition} · © {developer.year} · {developer.name}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function DeveloperFooter({ className }: { className?: string }) {
  return (
    <div className={`developer-footer-card ${className ?? ''}`}>
      <DeveloperAvatar size="sm" />
      <div className="min-w-0 flex-1">
        <p className="text-xs font-bold uppercase tracking-wider text-primary-600">Developer</p>
        <p className="truncate text-sm font-bold text-slate-900">{developer.name}</p>
        <p className="truncate text-xs text-slate-500">{developer.role} · {developer.edition}</p>
      </div>
      <div className="hidden shrink-0 flex-wrap justify-end gap-1.5 sm:flex">
        {developer.stack.slice(0, 3).map((tech) => (
          <span key={tech} className="rounded-full bg-primary-50 px-2 py-0.5 text-[10px] font-semibold text-primary-700">
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}

function DeveloperSidebar({ className }: { className?: string }) {
  return (
    <div className={`developer-sidebar-card ${className ?? ''}`}>
      <div className="flex items-center gap-2.5">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-primary-500 via-teal-500 to-ocean-500 text-[10px] font-bold text-white shadow-sm">
          {developer.initials}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[10px] font-bold uppercase tracking-wider text-primary-600">Developer</p>
          <p className="truncate text-xs font-bold text-slate-800">{developer.name}</p>
        </div>
      </div>
      <p className="mt-2 text-[10px] leading-relaxed text-slate-500">
        {developer.edition} — crafted with 💎
      </p>
    </div>
  );
}

function DeveloperAuth({ className }: { className?: string }) {
  return (
    <div className={`mt-10 text-center ${className ?? ''}`}>
      <div className="inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-sm">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 via-teal-500 to-ocean-500 text-xs font-bold text-white shadow-glow">
          {developer.initials}
        </div>
        <div className="text-left">
          <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-400/80">Developed by</p>
          <p className="text-sm font-bold text-white">{developer.name}</p>
          <p className="text-xs text-slate-400">{developer.role} · {developer.edition}</p>
        </div>
      </div>
    </div>
  );
}

function DeveloperBadge({ className }: { className?: string }) {
  return (
    <span className={`developer-badge-pill ${className ?? ''}`}>
      <span className="mr-1">✦</span>
      {developer.name}
    </span>
  );
}

function DeveloperInline({ className }: { className?: string }) {
  return (
    <p className={`text-xs text-slate-500 ${className ?? ''}`}>
      Developed by{' '}
      <span className="font-semibold text-primary-700">{developer.name}</span>
      {' '}· {developer.edition}
    </p>
  );
}
