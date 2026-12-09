---
project: gcc
subsystem: tree-optimization
patch_id: null
tags:
- optimization
- testsuite
commit_hash: 1a0ceb01354d5ec7467672eff5017c5977f38775
source_type: github
author: Sendao Yan
headline: 'tree-optimization/128968: Adjust dump count for niter-convert-range.c.'
tldr: Test case adjusted to expect one fewer analysis call due to code simplification.
impact_score: 2
performance_win: false
breaking_change: false
outcome: committed
primer_expert: In the GCC tree-SSA optimizer, the `create_data_ref` function was modified
  to optimize bounds checking during analysis. This change in `niter_convert_range_wrap`
  reduces redundant calls by deferring nowrap bounds checking. The test case in `niter-convert-range.c`
  is updated to reflect the reduced count of a specific diagnostic output related
  to these bounds.
primer_glossary:
- term: vectorizer
  definition: A compiler component that transforms loops to operate on multiple data
    elements simultaneously, improving performance through SIMD instructions.
- term: niter analysis
  definition: Analysis performed by the GCC loop optimizer to determine the number
    of iterations a loop will execute, crucial for various optimization decisions.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/1a0ceb01354d5ec7467672eff5017c5977f38775
date: '2026-12-08'
is_stub: true
stub_reason: low_score
---

This commit adjusts a test case in the vectorizer to expect one fewer redundant niter analysis call. A recent change in `create_data_ref` now tries to avoid recording nowrap bounds initially, reducing the number of analysis calls. The overall loop vectorization remains successful, and other bounds counts are unaffected.
