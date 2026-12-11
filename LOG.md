# Clover.AI website log

## Current state

- **Homepage draft.** The page uses the original Clover.AI design and menu, the title “CLOVER, the programming language for natural language,” and the temporary Package Delivery video. Home and the logo return to the draft. The other menu items link to the public Clover.AI pages. [Active homepage](static/index.html)
- **Demo.** The silent clip shows CLOVER replaying an English-to-French derivation, including “Your package” → “Votre colis.” The on-screen clock shows simulated processing time. [Video description](static/assets/videos/Package%20Delivery_DESCRIPTION.md)
- **Positioning.** The working draft covers the Virtual Linguist workflow, the five product properties, and the two proposed connections to Lean. It remains the reference for future homepage copy. [Positioning draft](archive/docs/CLOVER_POSITIONING.md)
- **Preview and archive.** `make start` serves `static/` locally. The homepage and seekable video have been verified, and the earlier three-page site builds from `archive/`. [Preview commands](README.md) · [Archived site](archive/README.md)
- **Hosting.** A private S3 bucket with CloudFront is recommended for the static draft. The provider choice remains open. Command-line management is required. Production DNS access and routing for the existing menu pages still need verification before cutover. [Hosting comparison and handoff](HOSTING.md)

## Updates

- **2026-12-11** — Documented hosting costs, CLI support, video seeking, and the steps to resume on another machine. Checked the providers’ published terms and the size of the MP4. [Hosting handoff](HOSTING.md)
- **2026-12-10** — Established the command-line requirement for hosting. Both providers publish official CLI support. The draft’s MP4 makes byte-range playback a consideration when choosing a host. The provider decision is open.
