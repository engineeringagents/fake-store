import type { Metadata } from "next";
import { Suspense } from "react";

import ProductGridSkeleton from "@/components/ProductGridSkeleton";
import ProductListing from "@/components/ProductListing";

export const metadata: Metadata = {
  title: "Products | Fake Store",
  description:
    "Browse the Fake Store catalogue — filter by category, search by name or description, and sort by price or rating.",
};

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
          Products
        </h1>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          Filter by category, search the catalogue, and sort by price or rating.
        </p>
      </header>

      {/* `ProductListing` reads `useSearchParams`, so it needs a Suspense
          boundary for the page to prerender cleanly. */}
      <Suspense fallback={<ProductGridSkeleton />}>
        <ProductListing />
      </Suspense>
    </main>
  );
}
