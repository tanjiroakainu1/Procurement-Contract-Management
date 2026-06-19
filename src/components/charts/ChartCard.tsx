import type { ReactNode } from 'react';

interface ChartCardProps {
  title: string;
  description?: string;
  accent?: 'blue' | 'violet' | 'teal' | 'amber' | 'rose';
  children: ReactNode;
  className?: string;
  badge?: string;
}

const accentStyles = {
  blue: 'from-cyan-500/10 via-sky-500/5 to-transparent',
  violet: 'from-teal-500/10 via-emerald-500/5 to-transparent',
  teal: 'from-emerald-500/10 via-teal-500/5 to-transparent',
  amber: 'from-primary-500/10 via-cyan-500/5 to-transparent',
  rose: 'from-emerald-500/10 via-cyan-500/5 to-transparent',
};

const glowStyles = {
  blue: 'shadow-[0_0_40px_-12px_rgba(8,145,178,0.45)]',
  violet: 'shadow-[0_0_40px_-12px_rgba(13,148,136,0.45)]',
  teal: 'shadow-[0_0_40px_-12px_rgba(16,185,129,0.45)]',
  amber: 'shadow-[0_0_40px_-12px_rgba(5,150,105,0.45)]',
  rose: 'shadow-[0_0_40px_-12px_rgba(14,165,233,0.45)]',
};

export default function ChartCard({
  title,
  description,
  accent = 'blue',
  children,
  className = '',
  badge,
}: ChartCardProps) {
  return (
    <div className={`card relative min-w-0 overflow-hidden ring-1 ring-primary-100/60 ${glowStyles[accent]} ${className}`}>
      <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${accentStyles[accent]}`} />
      <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-white/40 blur-2xl" />
      <div className="relative mb-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-bold text-slate-900 sm:text-lg">{title}</h3>
          {description && <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">{description}</p>}
        </div>
        {badge && (
          <span className="shrink-0 rounded-full bg-gradient-to-r from-primary-700 to-ocean-700 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white sm:text-xs">
            {badge}
          </span>
        )}
      </div>
      <div className="relative h-[260px] min-h-[260px] w-full min-w-0 sm:h-[280px]">{children}</div>
    </div>
  );
}
