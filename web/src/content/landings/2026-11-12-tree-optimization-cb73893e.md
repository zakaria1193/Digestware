---
project: gcc
subsystem: tree-optimization
patch_id: null
tags:
- optimization
- UB
- loop analysis
commit_hash: cb73893ee77bcd8c63594920dc85609649bc82c9
source_type: github
author: Kyrylo Tkachov
headline: ldist prevents UB by using unsigned arithmetic for strlen reduction
tldr: ldist now uses unsigned arithmetic for strlen reduction loop calculations, preventing
  undefined behavior from signed integer overflow.
impact_score: 5
performance_win: false
breaking_change: false
outcome: committed
primer_expert: In `tree-loop-distribution.cc`, the `generate_strlen_builtin_1` function
  was creating a `PLUS_EXPR` with a signed narrow type for the reduction loop's starting
  length. If this addition overflowed, it introduced undefined behavior (UB). This
  commit modifies the function to perform the addition using the unsigned variant
  of the reduction type (`unsigned char` in the example), and then casts the sum to
  the signed type. This prevents overflow in the intermediate calculation, aligning
  with the behavior of the source code which performed the addition in `int` and then
  narrowed.
primer_glossary:
- term: ldist
  definition: Refers to the loop distribution optimization pass in GCC, which aims
    to transform loops to improve performance or enable other optimizations.
- term: strlen
  definition: A standard C library function that calculates the length of a null-terminated
    string.
- term: Undefined Behavior (UB)
  definition: Behavior that results from an erroneous program construct or condition
    for which the C and C++ standards impose no requirements. Compilers often assume
    UB does not occur, which can lead to incorrect optimizations if it does.
- term: tree-loop-distribution.cc
  definition: GCC source file containing the implementation of the loop distribution
    optimization pass.
- term: PLUS_EXPR
  definition: GCC's internal representation for an addition operation within its tree-based
    intermediate representation.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/cb73893ee77bcd8c63594920dc85609649bc82c9
date: '2026-11-12'
is_stub: false
stub_reason: ''
---

This commit addresses an undefined behavior issue in the ldist pass where a reduction loop involving `strlen` could overflow signed integers. The loop's start length is now added using unsigned arithmetic before being converted to the signed reduction type. This change ensures that the intermediate calculation does not overflow, preventing potential UB and ensuring correct results, particularly when the result is later compared.
