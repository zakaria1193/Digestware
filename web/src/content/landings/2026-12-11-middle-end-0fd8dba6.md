---
project: gcc
subsystem: middle-end
patch_id: null
tags:
- optimization
- integer types
commit_hash: 0fd8dba6985eeb729408cc296d0b21ad7fa11153
source_type: github
author: Naveen
headline: 'middle-end: Fix _BitInt switch conversion'
tldr: Corrects incorrect folding of switch indices involving _BitInt types after widening.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: In `tree-switch-conversion.cc`, the `gen_log2` function's handling
  of `IFN_FFS` for `_BitInt` types was problematic. When the exponential index transform
  widened the switch index, the subsequent operations in `gen_log2` (specifically
  the IFN_FFS calculation and subtraction) used the original, narrower `_BitInt` type.
  This allowed VRP to incorrectly fold the transformed index by applying a wider range
  to a type that couldn't represent it. This patch ensures these operations are performed
  in the widened type, and the final exponent is converted back to the original `_BitInt`
  type.
primer_glossary:
- term: _BitInt
  definition: A C++ feature that allows for integer types of arbitrary bit width,
    enabling more precise control over memory usage and arithmetic.
- term: VRP
  definition: Value Range Propagation, a compiler optimization pass that tracks the
    possible range of values for variables to simplify expressions and eliminate redundant
    computations.
- term: IFN_FFS
  definition: Instruction for finding the first set bit, often used in logarithm calculations.
- term: switch conversion
  definition: A compiler optimization that transforms switch statements into more
    efficient control flow structures, potentially using jump tables or conditional
    branches.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/0fd8dba6985eeb729408cc296d0b21ad7fa11153
date: '2026-12-11'
is_stub: false
stub_reason: ''
---

This commit fixes an issue in switch conversion where widening the switch index for `IFN_FFS` by the exponential index transform could lead to incorrect folding. The `gen_log2` function previously used the original index type for subtractions, causing VRP to apply a wider result range to a narrow `_BitInt` type. The fix computes the `IFN_FFS` and subtraction using the widened type before converting the exponent back to the original switch-index type.
