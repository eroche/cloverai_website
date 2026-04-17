# TODO

## Current Priority

- Decide the v1 contact-form path, then prepare deployment.

## Slice 1

- Create static site scaffold
- Create shared header and footer shell
- Create base CSS tokens and layout system
- Implement homepage from `docs/build_inputs/CloverAI_Homepage_Copy_Deck.md`
- Add placeholder `Technology` page
- Add placeholder `Contact` page
- Verify local navigation and responsive layout

Status:

- Implemented in code
- Manual browser review completed
- Playwright screenshot review completed for Home, Technology, and Contact
- Responsive pass completed across mobile and tablet

## Local Workflow

- Add local serve/build workflow
- Add `make start` / `make stop`
- Verify clean static build output

Status:

- Implemented in code
- `make build` verified
- `make start` verified on the host machine

## Later

- Decide whether to keep the contact form local-only for v1 or wire it up next
- Prepare for Cloudflare Pages deployment

Status update:

- Homepage CTA now includes the embedded form variant
- Technology page expanded into fuller v1 content
- Contact page expanded beyond shell state
- Cross-page desktop polish pass completed
- Responsive/mobile pass completed
