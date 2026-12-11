---
project: gcc
subsystem: tree-optimization
patch_id: null
tags:
- optimization
- tail recursion
- exception handling
commit_hash: c354e9c1c790fcbea5e5c9dc2adacf94fe2ef400
source_type: github
author: Kyrylo Tkachov
headline: Tail call elimination avoids moving trapping statements
tldr: Tail call elimination now prevents moving statements that could trap (e.g.,
  division by zero) before the call, avoiding runtime exceptions.
impact_score: 5
performance_win: false
breaking_change: false
outcome: committed
primer_expert: In `tree-tailcall.cc`, the `find_tail_calls` function would queue post-call
  statements for hoisting before the call if they were independent of the call's return
  value. This commit adds a check using `gimple_could_trap_p` to ensure that such
  statements are not moved if they could cause a trap (e.g., floating-point operations
  with `-ftrapping-math`, signed overflow with `-ftrapv`, or division by zero). This
  prevents runtime exceptions but might forgo tail recursion elimination if the statement
  is essential for the transformation.
primer_glossary:
- term: Tail Call Elimination
  definition: An optimization technique where a function call that is the last operation
    in a function (a tail call) is replaced with a jump, effectively turning recursion
    into iteration and saving stack space.
- term: Trapping Statement
  definition: A statement in the code that, when executed, can cause a runtime exception
    or trap (e.g., division by zero, overflow with trapping enabled). `gimple_could_trap_p`
    is a GCC internal function to detect such statements.
- term: SIGFPE
  definition: A POSIX signal indicating a floating-point exception, often caused by
    operations like division by zero or overflow.
- term: GIMPLE
  definition: GCC's internal three-address code representation, which is generated
    from the tree-based intermediate representation and is used for many optimization
    passes.
- term: tree-tailcall.cc
  definition: GCC source file implementing the tail call optimization pass.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/c354e9c1c790fcbea5e5c9dc2adacf94fe2ef400
date: '2026-11-12'
is_stub: false
stub_reason: ''
---

The tail call elimination pass in GCC has been modified to avoid moving statements that might trap before a tail call. Previously, statements that did not depend on the call's result were queued to be moved before the call, but their potential to trap (e.g., due to division by zero or signed overflow) was not checked. This change prevents runtime exceptions like SIGFPE by ensuring such statements remain after the call, though it may slightly reduce the opportunities for tail recursion elimination in some cases.
