---
project: binutils
subsystem: x86
patch_id: null
tags:
- x86
- disassembler
- AVX
- instruction
- ordering
discussion_id: 20261207064031.3688831-3-haochen.jiang@intel.com
source_type: public_inbox
title: 'x86: Correct the order for AVX10_V2_AUX prefix table entries'
headline: 'x86: Correct the order for AVX10_V2_AUX prefix table entries'
tldr: Fixes incorrect ordering of EVEX prefix table entries for AVX10_V2_AUX instructions.
proposer: Haochen Jiang <haochen.jiang@intel.com>
consensus: Proposed
outcome: proposed
impact_score: 3
sentiment_score: null
technical_tradeoffs:
- Ensuring correct ordering improves maintainability and readability of the disassembler's
  internal tables.
- While not directly fixing a functional bug, it prevents potential future issues
  arising from inconsistent table structures.
exchanges:
- author: Haochen Jiang
  role: proposer
  position: Corrects the dictionary order of EVEX prefix table entries for AVX10_V2_AUX
    instructions.
  quote: 'When those entries are added, they are not added at the proper

    dictionary order. Correct them accordingly.'
primer_expert: This patch addresses a cosmetic but important issue in the `x86` disassembler
  component of binutils. It concerns the EVEX prefix table used for AVX-512 instructions,
  specifically for the AVX10_V2_AUX set. The entries in this table were not added
  in alphabetical (dictionary) order, which is the expected convention. This can make
  the table harder to navigate and potentially lead to subtle bugs if lookups rely
  on order. The patch reorders these entries to conform to the standard.
primer_glossary:
- term: EVEX prefix
  definition: An extended prefix used for AVX-512 instructions, providing additional
    control over vector operations.
- term: AVX10_V2_AUX
  definition: A version of the AVX10 instruction set, likely including auxiliary instructions
    or features.
- term: Disassembler
  definition: A program that translates machine code (binary instructions) back into
    human-readable assembly language.
- term: Prefix table
  definition: A data structure used by a disassembler to map instruction prefixes
    to their corresponding instruction handlers or properties.
- term: Dictionary order
  definition: Alphabetical sorting of entries, used here for ordering table entries
    in a consistent and maintainable way.
series_id: 'binutils:x86: correct the order for avx10_v2_aux prefix table entries'
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/20261207064031.3688831-3-haochen.jiang@intel.com
bugzilla_url: null
date: '2026-12-07'
is_stub: false
stub_reason: ''
---

This patch corrects the ordering of entries within the EVEX prefix table for AVX10_V2_AUX instructions in the binutils disassembler. When these entries were added, they were not placed in the proper dictionary order, which could lead to incorrect disassembly. The patch reorders these entries in `i386-dis-evex-prefix.h` and `i386-dis.c`.
