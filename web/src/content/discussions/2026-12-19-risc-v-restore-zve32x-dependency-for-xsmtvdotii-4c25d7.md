---
project: binutils
subsystem: risc-v
patch_id: null
tags:
- binutils
- risc-v
- bugfix
- regression
discussion_id: 20261219133214.2597313-1-zeyi2@nekoarch.cc
source_type: public_inbox
title: '[PATCH] RISC-V: Restore the implicit Zve32x dependency of Xsmtvdotii'
headline: 'RISC-V: Restore Zve32x dependency for Xsmtvdotii'
tldr: Fixes a regression in RISC-V extension dependency handling by explicitly restoring
  the Zve32x dependency for Xsmtvdotii.
proposer: Zeyi Xu <zeyi2@nekoarch.cc>
consensus: Proposed
outcome: proposed
impact_score: 4
sentiment_score: null
technical_tradeoffs:
- Restores explicit dependency, potentially slightly increasing table size.
- Prioritizes correctness and fixing a regression over strict alphabetical ordering
  if necessary (though this patch achieves both).
exchanges: []
primer_expert: This patch addresses an issue in binutils' RISC-V ELF support (bfd/elfxx-riscv.c)
  and gas test suite (gas/riscv/imply.d). Commit cb663c00739 corrected an implicit
  subset dependency where `Xsmtvdotii` should imply `Zve32x`. A later commit (aeed64b39ae)
  re-introduced the bug by alphabetizing the `riscv_implicit_subsets` table, causing
  `Xsmtvdotii` to be processed before its dependency `Xsmtvdot` (and thus indirectly
  `Zve32x`) was established. This patch fixes it by explicitly listing `+zve32x` in
  the `Xsmtvdotii` entry, ensuring the dependency is correctly handled while maintaining
  alphabetical…
primer_glossary:
- term: RISC-V
  definition: An open-standard Instruction Set Architecture (ISA) based on Reduced
    Instruction Set Computing principles.
- term: Zve32x
  definition: A RISC-V extension related to vector operations, specifically for 32-bit
    elements.
- term: Xsmtvdotii
  definition: A specific RISC-V instruction or extension mnemonic, likely related
    to vector operations.
- term: implicit subset table
  definition: A table used by the assembler or compiler to define which instruction
    set extensions are automatically enabled when another extension is selected.
- term: regression
  definition: In software development, a regression is a bug that causes a feature
    that previously worked to stop working.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/20261219133214.2597313-1-zeyi2@nekoarch.cc
bugzilla_url: null
date: '2026-12-19'
is_stub: false
stub_reason: ''
---

This patch corrects a regression in the RISC-V extension handling within binutils. A previous change that fixed a missing Zve32x dependency for Xsmtvdotii was broken by subsequent alphabetization of extensions. This commit restores the dependency by explicitly listing Zve32x in the Xsmtvdotii entry, preserving alphabetical order.
