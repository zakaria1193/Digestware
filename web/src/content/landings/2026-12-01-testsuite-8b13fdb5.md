---
project: gcc
subsystem: testsuite
patch_id: null
tags:
- testsuite
- analyzer
commit_hash: 8b13fdb520cccc734e65fedbd6414ea940498bc5
source_type: github
author: Torbjörn SVENSSON
headline: Require sockets for analyzer test case
tldr: Marks a GCC analyzer test case as requiring socket support.
impact_score: 1
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `dg-require-effective-target sockets` directive is added to `gcc.dg/analyzer/fd-socket-pr129095.c`.
  This ensures the test is only run on systems where socket functionality is available,
  preventing it from being executed and failing on cross-compilation targets or environments
  that lack network stack support.
primer_glossary:
- term: testsuite
  definition: A collection of automated tests used to verify the correctness and functionality
    of the compiler.
- term: analyzer
  definition: Refers to the static analysis capabilities of the compiler, which examine
    code without executing it to find potential bugs or vulnerabilities.
- term: sockets
  definition: An endpoint for sending or receiving data across a computer network,
    commonly used for inter-process communication.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/8b13fdb520cccc734e65fedbd6414ea940498bc5
date: '2026-12-01'
is_stub: true
stub_reason: low_score
---

This change adds a requirement for socket support to a specific test case in the GCC testsuite. The test, located at `gcc.dg/analyzer/fd-socket-pr129095.c`, includes headers related to socket programming. By adding `dg-require-effective-target sockets`, the test will now be skipped on targets that do not provide socket functionality, such as embedded systems like arm-none-eabi, preventing spurious failures.
