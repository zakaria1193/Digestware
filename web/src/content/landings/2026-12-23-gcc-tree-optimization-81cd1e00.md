---
project: gcc
subsystem: gcc/tree-optimization
patch_id: null
tags:
- optimization
- gcc
- compiler
commit_hash: 81cd1e0019d49473c8cebf36289f62a6a1a49531
source_type: github
author: Uros Bizjak
headline: 'match.pd: Avoid narrowing arithmetic to bool or enum types'
tldr: GCC's pattern matcher now avoids narrowing arithmetic operations on boolean
  or enum types to prevent incorrect constant folding.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `match.pd` pattern `((W)a op (W)b) & CST -> (W)((a op b) & CST)`
  in GCC's tree-SSA optimization pipeline previously performed arithmetic operations
  like PLUS_EXPR or MINUS_EXPR in the type of `a` even if `a` was an enumeral or boolean
  type. This commit corrects this by performing the operation in an unsigned integer
  type of the same precision. This is necessary because `unsigned_type_for` returns
  boolean/enumeral types unchanged, and explicit conversion to an integer type of
  the same precision is needed to avoid unintended narrowing and incorrect constant
  folding, especially with `-fstric…
primer_glossary:
- term: match.pd
  definition: A file containing patterns used by GCC's pattern-matching engine for
    optimizing GIMPLE intermediate representation code.
- term: GIMPLE
  definition: GCC's internal three-address code representation, used for optimizations.
    It's a lower-level representation than the Language Tree (tree) but higher-level
    than RTL.
- term: tree-SSA
  definition: Static Single Assignment form applied to GCC's intermediate representation
    (tree). It simplifies many optimizations by ensuring each variable is assigned
    a value exactly once.
- term: constant folding
  definition: An optimization technique where expressions with constant operands are
    evaluated at compile time rather than runtime.
- term: -fstrict-enums
  definition: A GCC compilation flag that enforces stricter behavior for enumeration
    types, potentially making them behave more like their underlying integer types.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/81cd1e0019d49473c8cebf36289f62a6a1a49531
date: '2026-12-23'
is_stub: false
stub_reason: ''
---

GCC's pattern matching for arithmetic operations has been updated to prevent incorrect narrowing of results when operands are boolean or enum types. Previously, operations like addition on these types could be narrowed to the operand's type, leading to potential constant folding errors. The change ensures these operations are performed using an equivalent unsigned integer type of the same precision, preserving the expected behavior and fixing a bug related to strict enum handling.
