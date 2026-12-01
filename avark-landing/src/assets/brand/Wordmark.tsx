import type { HTMLAttributes } from "react";

export interface WordmarkProps extends HTMLAttributes<HTMLSpanElement> {
  /** Tailwind sizing class, e.g. "text-xl" or "text-2xl". Defaults to "text-xl". */
  size?: string;
}

export function Wordmark({
  size = "text-xl",
  className = "",
  ...props
}: WordmarkProps) {
  return (
    <span
      className={`font-sans font-semibold tracking-[-0.03em] leading-none text-text ${size} ${className}`}
      {...props}
    >
      Avark
    </span>
  );
}
