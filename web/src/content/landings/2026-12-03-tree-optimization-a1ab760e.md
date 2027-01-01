---
project: gcc
subsystem: tree-optimization
patch_id: null
tags:
- optimization
- security
- tree-optimization
commit_hash: a1ab760eed818b52ecd5643090cab0de62f731b3
source_type: github
author: Alejandro Pacheco
headline: 'tree-object-size: Prevent incorrect object size reporting for out-of-bounds
  pointers'
tldr: Fixes incorrect object size calculations for pointers that go beyond object
  boundaries, improving security checks.
impact_score: 6
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `size_for_offset` function in `tree-object-size.cc` previously
  miscalculated the total object size (`wholesize`) for pointers that were offset
  out of bounds. This resulted in `__builtin_dynamic_object_size` returning non-zero
  values for out-of-bounds pointers, undermining security checks such as those performed
  by `memcpy_chk` when `-D_FORTIFY_SOURCE=3` or `-fhardened` are used. The fix introduces
  a `PWHOLESIZE` argument to `size_for_offset` that correctly sets the result's `wholesize`
  to 0 when the net offset is outside the object, ensuring accurate size reporting
  and strengthening secur…
primer_glossary:
- term: tree-object-size
  definition: A GCC optimization pass that analyzes and computes the size of dynamically
    allocated objects based on pointer arithmetic and built-in functions.
- term: pointer arithmetic
  definition: Performing arithmetic operations (like addition or subtraction) on memory
    addresses stored in pointers.
- term: wholesize
  definition: In the context of object size analysis, the total size of the dynamically
    allocated object that a pointer refers to.
- term: fortified functions
  definition: Compiler-provided wrappers for standard library functions (e.g., `memcpy_chk`)
    that add runtime checks to prevent buffer overflows and other security vulnerabilities.
- term: PWHOLESIZE
  definition: A new internal representation used by the tree-object-size pass to track
    the total object size associated with a pointer expression.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/a1ab760eed818b52ecd5643090cab0de62f731b3
date: '2026-12-03'
is_stub: false
stub_reason: ''
---

This commit corrects the `tree-object-size` pass to accurately report object sizes when pointers are out-of-bounds. Previously, calculations involving offsets past the end or beginning of an object could lead to incorrect size reporting, which could bypass security checks like `memcpy_chk`. The change ensures that pointers outside the object's valid range result in a size of 0, preventing potential buffer overflows when used with fortified functions.
