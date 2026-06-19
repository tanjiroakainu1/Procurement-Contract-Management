interface AlertMessageProps {
  type: 'success' | 'error' | 'info' | 'warning';
  message: string;
  onClose?: () => void;
}

const alertStyles = {
  success: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  error: 'border-red-200 bg-red-50 text-red-800',
  info: 'border-cyan-200 bg-cyan-50 text-cyan-800',
  warning: 'border-amber-200 bg-amber-50 text-amber-800',
};

const icons = {
  success: '✓',
  error: '✕',
  info: 'i',
  warning: '!',
};

export default function AlertMessage({ type, message, onClose }: AlertMessageProps) {
  return (
    <div
      className={`mb-4 flex animate-slide-up items-start gap-3 rounded-xl border px-4 py-3.5 text-sm shadow-sm ${alertStyles[type]}`}
      role="alert"
    >
      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/60 text-xs font-bold">
        {icons[type]}
      </span>
      <span className="flex-1 leading-relaxed">{message}</span>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          className="btn-ghost shrink-0 rounded-lg p-1 text-base opacity-70 hover:opacity-100"
          aria-label="Dismiss"
        >
          ×
        </button>
      )}
    </div>
  );
}
