---
project: binutils
subsystem: readelf
patch_id: null
tags:
- binutils
- readelf
- bugfix
- ELF
- security
discussion_id: CAO9RCZUmAkizKRix0Yjdbi+YjAUKZ9Ev=_uUbNbhGh0DhWpOSA@mail.gmail.com
source_type: public_inbox
title: '[PATCH] readelf: stop dump_section_as_strings at the end of the data'
headline: 'readelf: stop dump_section_as_strings at the end of the data'
tldr: Fixes a bug in readelf where string dumping could read past section boundaries.
proposer: mustafa <mustafa@medios.digiscrypt.com>
consensus: Proposed
outcome: proposed
impact_score: 6
sentiment_score: null
technical_tradeoffs:
- Fixes a potential buffer overflow/out-of-bounds read vulnerability.
- Increases robustness when handling various section types and data formats.
exchanges:
- author: mustafa <mustafa@medios.digiscrypt.com>
  role: proposer
  position: Submits a patch to fix `readelf`'s `dump_section_as_strings` function,
    which previously could read past section boundaries due to an infinite loop condition
    and improper bounds checking for `mbrtowc`.
  quote: 'dump_section_as_strings loops on "while (maxlen)" but never changes

    maxlen, so the loop only ends at a NUL byte.  Decompressed sections

    (-z -p) have no terminating NUL, so the loop runs past the end of the

    buffer.  Stop at the end of the data, check that there is data left

    before looking at the byte after a newline, and give mbrtowc no more

    bytes than remain.'
primer_expert: A bugfix for the `readelf` utility in GNU Binutils. The `dump_section_as_strings`
  function, intended to display section contents as strings, had a flaw where it would
  not terminate correctly at the end of the data if the data lacked a null terminator.
  This could lead to reading out-of-bounds, especially with compressed sections (`-z`)
  or specified sections (`-p`). The fix modifies the loop condition and ensures that
  multi-byte character conversion functions (`mbrtowc`) are not passed more data than
  is available within the section bounds.
primer_glossary:
- term: readelf
  definition: A utility in GNU Binutils that displays information about ELF (Executable
    and Linkable Format) files. It can show section headers, symbol tables, relocation
    entries, and more.
- term: dump_section_as_strings
  definition: A function within `readelf.c` responsible for interpreting and printing
    the contents of a section as human-readable strings.
- term: section boundary
  definition: The start and end addresses or offsets that define the allocated memory
    region for a specific section within an object file or executable.
- term: null terminator
  definition: A special character (usually '\0' or ASCII 0) that marks the end of
    a string in C-style string handling.
- term: decompressed sections
  definition: Sections within an object file that have been compressed (e.g., using
    zlib) and need to be decompressed before their content can be processed or displayed.
- term: mbrtowc
  definition: A C standard library function that converts a narrow character (like
    `char`) to a wide character (`wchar_t`). It's used for multi-byte character set
    conversions and needs to know how many bytes are available.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/CAO9RCZUmAkizKRix0Yjdbi+YjAUKZ9Ev=_uUbNbhGh0DhWpOSA@mail.gmail.com
bugzilla_url: null
date: '2026-12-09'
is_stub: false
stub_reason: ''
---

This patch addresses a critical bug in `readelf`'s `dump_section_as_strings` function. Previously, the function could read past the end of a section's data, particularly for decompressed sections without a null terminator, leading to potential crashes or incorrect output. The fix ensures the loop terminates at the section's end and correctly bounds the input to `mbrtowc`.
