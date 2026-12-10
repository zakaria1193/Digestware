---
project: gcc
subsystem: testsuite
patch_id: null
tags:
- testsuite
- i386
- float16
commit_hash: 0faf25f7aeef3ec0d18af384efa45fdf9c4632f1
source_type: github
author: Jakub Jelinek
headline: 'testsuite: Fix test for _Float16 usage on i686'
tldr: Corrects a test case that failed due to missing SSE2 options when using _Float16.
impact_score: 3
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The GCC testsuite uses DG tests (e.g., `dg-add-options`) to manage
  compiler flags and environment settings for specific test cases. This commit addresses
  a failure in `gcc.dg/torture/dojump-ssa-cmp-1.c` on the i686-linux target. The test
  was using `_Float16` without the required `-msse2` option being implicitly or explicitly
  enabled, causing compiler errors. Adding `dg-add-options float16` ensures that the
  test environment correctly handles the `_Float16` type by applying appropriate flags,
  preventing spurious test failures.
primer_glossary:
- term: _Float16
  definition: A C type representing a 16-bit floating-point number, often requiring
    specific architecture support like SSE2.
- term: SSE2
  definition: Streaming SIMD Extensions 2, an instruction set extension for x86 architectures
    that adds support for SIMD (Single Instruction, Multiple Data) operations, including
    floating-point arithmetic.
- term: dg-add-options
  definition: A GCC testsuite directive used to specify compiler options that should
    be enabled for a particular test case.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/0faf25f7aeef3ec0d18af384efa45fdf9c4632f1
date: '2026-12-10'
is_stub: true
stub_reason: low_score
---

A regression test for SSA comparison (`dojump-ssa-cmp-1.c`) failed on i686-linux when compiling with options that involve `_Float16` but without enabling SSE2 instructions. This commit fixes the issue by adding the `dg-add-options float16` directive to the test case, ensuring that the necessary compiler flags are applied for accurate testing.
