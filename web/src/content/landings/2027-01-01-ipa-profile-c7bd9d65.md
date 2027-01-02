---
project: gcc
subsystem: ipa-profile
patch_id: null
tags:
- optimization
- ipa
- profiling
commit_hash: c7bd9d65c1fcd1bb6f76c7cbd8fed78c517d7aca
source_type: github
author: Jan Hubicka
headline: 'ipa-profile: Use nonzero_p() for profile count checks'
tldr: Replaces direct profile count zero checks with nonzero_p() for accuracy.
impact_score: 5
performance_win: false
breaking_change: false
outcome: committed
primer_expert: In `ipa-profile.cc`, both `ipa_propagate_frequency_1` and `ipa_propagate_frequency`
  now use `nonzero_p()` when checking edge and node counts, respectively. This replaces
  direct comparisons with `profile_count::zero()`, ensuring that counts considered
  non-zero are truly greater than zero, and avoids misinterpreting adjusted or AFDO-zero
  values, especially when `get_hot_bb_threshold()` is zero.
primer_glossary:
- term: IPA-profile
  definition: Interprocedural Analysis Profiling. This pass uses profile information
    gathered during runtime execution to guide compile-time optimizations.
- term: profile count
  definition: A value representing the frequency or number of times a particular code
    element (like a basic block or edge) is executed, determined by runtime profiling.
- term: AFDO
  definition: Architecture-specific Function Description Output. A type of profile-guided
    optimization that uses instrumented execution data.
- term: nonzero_p()
  definition: A function that returns true if a profile count is strictly greater
    than zero, used to check for actual execution frequency.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/c7bd9d65c1fcd1bb6f76c7cbd8fed78c517d7aca
date: '2027-01-01'
is_stub: false
stub_reason: ''
---

This commit improves the accuracy of the Interprocedural Analysis (IPA) profiling pass by using the `nonzero_p()` function instead of directly comparing against `profile_count::zero()`. The previous method incorrectly treated adjusted and AFDO zero counts as non-zero, potentially marking globally-zero nodes as hot when the threshold was zero. Using `nonzero_p()` ensures that only genuinely non-zero counts are considered, preventing misclassification of nodes.
