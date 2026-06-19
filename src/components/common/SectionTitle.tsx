interface SectionTitleProps {
  title: string;
  className?: string;
}

export default function SectionTitle({ title, className = '' }: SectionTitleProps) {
  return (
    <h3 className={`section-title mb-4 ${className}`}>{title}</h3>
  );
}
