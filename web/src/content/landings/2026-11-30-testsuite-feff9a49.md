---
project: gcc
subsystem: testsuite
patch_id: null
tags:
- testsuite
- optimization
- vectorization
- fast-math
- arm neon
commit_hash: feff9a49626ce631f19b8cd881aafa5ad1c7dbcf
source_type: github
author: Torbjörn SVENSSON
headline: 'testsuite: Disable loop vectorization in g++.dg/vect/pr128923.cc'
tldr: Disables loop vectorization for a specific C++ test case to prevent interference
  with other optimizations.
impact_score: 3
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This commit addresses PR128123 by modifying `g++.dg/vect/pr128923.cc`.
  The test suite previously added `-ffast-math` for Arm Neon testing. However, this
  flag causes premature loop vectorization, interfering with the subsequent application
  of BB SLP (Superword-Level Parallelism). To ensure that SLP can be correctly tested,
  this change adds `-fno-fast-math` to the test case, effectively disabling the problematic
  vectorization and allowing the intended optimization path to be exercised.
primer_glossary:
- term: testsuite
  definition: A collection of tests used to verify the correctness and functionality
    of a software system, in this case, the GCC compiler.
- term: vectorization
  definition: A compiler optimization technique that transforms loops to operate on
    multiple data elements simultaneously using specialized CPU instructions.
- term: -ffast-math
  definition: A GCC flag that enables various optimizations for floating-point arithmetic,
    potentially at the cost of strict IEEE 754 compliance. This can affect the order
    of operations and precision.
- term: Arm Neon
  definition: An advanced SIMD (Single Instruction, Multiple Data) architecture extension
    for ARM processors, designed to accelerate multimedia and signal processing applications.
- term: BB SLP
  definition: Basic Block Superword-Level Parallelism. An optimization pass that identifies
    and vectorizes sequences of identical operations within a basic block.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/feff9a49626ce631f19b8cd881aafa5ad1c7dbcf
date: '2026-11-30'
is_stub: true
stub_reason: low_score
---

A C++ test case, `g++.dg/vect/pr128923.cc`, now explicitly disables loop vectorization when using `-ffast-math`. This is necessary because the `-ffast-math` flag, which is added for Arm Neon testing, causes the loop to be vectorized before the BB SLP (Superword-Level Parallelism) optimization can effectively handle it. By disabling vectorization, the test ensures that SLP is applied correctly, preventing potential interference and ensuring test validity.
