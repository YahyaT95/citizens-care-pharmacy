# Use Next.js App Router with Static Export

We chose Next.js 15 with the App Router (`src/app/`) and `output: 'export'` over Pages Router or alternative frameworks (Astro, Vite SPA). The App Router's nested layout system maps cleanly to the "shared chrome around swappable page content" pattern the replicable template needs — `layout.tsx` injects brand tokens and SEO meta once; individual pages slot in below it. Static export makes the entire site a folder of HTML/CSS/JS deployable to any CDN (Netlify, Cloudflare Pages, GitHub Pages) with no server required.

## Considered Options

- **Pages Router**: Would work, but `_app.tsx`/`_document.tsx` is less legible for developers learning the template. App Router's explicit layout hierarchy is easier to reason about when replicating the pattern for a new client.
- **Astro**: Excellent for static sites, but its island model adds complexity for a use case with no client-side interactivity beyond a contact form.
- **Vite SPA**: Loses SSG, hurts SEO for a local business site where Google discoverability matters.

## Consequences

Switching from static export to SSR/ISR later requires changing the hosting strategy and removing the `output: 'export'` constraint. This is a meaningful cost — any route that adds server-side logic (API routes, server actions) must be deferred until that migration is done.
