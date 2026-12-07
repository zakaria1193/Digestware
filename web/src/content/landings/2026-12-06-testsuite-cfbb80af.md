---
project: gcc
subsystem: testsuite
patch_id: null
tags:
- testsuite
- x87
- asm goto
commit_hash: cfbb80afc7be9a447a175cb44ac74cd28ea08d8d
source_type: github
author: Uros Bizjak
headline: 'testsuite: Add testcase for PR129268'
tldr: Adds a test case for an x87 code generation bug involving asm goto and register
  stack manipulation.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This commit adds a test case for a bug in the x87 backend related to
  the interaction of `asm goto`, register stack manipulation, and control flow. Specifically,
  it addresses an issue where `compensate_edge` incorrectly emitted `fxch` before
  an `asm goto`, leading to the cancellation of a swap operation by `subst_asm_stack_regs`.
  This resulted in incorrect calculations for floating-point operations.
primer_glossary: []
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/cfbb80afc7be9a447a175cb44ac74cd28ea08d8d
date: '2026-12-06'
is_stub: false
stub_reason: ''
---

A new test case is added to verify a fix for PR129268, an x87 bug where an asm goto with '+t' and '+u' operands caused incorrect calculations. The issue stemmed from compensation code being emitted before the asm goto, canceling a necessary register swap. The fix, implemented in a previous change, ensures compensation code is emitted after the asm goto.
