---
project: gcc
subsystem: switch-conversion
patch_id: null
tags:
- OpenMP
- offloading
- switch-conversion
commit_hash: b19e6aa8b2fc2d226779b54abf5eddc4f3bfa1f2
source_type: github
author: Thomas Schwinge
headline: 'switch-conversion: Mark CSWTCH arrays as local for offloading.'
tldr: 'Fixes ''libgomp: Duplicate node'' error for CSWTCH arrays in offloaded code.'
impact_score: 6
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `switch_conversion::build_one_array` function, when generating
  `CSWTCH` arrays for dispatching OpenMP offloaded functions, previously marked them
  with `DECL_MERGEABLE`. This allowed IPA ICF or the linker to merge identical arrays.
  However, libgomp requires unique host addresses for entries in its offload variable
  table, causing a 'Duplicate node' error when merged `CSWTCH` arrays were present.
  This commit modifies the function to use `omp declare target` with the `local` clause.
  This ensures that these `CSWTCH` arrays are not registered in the offload variable
  table, circumventing the dup…
primer_glossary:
- term: switch-conversion
  definition: A compiler transformation that converts switch statements into other
    control flow structures, often for optimization or to enable specific features
    like code offloading.
- term: CSWTCH
  definition: Likely refers to a control structure or data used in switch statement
    conversion, possibly representing a computed switch or a dispatch table.
- term: code offloading
  definition: A technique where parts of a program are compiled and executed on a
    different device, such as a GPU or a coprocessor, to accelerate computation.
- term: IPA ICF
  definition: Interprocedural Analysis, Identical Code Folding. An optimization pass
    that identifies and merges identical functions or code sections across the entire
    program.
- term: libgomp
  definition: The OpenMP runtime library for GCC, responsible for managing OpenMP
    parallel regions and offloading computations.
- term: offload variable table
  definition: A data structure maintained by the offloading runtime (libgomp) that
    maps host addresses of variables to their corresponding device representations.
- term: omp declare target
  definition: An OpenMP directive that specifies a function or variable should be
    available for execution or access on a target device.
- term: local clause
  definition: An optional clause for the 'omp declare target' directive that indicates
    the declared item should not be mapped to the device's global address space, effectively
    keeping it local to the device's compilation unit.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/b19e6aa8b2fc2d226779b54abf5eddc4f3bfa1f2
date: '2026-12-14'
is_stub: false
stub_reason: ''
---

This commit addresses a 'libgomp: Duplicate node' error that occurred with `CSWTCH` arrays in offloaded code. These arrays, used for switch conversion, were being merged by IPA ICF or the linker, leading to duplicate host addresses in the offload variable table. The solution uses the OpenMP 'omp declare target' with the 'local' clause for `CSWTCH` arrays in offloaded functions. This prevents these arrays from being entered into the offload variable table, as their addresses are not taken and they are not mapped, thus avoiding the duplicate node error. New test cases verify this fix.
