---
project: gcc
subsystem: tree-optimization
patch_id: null
tags:
- optimization
- loop analysis
- tree-ssa
commit_hash: f8761eee2304a0efae1e8437ed50e52f67908595
source_type: github
author: Andrew MacLeod
headline: range_compatible_p checks underlying range class for type compatibility
tldr: range_compatible_p now considers the underlying type's range class, preventing
  issues with incompatible types in loop analysis.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `value_range::range_class` is a new enumeration introduced to categorize
  different kinds of value ranges, distinct from their precision or sign. `range_compatible_p`
  in `tree-ssa-loop-niter.cc` previously only checked precision and sign. This commit
  adds a check for `range_class` to ensure that underlying types are truly compatible
  before building comparison expressions like LT_EXPR or GT_EXPR, especially relevant
  for loop iteration analysis.
primer_glossary:
- term: tree-ssa-loop-niter.cc
  definition: A GCC source file that implements optimizations related to loop analysis
    within the SSA (Static Single Assignment) form of the intermediate representation.
    It focuses on determining loop iteration counts and detecting potential overflows.
- term: range_compatible_p
  definition: A function within GCC's tree-optimization passes that determines if
    two value ranges are compatible for certain operations. Compatibility implies
    that operations performed on one range can be safely applied to the other.
- term: SSA (Static Single Assignment)
  definition: An intermediate representation (IR) form used in optimizing compilers.
    In SSA, every variable is assigned exactly once, which simplifies many optimization
    and analysis passes.
- term: value_range
  definition: A data structure in GCC that represents the possible range of values
    for a variable or expression within the compiler's intermediate representation.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/f8761eee2304a0efae1e8437ed50e52f67908595
date: '2026-12-02'
is_stub: false
stub_reason: ''
---

The range_compatible_p function has been updated to include checks for the underlying range class, in addition to precision and sign. This addresses a bug where incompatible types could be considered compatible, leading to incorrect loop analysis in tree-ssa-loop-niter.cc. The change ensures that type compatibility is more robustly verified, preventing potential errors in optimization passes.
