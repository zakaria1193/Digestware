---
project: gcc
subsystem: tree-optimization
patch_id: null
tags:
- optimization
- pattern matching
- RISC-V
commit_hash: 95ba5bed1ccd14f87b9b0de6daac60a7d97edbf7
source_type: github
author: Kyrylo Tkachov
headline: match.pd folds multiplication-comparison with non-overflowing ranges
tldr: match.pd now folds multiplication-comparison operations when operand ranges
  show no overflow, improving optimization.
impact_score: 5
performance_win: true
breaking_change: false
outcome: committed
primer_expert: The `match.pd` optimization in GCC previously limited the folding of
  `x * C1 == C2` to types with undefined overflow or odd `C1` in wrapping types. This
  commit extends this fold to unsigned types when `C1` is even, provided that the
  `gimple_match_no_overflow_p` predicate is true for the multiplication. This allows
  the fold when the runtime range of `x` guarantees no overflow, enabling transformations
  like `((unsigned short) x) * 8 == 64` to be simplified to `x == 8` after considering
  the range of `x` is `[0, 255]`. This is particularly useful for optimizing bit shifts
  and comparisons on targe…
primer_glossary:
- term: match.pd
  definition: A component of GCC's pattern matching engine used for recognizing and
    transforming specific code patterns within the compiler's intermediate representation.
- term: Folding
  definition: A compiler optimization technique where constant expressions or operations
    that can be determined at compile time are evaluated and replaced with their results.
- term: GIMPLE
  definition: GCC's intermediate representation, a three-address code form used for
    many optimization passes.
- term: RISC-V
  definition: An open-standard instruction set architecture (ISA) based on reduced
    instruction set computing principles.
- term: -Os
  definition: A GCC optimization flag that optimizes for size, often at the expense
    of some performance.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/95ba5bed1ccd14f87b9b0de6daac60a7d97edbf7
date: '2026-12-11'
is_stub: false
stub_reason: ''
---

The `match.pd` pattern matching engine has been enhanced to fold expressions of the form `x * C1 == C2` into `x == C2 / C1` or `false` even when the multiplication might overflow in general. This is now possible when the actual range of `x` guarantees that the multiplication `x * C1` will not overflow. This change improves optimization by allowing more algebraic simplifications, particularly beneficial for targets like RISC-V when using `-Os`.
