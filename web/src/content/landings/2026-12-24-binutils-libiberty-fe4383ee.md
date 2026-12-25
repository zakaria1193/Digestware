---
project: binutils
subsystem: binutils/libiberty
patch_id: null
tags:
- binutils
- libiberty
- getopt
- basename
- autoconf
commit_hash: fe4383ee8c1eb580fbe3a5872b4464dfd9a5a030
source_type: public_inbox
author: Alan Modra <amodra@sourceware.org>
headline: 'Binutils: Simplify getopt and basename declarations in libiberty.'
tldr: Binutils libiberty cleans up how it declares getopt and basename to avoid compiler
  warnings and improve portability.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This patch revises the handling of `getopt` and `basename` declarations
  within binutils' `libiberty` and associated headers. It replaces the idiosyncratic
  `HAVE_DECL_GETOPT` logic in `configure` with standard `AC_CHECK_DECLS` tests in
  `binutils`, `gas`, `ld`, and `gprof`. The conditional guards in `include/getopt.h`
  and `include/libiberty.h` are rewritten to eliminate the `-Wundef` warning and clarify
  which declarations are provided. The non-prototyped versions of `getopt` and `basename`
  are omitted. The author also questions the utility of whitelisting systems for these
  declarations.
primer_glossary:
- term: libiberty
  definition: A miscellaneous library of C routines used by various GNU utilities,
    including binutils, gcc, and gdb. It provides common functions not found in standard
    C libraries or that need to be implemented portably.
- term: getopt
  definition: A function (or set of functions) used in C for parsing command-line
    options. It helps manage the flag arguments passed to a program.
- term: basename
  definition: A function that returns the last component of a pathname, effectively
    extracting the filename from a full path.
- term: autoconf
  definition: A tool that automatically configures source code packages to adapt to
    different operating systems and environments. It generates shell scripts that
    check for required features and libraries.
- term: AC_CHECK_DECLS
  definition: An Autoconf macro used to check for the presence of specific function
    or variable declarations. If found, it defines a preprocessor macro (e.g., HAVE_DECL_GETOPT)
    indicating their availability.
- term: -Wundef
  definition: A compiler warning flag that flags preprocessor conditional statements
    (`#if`, `#ifdef`) that test undefined preprocessor macros.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://inbox.sourceware.org/binutils-cvs/20261224235220.3453845162ED@sourceware.org
date: '2026-12-24'
is_stub: false
stub_reason: ''
---

This commit refactors how libiberty handles declarations for `getopt` and `basename`. It replaces outdated autoconf checks with proper `AC_CHECK_DECLS` tests and cleans up conditional compilation directives to prevent the `-Wundef` warning. The goal is to simplify the code, improve clarity, and ensure correct declaration handling across different systems.
