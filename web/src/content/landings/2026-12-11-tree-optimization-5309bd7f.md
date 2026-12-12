---
project: gcc
subsystem: tree-optimization
patch_id: null
tags:
- optimization
- PRE
- tree-ssa
commit_hash: 5309bd7f150a14913c21e244f154f5462d85040a
source_type: github
author: Richard Biener
headline: 'tree-optimization: Avoid hoisting non-hoistable dependent expressions'
tldr: Improves PRE optimization by preventing hoisting of dependent expressions that
  cannot be safely moved.
impact_score: 5
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `tree-ssa-pre.cc` pass implements partial redundancy elimination.
  A key part of this is identifying expressions that appear multiple times and hoisting
  them to a common dominator block. This patch addresses an issue in `find_or_generate_expression`
  where dependent expressions, which by definition rely on values computed later in
  the program, were incorrectly considered for hoisting. The fix involves adding validation
  to ensure only genuinely hoistable expressions are selected, and adjusting the `create_expression_by_pieces`
  helper to accept a bitmap of valid expressions.
primer_glossary:
- term: Partial Redundancy Elimination (PRE)
  definition: A compiler optimization technique that identifies and eliminates redundant
    computations that occur only on some execution paths, rather than all paths (which
    is handled by Global Redundancy Elimination).
- term: Hoisting
  definition: An optimization technique where computations invariant within a loop
    or a sequence of code are moved to an earlier, common point.
- term: Dependent expression
  definition: An expression whose value depends on the result of another computation
    performed later in the program's execution.
- term: Tree SSA
  definition: An intermediate representation used by GCC that combines a control flow
    graph (CFG) with Static Single Assignment (SSA) form, facilitating various optimizations.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/5309bd7f150a14913c21e244f154f5462d85040a
date: '2026-12-11'
is_stub: false
stub_reason: ''
---

This commit refines the partial redundancy elimination (PRE) optimization in GCC by ensuring that dependent expressions selected for hoisting are indeed hoistable. Previously, the `find_or_generate_expression` logic could select expressions that were not safe to move, leading to potential incorrect code generation. The changes validate expressions before hoisting and adjust related PRE paths, along with adding new test cases to verify the fix.
