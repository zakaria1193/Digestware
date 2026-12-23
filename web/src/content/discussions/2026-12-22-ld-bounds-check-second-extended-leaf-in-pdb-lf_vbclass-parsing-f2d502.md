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
discussion_id: KUSAWviTCQ0w6xMbCcgzT0bPbsY9OcfqatHe_Rw39H3IC_E5j2DkVxKngp505Gh0NUQ4vbpGoiYj1bAcA0SpnA==@protonmail.internalid
source_type: public_inbox
title: '[PATCH] ld: bounds-check second extended leaf in PDB LF_VBCLASS parsing'
headline: 'ld: bounds-check second extended leaf in PDB LF_VBCLASS parsing'
tldr: Adds a bounds check to the PDB parser in `ld` to prevent heap buffer overflows
  when processing extended 'virtual_base_vbtable_offset' values in LF_VBCLASS reco…
proposer: Anthony Hurtado <amhurtado@protonmail.com>
consensus: Proposed
outcome: proposed
impact_score: 7
sentiment_score: null
technical_tradeoffs:
- Enhances security by preventing heap buffer overflows in PDB parsing.
- Introduces a necessary bounds check for extended values, ensuring data integrity.
exchanges:
- author: Anthony Hurtado <amhurtado@protonmail.com>
  role: proposer
  position: Adds a bounds check to the PDB parser in `ld` to prevent heap buffer overflows
    when processing extended 'virtual_base_vbtable_offset' values in LF_VBCLASS records.
  quote: 'The first extended value has a bounds check at line 2956.  But the

    second bfd_getl16 read at line 2964 uses subtype_len as an offset

    into the record without first checking that subtype_len + 2 <= left. When the
    first value is not extended, subtype_len equals

    offsetof(lf_vbclass, virtual_base_vbtable_offset) and the read can

    extend past the fieldlist data.


    AddressSanitizer confirms a heap-buffer-…'
primer_expert: This patch addresses a heap buffer overflow in `ld`'s PDB parsing logic
  within `handle_type`. The vulnerability arises in the parsing of `LF_VBCLASS` and
  `LF_IVBCLASS` records when processing extended values for `virtual_base_vbtable_offset`.
  The existing bounds check only covers the first extended value, leaving the second
  vulnerable to out-of-bounds reads when `subtype_len` is not properly validated against
  the remaining record size (`left`).
primer_glossary:
- term: PDB
  definition: Program Database file, a format used by Microsoft for storing debugging
    and project information for executables.
- term: ld
  definition: The GNU linker, responsible for combining object files and libraries
    into an executable or shared library.
- term: LF_VBCLASS / LF_IVBCLASS
  definition: CodeView data structures within PDB files that describe virtual base
    classes in C++ object models.
- term: leaf values
  definition: In this context, specific data fields within a PDB record that hold
    offset or pointer information.
- term: extended value
  definition: A value in the PDB format that uses an extra byte or more to represent
    a larger number than would fit in a standard field, requiring special parsing.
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
url: https://inbox.sourceware.org/binutils/KUSAWviTCQ0w6xMbCcgzT0bPbsY9OcfqatHe_Rw39H3IC_E5j2DkVxKngp505Gh0NUQ4vbpGoiYj1bAcA0SpnA==@protonmail.internalid
bugzilla_url: null
date: '2026-12-22'
is_stub: false
stub_reason: ''
---

This patch addresses a heap buffer overflow vulnerability in the `ld` linker when parsing PDB (Program Database) files. Specifically, the parser for LF_VBCLASS/LF_IVBCLASS subrecords in `pdb.c` failed to properly bounds-check the second extended 'leaf' value (virtual_base_vbtable_offset). This omission allowed a crafted object file to cause `bfd_getl16` to read past the allocated buffer, leading to a heap overflow. The fix introduces a check to ensure sufficient remaining bytes exist before reading the second extended leaf value, mitigating the vulnerability.
