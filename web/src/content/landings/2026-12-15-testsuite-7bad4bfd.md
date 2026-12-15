---
project: gcc
subsystem: testsuite
patch_id: null
tags:
- testsuite
- ubsan
commit_hash: 7bad4bfdbbc70d59fc57094022538648f210064e
source_type: github
author: Jakub Jelinek
headline: 'testsuite: Split ubsan/float-cast-overflow-1.c test'
tldr: Splits a large UBSan test case into two to work around Tcl regex limits.
impact_score: 2
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This change addresses a testsuite regression caused by an upstream
  Tcl update that tightened regex processing limits. The file c-c++-common/ubsan/float-cast-overflow-1.c
  contained an excessive number of 'dg-output' directives (112), resulting in a large
  Tcl-parsable regex that now fails. The fix splits the test into two, reducing the
  number of directives in each and thus the size of the generated regex.
primer_glossary:
- term: ubsan
  definition: Undefined Behavior Sanitizer. A runtime analysis tool in GCC that detects
    undefined behavior in C and C++ code, such as integer overflows or invalid floating-point
    operations.
- term: dg-output
  definition: A directive used in GCC's testsuite to specify expected output or error
    messages from the compiler. These are often aggregated and processed by the test
    harness.
- term: Tcl
  definition: Tool Command Language, a dynamic scripting language often used as a
    scripting or extension language for applications. GCC's testsuite uses Tcl for
    its test harness.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/7bad4bfdbbc70d59fc57094022538648f210064e
date: '2026-12-15'
is_stub: true
stub_reason: low_score
---

The test case ubsan/float-cast-overflow-1.c has been split into two files, ubsan/float-cast-overflow-1.c and ubsan/float-cast-overflow-12.c. This change is a workaround for issues introduced by an update to the Tcl library (version 9.0.5), which now imposes stricter limits on regular expression complexity. The original test contained a large number of 'dg-output' directives, forming a very large regexp that exceeded Tcl's processing capabilities on certain architectures, leading to test failures.
