---
project: gcc
subsystem: gcc/ipa-fnsummary
patch_id: null
tags:
- optimization
- ipa
- compiler bug
- performance
commit_hash: 7e631539fcada738e8fb5479cad1703f808ab4b0
source_type: github
author: Jan Hubicka
headline: 'ipa-fnsummary: Preserve unspecialized call times in nonspecialized_time'
tldr: Fixes incorrect estimation of call sizes and times in inter-procedural analysis
  by preserving unspecialized call data.
impact_score: 4
performance_win: true
breaking_change: false
outcome: committed
primer_expert: The `ipa-fnsummary` pass in GCC, responsible for summarizing function
  behavior for interprocedural optimization, had an incorrect calculation for `nonspecialized_time`.
  The functions `estimate_calls_size_and_time` and `estimate_calls_size_and_time_1`
  were applying the same set of truths when computing this value, leading to inaccurate
  estimates. This patch modifies these functions to correctly accumulate un-devirtualized
  `call_stmt_time` and to evaluate execution based on `nonspec_possible_truths`, thus
  preserving accurate `nonspecialized_time` for calls that are not devirtualized.
  This also…
primer_glossary:
- term: Interprocedural Analysis (IPA)
  definition: A type of program analysis that examines function calls and data flow
    across multiple functions within a program, rather than analyzing each function
    in isolation. It enables more powerful optimizations.
- term: ipa-fnsummary
  definition: A GCC compiler pass that gathers and summarizes information about function
    calls, sizes, and execution times to aid in interprocedural optimizations.
- term: nonspecialized_time
  definition: In the context of IPA, this metric represents the estimated execution
    time of a call site assuming no specific optimizations or devirtualizations have
    been applied.
- term: devirtualization
  definition: An optimization technique where a virtual function call (a call through
    a function pointer or virtual table) is replaced with a direct, non-virtual call
    because the compiler can determine the exact function being called at compile
    time.
- term: truths
  definition: In IPA, 'truths' refers to a set of boolean conditions or assumptions
    about program execution (e.g., 'this pointer is never null') that the compiler
    uses to make optimization decisions.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/7e631539fcada738e8fb5479cad1703f808ab4b0
date: '2026-12-20'
is_stub: false
stub_reason: ''
---

This commit corrects a bug in GCC's inter-procedural analysis (IPA) where the estimation of call sizes and times was inaccurate. The function `estimate_calls_size_and_time` incorrectly applied a set of 'truths' (conditions or assumptions) when calculating `nonspecialized_time`. The fix involves passing and accumulating the un-devirtualized call time before devirtualization, ensuring that `nonspecialized_time` accurately reflects call costs even when specialized. A new test case is added to verify the fix.
