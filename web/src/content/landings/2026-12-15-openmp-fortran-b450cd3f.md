---
project: gcc
subsystem: openmp/fortran
patch_id: null
tags:
- Fortran
- OpenMP
- compiler frontend
- parser
commit_hash: b450cd3fd4dfc760ba8b7c62e0e4d3a75275d39a
source_type: github
author: Tobias Burnus
headline: 'OpenMP/Fortran: Improve ''type'' specification in declare mapper'
tldr: Clarifies and expands the 'type' specification for Omp declare mapper in Fortran.
impact_score: 5
performance_win: false
breaking_change: false
outcome: committed
primer_expert: 'In the GFC (GNU Fortran Compiler) frontend, specifically within the
  OpenMP implementation for `declare mapper`, this commit refines the parsing and
  semantic analysis of type specifications. The OpenMP specification (particularly
  issues around 5.x and 6.x versions) had some ambiguity on whether `type(dt_name)`
  or simply `dt_name` was the correct syntax for specifying the data type within a
  `declare mapper` construct. This patch extends the `gfc_match_omp_declare_mapper`
  function to correctly parse and accept `type(...)` (ISO Fortran: declaration-type-spec)
  in addition to `dt_name` (ISO Fortran…'
primer_glossary:
- term: OpenMP
  definition: Open Multi-Processing. An API that supports shared-memory multiprocessing
    programming in C, C++, and Fortran.
- term: declare mapper
  definition: An OpenMP directive used to specify how data types should be mapped
    for use with target offloading, allowing custom mapping rules for user-defined
    types.
- term: Fortran
  definition: A high-level programming language commonly used for scientific and numerical
    computation.
- term: GFC
  definition: GNU Fortran Compiler, the Fortran frontend for GCC.
- term: declaration-type-spec
  definition: In Fortran, a syntax element that specifies the type of a variable or
    object being declared, potentially including keywords like 'type' followed by
    the type name.
- term: type-spec
  definition: In Fortran, a simpler syntax for specifying a type, often just the type
    name itself.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/b450cd3fd4dfc760ba8b7c62e0e4d3a75275d39a
date: '2026-12-15'
is_stub: false
stub_reason: ''
---

This commit addresses ambiguities in the OpenMP specification regarding the `declare mapper` directive in Fortran. It clarifies that both `type(dt_name)` and `dt_name` are acceptable specifications for the type. The change enhances the Fortran parser to accept `type(...)` syntax, aligning with the specification's intent and examples. Additionally, it rectifies some diagnostic messages and parser issues, including updating a test case and adding new ones to cover the corrected behavior.
