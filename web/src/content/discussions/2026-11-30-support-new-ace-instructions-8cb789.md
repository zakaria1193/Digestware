---
project: binutils
subsystem: binutils
patch_id: null
tags:
- binutils
- assembly
- instructions
- ace
discussion_id: 20261130062207.2833264-1-haochen.jiang@intel.com
source_type: public_inbox
title: '[PATCH v2] Support new ACE instructions'
headline: Support new ACE instructions
tldr: Adds support for new ACE instructions in binutils, including optimizations and
  adjusted test cases.
proposer: Haochen Jiang <haochen.jiang@intel.com>
consensus: Proposed
outcome: proposed
impact_score: 6
sentiment_score: null
technical_tradeoffs:
- Incorporating new instruction sets expands the toolchain's capabilities but requires
  careful maintenance of instruction tables and parsing logic.
exchanges:
- author: Haochen Jiang
  role: proposer
  position: Submitted v2 of patches to add support for new ACE instructions, detailing
    changes from the previous version.
  quote: "This is the v2 patch series for ACE instructions.\n\nPrevious thread:\n\n\
    https://sourceware.org/pipermail/binutils/2026-November/152715.html\n\nChanges\
    \ in v2:\n\n  - Use ACE_EVEX_PFX_TABLE to short circuit table pass.\n  - Adjust\
    \ IMPLICIT_GROUP handle to reduce code diff.\n  - Adjust testcases."
primer_expert: This patch series targets the binutils assembler (`gas`) and possibly
  `opcodes` to add support for new ACE (Advanced Core Extensions) instructions. The
  changes involve updating instruction tables, opcode definitions, and configuration
  files to recognize and correctly assemble these new instructions. The reference
  to `ACE_EVEX_PFX_TABLE` suggests work related to extended VEX prefix handling, common
  in modern x86 instruction sets.
primer_glossary:
- term: ACE instructions
  definition: Likely refers to Advanced Core Extensions, a set of new instructions
    for Intel processors, possibly related to performance or specialized tasks.
- term: EVEX prefix
  definition: An Extended VEX prefix used in AVX-512 and later instruction set extensions,
    enabling larger vector register sizes and more complex instruction encoding.
- term: IMPLICIT_GROUP
  definition: A construct likely used in instruction decoding or assembly to handle
    groups of instructions or operands where certain properties are implicitly defined.
series_id: 20261130062207.2833264-1-haochen.jiang@intel.com
series_role: cover
series_parts: []
url: https://inbox.sourceware.org/binutils/20261130062207.2833264-1-haochen.jiang@intel.com
bugzilla_url: null
date: '2026-11-30'
is_stub: false
stub_reason: ''
---

This is the second version of a patch series introducing support for new ACE (Advanced Core Extensions) instructions in binutils. The updates include optimizations using ACE_EVEX_PFX_TABLE and adjustments to IMPLICIT_GROUP handling, along with modified test cases.
