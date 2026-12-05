# Gridtech

A modern e-commerce storefront for certified refurbished electronics and tech, built with React, TypeScript, Vite, and Tailwind CSS.

**Live Deployment:** [https://gridtech-rho.vercel.app/](https://gridtech-rho.vercel.app/)

---

## Overview

Gridtech provides a complete online marketplace experience for browsing, configuring, purchasing, and trading in certified refurbished devices—including smartphones, laptops, tablets, smartwatches, audio, gaming, home appliances, and accessories.

## Key Features

- **Storefront & Merchandising (`HomePage`)**: Multi-slide hero carousel, live deal countdown banner, category shortcuts, customer favorites filter tabs, product carousels, and customer story modals.
- **Catalog Filtering & Search (`CollectionPage`, `SiteHeader`)**: Instant search autocomplete popover, department mega-menu drawer, price range controls, brand/condition/battery filters, and sorting.
- **Product Configurator (`ProductDetailPage`)**: Interactive selection of storage capacity, color finish, cosmetic condition grade (`Good`, `Very Good`, `Like New`), battery health option (`Standard Battery`, `New Battery`), optional 24-month protection plan, trade-in credit estimator, specifications accordion, and customer reviews.
- **3-Step Checkout Funnel (`AccessoriesPage`, `CartPage`, `CheckoutPage`)**: Stepper navigation across accessory add-ons, cart management with protection plan toggles, and express/form checkout flow with order confirmation.
- **Device BuyBack Calculator (`BuybackPage`)**: Interactive trade-in valuation estimator based on device model, storage, condition, and carrier lock status.
- **Support & Corporate Pages (`InfoPages`)**: Help Center with FAQ accordion and contact form, Business fleet inquiry page, and About page.
- **Responsive Design & Accessibility**: Mobile-first layout, keyboard-accessible native `<dialog>` modals and navigation drawer, custom Gridtech geometric branding, and SVG favicon.

## Tech Stack

| Category | Technology |
| --- | --- |
| Framework | React 18 |
| Language | TypeScript |
| Build Tool | Vite |
| Styling | Tailwind CSS, PostCSS, Autoprefixer |
| Icons | Lucide React |
| Linting & Type Checking | ESLint, TypeScript (`tsc --noEmit`) |

## Project Structure

```text
├── public/
│   └── favicon.svg              # Gridtech brand SVG favicon
├── src/
│   ├── components/              # Reusable UI components (Header, Footer, Drawer, Modals, Logo)
│   ├── data/                    # Catalog, categories, reviews, and dummy contact data
│   ├── pages/                   # Route views (Home, Collection, ProductDetail, Cart, Checkout, Buyback, Info)
│   ├── types/                   # Shared TypeScript interfaces and route types
│   ├── App.tsx                  # Root application state and routing
│   ├── index.css                # Global styles, animations, and utility classes
│   └── main.tsx                 # Application entry point
├── index.html                   # HTML shell and metadata
├── package.json                 # Dependencies and npm/pnpm scripts
├── tailwind.config.js           # Tailwind theme tokens and color palette
└── vite.config.ts               # Vite configuration with @/ path alias
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- `pnpm` (or `npm`)

### Installation

```bash
pnpm install
```

### Development

Start the local development server:

```bash
pnpm dev
```

### Verification & Production Build

Run TypeScript type checking, ESLint, and Vite production build:

```bash
pnpm run typecheck
pnpm run lint
pnpm run build
```

Preview the production build locally:

```bash
pnpm run preview
```

## Demonstration Data Notice

All contact details (phone numbers, support emails, office addresses, social media handles, and tax identifiers) and checkout/account flows in this repository use placeholder/dummy data defined in `src/data/contactInfo.ts` for demonstration purposes.

## Repository

- **GitHub:** [https://github.com/rajib-hossen-360/gridtech](https://github.com/rajib-hossen-360/gridtech)
- **Live URL:** [https://gridtech-rho.vercel.app/](https://gridtech-rho.vercel.app/)
