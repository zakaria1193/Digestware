---
project: gcc
subsystem: tree-optimization
patch_id: null
tags:
- optimization
- vectors
- signedness
- tree-ssa
commit_hash: 4ad4f797b143a03f472c9e8adca4156f5b4ffd94
source_type: github
author: liuhongt
headline: Don't merge extracts of mixed signedness under a conversion
tldr: Fixes vector constructor simplification to handle mixed signedness elements
  correctly.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: In `tree-ssa-forwprop.cc`, `simplify_vector_constructor` previously
  assumed that all elements extracted for a vector constructor had the same signedness
  as the first element's original type (`orig_elem_type[0]`). If subsequent elements
  were extracted with a different signedness (e.g., `char` vs `signed char`), and
  a conversion was applied to the resulting vector, it would incorrectly apply zero-extension
  or sign-extension. This commit introduces a single `orig_elem_type` and detects
  discrepancies in signedness among extracted elements, aborting the simplification
  if a conversion is involved t…
primer_glossary:
- term: vector constructor
  definition: A language construct or compiler intrinsic used to create a vector data
    type from individual elements or other vectors.
- term: signedness
  definition: Refers to whether a numerical type is signed (can represent positive
    and negative values) or unsigned (can only represent non-negative values).
- term: zero-extension
  definition: A conversion operation where a smaller integer type is widened to a
    larger type by padding the most significant bits with zeros.
- term: sign-extension
  definition: A conversion operation where a smaller integer type is widened to a
    larger type by replicating the most significant bit (the sign bit) into the new
    bits.
- term: tree-optimization
  definition: GCC's optimization passes that operate on the compiler's intermediate
    representation, known as 'tree'.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/4ad4f797b143a03f472c9e8adca4156f5b4ffd94
date: '2026-12-04'
is_stub: false
stub_reason: ''
---

The `simplify_vector_constructor` pass was incorrectly handling vector extractions where elements had differing signedness but were unified under a single type conversion. This led to incorrect zero- or sign-extension. The change modifies the pass to track the signedness of extracted elements and abort the simplification if elements with differing signedness are found under a conversion, preventing incorrect type conversions.
