---
project: gcc
subsystem: gcc/asan
patch_id: null
tags:
- gcc
- refactor
- type safety
commit_hash: 4bad5b7ec48f6991db51eef3ebb7c6cabd970a9e
source_type: github
author: Trevor Saunders
headline: Replace gimple* with gassign* for local variables.
tldr: Refactors ASan and other GCC passes to use gassign* for local variables, improving
  type safety and code clarity.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This change updates numerous internal `gcc` files to use `gassign*`
  instead of the more general `gimple*` pointer type when referring to assignments
  of local variables. This is a type-safety improvement within the GIMPLE IR, ensuring
  that only assignment statements are manipulated where expected, rather than any
  GIMPLE statement. It affects passes like ASan, expr, and several others dealing
  with GIMPLE manipulation.
primer_glossary:
- term: gimple*
  definition: A pointer to a GIMPLE statement in GCC's intermediate representation.
    GIMPLE is a three-address code form used internally by GCC.
- term: gassign*
  definition: A specific type of GIMPLE statement representing an assignment operation.
    Using `gassign*` instead of `gimple*` provides more type-specific handling.
- term: ASan
  definition: AddressSanitizer, a memory error detector for C/C++. It instruments
    code to detect out-of-bounds accesses, use-after-free, and other memory errors
    at runtime.
- term: GIMPLE
  definition: GCC's internal representation after the GENERIC stage. It's a lower-level,
    three-address code form that simplifies many operations for subsequent optimization
    passes.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/4bad5b7ec48f6991db51eef3ebb7c6cabd970a9e
date: '2026-11-13'
is_stub: false
stub_reason: ''
---

This commit replaces uses of `gimple*` with `gassign*` for local variables across various GCC passes, including ASan, expr, gimple-crc-optimization, and others. This change enhances type safety by using a more specific type for assignment operations. The refactoring aims to reduce potential errors and improve the overall maintainability of the compiler's intermediate representation.
