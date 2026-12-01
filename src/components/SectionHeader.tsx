import { ChevronLeft } from 'lucide-react';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onAction?: () => void;
  variant?: 'light' | 'dark';
}

export function SectionHeader({
  title,
  subtitle,
  actionLabel = 'مشاهده همه',
  onAction,
  variant = 'light',
}: SectionHeaderProps) {
  const isDark = variant === 'dark';

  return (
    <div className="flex items-center justify-between gap-4 mb-5">
      <div className="flex items-center gap-3 shrink-0">
        <h2
          className={`text-base sm:text-xl font-bold tracking-tight whitespace-nowrap ${
            isDark ? 'text-white' : 'text-[var(--brand-text)]'
          }`}
        >
          {title}
        </h2>
        {subtitle && (
          <span
            className={`hidden sm:inline-block text-xs border-r pr-3 ${
              isDark
                ? 'text-slate-400 border-white/15'
                : 'text-[var(--brand-muted)] border-[var(--brand-border)]'
            }`}
          >
            {subtitle}
          </span>
        )}
      </div>

      <div
        className={`flex-1 h-px hidden sm:block ${
          isDark ? 'bg-white/15' : 'bg-[var(--brand-border)]'
        }`}
        aria-hidden="true"
      />

      {onAction && (
        <button
          type="button"
          onClick={onAction}
          className={`group inline-flex items-center gap-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            isDark
              ? 'text-slate-200 hover:text-white'
              : 'text-[var(--brand-text)] hover:text-[var(--brand-primary)]'
          }`}
        >
          <span>{actionLabel}</span>
          <span
            className={`w-7 h-7 rounded-lg inline-flex items-center justify-center transition-transform group-hover:-translate-x-0.5 ${
              isDark
                ? 'bg-white text-[var(--brand-dark)]'
                : 'bg-[var(--brand-primary)] text-white'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
          </span>
        </button>
      )}
    </div>
  );
}
