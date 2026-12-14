---
project: gcc
subsystem: fortran/openmp
patch_id: null
tags:
- fortran
- openmp
- cleanup
commit_hash: c89def3107969f087115a1d1fbd7def5f59ceb59
source_type: github
author: Julian Brown
headline: 'Fortran/OpenMP: Add gfc_omp_region_type enum and use it'
tldr: Introduces a new enum for OpenMP region types in the Fortran frontend for cleaner
  code and future expansion.
impact_score: 3
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The Fortran frontend (gfortran) trans-openmp.cc pass uses boolean flags
  to distinguish between different OpenMP constructs. This commit replaces some of
  these flags with a new enum, `gfc_omp_region_type`. This is a minor cleanup and
  also prepares for future support of features like `declare mapper`, which will require
  more distinct region types.
primer_glossary: []
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/c89def3107969f087115a1d1fbd7def5f59ceb59
date: '2026-12-14'
is_stub: true
stub_reason: low_score
---

The Fortran compiler's OpenMP implementation now uses a new enumeration, gfc_omp_region_type, to represent different types of OpenMP regions. This change improves code clarity by replacing boolean flags with explicit type identifiers and serves as preparation for enhanced support of features like 'declare mapper'. The enum is applied across several translation functions within trans-openmp.cc.
