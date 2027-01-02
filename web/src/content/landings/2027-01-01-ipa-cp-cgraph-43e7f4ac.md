---
project: gcc
subsystem: ipa-cp, cgraph
patch_id: null
tags:
- ipa-cp
- cgraph
- profiling
- bugfix
commit_hash: 43e7f4acd17cf9ecc69deba30715735ec202854a
source_type: github
author: Jan Hubicka
headline: IPA-CP and CGraph check initialization before summing IPA counts
tldr: Prevents uninitialized IPA counts from corrupting sums, avoiding 'Invalid sum'
  errors.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This patch introduces checks for `ipa().initialized_p()` in `ipa-cp.cc`'s
  `analyze_clone_icoming_counts` and `adjust_clone_incoming_counts`, and in `cgraph.cc`'s
  `cgraph_node::dump` for incoming edges and aliases. This prevents accumulation of
  uninitialized `.ipa()` counts from satisfying `initialized_p()` on GUESSED_LOCAL
  edges or aliases, which could otherwise poison the sum of caller counts. This guards
  against spurious uninitialized values appearing in dump outputs and potentially
  affecting subsequent IPA analyses.
primer_glossary:
- term: IPA
  definition: Interprocedural Analysis. A compiler technique that analyzes and optimizes
    code across function boundaries, considering the interactions between different
    functions.
- term: CGraph
  definition: Call Graph. A data structure representing the call relationships between
    functions in a program. In GCC, it's used by the interprocedural analysis passes.
- term: initialized_p()
  definition: A method indicating whether a profile count or related data structure
    has been initialized with valid data, as opposed to holding default or uninitialized
    values.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/43e7f4acd17cf9ecc69deba30715735ec202854a
date: '2027-01-01'
is_stub: false
stub_reason: ''
---

This commit adds a check for `ipa().initialized_p()` before summing IPA counts in `ipa-cp.cc` and `cgraph.cc`. Previously, a local or aliased edge with an uninitialized IPA count could contaminate the total sum, leading to incorrect values and potentially printing "Invalid sum of caller counts uninitialized" during debugging. The fix ensures that only initialized IPA counts are used in these sums, maintaining data integrity.
