---
project: gcc
subsystem: fortran
patch_id: null
tags:
- fortran
- concurrency
- bugfix
commit_hash: d19ade2cb45e42bc5633d47901656d10c1c6eb62
source_type: github
author: Christopher Albert
headline: 'Fortran: Keep deferred-length result temporary automatic'
tldr: Fixes a heap corruption bug in Fortran character function results by ensuring
  temporary length variables are automatic, not static.
impact_score: 7
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This commit addresses a concurrency issue in the Fortran frontend's
  code generation for procedure calls, specifically concerning deferred-length character
  function results. The `gfc_conv_procedure_call` function incorrectly declared the
  temporary holding the result's length as static. Under multi-threaded execution
  (e.g., OpenMP), this static variable would be shared, leading to incorrect length
  calculations and potential heap corruption. Making this temporary automatic ensures
  thread-local storage for the length, resolving the issue. The PR also required adjusting
  the initialization of this…
primer_glossary:
- term: deferred-length
  definition: Describes a character string whose length is not fixed at compile time
    but is determined at runtime. This is common for function return values or dynamically
    allocated strings.
- term: automatic variable
  definition: A variable allocated on the stack, with storage that exists only during
    the scope in which it is declared. It is created when the scope is entered and
    destroyed when the scope is exited.
- term: static variable
  definition: A variable that retains its value throughout the program's execution.
    Its storage is allocated when the program starts and persists until it terminates.
    In multi-threaded contexts, static variables are shared across all threads unless
    explicitly protected.
- term: OpenMP
  definition: An API for parallel programming of shared-memory multiprocessors. It
    consists of a set of compiler directives, library routines, and environment variables.
- term: heap corruption
  definition: An error that occurs when a program writes memory outside the bounds
    of an allocated block on the heap, potentially overwriting other data or control
    structures, leading to crashes or unpredictable behavior.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/d19ade2cb45e42bc5633d47901656d10c1c6eb62
date: '2026-12-14'
is_stub: false
stub_reason: ''
---

A bug in the Fortran compiler's handling of deferred-length character function results has been fixed. Previously, the temporary variable used to pass the result length was made static, leading to thread-safety issues under OpenMP where one thread could overwrite another's length value. This change makes the temporary automatic, resolving potential heap corruption. A new test case has been added to verify the fix.
