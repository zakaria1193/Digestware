---
project: gcc
subsystem: tree-optimization
patch_id: null
tags:
- optimization
- alias analysis
commit_hash: e3b50e756e59395c633c9cb845c12b0af5354d43
source_type: github
author: Richard Biener
headline: Correct TBAA disambiguation for loop references
tldr: TBAA is now correctly avoided in loop analysis unless a dependence distance
  can be computed.
impact_score: 5
performance_win: true
breaking_change: false
outcome: committed
primer_expert: The `dr_may_alias_p` function, when operating in loop analysis mode,
  previously misused TBAA because statement order in the SSA graph does not reflect
  execution order within loops. This commit corrects this by disabling TBAA in loop
  analysis unless a valid dependence distance can be established, which negates the
  need for TBAA. This improves the correctness of alias analysis in the presence of
  loop transformations.
primer_glossary:
- term: TBAA
  definition: Type-Based Alias Analysis. A compiler analysis that uses type information
    to determine if memory accesses might refer to the same location, helping to resolve
    ambiguities and enable optimizations.
- term: DR analysis
  definition: Data Reference analysis. A compiler analysis that tracks memory accesses
    (data references) to determine potential dependencies and aliasing between them.
- term: dependence distance
  definition: In loop analysis, the difference in iteration counts between two iterations
    of a loop where a data dependence occurs. A known dependence distance is crucial
    for certain loop optimizations.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/e3b50e756e59395c633c9cb845c12b0af5354d43
date: '2026-11-27'
is_stub: false
stub_reason: ''
---

This commit addresses an issue where TBAA was incorrectly used during loop analysis in `dr_may_alias_p`. The analysis mistakenly treated statement order as execution order within loops. The fix prevents TBAA usage in loop analysis unless a dependence distance can be calculated, ensuring more accurate alias analysis for loop-invariant references.
