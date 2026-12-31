---
project: gcc
subsystem: fortran
patch_id: null
tags:
- fortran
- openmp
- optimization
- gpu
- performance
commit_hash: 57bf3fcaf52caa3e56a5f4807ec682f4ac83b186
source_type: github
author: Jerry DeLisle
headline: Optimize device DO CONCURRENT loops by iteration count
tldr: DO CONCURRENT loops targeting devices now use iteration counts to decide between
  sequential or collapsed SIMD execution for better performance.
impact_score: 7
performance_win: true
breaking_change: false
outcome: committed
primer_expert: This change enhances the -fdo-concurrent-to-openmp=device lowering
  by introducing a heuristic to select the most efficient loop execution strategy.
  For multi-dimensional DO CONCURRENT loops, it now analyzes the iteration counts
  of the concurrent controls. If the combined iterations are sufficient (heuristically,
  >= 128), it opts for a fully collapsed SIMD loop. Otherwise, it defaults to a sequential
  loop for the outermost control and collapses the inner ones, or generates both and
  selects at runtime. This addresses performance regressions where deeply collapsed
  SIMD loops incurred overhead on…
primer_glossary:
- term: DO CONCURRENT
  definition: A Fortran construct that specifies a loop whose iterations can be executed
    in any order, enabling parallelization.
- term: device execution
  definition: Running computations on a specialized hardware accelerator, such as
    a GPU, rather than the main CPU.
- term: collapsed SIMD loop
  definition: A loop transformation where multiple nested loops are combined into
    a single loop that can be vectorized (SIMD executed).
- term: SIMD
  definition: Single Instruction, Multiple Data. A type of parallel processing where
    the same operation is applied to multiple data points simultaneously.
- term: iteration count
  definition: The total number of times a loop is executed, determined by its bounds
    and step.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/57bf3fcaf52caa3e56a5f4807ec682f4ac83b186
date: '2026-12-28'
is_stub: false
stub_reason: ''
---

This commit optimizes the lowering of DO CONCURRENT loops for device execution by selecting the best parallelization strategy based on iteration counts. For loops with many iterations across multiple concurrent controls, it favors a collapsed SIMD loop. If the number of iterations is unknown at compile time, both a sequential loop and a collapsed SIMD loop are generated, with a runtime choice made to maximize performance. The changes also include code refactoring to handle the repeated translation of loop bodies.
