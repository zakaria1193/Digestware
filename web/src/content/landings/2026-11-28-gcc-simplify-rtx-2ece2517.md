---
project: gcc
subsystem: gcc/simplify-rtx
patch_id: null
tags:
- i386
- bootstrap
- compiler optimization
commit_hash: 2ece2517343c197043f838e0f2a616473512d194
source_type: github
author: Jeff Law
headline: Fix i686 bootstrap by reordering RTX simplification checks
tldr: An uninitialized warning during i686 bootstrapping is fixed by reordering checks
  in simplify-rtx.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: 'The `simplify-rtx` pass, specifically within the `simplify_context::simplify_binary_operation_1`
  function, exhibited an uninitialized warning on i686 during bootstrap. This regression
  was due to the order of checks: it previously attempted to extract `scalar_int_mode`
  before verifying if the mode itself was `HWI_COMPUTABLE_MODE_P`. The patch reorders
  these checks, ensuring the type computability check precedes the mode extraction,
  thus preventing the uninitialized read.'
primer_glossary:
- term: RTX
  definition: Representation of intermediate values in GCC, used internally for transformations
    and optimizations.
- term: simplify-rtx
  definition: A GCC compiler pass that simplifies or optimizes RTX representations.
- term: bootstrap
  definition: The process of building a compiler using an earlier version of itself,
    essential for ensuring the compiler can be self-hosted.
- term: HWI_COMPUTABLE_MODE_P
  definition: A predicate function that checks if a given RTX mode is suitable for
    hardware integer computations.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/2ece2517343c197043f838e0f2a616473512d194
date: '2026-11-28'
is_stub: false
stub_reason: ''
---

A recent change in the `simplify-rtx` pass caused an uninitialized warning when bootstrapping GCC on i686 platforms. The fix involves reordering checks within `simplify_binary_operation_1` to first test if a mode is `HWI_COMPUTABLE_MODE_P` before attempting to extract its scalar integer mode, resolving the bootstrap issue.
