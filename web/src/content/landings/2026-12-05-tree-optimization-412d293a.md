---
project: gcc
subsystem: tree-optimization
patch_id: null
tags:
- optimization
- loop-analysis
commit_hash: 412d293a08539fcd4af3c6d00832a074b2fe83b5
source_type: github
author: Dominic P
headline: Loop interchange rejects self-dependent inner loop stores
tldr: Fixes loop interchange to correctly identify and reject self-dependent stores
  in inner loops, preventing incorrect code reordering.
impact_score: 5
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `tree_loop_interchange_compute_ddrs` pass previously only considered
  dependencies between distinct data references. This change extends the analysis
  to include self-dependences of writes within the innermost loop, addressing a limitation
  where overlapping writes could lead to incorrect loop interchange. This complements
  a previous fix for outer-loop vectorization related to similar self-dependences.
primer_glossary:
- term: loop interchange
  definition: A compiler optimization that swaps the order of nested loops. It can
    improve performance by enhancing data locality or enabling other optimizations
    like vectorization, but must preserve program semantics by respecting loop-carried
    dependencies.
- term: self-dependence
  definition: A data dependency where an operation depends on a previous operation
    on the same data element or memory location within the same loop or code block.
    For example, a store instruction writing to an array element that will be written
    to again in a subsequent iteration.
- term: data reference
  definition: A specific memory location or variable that is read from or written
    to by an instruction. In loop analysis, tracking data references is crucial for
    detecting dependencies.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/412d293a08539fcd4af3c6d00832a074b2fe83b5
date: '2026-12-05'
is_stub: false
stub_reason: ''
---

Loop interchange can incorrectly reorder nested loops when the inner loop's store operation has a self-dependence across iterations. This commit updates the dependence analysis to compute these self-dependences, preventing invalid loop interchange. The analysis now correctly rejects loop reordering for constructs like `a[j + 2 * k] = j;` where writes overlap in the innermost loop, and also avoids interchanging loops where bounds would cause overlapping stores.
