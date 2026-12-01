---
project: gcc
subsystem: sreal.h
patch_id: null
tags:
- documentation
- typo
- sreal
commit_hash: dfaa4c3a820731a26c1ff3f8b0a162c5fcb28f17
source_type: github
author: Vojtěch Káně
headline: Typo corrected in sreal.h comment
tldr: Fixed a typo in the sreal.h comment for sreal::max, changing 'minimum' to 'maximum'.
impact_score: 1
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This commit fixes a documentation typo in `gcc/sreal.h`. The comment
  for `sreal::max` incorrectly stated 'minimum' instead of 'maximum'. This is a straightforward
  text correction within a header file.
primer_glossary:
- term: sreal.h
  definition: A header file in GCC that likely defines functionality related to 'sreal',
    possibly a shorthand for a specific real number type or representation used internally
    by the compiler.
- term: sreal::max
  definition: A function or member within the `sreal` context that calculates or represents
    the maximum value.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/dfaa4c3a820731a26c1ff3f8b0a162c5fcb28f17
date: '2025-04-30'
is_stub: true
stub_reason: low_score
---

A minor typo in the comment for the `sreal::max` function within the `sreal.h` header file has been corrected. The comment previously referred to the 'minimum' value when it should have referred to the 'maximum'. This change improves documentation accuracy.
