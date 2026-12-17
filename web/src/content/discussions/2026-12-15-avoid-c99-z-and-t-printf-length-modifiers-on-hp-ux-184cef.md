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
discussion_id: ayGtteGzEyeAMklH@mx3210.local
source_type: public_inbox
title: '[PATCH] Avoid C99 ''z'' and ''t'' printf length modifiers on HP-UX'
headline: Avoid C99 'z' and 't' printf length modifiers on HP-UX
tldr: Introduces custom macros for printf compatibility on HP-UX, avoiding C99 'z'
  and 't' modifiers.
proposer: John David Anglin
consensus: Needs Revision
outcome: needs_revision
impact_score: 5
sentiment_score: 5
technical_tradeoffs:
- The initial approach used custom macros for HP-UX printf compatibility but was rejected
  due to i18n concerns.
- A revised approach using standard macros was proposed to better integrate with gettext.
exchanges:
- author: John David Anglin
  role: proposer
  position: Submits a patch to define custom printf macros for HP-UX compatibility.
  quote: 'HP-UX 11.11 libc does not support C99 ''z'' and ''t'' printf length

    modifiers, printing literal ''z'' and ''t'' characters in diagnostics and

    readelf/objdump output.  Define PRIuS, PRIxS, PRIdP, and PRIxP in

    include/ansidecl.h and use them in binutils and gas.'
- author: Alan Modra
  role: reviewer
  position: Identifies that custom macros cannot be used with gettext for internationalization
    and advises against this approach.
  quote: 'You can''t use custom macros in gettext strings.  Build with

    --enable-nls and --enable-maintainer-mode then take'
- author: John David Anglin
  role: proposer
  position: Acknowledges Alan Modra's feedback and indicates a revised patch using
    standard macros will follow.
  quote: 'On 2026-12-15 5:58 p.m., Alan Modra wrote:

    > On Wed, Dec 16, 2026 at 08:16:44AM +1030, Alan Modra wrote:

    >> On Tue, Dec 15, 2026 at 04:14:37PM -0500, John David Anglin wrote:

    >>> Avoid C99 ''z'' and ''t'' printf length modifiers on HP-UX

    >>>

    >>> HP-UX 11.11 libc does not support C99 ''z'' and ''t'' printf length

    >>> modifiers, printing literal ''z'' and ''t'' characters in diagnostics and

    >>> readelf/objdump…'
primer_expert: This patch series addresses compatibility issues with C99 printf length
  modifiers ('z' for size_t, 't' for ptrdiff_t) on HP-UX 11.11. The initial version
  proposed defining custom macros (`PRIuS`, `PRIxS`, etc.) in `ansidecl.h` to be used
  in binutils and gas. However, this approach was deemed unsuitable for internationalization
  (gettext compatibility), leading to a revised patch that uses standard `<inttypes.h>`
  macros.
primer_glossary:
- term: printf length modifiers
  definition: Format specifiers used with functions like `printf` to indicate the
    expected data type and size of an argument (e.g., `%d` for integer, `%s` for string).
    C99 introduced `%z` for `size_t` and `%t` for `ptrdiff_t`.
- term: HP-UX
  definition: Hewlett-Packard's proprietary Unix operating system.
- term: libc
  definition: The standard C library, providing essential functions for C programs.
- term: ansidecl.h
  definition: A header file in the GNU toolchain that typically contains ANSI C function
    declarations and type definitions, often used for compatibility across different
    C standards and platforms.
- term: gettext
  definition: A system for internationalizing and localizing (translating) software.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/ayGtteGzEyeAMklH@mx3210.local
bugzilla_url: null
date: '2026-12-15'
is_stub: false
stub_reason: ''
---

This patch introduces custom printf format macros (PRIuS, PRIxS, PRIdP, PRIxP) in `include/ansidecl.h` to handle C99 'z' and 't' length modifiers on HP-UX 11.11. The HP-UX libc does not support these modifiers, causing diagnostic messages to display literal 'z' and 't' characters. By using these new macros, binutils and gas utilities will output correctly formatted diagnostics and data, resolving the issue. This is a preliminary version before a revision using standard macros.
