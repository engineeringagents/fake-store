/** Number of placeholder cards rendered while products load. */
const SKELETON_CARD_COUNT = 8;

/**
 * Loading placeholder that mirrors the real responsive grid:
 * 1 column on mobile, 2 at `sm` (640px), 4 at `lg` (1024px).
 */
export function ProductGridSkeleton({
  count = SKELETON_CARD_COUNT,
}: {
  count?: number;
}) {
  return (
    <div role="status" aria-live="polite" className="w-full">
      <span className="sr-only">Loading products…</span>

      <div
        aria-hidden="true"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {Array.from({ length: count }, (_, index) => (
          <div
            key={index}
            className="flex h-full flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950"
          >
            <div className="aspect-square w-full animate-pulse bg-zinc-100 dark:bg-zinc-900" />
            <div className="flex flex-col gap-2 border-t border-zinc-100 p-4 dark:border-zinc-800">
              <div className="h-5 w-20 animate-pulse rounded-full bg-zinc-100 dark:bg-zinc-900" />
              <div className="h-4 w-full animate-pulse rounded bg-zinc-100 dark:bg-zinc-900" />
              <div className="h-4 w-2/3 animate-pulse rounded bg-zinc-100 dark:bg-zinc-900" />
              <div className="mt-2 flex items-center justify-between gap-2">
                <div className="h-5 w-16 animate-pulse rounded bg-zinc-100 dark:bg-zinc-900" />
                <div className="h-4 w-24 animate-pulse rounded bg-zinc-100 dark:bg-zinc-900" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductGridSkeleton;
