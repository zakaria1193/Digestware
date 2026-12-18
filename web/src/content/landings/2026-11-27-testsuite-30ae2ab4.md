---
project: gcc
subsystem: testsuite
patch_id: null
tags:
- testsuite
- AArch64
- SIMD
- warnings
commit_hash: 30ae2ab43589ee33243cdc62abb68df5ab9a5888
source_type: github
author: Daniel Fellows
headline: 'testsuite: Suppress unsupported simdlen diagnostics for AArch64'
tldr: Test suite now suppresses specific SIMD length warnings on AArch64 to prevent
  test failures.
impact_score: 3
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The AArch64 backend emits an unsupported `simdlen` diagnostic for the
  signed char SIMD clone in `vect-simd-21.c`. This warning causes `excess-errors`
  failures in the test suite, both with and without Link-Time Optimization (LTO).
  The fix mirrors solutions in `vect-simd-clone-22.c` and `vect-simd-clone-23.c` by
  adding `-w` to suppress all warnings for this test.
primer_glossary:
- term: SIMD
  definition: Single Instruction, Multiple Data. A class of parallel computers in
    Flynn's taxonomy that perform all operations on all elements of data at once.
    SIMD instructions allow a processor to perform the same operation on multiple
    data points simultaneously.
- term: AArch64
  definition: The 64-bit ARM architecture, commonly used in mobile devices and servers.
- term: LTO
  definition: Link-Time Optimization. A type of optimization where the compiler performs
    optimizations across multiple source files during the linking stage, rather than
    just within individual compilation units.
- term: diagnostics
  definition: Messages issued by the compiler to report errors, warnings, or informational
    notes about the source code.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/30ae2ab43589ee33243cdc62abb68df5ab9a5888
date: '2026-11-27'
is_stub: true
stub_reason: low_score
---

A warning about unsupported SIMD lengths was being emitted by the AArch64 backend for a specific test case (`vect-simd-21.c`), causing test failures. This commit suppresses that warning by adding the `-w` flag to the test case, aligning it with similar test cases that already handle this issue.
