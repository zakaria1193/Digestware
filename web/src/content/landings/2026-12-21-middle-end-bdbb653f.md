---
project: gcc
subsystem: middle-end
patch_id: null
tags:
- cleanup
- performance
- floating point
commit_hash: bdbb653f846f5d4b49342f9552c4f92a83a84f49
source_type: github
author: Roger Sayle
headline: 'middle-end: Inline one-line functions in real.h for consistency and performance.'
tldr: GCC's real.h helper functions are now inlined, improving consistency and minor
  performance gains.
impact_score: 2
performance_win: true
breaking_change: false
outcome: committed
primer_expert: This is a cleanup refactoring of helper functions in `gcc/real.h` and
  `gcc/real.cc`. Functions like `real_isinf`, `real_isnan`, `real_issignaling_nan`,
  `real_isfinite`, `real_isneg`, `real_iszero`, and `real_isnegzero` were inconsistently
  defined, with some inlined in the header and others having external definitions
  in the source file. This patch moves all of them to `real.h` as inline functions,
  ensuring consistent behavior and potential performance improvements by avoiding
  function call overhead for these simple operations. This was split from work related
  to `__builtin_isnormal`.
primer_glossary:
- term: inline function
  definition: A function whose code is inserted directly at the call site by the compiler,
    rather than being called through a standard function call mechanism. This can
    improve performance by reducing function call overhead.
- term: external implementation
  definition: A function definition that resides in a separate source file and is
    linked into the final executable. This contrasts with inline functions, which
    are defined directly within header files or compiled into the caller's object
    file.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/bdbb653f846f5d4b49342f9552c4f92a83a84f49
date: '2026-12-21'
is_stub: true
stub_reason: low_score
---

This commit inlines several short helper functions from `real.h` that were previously defined with external implementations in `real.cc`. This change improves code consistency and provides minor performance benefits by eliminating function call overhead. The behavior of the affected functions, such as `real_isinf` and `real_isnan`, remains unchanged.
