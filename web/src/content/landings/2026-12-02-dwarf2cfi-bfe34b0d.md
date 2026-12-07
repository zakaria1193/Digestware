---
project: gcc
subsystem: dwarf2cfi
patch_id: null
tags:
- dwarf
- aarch64
- SVE
- debugging
- bugfix
commit_hash: bfe34b0da55837d4b1ec1bf74b04b4ddca59fb67
source_type: github
author: Dominic P
headline: 'dwarf2cfi: Avoid DW_CFA_def_cfa_offset after a CFA expression'
tldr: Fixes incorrect Call Frame Information (CFI) generation on aarch64 SVE by preventing
  invalid CFA offset definitions.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `def_cfa_0` rule in `dwarf2cfi.cc` previously used `DW_CFA_def_cfa_offset`
  whenever the CFA register was constant and the new offset was also constant. However,
  if the old offset was not constant, the correct rule should have been `DW_CFA_def_cfa_expression`,
  as `DW_CFA_def_cfa_offset` is not valid after an expression. This flaw was exposed
  in aarch64 SVE function epilogues, where the emitted CFI incorrectly calculated
  the CFA offset due to a stale expression evaluation. This commit modifies `def_cfa_0`
  to require the old offset to be constant as well before emitting `DW_CFA_def_cfa_offse…
primer_glossary:
- term: DW_CFA_def_cfa_offset
  definition: A DWARF Common Information Entry (CIE) instruction that defines the
    Current Frame Address (CFA) based on a specified register and a constant offset.
    It's used when the CFA register itself does not change, but its offset from the
    stack pointer does.
- term: DW_CFA_def_cfa_expression
  definition: A DWARF CIE instruction that defines the CFA using a small expression,
    typically when the CFA is not simply a register plus a constant offset.
- term: CFA
  definition: Current Frame Address. In DWARF debugging information, the CFA is the
    canonical address of the top of the frame, typically the stack pointer plus some
    offset, used to access local variables and parameters.
- term: SVE
  definition: Scalable Vector Extension. A feature for ARM processors that allows
    vector registers to have a variable length, adapting to the hardware's vector
    length.
- term: aarch64
  definition: The 64-bit ARM architecture.
- term: DWARF
  definition: A debugging data format used by many compilers and debuggers to represent
    information about source code, symbols, and types, enabling efficient debugging.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/bfe34b0da55837d4b1ec1bf74b04b4ddca59fb67
date: '2026-12-02'
is_stub: false
stub_reason: ''
---

A bug in dwarf2cfi incorrectly used `DW_CFA_def_cfa_offset` when the CFA register remained the same but the offset was constant. This was problematic when the previous offset was not constant, requiring a `DW_CFA_def_cfa_expression`. The issue manifested in aarch64 SVE function epilogues, leading to incorrect CFA offsets by multiples of vector lengths. The change enforces that `DW_CFA_def_cfa_offset` is only used when the *old* offset is also constant, ensuring `DW_CFA_def_cfa` is used in such cases and thus fixing the CFA calculation.
