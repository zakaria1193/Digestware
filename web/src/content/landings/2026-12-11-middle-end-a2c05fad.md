---
project: gcc
subsystem: middle-end
patch_id: null
tags:
- vectorization
- optimization
commit_hash: a2c05fad57c2c86f849eabe064ff3381226a1539
source_type: github
author: Naveen
headline: 'middle-end: Mask trapping BB-SLP operations with invariant operands'
tldr: Prevents unnecessary masking in BB-SLP vectorization when all operands are invariant.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: In `tree-vect-stmts.cc`, the `vectorizable_operation` function's handling
  of BB-SLP was too aggressive. The `bb_vinfo` check, intended to mask potentially
  trapping operations when partial vectors are involved, was applied indiscriminately.
  This commit modifies the condition to `bb_vinfo & use_partial_vectors_p`. Since
  `can_use_partial_vectors_p` evaluates to `!multiple_p` for BB SLP, this correctly
  masks operations only when `multiple_p` is true (meaning not all vector lanes are
  used by the SLP node's units), avoiding unnecessary masking when lanes are perfectly
  filled.
primer_glossary:
- term: BB-SLP
  definition: Basic Block Straight-Line-Propagation, a compiler optimization technique
    that identifies and vectorizes sequences of identical instructions within a basic
    block.
- term: vectorization
  definition: A compiler optimization that transforms code to operate on multiple
    data elements simultaneously using SIMD (Single Instruction, Multiple Data) instructions.
- term: invariant operands
  definition: Operands whose values do not change within a loop or a basic block,
    often allowing for optimizations.
- term: masking
  definition: In vectorization, selectively enabling or disabling operations on specific
    elements within a vector register.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/a2c05fad57c2c86f849eabe064ff3381226a1539
date: '2026-12-11'
is_stub: false
stub_reason: ''
---

This change refines the conditions under which trapping operations are masked during basic block (BB) straight-line-propagation (SLP) vectorization. The previous `bb_vinfo` check was too broad, forcing masking even when vector lanes were filled exactly without padding. The fix uses `bb_vinfo & use_partial_vectors_p` to ensure masking only occurs when necessary, specifically when `can_use_partial_vectors_p` indicates that partial vectors are not fully utilized.
