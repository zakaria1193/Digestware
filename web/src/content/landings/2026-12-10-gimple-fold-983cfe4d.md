---
project: gcc
subsystem: gimple-fold
patch_id: null
tags:
- optimization
- gimple
- aarch64
commit_hash: 983cfe4da1620deb3fccb56ab15b6a7a44856c86
source_type: github
author: Andrea Pinski
headline: 'gimple-fold: Fix gimple_fold_partial_load_store for MASKED_LOAD without
  lhs'
tldr: Corrects handling of MASKED_LOAD operations without a left-hand side in gimple
  folding.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The function `gimple_fold_partial_load_store` in `gimple-fold.cc` was
  refactored to handle both loads and stores. A prior change inadvertently removed
  a check that returned early if the `lhs` operand was NULL. This was problematic
  for `MASKED_LOAD` operations used in store contexts, where no LHS is expected. This
  commit restores the early return for loads without an LHS by introducing an `is_load`
  parameter to the function, ensuring that loads without an LHS correctly return false,
  while still allowing stores to be processed. The call site for `gimple_fold_call`
  is also adjusted to pass the c…
primer_glossary:
- term: gimple-fold
  definition: A GCC optimization pass that attempts to simplify or evaluate constant
    expressions at the GIMPLE (Generic Intermediate Representation) level.
- term: GIMPLE
  definition: GCC's Generic Intermediate Representation, a three-address code form
    used for optimization before generating RTL.
- term: MASKED_LOAD
  definition: An operation that loads data from memory using a mask, typically used
    in vector processing to load only specific elements.
- term: LHS
  definition: Left-Hand Side. In an assignment or operation, the variable or memory
    location that receives the result.
- term: RTL
  definition: Register Transfer Language. An intermediate representation used by GCC
    for machine-dependent optimizations.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/983cfe4da1620deb3fccb56ab15b6a7a44856c86
date: '2026-12-10'
is_stub: false
stub_reason: ''
---

A bug in GCC's gimple folding logic, specifically in `gimple_fold_partial_load_store`, failed to correctly handle `MASKED_LOAD` operations that lack a left-hand side (LHS). Previously, a commit removed a check that returned early for null LHS, causing issues when `MASKED_LOAD` was used for stores. This fix reintroduces the check, distinguishing between loads and stores by using an `is_load` flag, ensuring that `MASKED_LOAD`s without an LHS are correctly processed as stores without attempting to access a non-existent LHS.
