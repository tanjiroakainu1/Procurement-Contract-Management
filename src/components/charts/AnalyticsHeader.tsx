interface AnalyticsHeaderProps {
  title: string;
  description: string;
  badgeLabel: string;
  badgeValue: string | number;
  badgeTone?: 'emerald' | 'teal' | 'cyan' | 'sky';
}

const toneStyles = {
  emerald: {
    border: 'border-emerald-200',
    bg: 'bg-emerald-50',
    dot: 'bg-emerald-500',
    ping: 'bg-emerald-400',
    text: 'text-emerald-800',
  },
  teal: {
    border: 'border-teal-200',
    bg: 'bg-teal-50',
    dot: 'bg-teal-500',
    ping: 'bg-teal-400',
    text: 'text-teal-800',
  },
  cyan: {
    border: 'border-cyan-200',
    bg: 'bg-cyan-50',
    dot: 'bg-cyan-500',
    ping: 'bg-cyan-400',
    text: 'text-cyan-800',
  },
  sky: {
    border: 'border-sky-200',
    bg: 'bg-sky-50',
    dot: 'bg-sky-500',
    ping: 'bg-sky-400',
    text: 'text-sky-800',
  },
};

export default function AnalyticsHeader({
  title,
  description,
  badgeLabel,
  badgeValue,
  badgeTone = 'emerald',
}: AnalyticsHeaderProps) {
  const tone = toneStyles[badgeTone];

  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div>
        <h2 className="text-lg font-bold text-slate-900 sm:text-xl">{title}</h2>
        <p className="text-sm text-slate-500">{description}</p>
      </div>
      <div className={`flex items-center gap-2 rounded-2xl border px-4 py-2 ${tone.border} ${tone.bg}`}>
        <span className="relative flex h-2.5 w-2.5">
          <span className={`absolute inline-flex h-full w-full animate-ping rounded-full ${tone.ping} opacity-75`} />
          <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${tone.dot}`} />
        </span>
        <span className={`text-xs font-semibold sm:text-sm ${tone.text}`}>
          {badgeValue} {badgeLabel}
        </span>
      </div>
    </div>
  );
}
