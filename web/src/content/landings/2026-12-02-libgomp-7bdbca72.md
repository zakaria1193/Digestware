---
project: gcc
subsystem: libgomp
patch_id: null
tags:
- libgomp
- compiler warnings
- signedness
commit_hash: 7bdbca72e6c3866dab4d56b6f7da72e143340649
source_type: github
author: Thomas Schwinge
headline: Fix signedness comparison issues in libgomp when using -Wsign-compare
tldr: Corrected signedness comparison warnings in libgomp, improving build robustness
  with strict compiler flags.
impact_score: 3
performance_win: false
breaking_change: false
outcome: committed
primer_expert: These commits address a series of '-Wsign-compare' warnings in libgomp,
  primarily arising from mixing signed 'int' with unsigned 'size_t' or other unsigned
  types. The fixes involve type adjustments or explicit casts to ensure comparisons
  are well-defined, particularly in code paths involving array indexing, length calculations,
  and ternary operators that determine the sign of their results based on operand
  types. These issues would typically manifest when strict compiler warning flags
  are enabled.
primer_glossary: []
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/7bdbca72e6c3866dab4d56b6f7da72e143340649
date: '2026-12-02'
is_stub: true
stub_reason: low_score
---

Several compiler warnings related to signedness comparisons were fixed in libgomp. These issues, triggered by the -Wsign-compare flag, occurred in functions dealing with affinity formatting, target initialization, and task management. The changes ensure consistent integer types are used in comparisons, preventing potential runtime errors and enabling stricter compiler checks.
