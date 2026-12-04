---
project: gcc
subsystem: libgomp
patch_id: null
tags:
- libgomp
- build
- warnings
- void *
commit_hash: 7e1ecc6c41e20660dbcf5cf6a1e4439c976d1315
source_type: github
author: Thomas Schwinge
headline: Fix libgomp pointer arithmetic with -Wpointer-arith
tldr: Corrects multiple instances of unsafe pointer arithmetic on void* in libgomp
  to satisfy -Wpointer-arith.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This commit addresses a series of `[-Werror=pointer-arith]` errors
  in libgomp, primarily manifesting as arithmetic on `void *`. The offending code
  involved calculating end pointers (e.g., `srcaddr + size`). The fix involves ensuring
  that pointer arithmetic is performed on pointers with a defined size, often by casting
  `void *` to `char *` or another appropriate type before performing arithmetic, or
  by using `ptrdiff_t` for differences, thereby adhering to C standards and preventing
  undefined behavior.
primer_glossary:
- term: libgomp
  definition: The GNU Offloading and Threading runtime library, providing support
    for OpenMP and other parallelization constructs.
- term: -Wpointer-arith
  definition: A GCC warning flag that detects and reports pointer arithmetic performed
    on 'void *' or function pointers, which is generally considered unsafe or indicative
    of errors.
- term: void *
  definition: A generic pointer type in C that can point to any data type. Pointer
    arithmetic is not directly supported on void pointers as their size is undefined.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/7e1ecc6c41e20660dbcf5cf6a1e4439c976d1315
date: '2026-05-11'
is_stub: false
stub_reason: ''
---

This commit resolves numerous errors in libgomp that occurred when compiling with the '-Wpointer-arith' flag enabled. The errors stemmed from performing arithmetic operations directly on `void *` pointers, which is invalid because `void` has an incomplete type and thus an undefined size. The changes adjust these operations to use properly typed pointers or pointer differences, ensuring code correctness and build stability under strict warning settings.
