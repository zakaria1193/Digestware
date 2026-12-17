---
project: binutils
subsystem: binutils
patch_id: null
tags:
- linker
- elf
- attributes
- validation
- security
discussion_id: 20261216113334.1782422-6-matthieu.longo@arm.com
source_type: public_inbox
title: '[PATCH v1 5/5] Object attributes v2: reject invalid GNU testing subsection
  encodings'
headline: 'Object attributes v2: reject invalid GNU testing subsection encodings'
tldr: Ensures linker rejects incorrect encodings in GNU testing subsections, preventing
  crashes.
proposer: Matthieu Longo <matthieu.longo@arm.com>
consensus: Proposed
outcome: proposed
impact_score: 6
sentiment_score: null
technical_tradeoffs:
- Increased linker robustness and security by rejecting invalid data versus the cost
  of additional validation logic and potential for false positives.
- Adding more checks upfront to prevent runtime crashes and potential memory corruption.
exchanges: []
primer_expert: This patch, the last in a series, enhances the validation of Object
  Attributes v2 (OAv2) in binutils. It specifically targets GNU testing subsections,
  enforcing that their data encodings (ULEB128 or NTBS) match the expected encoding
  based on the subsection's operation (AND/OR/ADD). This prevents type confusion errors
  where, for example, a string pointer might be treated as a numerical value or vice-versa,
  leading to linker crashes. The changes are in `bfd/elf-attrs.c` and are accompanied
  by new test cases.
primer_glossary:
- term: Object Attributes v2
  definition: A mechanism within binutils (specifically the linker `ld` and BFD library)
    for encoding and merging metadata about object files. It uses subsections within
    the ELF file to store this information.
- term: GNU testing subsection
  definition: A specific type of subsection within Object Attributes v2 used for testing
    or other specialized purposes, with defined merge policies (AND, OR, ADD) that
    dictate how attributes from multiple object files are combined.
- term: ULEB128
  definition: Unsigned Little Endian Base 128. A variable-length encoding for integers
    used in DWARF debugging information and other contexts.
- term: NTBS
  definition: Null-Terminated Byte String. A standard C-style string that is terminated
    by a null byte (\0).
- term: Merge policy
  definition: Rules that define how attributes from different object files are combined
    during the linking process. For GNU testing subsections, these include AND, OR,
    and ADD.
series_id: 'binutils:object attributes v2: reject invalid gnu testing subsection encodings'
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/20261216113334.1782422-6-matthieu.longo@arm.com
bugzilla_url: null
date: '2026-12-16'
is_stub: false
stub_reason: ''
---

This patch validates the encoding of GNU testing subsections against their merge policies (ULEB128 for AND/OR, NTBS for ADD). It prevents a crash caused by incorrect operations, such as bitwise operations on string pointers or passing ULEB128 to strlen. Regression tests are included to cover various invalid encoding scenarios.
