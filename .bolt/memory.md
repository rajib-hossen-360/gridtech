# Project memory

## Product intent & audience

- E-commerce site clone of reebelo.com: refurbished-electronics marketplace (Reebelo-style), built as a full homepage clone in React (Vite).
- Audience: deal-seeking shoppers buying refurbished devices; homepage is shopping-centric and dense.

## Brand personality & voice

- Clean, trustworthy marketplace feel; promo-driven ("Cyber Week" deals) with value/quality messaging (quality promise, customer stories).

## Visual design & UX direction

- White background layout with a cyan accent banner; dense, grid-based product sections.
- Key homepage patterns: sticky/responsive header with search, category navigation, wishlist icon, basket/cart counter; hero promo banner; deal sections and product grids with real product imagery; customer stories; newsletter signup; large footer.
- Responsive across mobile and desktop.

## Decisions, constraints & rationale

- Stack: Vite + React with JSX, Tailwind classes, lucide-react icons only (per `.bolt/prompt`); no extra UI/icon packages added.
- Uses `@/` path alias for module imports.
- Only unused-icon lint issues arose; removed them. Build and lint pass clean.

## Open questions & assumptions

- Assumed a visual/structural clone (not copying Reebelo's actual code/assets); product images are external real imagery, placeholders for brand naming may still exist.
- Single homepage built so far; product detail, cart, and checkout pages are not yet cloned.