---
project: binutils
subsystem: binutils
patch_id: null
tags:
- binutils
- printf
- C99
- portability
- HPUX
discussion_id: aykBMQc7tUhg_b0i@squeak.grove.modra.org
source_type: public_inbox
title: Replace 'z' and 't' printf modifiers for hpux
headline: Replace 'z' and 't' printf modifiers for hpux
tldr: Adapt C99 printf specifiers for size_t and ptrdiff_t on systems lacking full
  C99 support.
proposer: Alan Modra <amodra@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 4
sentiment_score: null
technical_tradeoffs:
- Introduces a new configuration test (`HAVE_C99_PRINTF`) to detect C99 printf feature
  support.
- Modifies core printing logic to adapt format specifiers for platforms lacking C99
  support.
- Ensures compatibility with older C libraries at the cost of slightly less precise
  formatting (using 'l' instead of 'z'/'t').
exchanges: []
primer_expert: This patch adjusts the `bfd_print` implementation to handle systems
  where the standard `printf` lacks C99 support for `%z` (size_t) and `%t` (ptrdiff_t).
  It adds a configure-time check for C99 printf capabilities and, if absent, rewrites
  these format specifiers to `%l` (long) in `_bfd_doprnt`. This is crucial for binutils
  tools that rely on these specifiers for correct output, especially when dealing
  with sizes and pointers.
primer_glossary:
- term: HPUX
  definition: Hewlett-Packard Unix, a variant of the Unix operating system.
- term: libc
  definition: The standard C library, providing essential functions for C programs,
    including input/output operations like printf.
- term: C99
  definition: An older revision of the C programming language standard, which introduced
    new features like specific printf format specifiers.
- term: size_t
  definition: An unsigned integer type that is large enough to contain the size of
    any object in bytes.
- term: ptrdiff_t
  definition: A signed integer type capable of storing the difference between two
    pointers.
- term: printf modifiers
  definition: Characters that modify the behavior of a format specifier in a printf
    string, such as length specifiers ('l', 'z', 't').
- term: bfd_print.c
  definition: A source file within the BFD library that contains functions for formatted
    printing.
series_id: null
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/aykBMQc7tUhg_b0i@squeak.grove.modra.org
bugzilla_url: null
date: '2026-12-21'
is_stub: false
stub_reason: ''
---

This patch addresses issues on HPUX libc where `fprintf` does not support C99 length modifiers for `size_t` ('z') and `ptrdiff_t` ('t'). It introduces a `HAVE_C99_PRINTF` configuration test and modifies `bfd_print.c` to substitute these modifiers with 'l' when C99 support is absent, ensuring correct formatting on such platforms.
