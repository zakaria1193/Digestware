---
project: gcc
subsystem: libstdc++
patch_id: null
tags:
- libstdc++
- pstl
- oneDPL
- configuration
- backend
commit_hash: 24fbf4db58b81893e1ac2781516fb71f1c0f8474
source_type: github
author: Jonathan Wakely
headline: 'libstdc++: Hardcode _ONEDPL macros from internal oneDPL headers'
tldr: Hardcodes _ONEDPL macros in libstdc++ to align with internal oneDPL headers
  and renames user-facing macros.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This commit modifies how `libstdc++` configures its PSTL backend support,
  particularly for `oneDPL`. It hardcodes `_ONEDPL_*` macros directly into `bits/c++config.h`
  and related headers, bypassing the need to include `oneDPL`'s internal configuration
  headers. User-facing macros are namespaced to `_GLIBCXX_` to avoid pollution. The
  SYCL backend is explicitly disabled. The logic for selecting TBB or OpenMP backends
  is adjusted, with a discussion point raised about making OpenMP the default in the
  future.
primer_glossary:
- term: PSTL
  definition: Parallel Standard Template Library. A C++ library that provides parallel
    algorithms, often implemented using backends like OpenMP or TBB, to speed up computations
    on multi-core processors.
- term: oneDPL
  definition: A data parallel C++ library offering algorithms and execution policies,
    often used as a backend for parallel STL implementations. It is developed by the
    Linux Foundation.
- term: TBB
  definition: Threading Building Blocks. An Intel library for parallel programming
    that provides a C++ template library for writing scalable parallel applications.
- term: OpenMP
  definition: A widely adopted API for shared-memory parallel programming. It allows
    developers to use compiler directives to parallelize loops and other code sections.
- term: SYCL
  definition: A Khronos Group standard for heterogeneous programming, built on top
    of C++ and OpenCL, allowing development for CPUs, GPUs, and FPGAs.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/24fbf4db58b81893e1ac2781516fb71f1c0f8474
date: '2026-07-13'
is_stub: false
stub_reason: ''
---

This commit hardcodes several `_ONEDPL` macros within `libstdc++` based on known properties, eliminating the need to include internal oneDPL headers directly. User-facing macros like `ONEDPL_USE_TBB_BACKEND` are renamed to the `_GLIBCXX` namespace to prevent conflicts. The SYCL backend configuration is disabled due to lack of testing. This change also re-evaluates the default backend selection logic, potentially favoring OpenMP over TBB in future releases.
