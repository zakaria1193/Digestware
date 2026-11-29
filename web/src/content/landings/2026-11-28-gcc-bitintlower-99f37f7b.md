---
project: gcc
subsystem: gcc/bitintlower
patch_id: null
tags:
- gcc
- compiler bug
- bit manipulation
commit_hash: 99f37f7bea158264478c47a918ef06a9d777095e
source_type: github
author: Jakub Jelinek
headline: Fix bitint lowerings for CLZ/CTZ with zero argument to avoid loop verification
  ICE.
tldr: Corrects handling of zero-argument CLZ/CTZ builtins within loops to prevent
  compiler crashes by properly placing unreachable code.
impact_score: 5
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `gimple-lower-bitint.cc`'s `bitint_large_huge::lower_bit_query`
  function incorrectly handled the `__builtin_unreachable()` call when lowering one-argument
  `IFN_CLZ` or `IFN_CTZ` for a zero input. This unreachable block inherited the `loop_father`
  of the surrounding loop, causing loop verification to fail (ICE) in certain loop
  contexts. The fix explicitly assigns this block to `get_loop(cfun, 0)`, classifying
  it as part of the artificial loop 0, which is appropriate for a `noreturn` block.
primer_glossary:
- term: CLZ/CTZ
  definition: Count Leading Zeros (CLZ) and Count Trailing Zeros (CTZ) are bitwise
    operations that count the number of zero bits from the most significant or least
    significant bit, respectively, until the first set bit is encountered. These are
    often implemented as built-in functions.
- term: bitintlower
  definition: A GCC pass responsible for lowering or transforming arbitrary-precision
    integer (bit-int) types into lower-level representations.
- term: ICE
  definition: Internal Compiler Error. A crash within the compiler during translation,
    usually indicating a bug in the compiler's logic.
- term: loop_father
  definition: In GCC's control flow graph analysis, this refers to the parent loop
    in a nested loop structure. Correctly identifying loop hierarchies is crucial
    for many optimizations.
- term: __builtin_unreachable
  definition: A GCC built-in function that informs the compiler that the code path
    following this point will never be executed. This can enable further optimizations.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/99f37f7bea158264478c47a918ef06a9d777095e
date: '2026-11-28'
is_stub: false
stub_reason: ''
---

This commit addresses an issue in GCC's `bitintlower` pass where the lowering of one-argument `__builtin_clz` and `__builtin_ctz` for a zero input could cause a loop verification ICE (Internal Compiler Error). The problem arose because the basic block containing `__builtin_unreachable()` inherited the loop father of its surrounding code, leading to incorrect loop analysis. The fix moves this unreachable block to the artificial loop 0, resolving the ICE and ensuring correct loop behavior.
