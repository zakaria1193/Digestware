---
project: gcc
subsystem: tree-optimization
patch_id: null
tags:
- optimization
- tree-ssa
- bitwise
- integer
commit_hash: 2a64de05aaee7680a6021fc7c10e34e3f60f704c
source_type: github
author: Samarth Tandale
headline: Optimize comparisons of zero-one additions with bit-level operations
tldr: GCC now optimizes comparisons of additions involving only 0 or 1 by using bitwise
  operations.
impact_score: 5
performance_win: true
breaking_change: false
outcome: committed
primer_expert: This patch optimizes comparisons and boolean conversions of sums where
  both operands are known to be 0 or 1. Instead of computing the promoted integer
  sum, it transforms the expression into equivalent bitwise operations (OR, AND, XOR,
  EQ) when comparing against constants like 0, 1, or 2, or when converting to boolean.
  This optimization is applied within the `match.pd` rules. Crucially, it preserves
  the semantics of wrapping, trapping, and sanitizers for narrow integer types, including
  `_BitInt`.
primer_glossary:
- term: Tree-SSA
  definition: An intermediate representation in GCC that uses a Static Single Assignment
    (SSA) form based on a tree structure, facilitating many optimizations.
- term: Optimization
  definition: The process of transforming code to improve its performance (speed,
    size) or efficiency without changing its functional behavior.
- term: Bitwise operations
  definition: Operations that manipulate individual bits of data, such as AND, OR,
    XOR, and NOT.
- term: Narrow integer types
  definition: Integer types with a width smaller than the target's native word size,
    such as `char`, `short`, or GCC's `_BitInt` types.
- term: _BitInt
  definition: GCC extension for arbitrary-width integer types.
- term: Semantics
  definition: The precise meaning and behavior of code, including how operations like
    overflow, trapping, and sanitization are handled.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/2a64de05aaee7680a6021fc7c10e34e3f60f704c
date: '2026-12-17'
is_stub: false
stub_reason: ''
---

GCC's tree optimizer now efficiently handles comparisons involving additions of zero or one. When the result of such an addition is converted to a boolean or compared against 0, 1, or 2, the compiler rewrites it into equivalent bitwise operations (OR, AND, XOR, equality). This avoids unnecessary integer summation, especially for narrow integer types, while preserving wrapping, trapping, and sanitizer semantics.
