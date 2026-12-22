---
project: gcc
subsystem: auto-profile.cc
patch_id: null
tags:
- optimization
- bugfix
- profiling
commit_hash: 50fcccfc88203c3b5b59932566803a1c3ea86b04
source_type: github
author: Prathamesh Kulkarni
headline: 'auto-profile.cc: Prevent segfault in scale_bb_profile by passing function
  instance.'
tldr: Fixes a crash in automatic profile generation by correctly passing function
  instance information.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This patch addresses a segfault in `auto-profile.cc`'s `scale_bb_profile`
  function. The issue arises when `DECL_SOURCE_FILE` of the current function declaration
  does not align with the filename in the AFDO string table, causing `get_function_instance_by_decl`
  to return `NULL`. The fix modifies `afdo_annotate_cfg` to pass the already computed
  `function_instance` directly to `sample_bb_profile`, thereby bypassing the problematic
  re-computation and lookup.
primer_glossary:
- term: AFDO
  definition: Architecture-specific Feedback-Directed Optimization. A profile-guided
    optimization technique where feedback from a previous run is used to optimize
    future runs.
- term: segmentation fault
  definition: A type of runtime error that occurs when a program accesses a memory
    location that it's not allowed to access.
- term: DECL_SOURCE_FILE
  definition: A GCC internal representation that associates a declaration with its
    source file.
- term: function_instance
  definition: A specific occurrence or representation of a function, potentially used
    in profile-guided optimization contexts to distinguish between different calls
    or versions.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/50fcccfc88203c3b5b59932566803a1c3ea86b04
date: '2026-12-21'
is_stub: false
stub_reason: ''
---

A segmentation fault in `scale_bb_profile` has been resolved by ensuring the correct `function_instance` is passed. Previously, mismatches between `DECL_SOURCE_FILE` and the AFDO string table could lead to `get_function_instance_by_decl` returning NULL, causing the crash. The fix passes a pre-computed `function_instance` to avoid recomputation and the associated error.
