---
project: binutils
subsystem: bfd
patch_id: null
tags:
- binutils
- security
- bugfix
- relocation
discussion_id: azWq_2b1WzU8EtfZ@squeak.grove.modra.org
source_type: public_inbox
title: 'Re: [PATCH] bfd: Validate external symbol index before array access in ECOFF
  relocators'
headline: 'bfd: Validate external symbol index before array access in ECOFF relocators'
tldr: Adds bounds checking for symbol indices in ECOFF relocators for Alpha and MIPS
  to prevent out-of-bounds array access.
proposer: Alan Modra <amodra@gmail.com>
consensus: Committed
outcome: committed
impact_score: 3
sentiment_score: null
technical_tradeoffs: []
exchanges:
- author: Alan Modra <amodra@gmail.com>
  role: proposer
  position: Applies a patch that adds validation for external symbol indices in ECOFF
    relocators for Alpha and MIPS to prevent array access errors.
  quote: Applied, thanks.
primer_expert: This patch modifies `coff-alpha.c` and `coff-mips.c` in the BFD library
  to validate the `r_symndx` field of ECOFF relocation entries against `sym_count`
  before using it as an index into the `sym_hashes` array. This is a defensive programming
  measure to prevent potential crashes or undefined behavior if a relocation entry
  contains an invalid symbol index.
primer_glossary:
- term: BFD
  definition: Binary File Descriptor library. A low-level library used by GNU Binutils
    to parse and manipulate object files from various architectures and formats.
- term: ECOFF
  definition: Executable and Linkable Format. An object file format, derived from
    COFF, used by older Alpha and MIPS architectures.
- term: Relocator
  definition: A component responsible for performing relocations, which are adjustments
    to addresses in machine code or data that are needed when a program is loaded
    into memory at a different address than it was compiled for.
- term: r_symndx
  definition: A field within a relocation entry that specifies the index of the symbol
    involved in the relocation.
- term: sym_hashes
  definition: An array or data structure within the BFD library that stores information
    about symbols, likely indexed by `r_symndx`.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/azWq_2b1WzU8EtfZ@squeak.grove.modra.org
bugzilla_url: null
date: '2026-12-31'
is_stub: false
stub_reason: ''
---

This patch addresses a potential vulnerability in the ECOFF relocator processing for Alpha and MIPS architectures within the BFD library. It introduces validation for the external symbol index (`r_symndx`) before accessing the `sym_hashes` array, thereby preventing out-of-bounds reads.
