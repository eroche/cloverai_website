# Clover.AI Website Work Log

## 2026-04-03

### Session start state

- Reviewed all Markdown files in `clover_mgt`.
- Reviewed all Markdown files in `cloverai_website`.
- Inspected the non-`.git` scaffold of `cloverai_website`.
- Confirmed that the build-input files in `cloverai_website/docs/build_inputs/` are byte-identical to the corresponding strategy files in `clover_mgt/strategy/`.

### Findings

- `cloverai_website` is not yet an actual app or static-site scaffold.
- The repo currently contains:
  - website build-input documents
  - a legacy Webflow snapshot
  - screenshots and assets
- The legacy snapshot contains duplicated first-party HTML under both `first_party/` and `pages/`.
- The old site messaging is broader and more placeholder-like than the current strategy.
- The current build inputs define a much sharper v1 direction centered on:
  - NLP infrastructure
  - LLMs for training, CLOVER for runtime
  - anonymization as the first wedge
  - small site with Home, Technology, Contact

### Hosting decision

- Initial deployment target selected: Cloudflare Pages

### Session action

- Created persistent tracking files:
  - `docs/BUILD_PLAN.md`
  - `docs/DECISIONS.md`
  - `docs/WORK_LOG.md`
  - `TODO.md`

### Current status

- Planning and context collection complete
- No implementation files created yet for the actual website

### Next step

- Start Slice 1:
  - create static scaffold
  - create shared visual system
  - implement homepage
  - add placeholder Technology and Contact pages

## 2026-04-03 - Slice 1 implementation

### Work completed

- Created a local static site scaffold:
  - `index.html`
  - `technology/index.html`
  - `contact/index.html`
  - `assets/css/site.css`
  - `assets/js/site.js`
- Copied selected reusable legacy assets into local site assets:
  - Clover wordmark SVG
  - CTA arrow SVG
  - Metropolis and Selawik font files
- Implemented the homepage with the current messaging spine:
  - platform-first hero
  - why-now section
  - anonymization wedge
  - platform capabilities
  - differentiation cards
  - CLOVER technology preview
  - restrained credibility block
  - final CTA block
- Implemented a first-cut Technology page shell aligned with the builder memo.
- Implemented a first-cut Contact page with copy-aligned form shell.
- Added small local-only JS for:
  - mobile navigation toggle
  - placeholder form messaging

### Verification completed

- Verified site file structure exists.
- Verified internal `href` and `src` paths across the three HTML entry points.
- Verified git status reflects the expected new files only.

### Verification limitation

- Attempted to run a local HTTP server for a browser smoke test.
- Sandbox blocked local port binding with `PermissionError: [Errno 1] Operation not permitted`.
- No escalation requested because the slice can still proceed without it.

### Current status

- Slice 1 is implemented in code.
- Manual visual review in a browser is still recommended outside the sandbox.

### Next step

- Start Slice 2:
  - deepen the Technology page
  - tighten homepage polish where needed after visual review
  - decide how much of the contact experience stays on-page versus moving fully to the Contact page

## 2026-04-03 - Local workflow slice

### Work completed

- Added `package.json` scripts for:
  - `serve`
  - `build`
  - `preview`
- Added `Makefile` with:
  - `make install`
  - `make start`
  - `make stop`
  - `make status`
  - `make build`
  - `make preview`
- Added `scripts/serve.mjs` to serve either the source tree or `dist/`.
- Added `scripts/build.mjs` to copy the static site into `dist/`.
- Updated `.gitignore` for:
  - `node_modules/`
  - `dist/`
  - PID/log files
- Updated `README.md` with the new local run workflow.

### Verification completed

- `npm install` completed successfully.
- `make build` completed successfully.
- Verified that `dist/` contains:
  - homepage output
  - technology page output
  - contact page output
  - copied CSS/JS/assets

### Verification limitation

- `make start` was not executed successfully in the sandbox because local-port tests are blocked by sandbox policy.
- The workflow is structurally ready, but local browser validation should be done on the host machine.

