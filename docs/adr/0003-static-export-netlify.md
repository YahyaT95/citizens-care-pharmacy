# Static Export Hosted on Netlify

The site uses `output: 'export'` in `next.config.ts`, producing a static `out/` directory deployed to Netlify. Netlify was chosen over Vercel/Cloudflare Pages because the user selected it; all three are functionally equivalent for static sites.

Static export means: no Next.js API routes, no server actions, no ISR. The contact form uses Netlify Forms (PHI-free general inquiries only — see ADR-0004). All other site content is pre-rendered at build time.

## Consequences

Any feature requiring server-side execution (real-time inventory, authenticated patient accounts, prescription status) cannot be added without migrating to a server-capable hosting strategy. This is intentional — the site's scope is informational, not transactional.
