import type { ReactNode } from "react";

export type StatusStateVariant = "empty" | "error";

export interface StatusStateProps {
  variant: StatusStateVariant;
  title: string;
  message: string;
  /** Label for the primary action (e.g. "Try again" or "Clear filters"). */
  actionLabel?: string;
  /** Invoked when the primary action is activated. */
  onAction?: () => void;
  /** Optional secondary content, e.g. a "clear filters" link. */
  children?: ReactNode;
}

const VARIANT_STYLES: Record<
  StatusStateVariant,
  { wrapper: string; icon: string; glyph: string }
> = {
  empty: {
    wrapper:
      "border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/40",
    icon: "bg-white text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400",
    glyph: "🔍",
  },
  error: {
    wrapper:
      "border-red-200 bg-red-50 dark:border-red-900/60 dark:bg-red-950/30",
    icon: "bg-white text-red-600 dark:bg-red-950 dark:text-red-400",
    glyph: "!",
  },
};

/**
 * Shared presentation for the two non-populated UI states:
 * `empty` (no search/filter matches) and `error` (request failed + retry).
 */
export function StatusState({
  variant,
  title,
  message,
  actionLabel,
  onAction,
  children,
}: StatusStateProps) {
  const styles = VARIANT_STYLES[variant];

  return (
    <div
      role={variant === "error" ? "alert" : "status"}
      className={`flex flex-col items-center justify-center gap-3 rounded-2xl border px-6 py-14 text-center ${styles.wrapper}`}
    >
      <span
        aria-hidden="true"
        className={`flex size-11 items-center justify-center rounded-full text-lg font-semibold shadow-sm ${styles.icon}`}
      >
        {styles.glyph}
      </span>

      <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
        {title}
      </h3>
      <p className="max-w-md text-sm leading-6 text-zinc-600 dark:text-zinc-400">
        {message}
      </p>

      {actionLabel && onAction ? (
        <button
          type="button"
          onClick={onAction}
          className="mt-2 inline-flex items-center justify-center rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          {actionLabel}
        </button>
      ) : null}

      {children}
    </div>
  );
}

export default StatusState;
