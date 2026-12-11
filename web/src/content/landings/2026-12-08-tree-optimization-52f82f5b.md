---
project: gcc
subsystem: tree-optimization
patch_id: null
tags:
- optimization
- testing
- VRP
commit_hash: 52f82f5b3df523a2982238f2451f4ae6a14a9e3b
source_type: github
author: Andrew MacLeod
headline: Testcase adjusted to verify VRP switch processing
tldr: A testcase for VRP (Value Range Propagation) has been modified to actively check
  its output for switch processing, ensuring correctness after a prior fix.
impact_score: 3
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The testcase `gcc.dg/tree-ssa/vrp113.c` previously only verified that
  the code compiled. This commit enhances it to actively check the output of the Value
  Range Propagation (VRP) pass, specifically its handling of switch statements. By
  disabling early VRP and threading, the test now asserts that VRP produces a specific
  result ('return 3;') which confirms the fix for PR 80603.
primer_glossary:
- term: VRP (Value Range Propagation)
  definition: A compiler optimization pass that determines the range of possible values
    for expressions and variables. This information is used to simplify code and enable
    further optimizations.
- term: tree-ssa
  definition: GCC's intermediate representation that uses Static Single Assignment
    form, making many optimizations easier to implement and analyze.
- term: switch processing
  definition: The compiler's mechanism for handling `switch` statements, which involves
    determining the control flow based on the value of the switch expression.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/52f82f5b3df523a2982238f2451f4ae6a14a9e3b
date: '2026-12-08'
is_stub: true
stub_reason: low_score
---

This commit refines a testcase for the Value Range Propagation (VRP) optimization pass. Previously, the testcase only compiled a function without verifying VRP's switch processing behavior. The update modifies the test to disable early VRP and threading, then asserts that VRP correctly identifies 'return 3;' as the outcome, confirming the fix for PR 80603.
