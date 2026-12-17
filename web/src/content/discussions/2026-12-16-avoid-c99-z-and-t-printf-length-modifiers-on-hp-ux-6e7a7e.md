---
project: binutils
subsystem: binutils
patch_id: null
tags:
- hppa
- hpux
- printf
- compatibility
- i18n
discussion_id: ayHWgcfYJf5V21Qp@mx3210.local
source_type: public_inbox
title: '[PATCH v2] Avoid C99 ''z'' and ''t'' printf length modifiers on HP-UX'
headline: Avoid C99 'z' and 't' printf length modifiers on HP-UX
tldr: Replaces C99 printf length modifiers with standard macros for HP-UX compatibility.
proposer: John David Anglin
consensus: Under Review
outcome: under_review
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Switches from custom macros to standard macros, potentially simplifying maintenance
  and improving compatibility with i18n tools.
- Ensures correct output on HP-UX 11.11 by avoiding unsupported printf format specifiers.
exchanges:
- author: John David Anglin
  role: proposer
  position: Submits a revised patch using standard printf macros for HP-UX compatibility.
  quote: 'Here is an updated patch using standard <inttypes.h> PRIu64, PRIx64,

    and PRId64 format macros with explicit casts instead of custom format

    macros.'
- author: Alan Modra
  role: reviewer
  position: Points out that custom macros cannot be used in gettext strings and suggests
    using standard macros instead.
  quote: 'You can''t use custom macros in gettext strings.  Build with

    --enable-nls and --enable-maintainer-mode then take'
primer_expert: This patch addresses printf format string compatibility issues on HP-UX
  11.11, specifically concerning the C99-introduced 'z' (size_t) and 't' (ptrdiff_t)
  length modifiers. The original approach involved custom macros, but this revision
  adopts standard <inttypes.h> macros like PRIu64/PRIx64/PRId64 with explicit casts.
  This ensures diagnostic messages and output in binutils utilities (dwarf.c, readelf.c)
  and gas are correctly formatted, avoiding literal 'z' and 't' characters and improving
  gettext compatibility.
primer_glossary:
- term: printf length modifiers
  definition: Format specifiers used with functions like `printf` to indicate the
    expected data type and size of an argument (e.g., `%d` for integer, `%s` for string).
    C99 introduced `%z` for `size_t` and `%t` for `ptrdiff_t`.
- term: HP-UX
  definition: Hewlett-Packard's proprietary Unix operating system.
- term: libc
  definition: The standard C library, providing essential functions for C programs.
- term: PRIu64
  definition: A standard macro from `<inttypes.h>` that expands to the correct format
    specifier for printing an unsigned 64-bit integer.
- term: gettext
  definition: A system for internationalizing and localizing (translating) software.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/ayHWgcfYJf5V21Qp@mx3210.local
bugzilla_url: null
date: '2026-12-16'
is_stub: false
stub_reason: ''
---

This patch revises the approach to avoid C99 'z' and 't' printf length modifiers on HP-UX 11.11. Instead of defining custom macros, it now uses the standard <inttypes.h> PRIu64, PRIx64, and PRId64 macros with explicit casts. This change is applied across binutils and gas, ensuring compatibility with HP-UX's libc, which does not support these C99 modifiers and would otherwise print literal characters in diagnostics. The use of standard macros also integrates better with internationalization (gettext) tools.
