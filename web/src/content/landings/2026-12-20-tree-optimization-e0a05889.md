---
project: gcc
subsystem: tree-optimization
patch_id: null
tags:
- optimization
- alignment
- loop optimization
- compiler
commit_hash: e0a058895b50bcc45f624a68e042a418f4fe08a2
source_type: github
author: Kyrylo Tkachov
headline: Consider alignment for reference parameters in loop optimizations
tldr: Fixes loop optimizations to correctly assess alignment of reference parameters,
  preventing crashes.
impact_score: 5
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The function `tree_could_trap_1` in `tree-eh.cc` determines if an access
  might trap. It previously treated accesses via reference parameters or `this` pointers
  as non-trapping, assuming the object's existence was sufficient. However, it failed
  to account for alignment. For example, a vector load requiring 16-byte alignment,
  guarded by a check on `a[i]`, could be incorrectly hoisted by LIM (Loop Invariant
  Motion) to the loop preheader. If `b.a` was not 16-byte aligned, this hoisted load
  would trap. This patch modifies `whole_object_param_size` to accept an `ALIGN` parameter
  and updates `tree_c…
primer_glossary:
- term: alignment
  definition: The requirement that data be stored at memory addresses that are multiples
    of a certain value (e.g., 4-byte alignment for integers, 16-byte alignment for
    vector loads). Accessing misaligned data can cause performance penalties or processor
    exceptions.
- term: reference parameter
  definition: A function parameter passed by reference, meaning the function receives
    a direct alias to the original variable rather than a copy. In C++, this is typically
    done using '&'.
- term: LIM
  definition: Loop Invariant Motion. A compiler optimization that moves computations
    or memory accesses out of a loop if their results do not change between loop iterations.
- term: vectorizer
  definition: A compiler component that transforms loops operating on scalar data
    into loops operating on multiple data elements simultaneously using special vector
    instructions.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/e0a058895b50bcc45f624a68e042a418f4fe08a2
date: '2026-12-20'
is_stub: false
stub_reason: ''
---

The `tree_could_trap_1` optimization incorrectly assumed that accesses through reference parameters or `this` pointers were always safe and non-trapping, without considering alignment requirements. This led to incorrect hoisting of memory accesses out of guards in loop optimizations. For instance, a vectorized load requiring specific alignment could trap if the reference parameter's alignment was insufficient. This change ensures that accesses are only considered non-trapping if their assumed alignment does not exceed the guarantee provided by the parameter type and offset, preventing potential crashes due to misaligned loads.
