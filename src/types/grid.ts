/**
 * Types for the configuration-driven product grid that interleaves
 * rich components (currently a single `promo-banner` type) between rows
 * of products.
 */

import type { Product } from "./product";

/** Props consumed by the promo banner component. */
export interface PromoBannerProps {
  eyebrow?: string;
  title: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

/** Every rich component type that can be injected into the grid. */
export type GridSlotType = "promo-banner";

/** Fields shared by every injectable grid slot. */
export interface GridSlotBase {
  /** Stable identifier, also used as the React list key. */
  id: string;
  /**
   * 1-based row index after which this slot is rendered.
   * `afterRow: 1` places the slot after the first full row of products,
   * `afterRow: 2` after the second full row, and so on.
   */
  afterRow: number;
}

/** A full-width promotional banner slot. */
export interface PromoBannerSlot extends GridSlotBase {
  type: "promo-banner";
  props: PromoBannerProps;
}

/** Discriminated union of all supported grid slots. */
export type GridSlot = PromoBannerSlot;

/** Extracts the slot variant for a given `GridSlotType`. */
export type GridSlotOf<T extends GridSlotType> = Extract<GridSlot, { type: T }>;

/** A single product cell in the interleaved grid. */
export interface ProductGridItem {
  kind: "product";
  key: string;
  product: Product;
}

/** A rich component cell injected between product rows. */
export interface SlotGridItem {
  kind: "slot";
  key: string;
  slot: GridSlot;
}

/** Discriminated union of everything the grid renders. */
export type GridItem = ProductGridItem | SlotGridItem;
