import type { ComponentType } from "react";

import { PromoBanner } from "@/components/PromoBanner";
import type { GridSlot, GridSlotType, PromoBannerProps, PromoBannerSlot } from "@/types/grid";

/**
 * Declarative grid slot configuration for the Product Listing Page.
 *
 * `afterRow` is 1-based and resolved against the active column count by
 * `buildGridItems` (see `src/lib/gridLayout.ts`). Add or remove entries here;
 * no component needs to know about specific row numbers.
 */
export const PLP_GRID_SLOTS: readonly PromoBannerSlot[] = [
  {
    id: "plp-promo-shipping",
    type: "promo-banner",
    afterRow: 1,
    props: {
      eyebrow: "Free shipping",
      title: "Free delivery on orders over $50",
      description:
        "Stock up on everyday essentials — most orders arrive within 3–5 business days.",
      ctaLabel: "Browse best sellers",
      ctaHref: "#product-grid",
    },
  },
] satisfies readonly GridSlot[];

/** Props contract per slot type, so the registry stays type-safe. */
export interface SlotPropsMap {
  "promo-banner": PromoBannerProps;
}

/**
 * Maps a slot `type` to the component that renders it.
 * `ProductGrid` renders slots exclusively through this registry.
 */
export const SLOT_COMPONENT_REGISTRY: {
  [K in GridSlotType]: ComponentType<SlotPropsMap[K]>;
} = {
  "promo-banner": PromoBanner,
};
