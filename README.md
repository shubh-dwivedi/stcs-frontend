# Sai Tech Connector Source — React app

## Setup
1. Install Node.js (18+ recommended).
2. Extract this folder.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL printed by Vite.

## Production build
Run `npm run build`; output is generated in `dist/`.

## API
The contact form posts JSON to `POST /api/contact` with:
`name`, `company`, `mobile`, `email`, `product`, `message`.

Configure your backend or a Vite proxy for `/api`. The current catch block intentionally preserves the original HTML demo's graceful-success fallback; change it to show an error if your production flow must confirm server delivery.

## Structure
- `src/components/layout`: Navbar and Footer
- `src/components/sections`: Hero, Stats, Products, Why Us, Contact
- `src/components/products`: reusable ProductCard and SVG product illustration
- `src/components/common`: Toast
- `src/data`: editable product and site content
- `src/styles`: global design tokens and component styles
