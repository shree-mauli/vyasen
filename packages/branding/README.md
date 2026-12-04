# @vyasen/branding

Framework-independent canonical Vyasen brand assets and tokens for this
monorepo. The package does not depend on React or an application framework.

## Asset locations

- `assets/source/` contains the supplied master artwork and source references.
- `assets/logos/` contains supplied symbol, horizontal, vertical, and tagline
  variants. These source exports use outlined Inter wordmarks pending Manrope
  artwork approval; see `assets/guidelines/typography.md`.
- `assets/platform/` contains platform logos, favicons, and PWA exports.
- `assets/documentation/` contains documentation artwork.
- `assets/social/` and `assets/print/` contain assets for manual external use.
- `assets/guidelines/` contains the supplied guidelines, color values, and
  design tokens.
- `apps/web/public/branding/` and `apps/docs/static/branding/` are generated
  runtime asset directories. They are populated by the synchronization script
  and are intentionally not tracked as duplicate copies.
- The runtime set includes a single 400px light symbol for the existing web
  app Open Graph image, plus the Apple touch icon. No social profile, campaign,
  print, or PWA manifest assets are copied.

The original kit readme and preview are preserved in `assets/`.

## Synchronization and consumption

Run `pnpm branding:sync` from the repository root to synchronize assets for
both apps. The web `dev`/`build` scripts and docs `dev`/`start`/`build` scripts
also synchronize their own runtime assets before starting/building, including
when run directly or through Turborepo.

Use the React `BrandLogo` component from `apps/web` for native application UI.
It reads the app's existing theme preference and references local SVG files
under `branding/logos/`; it does not bundle the entire kit.

Use `@vyasen/branding/tokens.css` for brand-specific CSS custom properties and
`@vyasen/branding/colors` for the supplied color values. Brand gradient tokens
are separate from semantic application colors.

## Theme and browser assets

The web app uses light/dark SVG logo variants and theme-aware SVG favicons,
with PNG sizes and ICO fallback. Docusaurus uses its native navbar logo
configuration and theme-aware favicon links, with paths prefixed by its
configured base URL. The Apple touch icon is included as browser metadata.
Manifest icons are retained in the canonical package, but are not synchronized
because neither app currently has a web app manifest or PWA support.

Generated files only include assets selected by
`scripts/sync-assets.mjs`. The script is deterministic, can be run repeatedly,
and does not remove other public files.

## External and future use

GitHub organization/repository assets are in `assets/social/github/`. LinkedIn
company and personal assets are in `assets/social/linkedin/`. Website preview
exports are in `assets/social/website/`. These remain available for manual
platform uploads and are not copied into runtime app directories.

Print exports are in `assets/print/`. Do not assume the software license
defines trademark or brand-asset permissions.

## Updating the kit

Replace or add approved source files under `assets/`, update the synchronization
manifest in `scripts/sync-assets.mjs` if runtime assets change, then run
`pnpm branding:sync` and the relevant app builds. Keep social and print
artwork out of runtime synchronization.

## Known limitations

- The supplied guidelines describe the logo as a reconstruction rather than a
  pixel-exact trace.
- The vector artwork uses additional gradient/shading colors within the folded
  ribbon and ring, beyond the named core palette. It is retained unchanged
  pending any updated design approval.
- The wordmark is outlined Inter, not Manrope. No approved Manrope artwork or
  local Manrope font was supplied, so the existing geometry is preserved.
- Supplied social dimensions are recommendations and have not been
  independently verified.
- The kit says brand usage permissions are not defined; repository inclusion
  is based on maintainer approval for this task, not the software license.
