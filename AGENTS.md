# Clover.AI website

Read [LOG.md](LOG.md) first for the current state, open decisions, and blockers.

## Work in this repo

- The active site is plain HTML in `static/`. Edit [static/index.html](static/index.html) and its local assets for homepage work. The video and poster use Git LFS.
- From the repo root, run `make start` and open [the local preview](http://127.0.0.1:4173/). Use `make status` and `make stop` to manage it. For homepage changes, check the layout, menu, and video playback. [Preview commands](README.md)
- `archive/` holds the earlier three-page site, its build tooling, and the Webflow reference snapshot. Git history records how the site was reorganized.

## Product context

- Lead with **CLOVER, the programming language for natural language**. Virtual Linguists are AI agents that write and refine explicit CLOVER rules against examples and counterexamples. The positioning emphasizes analyses that are certifiable and provable, deterministic, fast, lightweight, and trainable. [Positioning draft](archive/docs/CLOVER_POSITIONING.md) · [Virtual Linguist documentation](../clover_product/docs/clover-virtual-linguist.html)
- A CLOVER certificate replays how stated rules derive a particular output from an input. Compiling those certificates to Lean for independent checking is a proposed direction. Proving that a Lean definition captures a natural-language definition is a separate direction. [HyperCert walkthrough](../hyperlang2/docs/hypercert/tutorial/index.html)
- Use [clover_product](../clover_product/) for shared product documentation, [hyperlang2](../hyperlang2/) for technical implementations and examples, and [clover_mgt](../clover_mgt/) for company and go-to-market context.

## Maintain LOG.md

For every important update, update [LOG.md](LOG.md) before wrapping up. Keep **Current state** accurate so an incoming agent can pick up the work from that section alone. Add a short dated entry, newest first, for material changes to the site, positioning, or workflow. Record what changed, what was verified, and any open decision or blocker. Link to relevant files.
