# Clover.AI Website Decisions

Last updated: 2026-04-03

## Active Decisions

### 1. Hosting target

Decision:

- Use Cloudflare Pages as the initial hosting target.

Reason:

- Good fit for a mostly static site
- inexpensive starting point
- HTTPS support out of the box
- easy path to later contact-form handling if needed

### 2. Build approach

Decision:

- Build the site locally first as a mostly static site.

Reason:

- keeps implementation simple
- matches the current repo shape
- avoids premature framework and hosting coupling

### 3. Source of truth for content and structure

Decision:

- Use `docs/build_inputs/` as the authority for strategy, copy, and page structure.

Reason:

- those files are the explicit website build inputs
- they supersede the legacy live-site positioning

### 4. Legacy-site usage policy

Decision:

- Treat `reference/legacy_site_snapshot/` as a reference library only.

Reason:

- usable for logo, colors, icons, and selective motifs
- not acceptable as the content or architecture source for the rebuild

### 5. Site scope for v1

Decision:

- Keep v1 small: `Home`, `Technology`, and `Contact`.

Reason:

- directly aligned with the build memo
- avoids broad brochure-site drift

### 6. Framework posture

Decision:

- Start without introducing a framework unless implementation pressure justifies it.

Reason:

- current site is mostly static
- easier deployment to Cloudflare Pages
- lower complexity for the first release

### 7. Local tooling posture

Decision:

- Use a small Node-based local serve/build workflow around the static site.

Reason:

- enables `make start` / `make stop`
- gives a clean `dist/` output for Cloudflare Pages
- avoids Rollup/Vite native dependency fragility for a mostly static site

### 8. Claims policy

Decision:

- Use only one approved hard quantitative claim in v1:
  - `500,000 words per second on a single CPU`

Reason:

- explicitly allowed by the build memo
- avoids unsupported or inconsistent external claims

### 9. Messaging hierarchy

Decision:

- Lead with platform statement first, then anonymization wedge, then broader platform capabilities.

Reason:

- this is the agreed strategic ordering in the build memo and homepage copy deck

### 10. Founder positioning

Decision:

- Use founder credibility in a restrained way.

Reason:

- strong proof point
- should not make the site read like a founder résumé or consulting page

## Revisit Triggers

Revisit these decisions only if one of the following happens:

- the site stops being mostly static
- form handling requirements force a different architecture
- deployment constraints on Cloudflare materially change
- the content strategy changes from the build-input documents
