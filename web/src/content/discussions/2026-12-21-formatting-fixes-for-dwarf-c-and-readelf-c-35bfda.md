---
project: binutils
subsystem: binutils
patch_id: null
tags:
- binutils
- dwarf
- readelf
- formatting
- code style
discussion_id: aykBC0LOlC9Iw2Gk@squeak.grove.modra.org
source_type: public_inbox
title: Formatting fixes for dwarf.c and readelf.c
headline: Formatting fixes for dwarf.c and readelf.c
tldr: Minor formatting adjustments in DWARF and readelf code improve code style and
  consistency.
proposer: Alan Modra <amodra@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 1
sentiment_score: null
technical_tradeoffs:
- Improves code readability and maintainability through consistent formatting.
- No functional changes or performance impacts.
exchanges: []
primer_expert: These patches correct minor whitespace and formatting inconsistencies
  in `binutils/dwarf.c` and `binutils/readelf.c`. For `dwarf.c`, this involves aligning
  string literals in `fetch_indexed_string` and ensuring consistent indentation for
  `SAFE_BYTE_GET_AND_INC`. For `readelf.c`, it tidies up variable declarations and
  printf formatting in `process_mips_specific` and `process_gnu_liblist`. These are
  purely cosmetic changes.
primer_glossary:
- term: DWARF
  definition: A debugging data format used by many compilers to store information
    about variables, types, and code structure for debuggers.
- term: readelf.c
  definition: Source file in binutils that implements the `readelf` utility for inspecting
    ELF files.
- term: dwarf.c
  definition: Source file in binutils that handles DWARF debugging information processing.
- term: Indentation
  definition: The use of whitespace at the beginning of a line of code to indicate
    its structure and hierarchy.
- term: ELF
  definition: The standard format for object files, executables, and shared libraries
    on many Unix-like systems.
series_id: null
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/aykBC0LOlC9Iw2Gk@squeak.grove.modra.org
bugzilla_url: null
date: '2026-12-21'
is_stub: false
stub_reason: ''
---

This patch series applies minor formatting corrections to `dwarf.c` and `readelf.c`. Changes include adjusting indentation, ensuring consistent spacing around format specifiers in error messages, and slightly reordering code for better readability. These are code style improvements that do not alter program logic.
