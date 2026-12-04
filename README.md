# Vyasen

<picture>
  <source
    media="(prefers-color-scheme: dark)"
    srcset="./packages/branding/assets/social/github/readme-dark.svg"
  />
  <img
    src="./packages/branding/assets/social/github/readme-light.svg"
    alt="Vyasen — One Platform. Connected Education."
    width="100%"
  />
</picture>

The Vyasen monorepo uses pnpm workspaces and Turborepo. The web app uses
React 19, TanStack Router and Query; the API uses Fastify 5 and Kysely with
PostgreSQL.

## Requirements

- Node.js 24.7 or newer (includes native asynchronous Argon2id)
- pnpm 12

## Getting started

```sh
pnpm install
pnpm dev
```

The Vite app runs at `http://localhost:3000`. To validate the workspace:

```sh
pnpm typecheck
pnpm build
```

Copy `.env.example` to `.env`, set the three authentication secrets to separate
random values, and configure PostgreSQL before starting the API. Configure SMTP
to send email codes; configure Google OAuth client credentials to enable Google
OAuth and One Tap. See [the API authentication guide](./apps/api/README.md) for
setup, schema, flow, and deployment details.

## Workspace layout

```text
apps/
  api/              Fastify API and email/Google authentication
  web/              React, Vite, TanStack Router and Query
  docs/             Static Docusaurus project hub and documentation
packages/
  branding/         Canonical brand assets, design tokens, and sync tooling
  config/           Reserved for shared configuration
  contracts/        Shared Zod contracts and TypeScript types
  database/         Kysely client and versioned PostgreSQL migrations
```

Canonical brand assets and usage notes live in
[`packages/branding`](./packages/branding/README.md). Run
`pnpm branding:sync` to regenerate the app and documentation runtime asset
copies; both applications also synchronize their assets before `dev` and
`build`.

The deployment name defaults to **Vyasen**. Set `VITE_APP_NAME` for the web
application and `APP_NAME` for the API to customize customer-facing branding;
the web value is embedded at build time. Auth cookie names are derived from
`APP_NAME` (for example, `vyasen_session` and `vyasen_google_oauth`).

The router uses a pathless authenticated route group for the dashboard and
settings pages, so their browser paths are `/dashboard` and `/settings`.
Settings include `/settings/appearance` and `/settings/sidebar`. Appearance
and sidebar preferences are validated and saved in the browser's local storage;
they are not yet synchronized between devices or stored per user or workspace.
The sidebar supports left, right, top, and bottom placement, and its preview
navigation changes with the selected demo role.

Authentication does not assign an institution, membership, role, or permission.
Those must be granted by later institution-onboarding and membership workflows;
frontend role previews are not an authorization boundary.

The static public documentation and project hub live in
[`apps/docs`](./apps/docs/README.md); they can be built and deployed separately
from the application API and database.
