---
project: gcc
subsystem: gcc/middle-end
patch_id: null
tags:
- optimization
- floating-point
- builtins
commit_hash: 1d3e97ed6f57bd8ce11611e7f1d9e48abf1e2fe5
source_type: github
author: Roger Sayle
headline: Fold __builtin_isnormal at compile time for floating-point types.
tldr: Compile-time evaluation of __builtin_isnormal now supports various floating-point
  types.
impact_score: 5
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This patch revises the constant folding of `__builtin_isnormal` within
  `fold-const-call.cc`. It introduces a new function, `real_isnormal`, in `real.cc`
  and `real.h` to handle the evaluation of this intrinsic at compile time. The implementation
  uses similar idioms to existing `signbit` and `isinf` constant folding cases and
  adds support for decimal floating point types. The test suite is expanded with five
  new cases to cover different floating-point characteristics and target specifics,
  addressing PR middle-end/129580.
primer_glossary:
- term: constant folding
  definition: A compiler optimization technique that evaluates constant expressions
    at compile time rather than runtime.
- term: __builtin_isnormal
  definition: A GCC intrinsic function that checks if a floating-point number is a
    normal number (i.e., not zero, infinity, or NaN).
- term: constexpr
  definition: A C++ keyword that specifies that a variable or function can be evaluated
    at compile time.
- term: NaN
  definition: Not a Number. A special floating-point value representing an undefined
    or unrepresentable result, such as from an invalid operation.
- term: Inf
  definition: Infinity. A special floating-point value representing a value too large
    to be represented.
- term: denormal
  definition: A subnormal number, a floating-point number with a smaller magnitude
    than the smallest normalized number, used to extend the representable range close
    to zero.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/1d3e97ed6f57bd8ce11611e7f1d9e48abf1e2fe5
date: '2026-12-18'
is_stub: false
stub_reason: ''
---

The constant folding of `__builtin_isnormal` has been improved to evaluate this intrinsic at compile time for various floating-point types. This change ensures consistent behavior with C++'s `constexpr` and avoids potential issues on targets that define `isnormal` patterns. Support has been extended to include decimal floating-point types and various configurations of Inf/NaN and denormal support, with new test cases added to cover these scenarios.
