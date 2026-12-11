# Clover.AI Website Build Plan

Last updated: 2026-04-03

## Objective

Build the first refreshed Clover.AI website as a mostly static site, locally first, using the documents in `docs/build_inputs/` as the source of truth.

Initial hosting target after local completion:

- Cloudflare Pages

## Source Of Truth

Primary build inputs:

- `docs/build_inputs/CloverAI_Website_Builder_Memo.md`
- `docs/build_inputs/CloverAI_Homepage_Copy_Deck.md`
- `docs/build_inputs/CloverAI_Contact_Page_Copy_Deck.md`

Reference only:

- `reference/legacy_site_snapshot/`

Important rule:

- Use the legacy site only as a visual asset and structure reference where useful.
- Do not reuse the legacy messaging hierarchy, broad service taxonomy, placeholder contact details, or generic marketing/footer patterns.

## Agreed Direction

The v1 site should communicate:

- Clover.AI is an NLP infrastructure company.
- Clover works with LLMs but is not an LLM wrapper.
- CLOVER is the core programming language and runtime layer.
- The first commercial wedge is deterministic anonymization / redaction.
- The broader platform extends into extraction, tokenization, routing, and structured language processing.

## Constraints

- Mostly static site.
- Local-first build process.
- No production deployment work yet.
- No backend required in the first implementation slices.
- Keep claims disciplined.
- Use a minimal Node-based local development/build workflow rather than a framework app.

Approved hard quantitative claim:

- `500,000 words per second on a single CPU`

Claims to avoid for v1 unless explicitly approved later:

- language counts such as `30+` or `40+`
- patent counts
- compliance certifications
- customer logos
- unsupported benchmark comparisons

## Proposed Site Map

Required v1 pages:

1. `Home`
2. `Technology`
3. `Contact`

## Proposed Local Site Structure

Planned static structure:

- `index.html`
- `technology/index.html`
- `contact/index.html`
- `assets/css/site.css`
- `assets/js/site.js`
- `assets/img/`

Current local tooling:

- `package.json`
- `Makefile`
- `scripts/serve.mjs`
- `scripts/build.mjs`
- `dist/` as build output

This may be adjusted slightly if a cleaner static structure emerges during implementation, but the site should remain simple and Cloudflare-friendly.

## Slice Plan

### Slice 1

Local static scaffold plus homepage.

Deliverables:

- static file structure
- shared header/footer shell
- base visual system
- homepage implemented from the copy deck
- placeholder `Technology` and `Contact` pages with working navigation

Not included:

- backend
- live form submission
- deployment

### Slice 2

Technology page implementation.

Deliverables:

- technology page sections aligned with the builder memo
- deeper explanation of CLOVER without turning the page into a research document

### Slice 3

Contact page implementation.

Deliverables:

- dedicated contact page
- static form shell
- success/error copy states represented in UI, but not wired to a backend

### Slice 4

Polish and responsive pass.

Deliverables:

- responsive refinement
- asset cleanup
- typography/layout tuning
- navigation and footer consistency

### Slice 5

Deployment prep.

Deliverables:

- Cloudflare Pages-ready repo structure
- final output directory decision
- metadata and final static checks

## Current Status

Current phase:

- Slice 1 implemented locally
- Static scaffold created
- Homepage implemented
- Technology and Contact pages expanded beyond shell state
- Cross-page polish pass completed
- Manual visual review completed against the local running site
- Playwright screenshot-based QA completed for Home, Technology, and Contact
- Responsive pass completed across mobile and tablet breakpoints
- Basic file and link verification completed
- Static production build verified
- Local workflow simplified to a small Node-based serve/build setup

Next action:

- Decide whether the contact form stays local-only for now or gets wired in the next slice
- Prepare the repo for Cloudflare Pages once the remaining responsive issues are resolved
- Then do final deployment preparation and launch checks

## Acceptance Criteria For Slice 1

After Slice 1, a local visitor should be able to infer:

- Clover is an NLP infrastructure company
- Clover is not a chatbot company or generic AI consultancy
- anonymization is the first commercial wedge
- CLOVER is a core technology layer
- the site has clear paths to `Technology` and `Contact`

Current Slice 1 outcome:

- achieved in code
- manually reviewed on the running local site
- supported by Playwright screenshot checks across the three primary pages

## Restart Instructions

If a future session needs to resume work:

1. Read this file first.
2. Read `docs/DECISIONS.md`.
3. Read the latest entry in `docs/WORK_LOG.md`.
4. Check `TODO.md`.
5. Then inspect the current site files and continue from the listed next action.
