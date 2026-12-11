# CLOVER, the programming language for natural language

*Working positioning draft · December 7, 2026*

Virtual Linguists use CLOVER to program how a machine analyzes language. Supported analyses and translations are **certifiable and provable** because a CLOVER certificate can replay the rules that derive a particular output from a particular input. The compiled programs are **deterministic**, **fast**, and **lightweight** on a CPU. They are **trainable** from examples and counterexamples.

## What a Virtual Linguist builds

Ask a Virtual Linguist to extract who appointed whom. “The board appointed Dana” and “Dana was appointed by the board” should yield the same two roles. The LLM-based agent writes CLOVER rules, compiles them, and tests them on both sentences. The resulting analysis is mechanistic. A developer can inspect the rule for the passive voice, change it, and rerun the corpus without an LLM call per sentence. Internal benchmarks for ordinary text processing have reached 500,000 words per second on a single CPU. [Virtual Linguist](../../../clover_product/docs/clover-virtual-linguist.html) · [Runtime performance](build_inputs/CloverAI_Website_Builder_Memo.md)

## What a CLOVER certificate proves

HyperCert helps a linguist build a certificate that is itself a CLOVER program. It records the input, the rules, and the expected output. For *John and Paul ate an apple*, one rule distributes *ate an apple* over both names. HyperCert replays the rules and checks both resulting clauses. Change *Paul* to *John* in the second claimed result and verification fails. Whether context favors the distributive reading remains a linguistic judgment. [HyperCert walkthrough](../../../hyperlang2/docs/hypercert/tutorial/index.html#john-and-paul-final) · [Sentence certificate](../../../hyperlang2/PROJS/HyperClover/Examples/HyperCert/john-and-paul-final.certif.clover)

## Two connections to Lean

**1. Compiling a CLOVER certificate into Lean.** Here Lean is a **compilation target for the certificate**. The output of the language task can be French. One HyperCert example derives *Votre colis* for *Your package* within a longer translation. CLOVER can replay that derivation today. A faithful compilation into Lean would let Lean independently check that the stated rules derive the recorded French output from the English input. The translation itself supplies the claim to prove. [Translation certificate](../../../hyperlang2/PROJS/HyperClover/Apps/HyperCert/HyperCert/Examples/package-delivered.certif.clover)

**2. Bridging the Language-to-Lean gap.** The output is a **definition in Lean**. “An integer is even exactly when it is twice some integer” becomes `∃ k : Int, n = 2 * k` for `n : Int`. The aim is to prove that this definition captures the English one under explicit linguistic assumptions. Later mathematical proofs can use the definition. [Research on faithfulness](https://arxiv.org/abs/2606.31002) · [English specifications in Lean](https://arxiv.org/abs/2310.03885) · [A specification used in practice](https://deepmind.google/blog/introducing-alphaproof-code/)
