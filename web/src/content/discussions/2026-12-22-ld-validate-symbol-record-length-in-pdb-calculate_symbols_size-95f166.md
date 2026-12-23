---
project: binutils
subsystem: ld
patch_id: null
tags:
- binutils
- ld
- pdb
- security
- buffer-overflow
discussion_id: bCFWrmQkPh4I_I0GhfB0xt-u_-H9kb1qwY0cKNad2X2KuN6zeKAI3ivdyxofpO9STlbtXURltvN3mL1-bC59rg==@protonmail.internalid
source_type: public_inbox
title: '[PATCH] ld: validate symbol record length in PDB calculate_symbols_size'
headline: 'ld: validate symbol record length in PDB calculate_symbols_size'
tldr: Adds a check in `ld`'s PDB symbol parsing to validate declared symbol record
  lengths against remaining subsection data, preventing heap buffer overflows.
proposer: Anthony Hurtado <amhurtado@protonmail.com>
consensus: Proposed
outcome: proposed
impact_score: 7
sentiment_score: null
technical_tradeoffs:
- Enhances security by preventing heap buffer overflows in PDB symbol parsing.
- Adds essential validation for symbol record lengths, ensuring data integrity.
exchanges:
- author: Anthony Hurtado <amhurtado@protonmail.com>
  role: proposer
  position: Adds a check in `ld`'s PDB symbol parsing to validate declared symbol
    record lengths against remaining subsection data, preventing heap buffer overflows.
  quote: 'Each record has a 2-byte len field.  The

    loop advances data by len+2 bytes and subtracts from size, but never

    checks that len+2 <= size.  When a crafted object contains a symbol

    record whose declared length exceeds the remaining subsection data,

    the pointer advances past the allocation and size wraps, causing

    subsequent iterations to read from freed or unrelated heap memory.


    AddressSanitizer con…'
primer_expert: This patch targets the `calculate_symbols_size` function in `ld/pdb.c`,
  which processes CodeView symbol records within a `DEBUG_S_SYMBOLS` subsection. The
  vulnerability arises from a lack of validation on the `len` field of each symbol
  record, which specifies its size. Without checking if `len + 2` (the total record
  size including the length field itself) exceeds the remaining `size` of the subsection,
  malformed records can lead to heap buffer overflows as the parser advances its data
  pointer beyond the allocated buffer.
primer_glossary:
- term: PDB
  definition: Program Database file, a format used by Microsoft for storing debugging
    and project information for executables.
- term: ld
  definition: The GNU linker, responsible for combining object files and libraries
    into an executable or shared library.
- term: CodeView
  definition: A debugging information format developed by Microsoft, often embedded
    in PDB files.
- term: DEBUG_S_SYMBOLS
  definition: A specific subsection within CodeView data that contains symbol information.
- term: symbol record
  definition: A structured piece of data within a PDB file that describes a symbol,
    such as a function, variable, or type.
- term: heap buffer overflow
  definition: A security vulnerability where data is written beyond the allocated
    bounds of a buffer in memory (the heap), potentially corrupting adjacent data
    or program control flow.
- term: bfd_getl16
  definition: A function from the Binary File Descriptor (BFD) library used to read
    a 16-bit unsigned integer in little-endian format from a memory buffer.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/bCFWrmQkPh4I_I0GhfB0xt-u_-H9kb1qwY0cKNad2X2KuN6zeKAI3ivdyxofpO9STlbtXURltvN3mL1-bC59rg==@protonmail.internalid
bugzilla_url: null
date: '2026-12-22'
is_stub: false
stub_reason: ''
---

This patch addresses a heap buffer overflow vulnerability in the `ld` linker when processing PDB files. The `calculate_symbols_size` function iterates through symbol records in a DEBUG_S_SYMBOLS subsection, using a 2-byte `len` field to advance. However, it did not check if `len + 2` was less than or equal to the remaining subsection `size`. A crafted object file with an oversized symbol record could cause the pointer to advance past the allocated buffer and corrupt heap memory. The fix adds a check to ensure `len` does not exceed the remaining `size`, preventing this overflow.
