---
project: gcc
subsystem: tree-optimization
patch_id: null
tags:
- optimization
- scalar evolution
- loop analysis
commit_hash: 9a619f7025f641532f3f1d1b14c74ad104e4fd75
source_type: github
author: Dominic P
headline: Check may_be_zero for bitwise induction final values
tldr: Ensures that the bitwise induction path in scalar evolution correctly checks
  'may_be_zero' before replacing final loop values, preventing incorrect optimizatio…
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `final_value_replacement_loop` function in `tree-scalar-evolution.cc`
  uses `niter_desc.niter` to determine the number of loop iterations. However, prior
  to this commit, the bitwise induction path (handling `&=`, `|=`, `^=` operations)
  did not check `niter_desc.may_be_zero`. This differs from the bitop-with-invariant
  and loop PHI latch paths, which do perform this check. Consequently, if `niter_desc.may_be_zero`
  was true (indicating the loop might terminate due to a zero condition), `niter`
  could still dictate replacement even if the loop body executed once due to wrap-around
  or other cond…
primer_glossary:
- term: Scalar Evolution
  definition: A GCC optimization analysis that determines how values change over the
    course of a loop. It's used to find loop invariants and simplify loop arithmetic.
- term: may_be_zero
  definition: A flag within the scalar evolution analysis indicating whether a loop's
    iteration count might evaluate to zero under certain conditions, such as due to
    overflow or specific input values.
- term: niter
  definition: The number of iterations determined by the scalar evolution analysis
    for a loop.
- term: bitwise induction
  definition: A type of loop where a variable is updated using bitwise operations
    (AND, OR, XOR) in each iteration.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/9a619f7025f641532f3f1d1b14c74ad104e4fd75
date: '2026-12-06'
is_stub: false
stub_reason: ''
---

This commit fixes an issue in the scalar evolution optimization pass where the bitwise induction path did not correctly account for `may_be_zero` in its iteration count. This could lead to incorrect replacement of loop final values if the loop's termination condition was met due to potential zero values, even if the loop body executed. The fix ensures that the `may_be_zero` flag is checked on the bitwise induction path, aligning it with other paths that use the iteration count. A new test case, `final-value-bitwise-1.c`, is added to verify this correction.
