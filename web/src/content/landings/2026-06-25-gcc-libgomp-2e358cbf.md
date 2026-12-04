---
project: gcc
subsystem: gcc/libgomp
patch_id: null
tags:
- gcc
- libgomp
- openmp
- warning
commit_hash: 2e358cbf701d1e6ff49ca2b3b47ce8f3dd377284
source_type: github
author: Thomas Schwinge
headline: Fix libgomp signedness comparison warnings.
tldr: Adjusts integer comparisons in libgomp to resolve -Wsign-compare warnings.
impact_score: 3
performance_win: false
breaking_change: false
outcome: committed
primer_expert: These commits correct several instances of signed/unsigned integer
  comparisons within libgomp. The affected functions include thread and team size
  queries, masked thread number checks, section initialization, loop scheduling, iteration
  management, and environment variable parsing for OpenACC dimensions and OMP_SCHEDULE.
  The corrections ensure that comparisons involving values like thread IDs, levels,
  trip counts, and dimension sizes are type-safe, preventing potential runtime issues
  and satisfying the -Wsign-compare compiler warning.
primer_glossary:
- term: libgomp
  definition: The GNU Offloading and Managed Execution Runtime Library, which implements
    the OpenMP Application Program Interface for GCC.
- term: -Wsign-compare
  definition: A compiler warning flag that flags comparisons between signed and unsigned
    integer types. This can often indicate a logic error or lead to unexpected behavior.
- term: OpenMP
  definition: A standardized API for parallel programming, primarily used in shared-memory
    multiprocessing. It supports C, C++, and Fortran.
- term: OMP_SCHEDULE
  definition: An OpenMP environment variable that controls how iterations of a loop
    are divided among threads.
- term: OpenACC
  definition: An API for parallel programming of computing accelerator devices. It
    is distinct from OpenMP, though GCC supports both.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/2e358cbf701d1e6ff49ca2b3b47ce8f3dd377284
date: '2026-06-25'
is_stub: true
stub_reason: low_score
---

These patches address compiler warnings related to comparing signed and unsigned integers in various libgomp functions. By ensuring consistent types in comparisons, the build process with strict warning flags like -Wsign-compare is now clean. This improves code quality and maintainability within the OpenMP runtime library.
