---
project: binutils
subsystem: dwarf.c
patch_id: null
tags:
- binutils
- dwarf
- error handling
- malloc
discussion_id: aykA6b_lDwcxbPfl@squeak.grove.modra.org
source_type: public_inbox
title: 'dwarf.c: use error() to report overlarge array'
headline: 'dwarf.c: use error() to report overlarge array'
tldr: Replace fprintf with error() for array allocation overflow in dwarf.c.
proposer: Alan Modra <amodra@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 2
sentiment_score: null
technical_tradeoffs:
- Standardizes error reporting by using the `error()` function.
- Ensures that allocation overflows are handled consistently with other binutils errors.
exchanges: []
primer_expert: This patch replaces an `fprintf` to `stderr` with a call to `error()`
  within the `xcmalloc` function in `dwarf.c`. The `error()` function is binutils'
  standard error reporting mechanism, which typically prints the message and then
  exits. This change improves error handling consistency for allocation overflows
  that could occur when processing DWARF data.
primer_glossary:
- term: dwarf.c
  definition: Source file in binutils that handles DWARF debugging information processing.
- term: error()
  definition: A standard function in binutils for reporting errors, which usually
    prints a message and terminates the program.
- term: fprintf
  definition: A standard C library function for writing formatted output to a stream,
    often used for error messages to stderr.
- term: DWARF
  definition: A debugging data format used by many compilers to store information
    about variables, types, and code structure for debuggers.
- term: xcmalloc
  definition: A memory allocation function within dwarf.c that includes overflow checks.
series_id: null
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/aykA6b_lDwcxbPfl@squeak.grove.modra.org
bugzilla_url: null
date: '2026-12-21'
is_stub: false
stub_reason: ''
---

This change modifies `dwarf.c` to use the `error()` function instead of `fprintf(stderr, ...)` when detecting an attempt to allocate an array with an excessive number of elements. This provides a more consistent error reporting mechanism within binutils, ensuring that such critical errors are handled uniformly.
