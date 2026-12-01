---
project: gcc
subsystem: libgomp
patch_id: null
tags:
- libgomp
- c++-compat
- pointer
- build
commit_hash: d5da1e8d40ff8b68f4cdfdedb9384facbe2d2460
source_type: github
author: Thomas Schwinge
headline: 'Address libgomp build with -Wc++-compat issues: implicit void* to struct
  gomp_work_share* conversion'
tldr: Fix libgomp build errors with -Wc++-compat by resolving implicit void* to struct
  gomp_work_share* conversions.
impact_score: 3
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This change addresses disallowed implicit conversions from `void*`
  to `struct gomp_work_share*` in libgomp's team and work-sharing code, surfacing
  under '-Wc++-compat'. The functions `gomp_team_end` and `gomp_work_share_start`
  were receiving pointers from `gomp_ptrlock_get` and attempting to assign them directly
  to `struct gomp_work_share*`. This commit adds explicit casts to resolve the C++
  compatibility issue.
primer_glossary:
- term: libgomp
  definition: The GNU Offloading and Multi Processing (OpenMP) runtime library. It
    provides support for OpenMP directives, enabling parallel execution of C, C++,
    and Fortran code.
- term: -Wc++-compat
  definition: A GCC warning flag that checks for constructs that are valid in C but
    not in C++. Enabling this flag helps identify potential C++ compatibility issues
    in C code intended for use with C++ compilers or build systems.
- term: struct gomp_work_share
  definition: A data structure within libgomp that represents a work-sharing construct,
    such as a loop or a task region, managed by OpenMP threads.
- term: void*
  definition: A generic pointer type in C and C++ that can point to any data type.
    It is often used for functions that operate on data of unknown type, but requires
    explicit casting to be used with specific types.
- term: gomp_ptrlock_get
  definition: A libgomp internal function that likely retrieves a pointer value protected
    by a lock, ensuring thread-safe access to shared pointer data.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/d5da1e8d40ff8b68f4cdfdedb9384facbe2d2460
date: '2025-10-24'
is_stub: true
stub_reason: low_score
---

This commit fixes libgomp build failures encountered with the '-Wc++-compat' flag. The problem involved implicit conversions from `void*` to `struct gomp_work_share*`, which are not permitted in C++. These occurred in `gomp_team_end` and `gomp_work_share_start` when retrieving pointers from `gomp_ptrlock_get`.

By adding explicit casts, the code ensures type safety and C++ compatibility, allowing the library to compile correctly.
