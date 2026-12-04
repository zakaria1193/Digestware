---
project: gcc
subsystem: testsuite
patch_id: null
tags:
- testsuite
- dejagnu
- CI
commit_hash: d5adb541ac9f7ab8df191b91c6de0042fc7068c9
source_type: github
author: Robin Dapp
headline: Fix multi-line dg-final directives in testsuite
tldr: Corrects formatting of dg-final directives in GCC testsuite to ensure proper
  parsing by dejagnu.
impact_score: 2
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This commit addresses a formatting issue within the GCC testsuite's
  `dg-final` directives. Many of these directives, which specify post-compilation
  checks or expected outcomes, were incorrectly split across multiple lines. The `dejagnu`
  test framework, which parses these directives, relies on a single-line format for
  its regular expressions to match and extract information. The fix involves correcting
  the line breaks within these directives across several test files in `gcc.dg/tree-ssa/`
  to restore proper test harness functionality.
primer_glossary:
- term: testsuite
  definition: A collection of tests designed to verify the correctness and functionality
    of the GCC compiler.
- term: dejagnu
  definition: A framework for testing software, commonly used by GCC and other GNU
    projects, that provides tools for test case management and execution.
- term: dg-final directive
  definition: Special comments within GCC test cases that instruct the dejagnu testing
    framework on how to verify the compiler's output after compilation, such as checking
    for specific error messages or code characteristics.
- term: GCC_ENABLE_TEST_EXCEPTIONS
  definition: A flag or setting used in the GCC build system, likely related to enabling
    or configuring exception handling tests within the testsuite.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/d5adb541ac9f7ab8df191b91c6de0042fc7068c9
date: '2026-12-03'
is_stub: true
stub_reason: low_score
---

This commit fixes an issue in the GCC testsuite where `dg-final` directives were split across multiple lines. This formatting prevented the `dejagnu` test harness from correctly parsing the directives, as its regular expressions failed to find the closing braces. The changes involve joining these split lines or adding necessary newlines to ensure each `dg-final` directive is properly recognized and processed by the test framework.
