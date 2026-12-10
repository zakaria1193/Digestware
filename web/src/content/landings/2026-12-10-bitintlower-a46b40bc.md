---
project: gcc
subsystem: bitintlower
patch_id: null
tags:
- optimization
- c++
- bugfix
commit_hash: a46b40bcca7ccecba388d927f4ec37bdd2b47f3b
source_type: github
author: Jakub Jelinek
headline: 'bitintlower: Handle complex large/huge _BitInt PHIs and COMPLEX_CST args
  [PR129424]'
tldr: Fixes miscompilation of complex large/huge _BitInt types in PHI nodes and COMPLEX_CST
  arguments.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `bitintlower` pass in GCC's tree-optimization pipeline is responsible
  for lowering the `_BitInt` type into more fundamental types. This commit corrects
  an issue where `PHI` nodes with complex `_BitInt` types or `COMPLEX_CST` operands
  were not properly handled. Specifically, it ensures that these complex PHIs are
  correctly lowered, preventing potential miscompilations that could arise from skipping
  their processing and subsequently accessing uninitialized variables. The implementation
  involves a refactoring with a lambda to share code between integer and complex constant
  lowering.
primer_glossary:
- term: _BitInt
  definition: A C++ feature providing integer types of arbitrary bit width, where
    the width is specified at compile time.
- term: PHI node
  definition: In SSA (Static Single Assignment) form, a PHI node merges values from
    different control flow paths. It represents a variable that may have different
    definitions depending on which path was taken to reach that point.
- term: COMPLEX_CST
  definition: A constant value representing a complex number within GCC's intermediate
    representation.
- term: gimple_lower_bitint
  definition: A function within GCC's GIMPLE lowering passes that processes and simplifies
    operations involving the _BitInt type.
- term: SSA
  definition: Static Single Assignment form. An intermediate representation where
    every variable is assigned exactly once. This simplifies many optimization algorithms.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/a46b40bcca7ccecba388d927f4ec37bdd2b47f3b
date: '2026-12-10'
is_stub: false
stub_reason: ''
---

This patch addresses a miscompilation issue where PHI nodes involving complex large or huge `_BitInt` types, or `COMPLEX_CST` arguments, were not correctly handled. Previously, such PHIs could be skipped during lowering, leading to the use of uninitialized or incorrect variable declarations. The fix extends the `gimple_lower_bitint` function to properly handle these cases, ensuring correct lowering by moving relevant code into a lambda for reuse.
