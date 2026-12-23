---
project: gcc
subsystem: testsuite
patch_id: null
tags:
- testsuite
- aarch64
- loop-optimization
commit_hash: 2bac9d715c1d4b21f292df2c2046cb0b761f65b9
source_type: github
author: Sendao Yan
headline: Fix aarch64 test case for loop invariant counting
tldr: A GCC test case on aarch64 now correctly passes by relaxing an invariant count
  check.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `gcc.dg/tree-ssa/pr126486.c` test case was failing on aarch64 due
  to changes in the affine combination logic (`aff_combination_to_tree`) introduced
  in a previous revision. This logic now uses wrapping unsigned arithmetic, causing
  the 'common N_DIMS term' to be identified as an unsigned long invariant. On aarch64,
  this invariant appears twice (once for outer and once for inner loops), whereas
  it appears once on x86_64. The test's `scan-tree-dump-times ... 1` check thus fails.
  The fix replaces this strict count check with a simpler `scan-tree-dump` that only
  asserts the term simplifies to a…
primer_glossary:
- term: invariant
  definition: In the context of loops, a value or expression that does not change
    its value from one iteration of the loop to the next. Loop-invariant code motion
    is a common optimization technique.
- term: aarch64
  definition: The 64-bit ARM architecture, commonly used in mobile devices, servers,
    and increasingly in laptops and desktops.
- term: affine combination
  definition: A mathematical operation involving a constant plus a multiple of a variable,
    often used in loop analysis to represent how values change within a loop. In GCC,
    `aff_combination_to_tree` processes these.
- term: tree-ssa
  definition: A compiler intermediate representation used in GCC that represents the
    program in a three-address code (TAC) like form, augmented with Static Single
    Assignment (SSA) properties. SSA simplifies many optimization passes.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/2bac9d715c1d4b21f292df2c2046cb0b761f65b9
date: '2026-12-19'
is_stub: false
stub_reason: ''
---

A GCC test case (`pr126486.c`) on aarch64 was failing due to differences in how loop invariants are counted compared to x86_64. The issue stems from recent changes in affine combination logic that result in unsigned arithmetic, leading to the invariant appearing twice on aarch64. This commit modifies the test to simply check if the invariant cancels out, rather than enforcing an exact count, resolving the failure.
