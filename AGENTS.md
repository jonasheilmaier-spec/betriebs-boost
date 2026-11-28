# Architecture rules
- Keep site colors in global semantic CSS tokens and scope dark section overrides with `site-dark`; this preserves consistent control theming across light and dark bands.
- Keep each homepage content band in a focused site component and compose their order in the page; this allows sections to move without coupling their logic.
- Keep contact form validation in a shared schema module; this makes required and optional fields independently testable.