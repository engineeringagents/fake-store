Following AGENTS.md, ensure src/components and src/config exist and create:
1. src/components/PromoBanner.tsx and src/config/plpSlots.tsx exporting PLP_GRID_SLOTS (configured with a promotional banner at afterRow: 2) and SLOT_COMPONENT_REGISTRY mapping slot types to components.
2. src/components/ProductCard.tsx using next/image with object-contain inside an aspect-square container, line-clamp-2 title, formatted USD price, category badge, and star rating display.
3. src/components/ProductGridSkeleton.tsx (matching the responsive 1/2/4-column grid layout) and src/components/StatusState.tsx (handling both empty search/filter results and error states with an accessible retry button).
Run npx tsc --noEmit to verify.