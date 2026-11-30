---
project: gcc
subsystem: fortran
patch_id: null
tags:
- fortran
- openmp
- simd
- parallelism
- race condition
commit_hash: be8dccd4e7c2980277c0e34d10613e1fe46bd1c7
source_type: github
author: Jerry DeLisle
headline: 'Fortran SIMD loops: Privatize DO variable for collapsed loops'
tldr: Fortran compiler now correctly privatizes the DO variable in collapsed SIMD
  loops to prevent data races when the loop step is not constant.
impact_score: 7
performance_win: false
breaking_change: false
outcome: committed
primer_expert: In `gfc_trans_omp_do` within `gcc/fortran/trans-openmp.cc`, the DO
  variable of a collapsed SIMD loop nest is now explicitly marked `lastprivate` when
  its step is non-constant or when it's a dummy argument. This situation triggers
  an internal separate counter and assignment within the loop body. Without this change,
  the DO variable was not properly privatized for collapsed loops (especially with
  `collapse > 1`), leading to data races. This modification aligns its treatment with
  single loops, where it's implicitly linear or private, and resolves issues with
  `DEFAULT(NONE)`.
primer_glossary:
- term: SIMD
  definition: Single Instruction, Multiple Data. A type of parallel processing where
    the same operation is performed on multiple data points simultaneously.
- term: DO SIMD loop
  definition: A Fortran loop construct that enables Single Instruction, Multiple Data
    (SIMD) vectorization, allowing the compiler to execute loop iterations in parallel
    on multiple data elements.
- term: collapsed loop
  definition: In OpenMP, a loop nest where multiple loop levels are treated as a single,
    larger iteration space to improve parallelism.
- term: lastprivate
  definition: An OpenMP clause specifying that a variable is private to each thread,
    and its final value is the one from the thread that executed the last iteration.
- term: data race
  definition: A concurrency issue where two or more threads access the same memory
    location concurrently, and at least one of the accesses is a write, leading to
    unpredictable program behavior.
- term: DEFAULT(NONE)
  definition: An OpenMP directive clause that requires all variables used in a parallel
    region to be explicitly declared with a data-sharing attribute (like private,
    shared, firstprivate, lastprivate).
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/be8dccd4e7c2980277c0e34d10613e1fe46bd1c7
date: '2026-11-10'
is_stub: false
stub_reason: ''
---

This change addresses a data race issue in Fortran's handling of collapsed SIMD loops (DO SIMD, PARALLEL DO SIMD). When such loops have a non-constant step or a dummy argument as the DO variable, the compiler internally uses a separate counter and assigns its value to the DO variable within the loop body. This made the DO variable not the intended lastprivate iteration variable, causing threads to race on it, leading to incorrect updates and DEFAULT(NONE) rejections. The fix makes the DO variable `lastprivate`, ensuring correct behavior similar to single loops and preventing races.
