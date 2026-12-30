---
project: binutils
subsystem: bfd
patch_id: null
tags:
- binutils
- bfd
- security
- ECOFF
- Alpha
discussion_id: o29qZM8ASvHH8Uu16wFGYHMkZSENZjICt5-8x1ueCqjZKDcoFHfVHpWaS53gCb3m3m6Y19I2DsbA2HD_Vff0qgKiMJFLOEEmn4X7kMnp4pU=@protonmail.com
source_type: public_inbox
title: '[PATCH] bfd: Validate external symbol index before array access in ECOFF relocators'
headline: 'bfd: Validate external symbol index before array access in ECOFF relocators'
tldr: A patch for binutils' BFD library validates external symbol indices in ECOFF
  relocators to prevent heap buffer overflows.
proposer: Anthony Hurtado <amhurtado@protonmail.com>
consensus: Proposed
outcome: proposed
impact_score: 6
sentiment_score: null
technical_tradeoffs:
- Fixes heap buffer overflow vulnerabilities by adding essential bounds checks, improving
  security and stability. Minimal performance impact is expected.
exchanges: []
primer_expert: This patch addresses heap buffer overflow vulnerabilities in the ECOFF
  relocation handling for Alpha and MIPS architectures within binutils' BFD library.
  The functions `alpha_relocate_section` and `mips_relocate_section` use the `r_symndx`
  field from relocation entries to index into the `sym_hashes` array. However, they
  fail to check if `r_symndx` is within the valid range defined by the symbol count
  (`sym_count`, derived from `iextMax` in the symbolic header). A malicious ECOFF
  object file can provide an `r_symndx` value that is out of bounds, leading to an
  out-of-bounds read from `sym_hashe…
primer_glossary:
- term: BFd
  definition: Binary File Descriptor library. A part of binutils that provides a common
    interface to various object file formats.
- term: ECOFF
  definition: Extended Common Object File Format. An object file format, predecessor
    to COFF and used by Alpha and MIPS platforms.
- term: relocator
  definition: A component that processes relocation information in an object file
    to adjust addresses when the file is linked or loaded.
- term: r_symndx
  definition: Relocation symbol index. A field in a relocation entry that specifies
    which symbol the relocation applies to.
- term: sym_hashes
  definition: An array likely used to store hash entries for symbols, indexed by `r_symndx`.
- term: heap buffer overflow
  definition: A vulnerability where a program writes data beyond the allocated buffer
    on the heap, potentially corrupting adjacent memory and leading to crashes or
    arbitrary code execution.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/o29qZM8ASvHH8Uu16wFGYHMkZSENZjICt5-8x1ueCqjZKDcoFHfVHpWaS53gCb3m3m6Y19I2DsbA2HD_Vff0qgKiMJFLOEEmn4X7kMnp4pU=@protonmail.com
bugzilla_url: null
date: '2026-12-29'
is_stub: false
stub_reason: ''
---

Anthony Hurtado proposes a patch for binutils' BFD library to add bounds checks to ECOFF relocators in `alpha_relocate_section` and `mips_relocate_section`. Currently, these functions use `r_symndx` to index into `sym_hashes[]` without validating it against the symbol count. A crafted object with an out-of-range `r_symndx` can cause a heap buffer overflow. The patch reads `iextMax` to establish the array bound and rejects relocations referencing beyond it.
