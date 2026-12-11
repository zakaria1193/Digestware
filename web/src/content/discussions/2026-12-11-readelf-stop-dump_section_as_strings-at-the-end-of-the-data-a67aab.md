---
project: binutils
subsystem: readelf
patch_id: null
tags:
- readelf
- ELF
- security
- bugfix
discussion_id: 9b073bfd829d4ad18f0d61136c4745bc@medios.digiscrypt.com
source_type: public_inbox
title: '[PATCH v2] readelf: stop dump_section_as_strings at the end of the data'
headline: 'readelf: stop dump_section_as_strings at the end of the data'
tldr: Fixes readelf to prevent buffer overflows when dumping non-null-terminated strings
  in sections.
proposer: mustafa <mustafa@medios.digiscrypt.com>
consensus: Proposed
outcome: needs_revision
impact_score: 5
sentiment_score: 8
technical_tradeoffs:
- None, this is a bug fix.
exchanges:
- author: mustafa
  role: proposer
  position: Proposes to fix a bug in `dump_section_as_strings` where the loop condition
    incorrectly allowed reading past the end of section data if strings were not null-terminated.
  quote: The inner loop in dump_section_as_strings is "while (maxlen)", but maxlen
    is never changed, so the loop only ends when it finds a NUL byte. The function
    has to cope with section data that is not NUL terminated, so it can then run past
    the end of the buffer. Make the loop stop at the end of the data instead.
- author: Jan Beulich <jbeulich@aol.com>
  role: reviewer
  position: Acknowledges the problem and the proposed solution, specifically agreeing
    that the loop should terminate at the end of the data.
  quote: 'The inner loop in dump_section_as_strings is "while (maxlen)", but

    maxl'
primer_expert: The `readelf` utility's `dump_section_as_strings` function is intended
  to interpret arbitrary section data as a sequence of C-style strings. This patch
  fixes a flaw where the function's loop condition (`while (maxlen)`) was not properly
  decremented, causing it to continue searching for null terminators beyond the allocated
  buffer for the section data, potentially leading to out-of-bounds reads. The fix
  bounds the loop by the section's end pointer, preventing such overflows and ensuring
  correct handling of non-null-terminated data.
primer_glossary:
- term: readelf
  definition: A command-line utility that displays information about ELF (Executable
    and Linkable Format) files, including sections, symbols, and relocation entries.
- term: ELF
  definition: Executable and Linkable Format. A standard file format for executables,
    object code, shared libraries, and core dumps on many Unix-like systems.
- term: section
  definition: A distinct part of an object file or executable, such as the text (code),
    data, or BSS (uninitialized data) sections. Each section has a specific purpose
    and content.
- term: null-terminated string
  definition: A sequence of characters in memory that is terminated by a null character
    (ASCII value 0). This is the standard way strings are represented in C.
- term: buffer overflow
  definition: A condition where a program writes data beyond the allocated buffer
    boundary, potentially corrupting adjacent memory and leading to crashes or security
    vulnerabilities.
- term: mbrtowc
  definition: A C standard library function that converts a narrow character to a
    wide character. It is used here to handle character encoding, likely UTF-8.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/CAO9RCZUQsmm0KLHYBUx5y26uzX12qc2sOnPnbsvFDiSihYTMHQ@mail.gmail.com
bugzilla_url: null
date: '2026-12-11'
is_stub: false
stub_reason: ''
---

This patch corrects a bug in `readelf`'s `dump_section_as_strings` function where it could read past the end of section data, causing buffer overflows. The issue occurred when section data was not null-terminated. The fix ensures the function stops processing at the end of the actual data, rather than relying solely on null terminators. It also improves bounds checking for character conversion functions.
