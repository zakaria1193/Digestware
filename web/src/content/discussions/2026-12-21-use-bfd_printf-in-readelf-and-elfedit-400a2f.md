---
project: binutils
subsystem: binutils
patch_id: null
tags:
- binutils
- readelf
- elfedit
- printf
- C99
discussion_id: aykBV5TorrNVPYLM@squeak.grove.modra.org
source_type: public_inbox
title: Use bfd_printf in readelf and elfedit
headline: Use bfd_printf in readelf and elfedit
tldr: Introduce bfd_printf for consistent handling of C99 printf features and translations.
proposer: Alan Modra <amodra@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 3
sentiment_score: null
technical_tradeoffs:
- Introduces a new abstraction layer (bfd_printf) for formatting output.
- Requires minor reorganization of format strings in `process_mips_specific` due to
  argument limits.
- Ensures better portability and consistency in string formatting across different
  C libraries.
exchanges: []
primer_expert: This series introduces bfd_printf, a new abstraction for formatted
  output in BFD. It aims to provide a consistent printf implementation across binutils
  components that use BFD, particularly `readelf` and `elfedit`. The primary motivation
  is to work around system `libc` printf implementations that may not fully support
  C99 features (e.g., 'z', 't' length modifiers) or localized string translations,
  ensuring these features work reliably.
primer_glossary:
- term: bfd_printf
  definition: A new formatted output function introduced in the BFD library, designed
    to offer consistent behavior across binutils components, especially regarding
    C99 printf features and string translations.
- term: readelf
  definition: A utility that displays information about ELF (Executable and Linkable
    Format) files.
- term: elfedit
  definition: A tool for editing ELF files.
- term: C99 printf modifiers
  definition: Format specifiers introduced in the C99 standard for `printf`, such
    as `%z` for `size_t` and `%t` for `ptrdiff_t`.
- term: ELF
  definition: The standard format for object files, executables, and shared libraries
    on many Unix-like systems.
series_id: null
series_role: cover
series_parts: []
url: https://inbox.sourceware.org/binutils/aykBV5TorrNVPYLM@squeak.grove.modra.org
bugzilla_url: null
date: '2026-12-21'
is_stub: false
stub_reason: ''
---

This series introduces bfd_printf, a new function for formatted output within binutils. This allows for consistent use of C99 `printf` features like 'z' and 't' modifiers and enables better handling of translated strings across tools like `readelf` and `elfedit`. It addresses potential issues where system `libc` might not fully support these features.
