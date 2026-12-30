---
project: gcc
subsystem: ipa-fnsummary, ipa-inline
patch_id: null
tags:
- IPA
- optimization
- inlining
- control-flow analysis
commit_hash: af2fbb6724212c9d188a74528e33060c92063b82
source_type: github
author: Jan Hubicka
headline: 'ipa-fnsummary, ipa-inline: Add loop_not_looping hint for loops with unreachable
  backedges.'
tldr: New `loop_not_looping` hint identifies loops with unreachable backedges for
  better inlining.
impact_score: 5
performance_win: true
breaking_change: false
outcome: committed
primer_expert: This commit introduces `INLINE_HINT_loop_not_looping`, a new hint generated
  by `ipa-fnsummary` and consumed by `ipa-inline`. It detects loops where all backedges
  are unreachable, implying the loop will never execute. This is achieved by computing
  a combined backedge predicate and storing it in `ipa_fn_summary::loop_not_looping`.
  The `ipa_call_estimates` structure is augmented to hold `loops_not_looping`, and
  `ipa-inline.cc` uses this hint in `apply_hints` and `edge_badness`. Tests cover
  basic computation, LTO streaming, and use with `strchr_loop` patterns.
primer_glossary:
- term: ipa-fnsummary
  definition: An interprocedural analysis pass in GCC that summarizes information
    about functions, used for subsequent optimization passes like inlining.
- term: ipa-inline
  definition: The interprocedural inlining pass in GCC, responsible for deciding which
    functions to inline and performing the inlining transformation.
- term: backedge
  definition: An edge in a control flow graph that goes from a node to one of its
    ancestors, typically indicating the end of a loop body and the start of the next
    iteration.
- term: LTO
  definition: Link-Time Optimization. A compilation technique where optimization is
    performed across multiple source files during the linking stage, allowing for
    more global analysis and optimization.
- term: INLINE_HINT_loop_not_looping
  definition: An interprocedural hint indicating that a loop within a function is
    determined to likely not execute any iterations due to unreachable backedges.
    This information is used to guide inlining decisions.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/af2fbb6724212c9d188a74528e33060c92063b82
date: '2026-12-29'
is_stub: false
stub_reason: ''
---

GCC now introduces a new interprocedural hint, `INLINE_HINT_loop_not_looping`, to identify loops whose backedges become unreachable. This information is computed by `ipa-fnsummary` and used by `ipa-inline` to improve inlining decisions. Several new test cases verify the computation and streaming of this hint, especially in LTO scenarios.
