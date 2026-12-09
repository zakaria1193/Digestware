---
project: gcc
subsystem: openmp
patch_id: null
tags:
- openmp
- compiler-error
commit_hash: e1a6aabf90c4038a8b34c0296314c460fb468fbb
source_type: github
author: Chung-Lin Tang
headline: 'OpenMP: Fix ICE on invalid iterator maps'
tldr: Correctly handles invalid iterator maps in OpenMP to prevent compiler internal
  errors.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This change affects the OpenMP frontend, specifically within the clause
  processing logic in `c-typeck.cc` (for C) and `semantics.cc` (for C++). When invalid
  iterator maps are provided in OpenMP pragmas, the existing error handling incorrectly
  returned an `error_mark_node` instead of signaling removal. This commit modifies
  the error handling to use `remove = true`, which is the intended way to discard
  invalid clauses or constructs, thus preventing an ICE during semantic analysis of
  OpenMP constructs.
primer_glossary: []
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/e1a6aabf90c4038a8b34c0296314c460fb468fbb
date: '2026-12-09'
is_stub: false
stub_reason: ''
---

This patch resolves an Internal Compiler Error (ICE) that occurred when OpenMP encountered invalid iterator maps. Previously, the compiler returned an error node instead of properly marking the map for removal. The fix involves adjusting the code to set 'remove = true' when an error is detected, ensuring cleaner handling and preventing the ICE.
