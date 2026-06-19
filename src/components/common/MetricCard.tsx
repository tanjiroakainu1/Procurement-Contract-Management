interface MetricCardProps {
  value: string | number;
  label: string;
  tone?: 'primary' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'accent';
}

const toneStyles = {
  primary: 'from-primary-500/15 to-primary-600/5 text-primary-600',
  emerald: 'from-emerald-500/15 to-emerald-600/5 text-emerald-600',
  teal: 'from-teal-500/15 to-teal-600/5 text-teal-600',
  cyan: 'from-cyan-500/15 to-cyan-600/5 text-cyan-600',
  sky: 'from-sky-500/15 to-sky-600/5 text-sky-600',
  accent: 'from-ocean-500/15 to-ocean-600/5 text-ocean-600',
};

export default function MetricCard({ value, label, tone = 'primary' }: MetricCardProps) {
  return (
    <div className={`metric-card bg-gradient-to-br ${toneStyles[tone]}`}>
      <p className="metric-value">{value}</p>
      <p className="metric-label">{label}</p>
    </div>
  );
}
