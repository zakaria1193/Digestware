---
project: gcc
subsystem: gcc/testsuite
patch_id: null
tags:
- testsuite
- hppa
- coroutines
- ICE
commit_hash: 47c11bba059063e5081e5c4bbdbec24e530121b9
source_type: github
author: John David Anglin
headline: 'testsuite: Fixes coroutines test on 32-bit hppa'
tldr: 32-bit HPPA targets added to ICE list for C++ coroutines test.
impact_score: 1
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The test `g++.dg/coroutines/pr110872.C` triggers an internal compiler
  error (ICE) on 32-bit `hppa*-*-*` targets. This commit adds `hppa*-*-*` to the `dg-ice`
  directives for this test case, ensuring that the test suite correctly identifies
  and possibly skips execution on these platforms where the ICE occurs.
primer_glossary:
- term: coroutines
  definition: A programming construct that allows functions to suspend execution and
    resume later, enabling more flexible control flow for tasks like asynchronous
    programming.
- term: ICE
  definition: Internal Compiler Error, a critical failure within the compiler itself,
    often indicating a bug in the compiler's logic or analysis.
- term: hppa
  definition: Hewlett-Packard Precision Architecture, a RISC instruction set architecture.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/47c11bba059063e5081e5c4bbdbec24e530121b9
date: '2026-11-29'
is_stub: true
stub_reason: low_score
---

A test case for C++ coroutines (`g++.dg/coroutines/pr110872.C`) is fixed by adding `hppa*-*-*` targets to the list of known internal compiler error (ICE) occurrences. This ensures the test suite correctly handles or bypasses issues specific to these platforms when compiling coroutine-related code.
