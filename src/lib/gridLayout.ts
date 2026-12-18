/**
 * Pure layout helper that interleaves configured full-width slots
 * (e.g. a promo banner) between rows of products.
 *
 * No React imports — kept framework-agnostic and easy to reason about.
 */

import type { GridItem, GridSlot } from "@/types/grid";
import type { Product } from "@/types/product";

/** Rounds a 1-based `afterRow` config value into a safe integer (or 0 if invalid). */
function normalizeAfterRow(afterRow: number): number {
  if (!Number.isFinite(afterRow)) return 0;
  return Math.trunc(afterRow);
}

/**
 * Builds the ordered list of grid items.
 *
 * Slot placement follows the 1-based `afterRow` configuration:
 * a slot is placed at output index `afterRow * columns - 1`, and only when
 * there are enough products to fill that row (`products.length >= afterRow * columns`).
 * Slots that would land past the available rows are dropped, so a short
 * product list never produces a dangling banner.
 *
 * @param products Products to render, in their intended order.
 * @param slots    Slot configurations from `src/config/plpSlots`.
 * @param columns  Active number of grid columns (must be >= 1).
 */
export function buildGridItems(
  products: readonly Product[],
  slots: readonly GridSlot[],
  columns: number,
): GridItem[] {
  if (!Number.isFinite(columns) || columns < 1) {
    return products.map((product) => ({
      kind: "product",
      key: `product-${product.id}`,
      product,
    }));
  }

  const effectiveColumns = Math.trunc(columns);

  // Group surviving slots by their resolved output index, preserving config order.
  const slotsByIndex = new Map<number, GridSlot[]>();
  for (const slot of slots) {
    const afterRow = normalizeAfterRow(slot.afterRow);
    if (afterRow < 1) continue;

    // Only inject when the product list actually fills the named row.
    if (products.length < afterRow * effectiveColumns) continue;

    const index = afterRow * effectiveColumns - 1;
    const bucket = slotsByIndex.get(index);
    if (bucket) {
      bucket.push(slot);
    } else {
      slotsByIndex.set(index, [slot]);
    }
  }

  const items: GridItem[] = [];

  for (let i = 0; i < products.length; i += 1) {
    const injected = slotsByIndex.get(i);
    if (injected) {
      for (const slot of injected) {
        items.push({ kind: "slot", key: `slot-${slot.id}`, slot });
      }
    }

    const product = products[i];
    items.push({ kind: "product", key: `product-${product.id}`, product });
  }

  return items;
}
