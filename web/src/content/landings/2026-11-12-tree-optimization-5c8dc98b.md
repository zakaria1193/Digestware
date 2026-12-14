---
project: gcc
subsystem: tree-optimization
patch_id: null
tags:
- vectorization
- optimization
- tree
commit_hash: 5c8dc98bc80a4e36759d4f8122b0ee45bffa752f
source_type: github
author: Kyrylo Tkachov
headline: Fix uniform_vector_difference_p for stepped VECTOR_CSTs.
tldr: Correctly handles differences between stepped vector constants by comparing
  elements individually.
impact_score: 5
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `uniform_vector_difference_p` predicate, used in tree-vectorization,
  compares two `VECTOR_CST`s. It previously relied solely on comparing their encoded
  elements if their shape matched. For `VECTOR_CST`s with a `STEPPED` flag, this is
  insufficient as the encoding doesn't reveal wrap-around points. This commit modifies
  the predicate to perform element-wise comparison for stepped vectors when the element
  count is constant, resolving an issue where a difference of 1 in encoded elements
  masked a true difference of -255 in a specific lane, leading to incorrect MIN/MAX
  folding.
primer_glossary:
- term: VECTOR_CST
  definition: A GCC internal representation for vector constants. It can represent
    simple vector literals or more complex stepped sequences.
- term: stepped vector
  definition: A type of vector constant where elements form an arithmetic progression,
    potentially wrapping around. For example, `{253, 254, 255, 0, 1, ...}` for an
    8-bit unsigned type.
- term: uniform_vector_difference_p
  definition: A GCC internal predicate that checks if the difference between two vector
    constants is uniform across all lanes.
- term: tree-optimization
  definition: A phase in GCC's compilation pipeline that manipulates the intermediate
    representation (GENERIC/GIMPLE trees) to improve code performance or enable vectorization.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/5c8dc98bc80a4e36759d4f8122b0ee45bffa752f
date: '2026-11-12'
is_stub: false
stub_reason: ''
---

The `uniform_vector_difference_p` function incorrectly assumed that comparing encoded elements of `VECTOR_CST`s was sufficient for stepped vectors. This led to incorrect optimization when the encoded elements masked wrap-around behavior. The fix ensures that for stepped vectors, elements are compared individually when possible, preventing erroneous folding of operations like `MAX` and preserving correct program behavior.