### Current status

- The site now has a repeatable local workflow and a clean build output.
- The repo is ready for host-side use with `make start` and `make stop`.

### Next step

- Visual review the Vite-served site locally on the host machine.
- Then continue with Slice 2 content and polish work.

## 2026-04-03 - Section and secondary-page pass

### Work completed

- Refined the homepage below the fold:
  - kept the existing messaging hierarchy
  - replaced the temporary status box in the final CTA area
  - embedded a real homepage contact-form variant in the final CTA section
- Expanded the Technology page into a fuller v1 page:
  - what CLOVER is
  - how CLOVER works with LLMs
  - performance positioning
  - deployment roles
  - broader platform direction
  - final CTA
- Expanded the Contact page into a fuller v1 page:
  - stronger support/reason-to-reach-out block
  - better framing around the form
  - side content for privacy note, confirmation tone, and validation tone
- Added CSS support for:
  - three-column card grids
  - feature lists
  - performance panel
  - split content/form layouts
  - richer contact-page support boxes

### Verification completed

- `npm run build` completed successfully with the Node-based static build workflow.
- Confirmed that old placeholder/slice-status wording was removed from the page bodies.

### Current status

- Homepage hero is in a good state.
- Homepage lower sections are stronger and more cohesive.
- Technology and Contact are now proper v1 pages rather than shells.

### Next step

- Review these updated pages visually on the host machine.
- Then continue with responsive refinement and cross-page consistency polish.

## 2026-04-03 - Cross-page polish and visual QA

### Work completed

- Polished the homepage lower sections:
  - tightened shared section spacing
  - strengthened footer contrast and structure
  - improved the proof-card visual rhythm
  - rebalanced the final CTA with supporting guidance content on the left
- Polished the Technology page closing area:
  - expanded the final CTA support box so the page no longer ends with a thin action-only column
- Polished the Contact page:
  - replaced internal implementation-oriented sidebar copy with visitor-facing guidance
  - kept the form shell static while making the surrounding content production-appropriate
- Updated shared CSS to improve consistency across:
  - section spacing
  - cards and proof blocks
  - CTA panels
  - footer readability
  - supporting note treatments

### Verification completed

- `make build` completed successfully after the polish pass.
- Captured fresh Playwright screenshots of:
  - homepage
  - technology page
  - contact page
- Confirmed visually that the three pages are coherent and ready for the next responsive-focused pass.

### Current status

- The desktop presentation is in a solid v1 state across Home, Technology, and Contact.
- The site now reads like one coherent product website rather than a homepage plus two secondary shells.
- Remaining work is mainly responsive cleanup and eventual deployment/form decisions.

### Next step

- Run a tighter mobile/responsive pass.
- Decide whether to keep the contact form static for v1 or wire it up in the next slice.

## 2026-04-03 - Responsive pass

### Work completed

- Refined responsive behavior across the shared layout:
  - cleaner mobile navigation structure
  - tighter section and panel spacing on tablet and mobile
  - smaller and better-balanced hero and page-hero typography on narrow screens
  - tighter CTA, form, and footer spacing on mobile
- Reworked the mobile navigation markup so the menu and CTA open as one dropdown panel instead of relying on fixed vertical offsets.
- Updated client-side nav behavior so the mobile menu closes on:
  - toggle close
  - link click
  - outside click
  - resize back to desktop width

### Verification completed

- `make build` completed successfully after the responsive changes.
- Captured Playwright screenshots for:
  - homepage mobile viewport
  - homepage tablet full page
  - technology mobile full page
  - contact mobile viewport and full page
- Confirmed that the three pages remain coherent on smaller breakpoints and that the first screens are in a solid v1 state.

### Current status

- Desktop and mobile/tablet presentations are both in good v1 shape.
- The site is now ready to move from layout work to product/deployment decisions.

### Next step

- Decide whether v1 ships with a static contact form shell or with live submission handling.
- Then prepare the repo for Cloudflare Pages deployment.
