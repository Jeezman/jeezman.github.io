interface SectionBadgeProps {
  /** Two digit index, e.g. "01". */
  index: string;
  /** Label shown next to the index, e.g. "Why Avark". */
  label: string;
}

export function SectionBadge({ index, label }: SectionBadgeProps) {
  return (
    <div className="flex items-center gap-4">
      <div className="flex items-center gap-3 font-mono">
        <span className="caption-3 tabular-nums text-brand-text">{index}</span>
        <span className="h-px w-6 bg-border-strong" aria-hidden="true" />
        <span className="caption-3 uppercase tracking-[0.12em] text-text-muted">
          {label}
        </span>
      </div>
      <span aria-hidden="true" className="h-px flex-1 bg-border-default" />
    </div>
  );
}
