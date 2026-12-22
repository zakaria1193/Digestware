---
project: binutils
subsystem: binutils/bfd
patch_id: null
tags:
- bfd
- hpux
- portability
- printf
- c99
commit_hash: 9aa797b8386197fc0f7fb9cb288dbd0554b0aab7
source_type: public_inbox
author: Alan Modra <amodra@sourceware.org>
headline: Adapt printf format specifiers for HPUX libc.
tldr: Ensures C99 printf specifiers work correctly on HPUX by adapting them to the
  system's libc.
impact_score: 5
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `_bfd_doprnt` function in `bfd/bfd_print.c` is modified to handle
  cases where the target system's libc does not support C99 printf format specifiers
  like %z (for size_t) and %t (for ptrdiff_t). When `HAVE_C99_PRINTF` is undefined
  (as is the case for HPUX), the format string is altered in place by changing the
  specifier character to 'l' before passing it to the underlying print function. This
  is guarded by a new `HAVE_C99_PRINTF` check in `configure.ac`.
primer_glossary:
- term: HPUX
  definition: Hewlett Packard's Unix operating system.
- term: libc
  definition: The standard C library, providing essential functions for C programs,
    including input/output operations like printf.
- term: C99 printf specifiers
  definition: Format specifiers introduced in the C99 standard for printf, such as
    %zu for size_t and %td for ptrdiff_t, which may not be supported by older or non-compliant
    C libraries.
- term: size_t
  definition: An unsigned integer type that is large enough to contain the size of
    any object in bytes. Typically used for sizes and counts.
- term: ptrdiff_t
  definition: A signed integer type that is large enough to contain the difference
    between two pointers. Typically used for pointer arithmetic results.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://inbox.sourceware.org/binutils-cvs/20261221104147.4A8504BA2E11@sourceware.org
date: '2026-12-21'
is_stub: false
stub_reason: ''
---

This commit modifies the BFD library to ensure that C99 printf format specifiers for size_t ('z') and ptrdiff_t ('t') work correctly on HPUX systems. HPUX's libc does not support these specifiers directly, so the code now adapts them to use 'l' when HAVE_C99_PRINTF is not defined, ensuring portable formatting.
