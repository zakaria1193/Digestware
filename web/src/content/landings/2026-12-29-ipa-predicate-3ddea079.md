---
project: gcc
subsystem: ipa-predicate
patch_id: null
tags:
- ipa
- optimization
- analysis
commit_hash: 3ddea0794dd9b69eaf67937cf14de3d13363f3ec
source_type: github
author: Jan Hubicka
headline: 'ipa-predicate, ipa-fnsummary: Increase clause limit to 64'
tldr: Increases the condition limit in IPA predicates and function summaries from
  32 to 64 to handle more complex conditions precisely.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This commit addresses a limitation in `ipa_predicate::num_conditions`
  and `clause_t` where the maximum number of tracked conditions was 32. For functions
  exhibiting more than 30 dynamic conditions, predicates would overflow and be incorrectly
  simplified to `true`. To resolve this, `clause_t` is widened to `uint64_t`, and
  `ipa_predicate::num_conditions` is increased to 64. The commit also casts clause
  bit shifts to `clause_t` and adds a checking assert in `ipa_predicate::set_to_cond`
  to maintain correctness and prevent potential issues with larger condition sets.
primer_glossary:
- term: IPA
  definition: Inter-Procedural Analysis. Analysis of code across function boundaries
    to enable optimizations.
- term: predicate
  definition: In compiler analysis, a condition or set of conditions that must hold
    true for a particular code path or program state.
- term: function summary
  definition: Information about a function's behavior, such as its effects on program
    state, return values, and side effects, used by IPA.
- term: clause_t
  definition: A data type within GCC's IPA framework used to represent a set of conditions
    or clauses.
- term: uint32_t
  definition: An unsigned integer type that uses 32 bits.
- term: uint64_t
  definition: An unsigned integer type that uses 64 bits.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/3ddea0794dd9b69eaf67937cf14de3d13363f3ec
date: '2026-12-29'
is_stub: false
stub_reason: ''
---

This commit enhances the inter-procedural analysis (IPA) by increasing the maximum number of conditions tracked in `clause_t` from 32 to 64. This prevents functions with more than 30 dynamic conditions from having their predicates inaccurately simplified to 'true' due to overflow. The change also involves widening `clause_t` to `uint64_t` and adding safety checks to ensure correct bit shifting and predicate setting.
