---
project: gcc
subsystem: combine
patch_id: null
tags:
- optimization
- rtl-optimization
- bugfix
commit_hash: cd34fa6d0e430c0619cf8c5cd7586be742113b5f
source_type: github
author: liuhongt
headline: Prevent `known_cond` simplification in memory or trapping expressions
tldr: Fixes `known_cond` to avoid simplifying expressions within memory accesses or
  potentially trapping code, preventing crashes.
impact_score: 6
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `known_cond` function in `combine.cc` is modified to avoid simplifying
  expressions that are part of a `MEM` or are otherwise marked as potentially trapping.
  The original behavior incorrectly simplified parts of an `if_then_else` where an
  arm was a `MEM` or a divisor, even if that arm would not be executed. This could
  lead to incorrect address computations or faults if the simplified expression was
  evaluated. The change adds checks to ensure that such potentially harmful simplifications
  are not performed, particularly when `MEM_NOTRAP_P` might be misleading or insufficient.
primer_glossary:
- term: combine pass
  definition: A GCC optimization pass that performs local code optimizations, often
    by simplifying or rewriting instruction sequences (RTL).
- term: known_cond
  definition: A specific optimization function within GCC's combine pass that simplifies
    conditional code based on known values.
- term: MEM
  definition: In GCC's RTL, represents a memory access operation.
- term: trap
  definition: An unexpected condition (like division by zero or illegal instruction)
    that causes a program to stop execution abruptly and transfer control to the operating
    system.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/cd34fa6d0e430c0619cf8c5cd7586be742113b5f
date: '2026-12-27'
is_stub: false
stub_reason: ''
---

This commit prevents the `known_cond` optimization in GCC's combine pass from simplifying expressions located within memory addresses or other operations that could trap. Previously, `known_cond` could incorrectly modify these critical sections, leading to faults when an instruction was moved or when a memory operand's address was evaluated. The fix ensures that such simplifications are only applied when it's safe and does not introduce potential runtime errors.
