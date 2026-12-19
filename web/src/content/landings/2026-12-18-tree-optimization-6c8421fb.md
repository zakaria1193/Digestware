---
project: gcc
subsystem: tree-optimization
patch_id: null
tags:
- optimization
- affine arithmetic
- undefined behavior
- tree-ssa
commit_hash: 6c8421fbf5626aa8d720a72c1b15e4d9f593c00f
source_type: github
author: Richard Biener
headline: Affine expansion distributes widening to avoid overflow UB.
tldr: Affine expansion now distributes widening conversions into operands to prevent
  signed overflow undefined behavior.
impact_score: 6
performance_win: false
breaking_change: false
outcome: committed
primer_expert: Following the fix to `aff_combination_to_tree`, `aff_combination_convert`
  no longer exposes signed overflow UB when widening an expanded affine combination,
  as it's now treated as associated and wrapping. However, this obscured disambiguation
  for cases like `arr[b+8]` and `arr[b+9]` with `int b`. This patch modifies `aff_combination_expand`
  to distribute widening conversions into the operands of non-overflowing `PLUS_EXPR`,
  `MINUS_EXPR`, `NEGATE_EXPR`, or `MULT_EXPR` operations involving constants. To manage
  compile-time costs, the expansion cache is now keyed by SSA name, precision, and
  sign…
primer_glossary:
- term: tree-optimization
  definition: A phase in GCC's compilation pipeline that operates on the Tree Intermediate
    Representation (IR) to perform various optimizations.
- term: affine expansion
  definition: A process within GCC that analyzes and transforms affine expressions
    (expressions that are linear combinations of variables and constants) for optimization.
- term: widening conversion
  definition: Converting a value from a smaller data type to a larger one, potentially
    changing its representation.
- term: signed overflow
  definition: Performing an arithmetic operation on signed integers that results in
    a value outside the range representable by the type. This is undefined behavior
    in C++.
- term: undefined behavior
  definition: Behavior that results from executing C or C++ code that violates the
    language standard's rules, leading to unpredictable results.
- term: SSA name
  definition: 'Static Single Assignment form: a representation where each variable
    assignment is distinct, and each variable is assigned exactly once.'
- term: PLUS_EXPR, MINUS_EXPR, MULT_EXPR
  definition: GCC's internal representation (Tree nodes) for addition, subtraction,
    and multiplication operations, respectively.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/6c8421fbf5626aa8d720a72c1b15e4d9f593c00f
date: '2026-12-18'
is_stub: false
stub_reason: ''
---

This commit improves affine expansion by distributing widening conversions into the operands of underlying operations. Previously, widening an affine combination could lead to signed overflow undefined behavior if the combination was associated. This change ensures that widening occurs safely by applying it to the operands of operations like PLUS_EXPR, MINUS_EXPR, etc., when they involve constants and potentially overflowing types. It also enhances the expansion cache to handle these widened expansions efficiently.
