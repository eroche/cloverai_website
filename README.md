# cloverai_website

## Purpose

This repository contains the refreshed Clover.AI website build.

The site is intentionally being kept mostly static. Local development and build
use small Node scripts rather than a framework app or bundler-heavy setup.

## Source Of Truth

Primary website build inputs live under:

- `docs/build_inputs/CloverAI_Website_Builder_Memo.md`
- `docs/build_inputs/CloverAI_Homepage_Copy_Deck.md`
- `docs/build_inputs/CloverAI_Contact_Page_Copy_Deck.md`

The legacy site snapshot under `reference/legacy_site_snapshot/` is reference
material only.

## Local Workflow

From `cloverai_website`:

- First-time setup:
  - `npm install`
- Start the local static development server:
  - `make start`
- Stop the local development server:
  - `make stop`
- Check server status:
  - `make status`
- Build the static production output:
  - `make build`
- Preview the built site locally:
  - `make preview`

Default local addresses:

- dev server: `http://127.0.0.1:4173`
- preview server: `http://127.0.0.1:4174`

## Structure

Current site entry points:

- `index.html`
- `homepage-draft.html` — homepage draft with the published Clover.AI design and the Package Delivery video
- `technology/index.html`
- `contact/index.html`

Shared assets:

- `assets/css/site.css`
- `assets/js/site.js`
- `assets/img/`
- `assets/fonts/`

Local workflow scripts:

- `scripts/serve.mjs`
- `scripts/build.mjs`

Vite build output:

- `dist/`

## Tracking

Project tracking files:

- `docs/BUILD_PLAN.md`
- `docs/DECISIONS.md`
- `docs/WORK_LOG.md`
- `TODO.md`

If a session needs to resume, read those files first.
