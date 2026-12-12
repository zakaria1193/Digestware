---
project: gcc
subsystem: tree-optimization
patch_id: null
tags:
- optimization
- loop-invariant-code-motion
- dependence-analysis
commit_hash: ff66b21834bc7a531e358f2f35bf831f70e8af8d
source_type: github
author: Dominic P
headline: Fix loop interchange to handle outer loop reduction stores
tldr: Loop interchange now correctly accounts for self-dependencies in outer loop
  stores, preventing incorrect results.
impact_score: 6
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This patch addresses a flaw in `can_interchange_p` and related dependency
  analysis within the GCC tree optimizer, specifically concerning loop interchange
  (`loop::do_loop_interchange`). Previously, the self-dependence analysis for writes
  was limited to the innermost loop. Stores in outer loops, particularly those resulting
  from `undo_simple_reduction` (which hoists reduction stores), were not adequately
  checked. This commit extends the self-dependence analysis to outer loop stores by
  considering distance vectors that include loops in which the store is invariant
  and by adding a copy with dist…
primer_glossary:
- term: loop interchange
  definition: An optimization technique that swaps the order of nested loops. This
    can improve data locality, enable vectorization, or expose parallelism, but requires
    careful analysis of loop-carried dependencies.
- term: self-dependence
  definition: A data dependence where an operation in a loop iteration reads or writes
    to a memory location that was written to in a previous iteration of the same loop.
- term: reduction
  definition: A computation pattern where a loop iteratively combines values into
    a single summary value (e.g., sum, product, minimum, maximum).
- term: vectorization
  definition: A compiler optimization that transforms scalar code into vectorized
    code, using special CPU instructions to operate on multiple data elements simultaneously.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/ff66b21834bc7a531e358f2f35bf831f70e8af8d
date: '2026-12-07'
is_stub: false
stub_reason: ''
---

This commit resolves an issue in GCC's loop interchange optimization where stores in outer loops were not correctly checked for self-dependencies. This allowed loop interchange to occur even when it reordered writes to the same memory location, leading to incorrect results, especially in reductions or when outer loop stores were subsequently read by inner loops. The fix ensures that outer loop stores are properly analyzed for self-dependencies, treating them as unknown unless access strides are multiples of access size, thus preventing incorrect reordering and ensuring correctness for complex loop structures.
