---
project: gcc
subsystem: fortran
patch_id: null
tags:
- fortran
- openmp
- bugfix
commit_hash: 4a7aacb35352a691b0b97d5bf95c3c70fcbb51d1
source_type: github
author: Jerry DeLisle
headline: 'fortran: Fix PR129004 by marking array return value as GFC_DECL_RESULT.'
tldr: Corrects how array-valued function return values are handled in Fortran to prevent
  data loss.
impact_score: 5
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This patch for the Fortran frontend addresses PR129004 by ensuring
  that the artificial argument used for returning array values from functions is correctly
  identified. By setting the `GFC_DECL_RESULT` flag on this `DECL_ARTIFICIAL` node
  in `gcc/fortran/trans-decl.cc`, the compiler can properly handle mappings for OpenMP
  target regions. This prevents the `gfc_omp_predetermined_mapping` from incorrectly
  treating the return argument as read-only, thus preserving any values written to
  it by the target region.
primer_glossary:
- term: GFC_DECL_RESULT
  definition: A flag indicating that a declaration is used as a function's return
    value, particularly relevant for complex return types like arrays in Fortran.
- term: DECL_ARTIFICIAL
  definition: A flag in GCC's internal representation indicating that a declaration
    was created by the compiler itself, not directly present in the source code.
- term: OpenMP target region
  definition: A section of code marked with OpenMP directives to be offloaded and
    executed on a target device, such as a GPU.
- term: array-valued function result
  definition: A function that returns an array as its result. In Fortran, this is
    often handled via a hidden argument passed by reference.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/4a7aacb35352a691b0b97d5bf95c3c70fcbb51d1
date: '2026-11-25'
is_stub: false
stub_reason: ''
---

This commit resolves PR129004 by correctly marking the hidden argument used for array-valued function results as `GFC_DECL_RESULT`. Previously, this argument was only marked as `DECL_ARTIFICIAL`, causing OpenMP target regions to incorrectly map it as 'to' only, thus losing data written to the result. The fix ensures that writes to the array result are preserved.
