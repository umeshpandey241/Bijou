# Bijou — Angular 21 + SSR + Bootstrap

Luxury jewelry storefront built with Angular 21, Server-Side Rendering (SSR), and Bootstrap 5.

## Tech Stack
- **Angular 21.2.x** — Standalone components, Signals, `@for`/`@if` control flow
- **SSR** — `@angular/ssr` with Express, `provideClientHydration(withEventReplay())`
- **Bootstrap 5** — Carousel, Grid, utilities
- **SCSS** — Per-component scoped styles

## Getting Started

```bash
npm install

# Development server (client only)
npm start

# SSR build + serve
npm run build
node dist/bijou/server/server.mjs
```

## Project Structure

```
src/
└── app/
    ├── core/
    │   ├── components/
    │   │   ├── navbar/          # Fixed transparent → solid navbar
    │   │   └── footer/          # Footer with newsletter
    │   ├── models/              # TypeScript interfaces
    │   │   ├── product.model.ts
    │   │   ├── carousel-slide.model.ts
    │   │   ├── nav-item.model.ts
    │   │   └── collection.model.ts
    │   └── services/
    │       ├── products.ts      # All dynamic data via Observables
    │       └── navigation.ts    # Nav items data
    └── features/
        └── home/
            ├── components/
            │   ├── hero-carousel/      # Bootstrap carousel, SSR-safe
            │   ├── collections-grid/   # 3-column collection cards
            │   └── featured-section/   # Product grid with hover actions
            └── pages/home/             # Route page
```

## Angular 21 Features Used

| Feature | Usage |
|---------|-------|
| `signal()` | `isScrolled`, `cartCount`, `slides`, `products` |
| `@for` / `@if` | All template iteration and conditionals |
| `inject()` | Dependency injection in constructor |
| Standalone | All components, no NgModules |
| SSR + Hydration | `provideClientHydration(withEventReplay())` |
| Lazy routes | `loadComponent()` in app.routes.ts |
