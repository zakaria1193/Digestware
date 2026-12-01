---
project: gcc
subsystem: tree-optimization
patch_id: null
tags:
- optimization
- tree-ssa
commit_hash: 16ef8557d2fdd25fedd44066c7a3d566e78f87a6
source_type: github
author: Richard Biener
headline: Disambiguate affine combinations using range analysis
tldr: Range analysis improves store motion by proving non-overlap for non-constant
  affine combinations.
impact_score: 5
performance_win: true
breaking_change: false
outcome: committed
primer_expert: The `aff_comb_cannot_overlap_p` predicate in `tree-affine.cc` previously
  struggled with non-constant differences in affine combinations, limiting its ability
  to apply store motion. This change introduces the use of `range_query` to establish
  bounds on these differences, allowing the predicate to succeed more often. This
  is particularly useful in scenarios involving memory disambiguation within loops
  where TBAA alone is insufficient.
primer_glossary:
- term: store motion
  definition: An optimization technique that reorders memory store operations, typically
    to improve loop performance or enable other optimizations. It relies on proving
    that the reordering does not change program semantics.
- term: TBAA
  definition: Type-Based Alias Analysis. A compiler analysis that uses type information
    to determine if memory accesses might refer to the same location, helping to resolve
    ambiguities and enable optimizations.
- term: affine combination
  definition: An expression of the form a*x1 + b*x2 + ... + c, where x1, x2, ... are
    variables and a, b, c, ... are constants. In compiler optimization, these often
    represent memory addresses or loop bounds.
- term: range analysis
  definition: A compiler analysis that determines the possible range of values a variable
    or expression can take during program execution. This information is used to prove
    properties about program behavior and enable optimizations.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/16ef8557d2fdd25fedd44066c7a3d566e78f87a6
date: '2026-11-24'
is_stub: false
stub_reason: ''
---

This commit enhances the `aff_comb_cannot_overlap_p` function to handle non-constant affine combinations. By querying value ranges of integral elements, it can now prove non-overlap even when differences are not constant, provided the range stays within address space limits. This enables store motion in loops where TBAA previously failed to disambiguate memory references.
