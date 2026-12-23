---
project: binutils
subsystem: readelf
patch_id: null
tags:
- binutils
- readelf
- dwarf
- security
- debugging
discussion_id: loopr.115.hrogaqfeqkrw@research.digiscrypt.com
source_type: public_inbox
title: '[PATCH] readelf: ensure DWARF5 line table DW_FORM_string paths are NUL-terminated'
headline: 'readelf: ensure DWARF5 line table DW_FORM_string paths are NUL-terminated'
tldr: Ensures readelf correctly handles unterminated DW_FORM_string paths in DWARF5
  line tables by checking for NUL termination, preventing buffer overflows and inco…
proposer: Alhuda Khan <alhuda@research.digiscrypt.com>
consensus: Proposed
outcome: proposed
impact_score: 6
sentiment_score: null
technical_tradeoffs:
- Improves security and robustness by preventing buffer overflows when parsing DWARF
  line data.
- Introduces a check that correctly handles malformed input, potentially causing slightly
  slower parsing for extremely large or malformed inputs.
exchanges:
- author: Alhuda Khan <alhuda@research.digiscrypt.com>
  role: proposer
  position: Adds a check using strnlen to ensure DWARF5 DW_FORM_string paths in debug_line
    tables are NUL-terminated, preventing buffer overflows when printing filenames.
  quote: 'In binutils/dwarf.c, display_debug_lines_decoded() reads DWARF 5

    DW_FORM_string paths for directory and file table entries without

    checking that the string ends with a NUL byte before the end of the

    unit.


    If a crafted .debug_line unit leaves the string unterminated, later

    printf() calls keep reading past the unit into following bytes and print

    extra data after the filename.


    This patch uses strn…'
primer_expert: This patch for `readelf` enhances its parsing of DWARF5 debug information,
  specifically the line number tables. It introduces a bounds check for `DW_FORM_string`
  entries, ensuring that directory and filename paths are properly NUL-terminated
  within the expected buffer boundaries. This prevents heap buffer overflows that
  could occur when processing malformed debug data.
primer_glossary:
- term: DWARF
  definition: A standard debugging data format used by many compilers and debuggers.
    DWARF information is embedded in object files and executables to provide symbolic
    debugging capabilities.
- term: debug_line table
  definition: A component of DWARF information that stores mapping between executable
    code addresses and source code lines, used by debuggers to set breakpoints and
    step through source code.
- term: DW_FORM_string
  definition: A DWARF encoding form indicating that a string value follows. In the
    context of line tables, it's used for directory and file names.
- term: NUL-terminated
  definition: A string that ends with a null character (\0), which is a common convention
    in C and many other programming languages to mark the end of a string.
- term: heap buffer overflow
  definition: A security vulnerability that occurs when a program writes data beyond
    the allocated boundaries of a buffer on the heap, potentially corrupting adjacent
    memory or overwriting critical data.
- term: strnlen()
  definition: A C standard library function that calculates the length of a string,
    but stops after a specified maximum number of characters, preventing it from reading
    past the end of a buffer if no NUL terminator is found.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/loopr.115.hrogaqfeqkrw@research.digiscrypt.com
bugzilla_url: null
date: '2026-12-23'
is_stub: false
stub_reason: ''
---

This patch addresses a security vulnerability in readelf related to DWARF5 line number information. Specifically, it targets how directory and file path strings (DW_FORM_string) are read from debug_line units. If a crafted debug_line unit contains an unterminated string, readelf would read past the allocated buffer during printf calls, leading to incorrect output and potential information disclosure. The fix involves using strnlen to verify NUL termination within the expected data range, preventing the overflow and ensuring that malformed strings are reported as 'unknown'.
