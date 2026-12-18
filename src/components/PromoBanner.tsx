import type { PromoBannerProps } from "@/types/grid";

/**
 * Full-width promotional banner injected between product rows.
 * Purely presentational — it receives everything through slot `props`.
 */
export function PromoBanner({
  eyebrow,
  title,
  description,
  ctaLabel,
  ctaHref,
}: PromoBannerProps) {
  return (
    <aside
      aria-label={title}
      className="flex flex-col gap-4 rounded-2xl border border-zinc-200 bg-gradient-to-br from-indigo-50 via-white to-sky-50 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8 dark:border-zinc-800 dark:from-zinc-900 dark:via-zinc-900 dark:to-indigo-950/40"
    >
      <div className="max-w-xl">
        {eyebrow ? (
          <p className="text-xs font-semibold tracking-wide text-indigo-600 uppercase dark:text-indigo-400">
            {eyebrow}
          </p>
        ) : null}
        <h2 className="mt-1 text-xl font-semibold tracking-tight text-zinc-900 sm:text-2xl dark:text-zinc-50">
          {title}
        </h2>
        {description ? (
          <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
            {description}
          </p>
        ) : null}
      </div>

      {ctaLabel && ctaHref ? (
        <a
          href={ctaHref}
          className="inline-flex shrink-0 items-center justify-center rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          {ctaLabel}
        </a>
      ) : null}
    </aside>
  );
}

export default PromoBanner;
