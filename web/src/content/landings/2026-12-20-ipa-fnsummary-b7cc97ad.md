---
project: gcc
subsystem: ipa-fnsummary
patch_id: null
tags:
- IPA
- optimization
- switch statement
commit_hash: b7cc97adeb02b256e88bc778366709abef5ee9fe
source_type: github
author: Jan Hubicka
headline: 'ipa-fnsummary: Reuse NE_EXPR conditions and use CNF for switch predicates.'
tldr: IPA summary optimization reuses conditions and improves switch predicate representation
  for better code generation.
impact_score: 5
performance_win: true
breaking_change: false
outcome: committed
primer_expert: This patch modifies `ipa-fnsummary.cc` to improve how switch default
  predicates are generated and represented. The `compute_switch_edge_predicates` function
  now adds an optional `neg_edge_preds` output, enabling `will_be_nonconstant_predicate`
  to check for non-default edges using `NE_EXPR` for singleton cases. When `aggpos.unknown_offset`
  is set, small contiguous runs of singleton cases (span <= 2, total clauses <= min(bound_limit,
  12)) are expanded into `NE_EXPR` clauses. This reuses the switch's non-constant
  `NE_EXPR` conditions, avoiding new `LT_EXPR`/`GT_EXPR` allocations. Additionally,
  `…
primer_glossary:
- term: IPA
  definition: Interprocedural Analysis. A type of analysis in compilers that examines
    the relationships and dependencies between different procedures (functions) in
    a program.
- term: NE_EXPR
  definition: Not Equal Expression. A logical expression that evaluates to true if
    two operands are not equal.
- term: CNF
  definition: Conjunctive Normal Form. A standard way of expressing logical formulas,
    where the formula is an AND of ORs of literals (variables or their negations).
- term: switch predicate
  definition: A condition used to determine which branch to take in a switch statement,
    particularly in optimized code where complex conditions might be generated.
- term: singleton case
  definition: A case in a switch statement that matches only a single value.
- term: LT_EXPR
  definition: Less Than Expression. A logical expression that evaluates to true if
    the first operand is less than the second.
- term: GT_EXPR
  definition: Greater Than Expression. A logical expression that evaluates to true
    if the first operand is greater than the second.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/b7cc97adeb02b256e88bc778366709abef5ee9fe
date: '2026-12-20'
is_stub: false
stub_reason: ''
---

The `ipa-fnsummary` pass now reuses `NE_EXPR` (not equal) conditions and uses CNF (Conjunctive Normal Form) for switch predicates. This optimization constructs default predicates more efficiently, especially for singleton cases, by reusing existing `NE_EXPR` conditions instead of allocating new ones for less-than/greater-than comparisons. The pass also increases the default limit for switch predicate bounds, allowing larger switches to retain their predicates and potentially improve dispatch performance.
