---
title: Brand and design
description: The existing Vyasen visual reference and design choices used by the Project Hub.
---

# Brand and design

The Project Hub and native app use the canonical assets in
`packages/branding/assets/`. The web app consumes generated local SVG logos and
theme-aware favicons from `apps/web/public/branding/`; Docusaurus uses its
native light/dark navbar logo configuration and generated favicon assets.

## Project Hub interface

- The documentation site has its own reading-first navigation and page layout;
  it does not duplicate the authenticated workspace sidebar.
- Dark and light modes use Docusaurus browser-side preferences. They do not
  read the native app's local storage, require sign-in, or call the API.
- Responsive docs navigation, keyboard focus visibility, semantic headings,
  reduced-motion support, readable article widths, and local search are part of
  the docs experience.

## Brand guide status

See the centralized brand package README and supplied guidelines for asset
locations, token usage, synchronization, external platform artwork, and known
limitations. The exported wordmark uses outlined Inter rather than the approved
Manrope typography; no approved Manrope artwork or local font was supplied.
