---
project: gcc
subsystem: libstdc++
patch_id: null
tags:
- libstdc++
- hp-ux
- c++
commit_hash: be071faca03881896078f2b686ee3a8fef50c8dc
source_type: github
author: John David Anglin
headline: 'libstdc++: Declare strtoll and strtoull in global namespace on HP-UX'
tldr: Adds missing global namespace declarations for C++ on HP-UX.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This commit adds declarations for `strtoll` and `strtoull` to the global
  namespace within libstdc++'s HP-UX configuration. This is necessary because these
  functions are part of the C standard library but, on HP-UX, they are not automatically
  brought into the global namespace when C++ headers are included. This change ensures
  that C++ code can correctly use these functions without requiring explicit `extern
  "C"` blocks in all cases.
primer_glossary:
- term: strtoll
  definition: A C standard library function that converts a string to a long long
    integer.
- term: strtoull
  definition: A C standard library function that converts a string to an unsigned
    long long integer.
- term: global namespace
  definition: In C++, the default namespace where entities are placed if not explicitly
    within another namespace. Standard library functions are often declared here or
    within `std`.
- term: HP-UX
  definition: Hewlett-Packard's proprietary implementation of the Unix operating system.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/be071faca03881896078f2b686ee3a8fef50c8dc
date: '2026-12-02'
is_stub: false
stub_reason: ''
---

For C++ code compiled on HP-UX, the `strtoll` and `strtoull` functions, which convert strings to long long and unsigned long long integers respectively, were not declared in the global namespace. This commit adds these declarations, resolving potential linkage issues and improving compatibility for C++ programs using these functions.
