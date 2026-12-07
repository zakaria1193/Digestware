---
project: binutils
subsystem: x86
patch_id: null
tags:
- x86
- optimization
- SIMD
- assembler
discussion_id: 20261207062919.3682681-1-haochen.jiang@intel.com
source_type: public_inbox
title: 'x86: Optimize 128-bit vpinterleave to vpunpck'
headline: 'x86: Optimize 128-bit vpinterleave to vpunpck'
tldr: Optimizes 128-bit vpinterleave instructions to shorter VEX-encoded vpunpck instructions
  when possible.
proposer: Haochen Jiang <haochen.jiang@intel.com>
consensus: Proposed
outcome: proposed
impact_score: 4
sentiment_score: null
technical_tradeoffs:
- This optimization reduces code size by using a more compact instruction encoding,
  potentially leading to minor performance improvements due to cache effects or instruction
  fetch.
- The optimization is conditional on optimization flags and the absence of specific
  EVEX-related constraints, ensuring correctness.
exchanges:
- author: Haochen Jiang
  role: proposer
  position: Proposes optimizing 128-bit vpinterleave to vpunpck under -O to reduce
    code size, provided EVEX attributes or disp8 compression are not involved.
  quote: 'This patch aims to optimize 128-bit vpinterleave to vpunpck under -O

    when no evex attribute or disp8 compress is happening. For testcase,

    I also added some non-optimize insts along with optimize insts to

    explicitly showcase that.'
primer_expert: This patch optimizes the 128-bit `vpinterleave` instruction to `vpunpck`
  when possible. `vpinterleave` is an EVEX-encoded instruction, while `vpunpck` has
  a shorter VEX encoding. The optimization is applied under optimization flags (`-O`)
  when the instruction is not being forced into EVEX encoding (e.g., due to `evex
  attribute` or `disp8 compress`). This is a code size optimization.
primer_glossary:
- term: vpinterleave
  definition: A 128-bit SIMD instruction that interleaves data from two sources.
- term: vpunpck
  definition: A SIMD instruction that unpacks and interleaves data from source operands.
- term: VEX encoding
  definition: Vector Extension encoding, a prefix used for advanced SIMD instructions
    prior to AVX-512.
- term: EVEX encoding
  definition: An extended encoding for AVX-512 instructions, offering more flexibility
    and support for higher bitwidths and features.
- term: -O
  definition: Compiler flag to enable optimization.
- term: disp8 compress
  definition: A feature related to EVEX encoding where a short (8-bit) displacement
    is used, potentially impacting instruction encoding choices.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/20261207062919.3682681-1-haochen.jiang@intel.com
bugzilla_url: null
date: '2026-12-07'
is_stub: false
stub_reason: ''
---

This patch optimizes the 128-bit `vpinterleave` instruction to the more compact VEX-encoded `vpunpck` instruction when compiler optimizations (-O) are enabled and no EVEX-specific constraints are present. This optimization reduces code size. The patch includes changes to assembler configuration and new test cases to verify the optimization.
