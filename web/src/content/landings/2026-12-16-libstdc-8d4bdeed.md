---
project: gcc
subsystem: libstdc++
patch_id: null
tags:
- libstdc++
- SIMD
- bugfix
- arithmetic
commit_hash: 8d4bdeed23d280cea0f769df8e7b0f0d52ae4125
source_type: github
author: Matthias Kretz
headline: Fix division by zero in SIMD vector modulo for non-power-of-2 sizes
tldr: Corrects division-by-zero errors in libstdc++'s SIMD vector modulo operations
  for non-power-of-2 vector sizes.
impact_score: 5
performance_win: false
breaking_change: false
outcome: committed
primer_expert: Within `libstdc++-v3/include/bits/simd_vec.h`, the `__select_impl`
  function is used to implement element-wise operations on SIMD vectors. For operations
  like modulo (%), where a divisor is involved, padding elements of the vector (which
  are not part of the actual data but are present due to SIMD vector size alignment)
  need to be handled consistently. In cases where the vector size is not a power of
  two, the padding elements of the divisor could be default-initialized to zero, causing
  a division-by-zero error when `%` was applied during constant propagation or within
  constant expressions. This…
primer_glossary:
- term: SIMD
  definition: Single Instruction, Multiple Data. A class of parallel computers in
    Flynn's taxonomy. SIMD refers to processors that can perform the same operation
    on multiple data points simultaneously, often used for multimedia and scientific
    computations.
- term: vector
  definition: In the context of SIMD, a vector is a data structure holding multiple
    elements of the same type, processed in parallel by SIMD instructions.
- term: modulo operator (%)
  definition: An arithmetic operator that returns the remainder of a division. For
    example, `10 % 3` equals `1`.
- term: padding elements
  definition: In SIMD vectors or other fixed-size data structures, padding elements
    are extra bytes or words added to meet alignment requirements or to fill out the
    vector to a specific size (often a power of two). These elements are not part
    of the intended data but must be handled correctly by operations.
- term: constant propagation
  definition: An optimization technique where the compiler evaluates expressions with
    constant operands at compile time and replaces the expression with its computed
    value.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/8d4bdeed23d280cea0f769df8e7b0f0d52ae4125
date: '2026-12-16'
is_stub: false
stub_reason: ''
---

A division-by-zero bug in libstdc++'s handling of the modulo operator (%) for SIMD vectors with sizes that are not powers of two has been fixed. Previously, padding elements in these vectors were not guaranteed to be initialized correctly, leading to division by zero during constant propagation. The `__select_impl` function now ensures that padding elements are also processed, preventing this issue.
