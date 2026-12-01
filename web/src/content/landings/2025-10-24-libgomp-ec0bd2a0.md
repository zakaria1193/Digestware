---
project: gcc
subsystem: libgomp
patch_id: null
tags:
- libgomp
- c++-compat
- allocator
- GCN
- build
commit_hash: ec0bd2a03e4803868c05014272561dd5824a0c17
source_type: github
author: Thomas Schwinge
headline: Fix libgomp C++ compatibility for basic allocator API (heap).
tldr: Resolves C++ compatibility issues in libgomp's basic allocator concerning heap
  type conversions.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This patch targets libgomp's basic allocator implementation, especially
  as used in the GCN (Graphics Core Next) backend. The issue arises from macros and
  functions that implicitly convert 'void*' pointers returned by allocation routines
  to 'uint64_t *'. This is a C++ compatibility violation as C++ requires explicit
  casts for such conversions. The commit modifies the code, likely within macro definitions
  or function signatures, to perform explicit casts or adjust types to satisfy C++
  standards and resolve '-Wc++-compat' errors.
primer_glossary:
- term: libgomp
  definition: The OpenMP runtime library for GCC. It provides support for parallel
    programming constructs such as threads, locks, and tasking.
- term: C++ compatibility
  definition: Refers to code that compiles and functions correctly when treated as
    C++ code. This involves adhering to C++ language rules, which are often stricter
    than C's, especially regarding type conversions and visibility.
- term: basic allocator
  definition: A custom memory allocation mechanism within libgomp, designed for specific
    performance or memory management needs, potentially on accelerator devices.
- term: GCN
  definition: Graphics Core Next. AMD's GPU architecture, for which libgomp provides
    offloading support.
- term: uint64_t*
  definition: A pointer to an unsigned 64-bit integer. This is a specific type, and
    implicit conversion from 'void*' to it is disallowed in C++.
- term: void*
  definition: A generic pointer type in C and C++. It can point to any data type but
    requires an explicit cast to be used with specific types.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/ec0bd2a03e4803868c05014272561dd5824a0c17
date: '2025-10-24'
is_stub: false
stub_reason: ''
---

This commit addresses C++ compatibility problems in libgomp's basic allocator, particularly affecting heap operations on GCN targets. It corrects implicit conversions from 'void*' to 'uint64_t *' within macros and functions, which are disallowed in C++. These changes ensure that the allocator functions correctly when libgomp is built with strict C++ compliance flags like '-Wc++-compat'.
