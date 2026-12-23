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
discussion_id: sh8z1bt-Lq9C2TjPoPWVd5418j0zLj8aU3jEM1t_bdZpCZ5YqDfvwQu89nCPB0sK2OwemD3eI1lUlvIAbW7CAA==@protonmail.internalid
source_type: public_inbox
title: '[PATCH] ld: fix off-by-4 bounds check in PDB handle_type LF_POINTER'
headline: 'ld: fix off-by-4 bounds check in PDB handle_type LF_POINTER'
tldr: Corrects an off-by-4 error in the PDB parsing bounds check for LF_POINTER records
  in `ld`, preventing heap buffer overflows when reading attributes.
proposer: Anthony Hurtado <amhurtado@protonmail.com>
consensus: Proposed
outcome: proposed
impact_score: 7
sentiment_score: null
technical_tradeoffs:
- Enhances security by preventing heap buffer overflows in PDB parsing.
- Corrects an off-by-one error in a bounds check, ensuring the entire data structure
  is safely read.
exchanges:
- author: Anthony Hurtado <amhurtado@protonmail.com>
  role: proposer
  position: Corrects an off-by-4 error in the PDB parsing bounds check for LF_POINTER
    records in `ld`, preventing heap buffer overflows when reading attributes.
  quote: 'This ensures the buffer reaches the start of the attributes field, but

    bfd_getl32(&ptr->attributes) reads 4 bytes starting there.  With

    size == offsetof(struct lf_pointer, attributes) the read extends past

    the allocation.


    AddressSanitizer confirms a heap-buffer-overflow READ at bfd_getl32

    called from handle_type (pdb.c:2463) when linking a crafted PE/COFF

    object with --pdb.


    Include sizeof(ptr->…'
primer_expert: This patch addresses a heap buffer overflow in `ld`'s PDB parsing routine,
  specifically within the `handle_type` function when processing `LF_POINTER` records.
  The issue lies in the bounds check for reading the `attributes` field, which is
  a 32-bit value. The check incorrectly allows a read operation when the buffer size
  is exactly equal to the offset of the `attributes` field, leading to a 4-byte overflow.
primer_glossary:
- term: PDB
  definition: Program Database file, a format used by Microsoft for storing debugging
    and project information for executables.
- term: ld
  definition: The GNU linker, responsible for combining object files and libraries
    into an executable or shared library.
- term: LF_POINTER
  definition: A CodeView data structure within PDB files that describes pointer types.
- term: attributes
  definition: In the context of LF_POINTER, this field likely contains flags or metadata
    related to the pointer type.
- term: offsetof()
  definition: A C macro that returns the number of bytes from the beginning of a structure
    to a specified member within that structure.
- term: heap buffer overflow
  definition: A security vulnerability where data is written beyond the allocated
    bounds of a buffer in memory (the heap), potentially corrupting adjacent data
    or program control flow.
- term: bfd_getl32
  definition: A function from the Binary File Descriptor (BFD) library used to read
    a 32-bit unsigned integer in little-endian format from a memory buffer.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/sh8z1bt-Lq9C2TjPoPWVd5418j0zLj8aU3jEM1t_bdZpCZ5YqDfvwQu89nCPB0sK2OwemD3eI1lUlvIAbW7CAA==@protonmail.internalid
bugzilla_url: null
date: '2026-12-22'
is_stub: false
stub_reason: ''
---

This patch fixes a heap buffer overflow in the `ld` linker's PDB parsing code. The vulnerability occurred in `handle_type` when processing LF_POINTER records. The existing bounds check `size < offsetof (struct lf_pointer, attributes)` correctly ensured the buffer reached the start of the `attributes` field, but it did not account for the 4-byte read of `ptr->attributes` itself. This led to an out-of-bounds read when `size` was exactly equal to the offset. The fix modifies the check to include `sizeof(ptr->attributes)` (4 bytes), ensuring the entire read is covered and preventing the overflow.
