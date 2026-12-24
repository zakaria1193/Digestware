---
project: gcc
subsystem: tree-optimization
patch_id: null
tags:
- tree-optimization
- loop unswitching
- predicate
commit_hash: 02890b13efb5bf9a00f58a609aad19a1dc624674
source_type: github
author: Dominic P
headline: Fix loop unswitching symbolic match for switch predicates
tldr: Loop unswitching now correctly matches switch predicates to avoid folding loop
  conditions incorrectly.
impact_score: 5
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `evaluate_control_stmt_using_entry_checks` function within `tree-ssa-loop-unswitch.cc`
  is responsible for folding loop conditions based on versioning predicates, typically
  derived from switch statements. The previous implementation incorrectly performed
  a symbolic match without strictly requiring the LHS of the folded condition to be
  identical to the LHS of the predicate (operand 0). This allowed incorrect folding
  for conditions like `x <= 3` when the predicate was based on `switch(x)`. The fix
  adds a check to ensure `condition_lhs == predicate_operand_0`, guaranteeing that
  only the versi…
primer_glossary: []
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/02890b13efb5bf9a00f58a609aad19a1dc624674
date: '2026-12-23'
is_stub: false
stub_reason: ''
---

The loop unswitching optimization in GCC incorrectly folded loop conditions when the left-hand side (LHS) of the condition did not match the LHS of the switch predicate. This affected loop conditions involving case ranges, such as `(unsigned) x <= 3`. The fix ensures that the LHS of the condition must match the first operand of the predicate (typically the switch index) for folding to occur, preventing incorrect simplification of loop control statements.
