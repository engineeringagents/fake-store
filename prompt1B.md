Plan approved. Execute Milestone 1 following AGENTS.md:
1. Ensure src/types exists, then create src/types/product.ts matching Fake Store API's /products payload (id, title, price, category, description, image, and rating: { rate: number; count: number }) and /products/categories payload (string[]).
2. Create src/types/grid.ts defining our rich component type 'promo-banner', 1-based afterRow slot configuration, and discriminated union types for interleaved grid items.
3. Configure fakestoreapi.com under images.remotePatterns in next.config.ts.
Run npx tsc --noEmit to verify.