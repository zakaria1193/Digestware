---
project: gcc
subsystem: tree-optimization
patch_id: null
tags:
- optimization
- correctness
commit_hash: 5cc7ae9ca9792208a167365cbcb9d1b4b471ab13
source_type: github
author: Kyrylo Tkachov
headline: Fix incorrect folding of signed integer multiplication in chrec_apply
tldr: Correctly applies signed increment shortcut in chrec_apply only when the exact
  product fits the type, preventing incorrect folding and subsequent analysis erro…
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `chrec_apply` function in GCC's tree-chrec.cc optimizes expressions
  of the form `{a, +, b} (x)`. The commit addresses a flaw in its shortcut for signed
  increments. Previously, the product `b*x` was computed using unsigned arithmetic,
  and the check for correctness only verified if the wrapped unsigned result fit into
  the signed type. This commit corrects this by ensuring the shortcut is taken only
  when the exact product, computed using `widest_int`, fits the target type. This
  prevents issues where incorrect folding leads to subsequent passes misinterpreting
  conditions.
primer_glossary:
- term: chrec_apply
  definition: A function in GCC's tree-chrec.cc that simplifies expressions involving
    arithmetic progressions, specifically of the form a + b*x.
- term: widest_int
  definition: The largest integer type available on the target architecture, used
    to perform intermediate calculations to avoid overflow.
- term: folding
  definition: A compiler optimization technique where constant expressions are evaluated
    at compile time rather than runtime.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/5cc7ae9ca9792208a167365cbcb9d1b4b471ab13
date: '2026-11-24'
is_stub: false
stub_reason: ''
---

A bug in chrec_apply allowed incorrect folding of expressions like "a + b*x" by computing the product in an unsigned type and then checking if the wrapped result fits a signed type. This led to incorrect code generation for certain values of `b` and `x`. The fix ensures the shortcut is only taken when the exact product, calculated in the widest integer type, fits within the target type, thus maintaining correctness.
