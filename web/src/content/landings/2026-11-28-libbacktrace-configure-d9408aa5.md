---
project: gcc
subsystem: libbacktrace/configure
patch_id: null
tags:
- build system
- testing
- cross-compilation
commit_hash: d9408aa50de1d923b0a0aa6e2412830d1fcab0e3
source_type: github
author: John David Anglin
headline: Check linker support for -Wl,-Bstatic in strippedtest.
tldr: Ensures libbacktrace's strippedtest suite doesn't fail on systems with non-GNU
  linkers.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The libbacktrace test suite includes a 'strippedtest' that links object
  files with specific linker flags. On targets like hppa64-hp-hpux11.11, the native
  linker does not understand GNU-specific options like '-Wl,-Bstatic'. The hardcoded
  use of this flag in Makefile.am caused the strippedtest linkage to fail. This patch
  adds a new autoconf check, libbacktrace_cv_linker_bstatic, to determine if the target
  linker supports '-Wl,-Bstatic'. The result is substituted into the BSTATIC_LDFLAG
  variable, which is then used in strippedtest_LDFLAGS in Makefile.am, allowing the
  build to correctly omit the…
primer_glossary:
- term: libbacktrace
  definition: A library providing functions to generate stack traces, typically used
    for debugging and error reporting in C/C++ programs.
- term: strippedtest
  definition: A specific test case within the libbacktrace test suite that likely
    involves linking object files and verifying behavior, potentially focusing on
    scenarios where symbols are stripped from binaries.
- term: -Wl,-Bstatic
  definition: A linker flag passed through the compiler driver. '-Bstatic' instructs
    the linker to prefer static libraries over shared libraries during the linking
    process.
- term: Autoconf
  definition: A tool used in the GNU build system to automatically configure source
    code packages to adapt to different operating systems and environments. It generates
    shell scripts that check for system features and set up build parameters.
- term: Makefile.am
  definition: A file used by the Automake tool to describe how to build software packages.
    It specifies compilation rules, dependencies, and link commands, and is processed
    by Autoconf.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/d9408aa50de1d923b0a0aa6e2412830d1fcab0e3
date: '2026-11-28'
is_stub: false
stub_reason: ''
---

This commit addresses a test suite failure in libbacktrace that occurred on systems using proprietary linkers, like HP-UX's, which do not support GNU linker flags such as -Wl,-Bstatic. Previously, these flags were hardcoded in the strippedtest build, causing linkage errors. The change introduces an autoconf check to dynamically verify linker support for -Wl,-Bstatic, making the build adaptable to different linker types and preventing the test suite from halting prematurely.
