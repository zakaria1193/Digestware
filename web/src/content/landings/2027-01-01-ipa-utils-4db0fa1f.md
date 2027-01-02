---
project: gcc
subsystem: ipa-utils
patch_id: null
tags:
- ipa-utils
- profiling
- optimization
commit_hash: 4db0fa1f4d1eb9fb40820c921d9d7f8daf54e01b
source_type: github
author: Jan Hubicka
headline: IPA-Utils uses scaled source count for edge probability merging
tldr: Fixes corrupted branch probabilities by using scaled source counts during profile
  merging.
impact_score: 4
performance_win: true
breaking_change: false
outcome: committed
primer_expert: In `ipa_merge_profiles` when `srcscale` is true, the calculation of
  the sum correctly used `dstbb->count.ipa() + srccount.ipa()`. However, the probability
  weight for `srce->probability` was based on the unscaled `srcbb->count.ipa()`. This
  commit corrects this by using the scaled `srccount.ipa()` for the probability weight,
  ensuring that merged branch probabilities, including those for unconditional edges,
  are computed accurately based on the scaled profile information.
primer_glossary:
- term: IPA
  definition: Interprocedural Analysis. A compiler technique that analyzes and optimizes
    code across function boundaries, considering the interactions between different
    functions.
- term: Edge probability
  definition: The likelihood that control flow will transfer from one basic block
    or edge to another, typically derived from profile data.
- term: srcscale
  definition: A flag or parameter indicating that scaling factors should be applied
    to source-side profile counts during merging operations.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/4db0fa1f4d1eb9fb40820c921d9d7f8daf54e01b
date: '2027-01-01'
is_stub: false
stub_reason: ''
---

This commit corrects how edge probabilities are merged in `ipa_merge_profiles` within the `ipa-utils` library. When `srcscale` was true, the sum was correctly computed using scaled counts, but the weight for `srce->probability` incorrectly used unscaled source counts. This led to corrupted merged branch probabilities, including unconditional edges. The fix ensures that the scaled source count is used when weighting `srce->probability`, maintaining accuracy.
