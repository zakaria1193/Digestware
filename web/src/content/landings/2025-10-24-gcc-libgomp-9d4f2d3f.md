---
project: gcc
subsystem: gcc/libgomp
patch_id: null
tags:
- gcc
- libgomp
- openacc
- profiling
- c++-compat
commit_hash: 9d4f2d3f7b1d186143fa6e09224c7b6e744f07d6
source_type: github
author: Thomas Schwinge
headline: Fix libgomp build with -Wc++-compat for OpenACC event type.
tldr: Correct enum conversion in libgomp's OpenACC profiling for C++ compatibility.
impact_score: 3
performance_win: false
breaking_change: false
outcome: committed
primer_expert: In libgomp's OpenACC profiling (`oacc-profiling.c`), assigning an integer
  literal to `prof_info->event_type`, which is of type `acc_event_t`, caused a C++
  compatibility error. This commit modifies the assignment to ensure it is valid in
  C++, maintaining compatibility when building with `-Wc++-compat`.
primer_glossary:
- term: libgomp
  definition: The GNU Offloading and Modular Supercomputing Library, providing support
    for OpenMP and offloading in GCC.
- term: -Wc++-compat
  definition: A GCC warning flag that checks for code that is valid C but not valid
    C++. Enabling this flag helps identify and fix C code that would not compile with
    a C++ compiler.
- term: OpenACC
  definition: An directive-based programming standard for parallel computing, primarily
    targeting accelerators like GPUs. Libgomp provides OpenACC runtime support.
- term: acc_event_t
  definition: An enumeration type used in OpenACC to represent different types of
    events for profiling and synchronization.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/9d4f2d3f7b1d186143fa6e09224c7b6e744f07d6
date: '2025-10-24'
is_stub: true
stub_reason: low_score
---

This commit addresses build errors in libgomp when compiled with -Wc++-compat, specifically within the OpenACC profiling code. It resolves an issue where an integer value was implicitly converted to the `acc_event_t` enum type when assigning to `prof_info->event_type` in the `_goacc_profiling_setup_p` function. The change ensures correct type handling for C++ compatibility.
