---
project: binutils
subsystem: binutils
patch_id: null
tags:
- binutils
- assembly
- avx
- instructions
- intel
discussion_id: 20261130060549.2824082-1-haochen.jiang@intel.com
source_type: public_inbox
title: '[PATCH v2] Support new AVX10 instructions'
headline: Support new AVX10 instructions
tldr: Adds AVX10.3 and AVX10_BMM instruction support to binutils, including various
  code and testcase adjustments.
proposer: Haochen Jiang <haochen.jiang@intel.com>
consensus: Proposed
outcome: proposed
impact_score: 7
sentiment_score: null
technical_tradeoffs:
- Adding support for new instruction sets like AVX10 increases the assembler's utility
  for modern hardware but requires significant updates to opcode tables and configuration
  files.
- The decision to make AVX10_BMM imply AVX10.1 and AVX512_BMM simplifies the option
  space but relies on a specific interpretation of feature implications.
exchanges:
- author: Haochen Jiang
  role: proposer
  position: Submitted v2 of patches to add AVX10.3 and AVX10_BMM support, detailing
    changes and improvements over the initial submission.
  quote: "This is the v2 patch for AVX10.3 support.\n\nThe previous thread:\n\nhttps://sourceware.org/pipermail/binutils/2026-November/152709.html\n\
    \nChanges in v2:\n\n  - Add AVX10_BMM support, which enables AVX512BMM instructions\
    \ on\n  all vector length.\n  - Adjust avx10.3 order near avx10 section. It is\
    \ placed before\n  avx10_vpmldsabflydq.\n  - Omit unnecessary CheckOperandSize.\n\
    \  - Rename <hf16> iterator fo <f16…"
primer_expert: This patch series updates binutils (specifically `gas` and `opcodes`)
  to support the AVX10 instruction set, including AVX10.3 and the new AVX10_BMM extension.
  AVX10_BMM, unlike AVX512_BMM, operates across all vector lengths. The changes involve
  adding new CPU features, instruction definitions, and modifying existing logic to
  correctly parse and assemble these instructions. The `config/tc-i386.c` and `doc/c-i386.texi`
  files in `gas` are updated, and `opcodes` tables (`i386-gen.c`, `i386-opc.h`, `i386-init.h`,
  `i386-tbl.h`) are modified or regenerated.
primer_glossary:
- term: AVX10
  definition: A version of the Advanced Vector Extensions (AVX) instruction set architecture
    from Intel, aiming to provide a cleaner, more unified vector processing model
    across different vector lengths.
- term: AVX10.3
  definition: A specific revision or feature set within the AVX10 architecture, introducing
    new instructions or capabilities.
- term: AVX10_BMM
  definition: A new feature within AVX10 that enables BFloat16 (Brain Floating Point)
    operations across all vector lengths, similar to AVX512_BMM but not limited to
    512-bit vectors.
- term: AVX512_BMM
  definition: An AVX-512 extension that supports BFloat16 (Brain Floating Point) operations,
    typically on 512-bit vector registers.
- term: iterator
  definition: In the context of instruction parsing or generation, an iterator likely
    refers to a mechanism for processing or managing instruction operands or features.
series_id: 20261130060549.2824082-1-haochen.jiang@intel.com
series_role: cover
series_parts: []
url: https://inbox.sourceware.org/binutils/20261130060549.2824082-1-haochen.jiang@intel.com
bugzilla_url: null
date: '2026-11-30'
is_stub: false
stub_reason: ''
---

This is the second revision of a patch series introducing support for AVX10.3 and AVX10_BMM instructions in binutils. Key changes include adding AVX10_BMM support to enable AVX512BMM instructions across all vector lengths, adjusting instruction ordering, omitting unnecessary checks, renaming iterators, and refining test cases for better readability and correctness.
