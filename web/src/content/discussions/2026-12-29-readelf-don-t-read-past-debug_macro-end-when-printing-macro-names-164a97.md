---
project: binutils
subsystem: readelf
patch_id: null
tags:
- readelf
- DWARF
- debugging
- security
- out-of-bounds read
discussion_id: 6b33f954.75c28f84.cf844.639a@mx.google.com
source_type: public_inbox
title: '[PATCH v3 07/20] readelf: don''t read past .debug_macro end when printing
  macro names'
headline: 'readelf: don''t read past .debug_macro end when printing macro names'
tldr: Fixes readelf to prevent out-of-bounds reads when printing unterminated macro
  names in .debug_macro sections.
proposer: Ilias Aberkane <iliasaberkane2908@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 6
sentiment_score: null
technical_tradeoffs:
- Fixes a security vulnerability by preventing out-of-bounds reads when processing
  malformed macro information in debug data.
exchanges:
- author: Ilias Aberkane
  role: proposer
  position: Changes printf format specifier from `%*s` to `%.*s` in `display_debug_macinfo`
    and `display_debug_macro` to prevent out-of-bounds reads of unterminated strings.
  quote: The field width only pads the output; it does not stop printf from scanning
    for a NUL byte, so an unterminated name at the end of the section caused an out-of-bounds
    read.
primer_expert: The `display_debug_macinfo` and `display_debug_macro` functions in
  `dwarf.c` are responsible for printing macro information from DWARF debug sections.
  A vulnerability existed where unterminated macro names within the `.debug_macro`
  section could cause `printf` to read past the end of the section. This was because
  `%*s` tells `printf` to use the width argument but still scan for a null terminator,
  whereas `%.*s` uses the width to delimit the string. This patch changes the format
  specifier to `%.*s`, ensuring that only the specified number of bytes are printed,
  thus preventing out-of-bounds rea…
primer_glossary:
- term: readelf
  definition: A utility that displays information about ELF (Executable and Linkable
    Format) files, including sections, symbols, and debugging information.
- term: .debug_macro
  definition: A DWARF debugging section that stores macro definitions used in the
    source code.
- term: DWARF
  definition: Debugging With Attributed Record Formats. A standardized debugging data
    format used by many compilers.
- term: out-of-bounds read
  definition: Attempting to read memory outside the allocated buffer, which can lead
    to crashes or security vulnerabilities.
- term: printf
  definition: A standard C library function for formatted output.
- term: '%*s'
  definition: A printf format specifier that prints a string, taking the width as
    an argument but still scanning for a null terminator.
- term: '%.*s'
  definition: A printf format specifier that prints a string, taking both the width
    and the string pointer as arguments, and printing exactly 'width' characters.
series_id: 'binutils:readelf: don''t read past .debug_macro end when printing macro
  names'
series_role: reply
series_parts:
- title: 'readelf: don''t read past .debug_macro end when printing macro names'
  url: https://inbox.sourceware.org/binutils/CA+DP1eoB8cgu3Aro7m_zuO5iKjxUNXMLQ5S_1OUxEnpiF44DRQ@mail.gmail.com
  n: 7
  total: 20
url: https://inbox.sourceware.org/binutils/6b33f954.75c28f84.cf844.639a@mx.google.com
bugzilla_url: null
date: '2026-12-29'
is_stub: false
stub_reason: ''
---

This patch addresses a bug in `readelf` where printing macro names from `.debug_macro` sections could lead to out-of-bounds reads if a macro name was not NUL-terminated. The previous use of `%*s` in `printf` allowed `printf` to scan for a NUL byte beyond the section's bounds. The fix changes the format specifier to `%.*s`, which uses the provided width to limit the output, preventing the out-of-bounds read. A new test case is included.
