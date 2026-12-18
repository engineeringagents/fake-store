Following AGENTS.md, create src/components/ProductGrid.tsx that:
- Reveals products in batches of 8 (visibleCount) using an IntersectionObserver sentinel div below the grid, resetting visibleCount back to 8 whenever the filtered product list changes.
- Only renders the IntersectionObserver sentinel when visibleCount < products.length so it stops observing once all items are displayed.
- Passes visibleProducts (products.slice(0, visibleCount)), slots, and columns into buildGridItems and renders the result inside a grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 layout, spanning injected slots across col-span-full via SLOT_COMPONENT_REGISTRY.
Keep ProductGrid.tsx completely free of hardcoded row numbers or banner types. Run npx tsc --noEmit to verify.