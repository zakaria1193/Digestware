---
project: gcc
subsystem: store-merging
patch_id: null
tags:
- optimization
- store merging
- bugfix
commit_hash: cefa81be51289c48f929234963bcdc5ac873e45d
source_type: github
author: Jakub Jelinek
headline: Fix store merging logic for basic blocks with early exits
tldr: Corrected store merging to accurately handle basic blocks that exit early.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This patch for PR tree-optimization/129565 corrects the `get_status_for_store_merging`
  function in `gimple-ssa-store-merging.cc`. The fix addresses an inaccuracy in determining
  the last statement of a basic block (BB) when the BB is exited early. Previously,
  it relied on `last_stmt` which was only guaranteed to be correct if the entire BB
  was walked. The updated logic now correctly identifies the `last_nondebug_stmt`
  when early exits occur due to `num_statements >= 2` or `num_constructors` being
  set, ensuring correct behavior even when the EH condition is involved.
primer_glossary:
- term: store merging
  definition: A compiler optimization that combines multiple consecutive store operations
    into a single, more efficient store operation.
- term: basic block (BB)
  definition: A sequence of consecutive instructions in a program where control flow
    enters at the beginning and leaves at the end without any halts or possibility
    of branching except at the end.
- term: EH
  definition: Exception Handling. Refers to mechanisms for dealing with runtime errors
    or exceptional conditions.
- term: GIMPLE
  definition: GCC's Internal Manipulation GENErated Representation. An intermediate
    representation used by GCC for optimizations.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/cefa81be51289c48f929234963bcdc5ac873e45d
date: '2026-12-18'
is_stub: false
stub_reason: ''
---

This commit fixes an issue in the store merging optimization (`get_status_for_store_merging`) that occurred when basic blocks had early exits. The previous logic incorrectly assumed the last statement processed was the final non-debug statement. The fix ensures that when a basic block exits early (e.g., due to reaching a statement count limit), the correct last non-debug statement is identified for store merging, preventing incorrect optimization decisions.
