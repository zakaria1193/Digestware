---
project: binutils
subsystem: binutils
patch_id: null
tags:
- binutils
- refactoring
- api-cleanup
- printf
discussion_id: 20261219072402.1888854-1-amodra@gmail.com
source_type: public_inbox
title: Delete bfd_print_callback typedef
headline: 'binutils: Simplify bfd_print functions'
tldr: Removes `bfd_print_callback` typedef for cleaner function pointer usage.
proposer: Alan Modra <amodra@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 3
sentiment_score: 10
technical_tradeoffs:
- Simplifies API for users by removing a specific typedef.
- Adds conditional logic for C99 printf length modifiers to improve portability.
- Refactors code into a new file for better organization.
exchanges:
- author: Alan Modra <amodra@gmail.com>
  role: proposer
  position: Proposes removing the `bfd_print_callback` typedef to simplify the API
    and allow direct use of `void*` function pointers.
  quote: It's more convenient to use a void* function pointer, as users of the bfd_print
    functions then don't need to cast fprintf.
- author: Alan Modra <amodra@gmail.com>
  role: proposer
  position: Further clarifies that the change involves moving helper code to a new
    file and renaming a function for better organization and return type.
  quote: This moves _bfd_print and its support code to a new file, renaming the function
    to bfd_print and making it return a count of chars printed.
- author: Alan Modra <amodra@gmail.com>
  role: proposer
  position: Adds a note about HPUX libc's lack of C99 printf length modifiers and
    proposes a workaround.
  quote: HPUX libc fprintf doesn't support the C99 length modifiers for size_t and
    ptrdiff_t args.
- author: Alan Modra <amodra@gmail.com>
  role: proposer
  position: Explains that this allows continued use of C99 features like 'z' and 't'
    with printf format strings on systems where the native libc doesn't support them.
  quote: This allows us to continue using C99 features such as 'z' and 't' in printf
    format strings when the system libc does not support such.
primer_expert: This series of patches cleans up the internal printing mechanisms within
  binutils' BFD library. It removes a specific typedef (`bfd_print_callback`) in favor
  of a generic `void*` function pointer argument for internal printing functions like
  `_bfd_doprnt`, `_bfd_print`, and `bfd_print_error`. This change simplifies the API
  for consumers and reduces casting. It also involves refactoring printing logic into
  a new `bfd_print.c` file and adding logic to handle C99 printf length modifiers
  ('z', 't') conditionally, particularly for platforms like HPUX that may not support
  them natively.
primer_glossary:
- term: BFD
  definition: Binary File Descriptor library, a component of GNU Binutils that provides
    a common interface to various object file formats.
- term: typedef
  definition: A keyword in C that creates a synonym or alias for an existing type.
- term: function pointer
  definition: A variable that stores the memory address of a function, allowing the
    function to be called indirectly.
- term: fprintf
  definition: A standard C library function for writing formatted output to a stream,
    typically a file or standard output.
- term: C99
  definition: The 1999 revision of the C programming language standard, which introduced
    new features such as // comments and complex number support.
- term: printf format string
  definition: A string used with functions like printf to specify how arguments should
    be formatted for output. It can include text and format specifiers (e.g., %d,
    %s, %z).
- term: length modifiers
  definition: Specifiers in printf format strings (e.g., 'l' for long, 'z' for size_t,
    't' for ptrdiff_t) that indicate the expected argument type and size.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/20261219072402.1888854-1-amodra@gmail.com
bugzilla_url: null
date: '2026-12-19'
is_stub: false
stub_reason: ''
---

This patch simplifies the BFD library's printing functions by removing the `bfd_print_callback` typedef. Instead, it uses a generic `void*` function pointer, which is more convenient for users as it avoids the need for explicit casting when integrating with functions like `fprintf`. The changes involve modifying several internal BFD functions to accept and use this generic pointer.
