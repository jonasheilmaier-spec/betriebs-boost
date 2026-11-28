# Architecture rules
- Render calculator results directly from current inputs without viewport-triggered animation; estimates must be available before scrolling.
- Use Lovable's built-in SPA fallback for direct route loads; platform-specific rewrite files do not configure Lovable hosting.
- Keep site colors in global semantic CSS tokens and scope dark section overrides with `site-dark`; this preserves consistent control theming across light and dark bands.
- Keep each homepage content band in a focused site component and compose their order in the page; this allows sections to move without coupling their logic.
- Keep contact form validation in a shared schema module; this makes required and optional fields independently testable.
- Serve all webfonts locally through @fontsource packages and never link third-party font CDNs; this keeps page loads free of external tracker-visible requests.
- Import the contact portrait from a local source image so bundling works on external hosting without platform asset endpoints.