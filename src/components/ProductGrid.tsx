"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import ProductCard from "@/components/ProductCard";
import { SLOT_COMPONENT_REGISTRY } from "@/config/plpSlots";
import { buildGridItems } from "@/lib/gridLayout";
import type { GridSlot } from "@/types/grid";
import type { Product } from "@/types/product";

/** How many products are revealed per batch (and on first paint). */
export const PRODUCT_BATCH_SIZE = 8;

export interface ProductGridProps {
  /** Already filtered/sorted products, in display order. */
  products: readonly Product[];
  /** Slot configuration (e.g. `PLP_GRID_SLOTS`). */
  slots: readonly GridSlot[];
  /** Active column count from `useBreakpointColumns`. */
  columns: number;
}

/**
 * Renders products in batches of {@link PRODUCT_BATCH_SIZE}.
 *
 * Layout, ordering and slot injection are delegated to `buildGridItems` +
 * `SLOT_COMPONENT_REGISTRY`: this component knows nothing about specific row
 * numbers or rich-component types.
 */
export function ProductGrid({ products, slots, columns }: ProductGridProps) {
  // Identity of the current list; changes when the filter/search/sort result
  // changes, which resets batching back to the first page.
  const listKey = useMemo(() => products.map((product) => product.id).join("|"), [products]);

  // Batching state is tagged with the list it belongs to, so a changed list
  // implicitly falls back to the first batch without a state-resetting effect.
  const [batch, setBatch] = useState<{ key: string; count: number }>({
    key: listKey,
    count: PRODUCT_BATCH_SIZE,
  });

  const visibleCount = batch.key === listKey ? batch.count : PRODUCT_BATCH_SIZE;
  const hasMore = visibleCount < products.length;

  const sentinelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = sentinelRef.current;
    if (!node || !hasMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting) return;

        setBatch((previous) => {
          const base = previous.key === listKey ? previous.count : PRODUCT_BATCH_SIZE;
          const next = Math.min(base + PRODUCT_BATCH_SIZE, products.length);
          if (previous.key === listKey && next === previous.count) return previous;
          return { key: listKey, count: next };
        });
      },
      { rootMargin: "200px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasMore, listKey, products.length]);

  const items = useMemo(() => {
    const visibleProducts = products.slice(0, visibleCount);
    return buildGridItems(visibleProducts, slots, columns);
  }, [products, visibleCount, slots, columns]);

  return (
    <div className="w-full">
      <div
        id="product-grid"
        className="grid scroll-mt-6 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {items.map((item) => {
          if (item.kind === "product") {
            return <ProductCard key={item.key} product={item.product} />;
          }

          const { slot } = item;
          const SlotComponent = SLOT_COMPONENT_REGISTRY[slot.type];

          return (
            <div key={item.key} className="col-span-full">
              <SlotComponent {...slot.props} />
            </div>
          );
        })}
      </div>

      {/* Only rendered while more batches remain, so observation stops naturally. */}
      {hasMore ? (
        <div ref={sentinelRef} aria-hidden="true" className="h-px w-full" />
      ) : null}
    </div>
  );
}

export default ProductGrid;
