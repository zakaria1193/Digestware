---
project: gcc
subsystem: fortran
patch_id: null
tags:
- fortran
- bugfix
- PR40598
commit_hash: e6fcc46d567c99ad0cbdcc014618000e94ef6ee8
source_type: github
author: Thomas Koenig
headline: 'fortran: Use memcpy for assigning an array constructor to an array slice
  [PR40598]'
tldr: GFortran uses memcpy for array slice assignments, fixing PR40598.
impact_score: 7
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This patch addresses PR40598 in the GFortran compiler, specifically
  the assignment of array constructors to array slices. It introduces a new function
  `gfc_trans_array_constructor_copy_slice` and refactors the assignment logic. The
  compiler now distinguishes between full array assignments (using `memcpy` via `copyable_array_p`)
  and array slice assignments (using the new function via `copyable_slice_p`), improving
  code generation for complex initialization scenarios, particularly for coarrays.
primer_glossary:
- term: array constructor
  definition: A Fortran language construct used to create an array literal, specifying
    its elements directly within the code.
- term: array slice
  definition: A contiguous portion of a Fortran array, specified using range notation,
    that can be accessed and manipulated as a distinct array.
- term: coarray
  definition: A Fortran language feature enabling parallel programming by allowing
    procedures to access data residing in the memory of other images (processes or
    threads).
- term: memcpy
  definition: A standard C library function that copies a block of memory from one
    location to another.
- term: PR
  definition: Problem Report, a bug report filed against the GCC compiler, identified
    by a number.
discussion_id_link: github:gcc-mirror/gcc#40598
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/e6fcc46d567c99ad0cbdcc014618000e94ef6ee8
date: '2026-11-26'
is_stub: false
stub_reason: ''
---

GFortran now uses `memcpy` for assigning array constructors to array slices, resolving a long-standing issue (PR40598). The change required careful handling of coarray initializations and distinguishes between full array assignments (using `memcpy`) and slice assignments, improving correctness and robustness.
