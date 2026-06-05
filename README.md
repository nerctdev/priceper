# PRICEPER 🏷️

**Unit price comparison calculator** — compare package sizes at the grocery store and find the best value per unit.

## The Problem

Shoppers can't easily compare "3 for $5" vs "500g for $2.50" vs "1L for $3" at a glance. PricePer normalizes everything to price per unit (per 100g, per 100ml, per item) so you instantly see the best deal.

## Tech Stack

- **Vite** — dev server + build
- Plain **HTML / CSS / JS** — single page app, no framework
- **Bebas Neue** (Google Fonts) — heavy industrial headings
- **JetBrains Mono** — monospace numbers

## Design

Industrial warehouse aesthetic:
- Yellow/black hazard stripes
- Concrete gray backgrounds
- Heavy steel typography
- Green highlight + "BEST VALUE" badge on the best deal

## How to Run

```bash
npm install
npm run dev
```

Then open the URL shown in the terminal (usually `http://localhost:5173`).

## Build for Production

```bash
npm run build
npm run preview
```

## Mobile Notes

- Mobile-first responsive: base styles target 375px, breakpoints at 768px and 1280px
- All touch targets ≥ 44×44px
- Uses `clamp()` for fluid typography and spacing
- No fixed pixel widths

## Features

- Add/remove product rows (price + quantity + unit selector)
- Auto-calculates price per unit as you type
- Best value highlighted with green background and badge
- Sort by unit price ascending
- Clear all button
- All local — no accounts, no backend
