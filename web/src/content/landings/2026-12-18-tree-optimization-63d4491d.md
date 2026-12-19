---
project: gcc
subsystem: tree-optimization
patch_id: null
tags:
- optimization
- affine arithmetic
- unsigned integers
commit_hash: 63d4491d37d5933fa875335aa9d701f9e62d239b
source_type: github
author: Richard Biener
headline: Affine combination rest handling uses unsigned arithmetic.
tldr: Ensures that affine combination 'rest' values are materialized using unsigned
  arithmetic.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This patch updates `aff_combination_scale`, `aff_combination_add_elt`,
  and `aff_combination_convert` in `tree-affine.cc` to correctly handle the 'rest'
  component of affine combinations. Previously, these operations might have used signed
  arithmetic, potentially leading to issues when 'rest' values were materialized.
  The changes enforce the use of unsigned types for scaling and accumulating to 'rest',
  and ensure that the conversion of 'rest' results in an unsigned type or `sizetype`,
  thereby preventing potential signed overflow UB and ensuring correct representation
  of the remainder.
primer_glossary:
- term: tree-optimization
  definition: A phase in GCC's compilation pipeline that operates on the Tree Intermediate
    Representation (IR) to perform various optimizations.
- term: affine combination
  definition: A mathematical structure representing linear combinations of variables
    and constants, used in compiler analysis for loop optimizations.
- term: materialized
  definition: In compiler terms, 'materializing' a value means generating the actual
    code or data structure that represents that value.
- term: unsigned arithmetic
  definition: Arithmetic operations performed on unsigned integer types, where overflow
    wraps around without causing undefined behavior.
- term: sizetype
  definition: A GCC internal type that corresponds to the size of objects in memory,
    typically `size_t`.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/63d4491d37d5933fa875335aa9d701f9e62d239b
date: '2026-12-18'
is_stub: false
stub_reason: ''
---

This commit refines the handling of 'rest' values in affine combinations by ensuring they are materialized using unsigned arithmetic. This addresses issues where the scaling and accumulation to the 'rest' component, as well as its final conversion, could lead to incorrect results or undefined behavior if standard signed arithmetic was used. The changes in `tree-affine.cc` utilize unsigned types for these operations, aligning with correct intermediate representation handling.
