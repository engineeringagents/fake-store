Following AGENTS.md, ensure src/lib exists and create:
1. src/lib/api.ts with typed fetchCategories and fetchProducts using a generic get<T>(path: string, signal?: AbortSignal) helper (no React imports, throw descriptive errors when !res.ok).
2. src/lib/filters.ts with pure search (case-insensitive title/description match) and sort (featured, price-asc, price-desc, rating-desc) helpers.
3. src/lib/gridLayout.ts with a pure buildGridItems(products, slots, columns) function that interleaves configured full-width slots at afterRow * columns - 1 only when enough products exist to fill that row.
Run npx tsc --noEmit to verify.