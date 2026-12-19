---
project: gcc
subsystem: tree-optimization
patch_id: null
tags:
- optimization
- codegen
- UB
commit_hash: b3f22367d4b1ac69cab14212ce783e3c1e4574a9
source_type: github
author: Richard Biener
headline: Fix affine combination to GENERIC for signed overflow
tldr: Correctly handle affine combinations in GENERIC to prevent signed overflow UB.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This commit addresses PR tree-optimization/129425 by correcting the
  `aff_combination_to_tree` function in `tree-affine.cc`. It ensures that when rebuilding
  a GENERIC tree from an affine combination, unsigned arithmetic is used for accumulation
  and scaling to avoid signed overflow UB. This impacts invariant motion and other
  optimizations that rely on accurate affine expression evaluation.
primer_glossary: []
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/b3f22367d4b1ac69cab14212ce783e3c1e4574a9
date: '2026-12-18'
is_stub: false
stub_reason: ''
---

This change fixes a misbehavior in aff_combination_to_tree that could generate signed overflow undefined behavior. By rebuilding the GENERIC tree using wrapping unsigned arithmetic for accumulation and scaling, the compiler now correctly handles affine combinations, preventing miscompilation in cases like invariant motion.
