---
project: gcc
subsystem: gimple-ssa-sprintf
patch_id: null
tags:
- warning
- optimization
- gimple
commit_hash: 444c58c42d272a6af399ae7f37bd6bc6974536f9
source_type: github
author: Davey Hughes
headline: 'gimple-ssa-sprintf: fix false -Wrestrict on struct array members'
tldr: Eliminates false -Wrestrict warnings related to overlapping struct array members.
impact_score: 5
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `gimple-ssa-sprintf.cc` file's alias analysis, specifically within
  `get_origin_and_offset_r` and `alias_offset`, was susceptible to false positives
  for the `-Wrestrict` and `-Wstrlen` warnings. When calculating offsets for array
  elements, if the index was not a constant (e.g., a variable `i`), `get_origin_and_offset_r`
  would set the `fldoff` (field offset) to `HOST_WIDE_INT_MAX`. The `alias_offset`
  function then treated any two members with `fldoff == HOST_WIDE_INT_MAX` as potentially
  overlapping, even if they were distinct fields within an array of structs. This
  commit introduces an `FLD…
primer_glossary:
- term: -Wrestrict
  definition: A GCC warning option that checks for potential aliasing issues between
    function arguments, particularly for functions that promise not to overlap their
    memory arguments (like `memcpy` or `strcpy`).
- term: struct array members
  definition: Members within different elements of an array of structures. For example,
    in `struct { char a; } s[10];`, `s[i].a` and `s[j].a` are struct array members.
- term: HOST_WIDE_INT_MAX
  definition: A predefined macro in GCC representing the maximum value for a host's
    wide integer type, often used as a sentinel value in internal calculations.
- term: alias analysis
  definition: The process of determining whether different memory accesses might refer
    to the same memory location. Correct aliasing analysis is crucial for many optimizations.
- term: GIMPLE
  definition: GCC's Generic Intermediate Representation, a three-address code form
    used for optimization before generating RTL.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/444c58c42d272a6af399ae7f37bd6bc6974536f9
date: '2026-12-10'
is_stub: false
stub_reason: ''
---

GCC's `-Wrestrict` warning incorrectly flagged potential overlaps when analyzing operations on members of struct arrays, particularly with `__builtin_snprintf`. This occurred because the `get_origin_and_offset_r` function used `HOST_WIDE_INT_MAX` as a sentinel value for unknown offsets, causing alias analysis to treat distinct members as identical. This patch introduces a new `fldunknown` flag to explicitly mark cases where an array element's offset is indeterminate, preventing the overuse of `HOST_WIDE_INT_MAX` and thus eliminating the false positives in `-Wrestrict` and `-Wstrlen` warnings.
