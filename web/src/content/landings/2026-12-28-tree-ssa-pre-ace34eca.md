---
project: gcc
subsystem: tree-ssa-pre
patch_id: null
tags:
- optimization
- compiler
commit_hash: ace34eca7d6cc413177802dad730196a15277d66
source_type: github
author: Dominic P
headline: 'tree-ssa-pre: Note non-returning calls at block boundaries'
tldr: PRE pass now correctly identifies calls that may not return when they are the
  last statement in a block.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The tree-ssa-pre pass's `compute_avail` function now considers calls
  that end a basic block and may not return. This addresses a limitation where PRE
  might move a trapping expression before such a call if the CFG didn't explicitly
  show a fall-through edge, leading to incorrect code motion. The fix improves the
  accuracy of availability analysis for expressions following potentially non-returning
  calls.
primer_glossary: []
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/ace34eca7d6cc413177802dad730196a15277d66
date: '2026-12-28'
is_stub: false
stub_reason: ''
---

The PRE (Partial Redundancy Elimination) optimization pass has been updated to recognize calls that might not return, specifically when these calls are the final statement in a basic block. Previously, PRE could incorrectly move code after such calls to before them, leading to traps or incorrect behavior. This change ensures that PRE respects the control flow implications of non-returning calls, preventing such optimizations when necessary. A new test case verifies this fix.
