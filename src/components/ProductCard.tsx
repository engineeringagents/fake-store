import Image from "next/image";

import type { Product } from "@/types/product";

const usdFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

/** Formats a numeric price as USD (e.g. `109.95` -> `$109.95`). */
export function formatUsdPrice(price: number): string {
  return usdFormatter.format(price);
}

/** Rounds a 0–5 rating to the nearest half star. */
function toHalfStarStep(rate: number): number {
  return Math.round(Math.min(Math.max(rate, 0), 5) * 2) / 2;
}

/** Star rating display with an accessible text equivalent. */
function StarRating({ rate, count }: { rate: number; count: number }) {
  const rounded = toHalfStarStep(rate);
  const stars = [0, 1, 2, 3, 4];

  return (
    <div className="flex items-center gap-1.5">
      <span className="flex text-sm leading-none" aria-hidden="true">
        {stars.map((index) => {
          const filled = rounded >= index + 1;
          const half = !filled && rounded >= index + 0.5;
          return (
            <span
              key={index}
              className={
                filled || half
                  ? "text-amber-500"
                  : "text-zinc-300 dark:text-zinc-600"
              }
            >
              {half ? "◐" : "★"}
            </span>
          );
        })}
      </span>
      <span className="text-xs text-zinc-600 dark:text-zinc-400">
        {rate.toFixed(1)}
        <span className="sr-only"> out of 5 stars</span>
        <span className="sr-only"> from {count} reviews</span>
      </span>
    </div>
  );
}

/**
 * Presentational product tile: consistent aspect-square image container
 * with `object-contain` so photos never distort across breakpoints.
 */
export function ProductCard({ product }: { product: Product }) {
  const { title, price, category, image, rating } = product;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white transition-shadow hover:shadow-md focus-within:shadow-md dark:border-zinc-800 dark:bg-zinc-950">
      <div className="relative aspect-square w-full overflow-hidden bg-white p-4 dark:bg-zinc-900">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-contain p-4 transition-transform duration-200 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col gap-2 border-t border-zinc-100 p-4 dark:border-zinc-800">
        <span className="w-fit rounded-full bg-zinc-100 px-2 py-0.5 text-[11px] font-medium tracking-wide text-zinc-700 capitalize dark:bg-zinc-800 dark:text-zinc-300">
          {category}
        </span>

        {/* line-clamp-2 keeps long API titles from breaking the grid rhythm. */}
        <h3
          title={title}
          className="line-clamp-2 text-sm font-medium leading-5 text-zinc-900 dark:text-zinc-50"
        >
          {title}
        </h3>

        <div className="mt-auto flex items-end justify-between gap-2 pt-1">
          <p className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
            {formatUsdPrice(price)}
          </p>
          <StarRating rate={rating.rate} count={rating.count} />
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
