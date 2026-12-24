---
project: binutils
subsystem: bfd
patch_id: null
tags:
- configure
- printf
- C99
- HP-UX
discussion_id: ayv789Cl0SAPdmen@mx3210.local
source_type: public_inbox
title: '[PATCH] bfd: Prevent compiler constant folding in HAVE_C99_PRINTF configure
  check'
headline: 'bfd: Prevent compiler constant folding in HAVE_C99_PRINTF configure check'
tldr: Prevents GCC's constant folding from incorrectly passing C99 printf configure
  checks for targets lacking 'z' and 't' format modifiers.
proposer: John David Anglin <dave.anglin@bell.net>
consensus: Proposed
outcome: proposed
impact_score: 4
sentiment_score: null
technical_tradeoffs:
- Improves the accuracy of the configure check for C99 printf features.
- Ensures correct detection of runtime library capabilities by preventing premature
  compile-time evaluation.
exchanges:
- author: John David Anglin <dave.anglin@bell.net>
  role: proposer
  position: Submits a patch to prevent compiler constant folding in the C99 printf
    configure check by using volatile variables, which was causing regressions on
    HP-UX.
  quote: 'GCC folds constant sprintf calls with known format strings and arguments

    at compile time, causing the AC_RUN_IFELSE check for C99 %zu/%tu printf

    support to succeed even when the target C library (such as HP-UX 11.11)

    does not support ''z'' or ''t'' length modifiers at runtime.


    Use volatile variables for the format string and arguments so sprintf is

    evaluated by the C library at runtime.'
primer_expert: The `bfd/configure.ac` script uses `AC_RUN_IFELSE` to check for C99
  `printf` %zu and %tu format specifier support. GCC's `-O` optimization levels perform
  constant folding on `sprintf` calls when the format string and arguments are known
  at compile time. This patch makes the format string and arguments `volatile` within
  the `AC_RUN_IFELSE` check, ensuring that the `sprintf` call is executed by the target
  toolchain's C library at runtime, rather than being pre-evaluated by the build host's
  GCC, thus correctly detecting the absence of runtime support on systems like HP-UX
  11.11.
primer_glossary:
- term: bfd
  definition: The Binary File Descriptor library, a low-level API used by binutils
    to represent and manipulate various executable binary file formats.
- term: HAVE_C99_PRINTF
  definition: A configure script cache variable indicating whether the target system's
    C library supports C99-compliant `printf` format specifiers, specifically %zu
    and %tu for size_t and ptrdiff_t.
- term: configure check
  definition: A step in the software build process where the `configure` script runs
    small programs or checks system features to determine compatibility and available
    functionalities.
- term: constant folding
  definition: A compiler optimization technique where expressions with constant operands
    are evaluated at compile time rather than runtime.
- term: volatile
  definition: A type qualifier that tells the compiler that a variable may change
    at any time without any action being taken in the program that the compiler can
    detect. This prevents the compiler from optimizing away reads or writes to the
    variable.
- term: '%zu, %tu'
  definition: Format specifiers for `printf` introduced in C99. %zu is for `size_t`
    arguments, and %tu is for `ptrdiff_t` arguments.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/ayv789Cl0SAPdmen@mx3210.local
bugzilla_url: null
date: '2026-12-23'
is_stub: false
stub_reason: ''
---

This patch addresses a regression in binutils' BFD component where GCC's aggressive constant folding caused the `HAVE_C99_PRINTF` configure check to incorrectly succeed. This occurred on targets like HP-UX 11.11, which do not support the 'z' and 't' format length modifiers at runtime for `printf`. The fix involves using `volatile` variables for the format string and arguments in the check, forcing the `sprintf` call to be evaluated at runtime.
