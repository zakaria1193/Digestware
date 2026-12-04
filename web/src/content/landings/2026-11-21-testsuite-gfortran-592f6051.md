---
project: gcc
subsystem: testsuite/gfortran
patch_id: null
tags:
- testsuite
- Fortran
- optimization
- performance
commit_hash: 592f605117e6248c78b11ffd6eb29f1a13b714b7
source_type: github
author: Jerry DeLisle
headline: 'testsuite: Add abbreviated Fortran torture list'
tldr: Introduces an abbreviated Fortran test list to speed up testing during development.
impact_score: 4
performance_win: true
breaking_change: false
outcome: committed
primer_expert: 'The Fortran test suite''s `DG_TORTURE_OPTIONS` variable traditionally
  cycles through all six torture test option sets, consuming significant time. This
  commit introduces `GFORTRAN_ABBREVIATED_TEST`, which, when set, causes `gfortran-dg-runtest`
  to use an abbreviated set of options: `-O0`, `-O2`, `-O3`, and `-g`. A new test
  (`optimize_size_1.f90`) is added to ensure coverage for the `-Os` optimization level,
  which might be missed by the abbreviated set. Documentation for these variables
  is updated in `sourcebuild.texi`.'
primer_glossary:
- term: torture list
  definition: A set of compiler test cases designed to stress various features and
    optimizations of the compiler, often used to ensure correctness and stability.
- term: DG_TORTURE_OPTIONS
  definition: A variable used in the GCC Fortran test suite to specify different sets
    of compiler options for running torture tests.
- term: gfortran
  definition: The GNU Fortran compiler.
- term: libgomp
  definition: The GNU Offloading and Multi-processing runtime library, providing support
    for OpenMP and other parallelization directives.
- term: -O0, -O2, -O3, -Os
  definition: Compiler optimization levels. -O0 means no optimization, -O2 and -O3
    are progressively higher levels of optimization, and -Os optimizes for code size.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/592f605117e6248c78b11ffd6eb29f1a13b714b7
date: '2026-11-21'
is_stub: false
stub_reason: ''
---

To accelerate testing during front-end development, an abbreviated list of Fortran torture tests has been added. By default, the test suite runs through all six `DG_TORTURE_OPTIONS` entries, which is time-consuming. The new `GFORTRAN_ABBREVIATED_TEST` environment variable allows `gfortran-dg-runtest` to use a reduced set of options (`-O0`, `-O2`, `-O3`, and `-g`), cutting down test run times by approximately 40% while still covering essential paths.
