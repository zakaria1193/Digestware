---
project: binutils
subsystem: binutils
patch_id: null
tags:
- elf
- binutils
- relocations
- 64-bit
- integer overflow
discussion_id: ax0p8Kxxmso95EKO@squeak.grove.modra.org
source_type: public_inbox
title: Catch more truncation of relocation symbol index
headline: Catch more relocation symbol index truncation
tldr: Use size_t for relocation symbol indices to prevent overflow on 64-bit targets.
proposer: Alan Modra <amodra@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Fixes potential symbol index overflow on 64-bit targets.
- Improves robustness for large object files.
- Requires changes across multiple architecture-specific backends.
exchanges: []
primer_expert: This change modifies BFD's handling of ELF relocation entries, specifically
  the index used to refer to symbols within the symbol table. Historically, `int`
  was used for this index, which could overflow on 64-bit systems when dealing with
  very large symbol tables. The patch promotes the index type to `size_t` across multiple
  architecture backends (MIPS, SPARC, and generic ELF) to correctly accommodate larger
  indices and improve overflow detection. This is part of PR 35126.
primer_glossary:
- term: relocation
  definition: A notation in an object file that specifies how to modify certain memory
    addresses after the code or data has been loaded into memory. Relocations are
    necessary to support position-independent code and data.
- term: symbol index
  definition: An integer that identifies a specific entry in the symbol table of an
    object file.
- term: size_t
  definition: An unsigned integer type that is large enough to contain the size of
    any object in bytes. It is commonly used for array indexing and sizes.
- term: PR 35126
  definition: A problem report identifier within the binutils bug tracking system.
- term: BFD
  definition: The Binary File Descriptor library, a core component of GNU Binutils
    responsible for handling various object file formats.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/ax0p8Kxxmso95EKO@squeak.grove.modra.org
bugzilla_url: null
date: '2026-12-12'
is_stub: false
stub_reason: ''
---

This patch addresses an issue where relocation symbol indices could overflow on 64-bit targets, potentially leading to incorrect or truncated values. By using `size_t` for these indices, the code now correctly handles larger symbol tables and catches potential overflows. This change is a fix for PR 35126 and impacts several architecture-specific BFD implementations.
