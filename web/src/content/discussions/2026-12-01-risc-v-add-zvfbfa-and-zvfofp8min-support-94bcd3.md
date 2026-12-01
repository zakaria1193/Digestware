---
project: binutils
subsystem: risc-v
patch_id: null
tags:
- risc-v
- vector
- floating-point
- extension
discussion_id: 20261201125148.712163-1-chendongyan@isrc.iscas.ac.cn
source_type: public_inbox
title: '[RFC] RISC-V: Add Zvfbfa and Zvfofp8min support'
headline: 'RISC-V: Add Zvfbfa and Zvfofp8min support'
tldr: 'Adds assembler and disassembler support for two new RISC-V vector floating-point
  extensions: Zvfbfa and Zvfofp8min.'
proposer: Dongyan Chen <chendongyan@isrc.iscas.ac.cn>
consensus: Proposed
outcome: proposed
impact_score: 6
sentiment_score: null
technical_tradeoffs:
- Ensures binutils support for emerging RISC-V vector extensions.
- Requires careful handling of extension dependencies and versioning.
exchanges: []
primer_expert: This patch introduces support for two new RISC-V vector floating-point
  extensions, Zvfbfa and Zvfofp8min, into the binutils assembler (GAS) and BFD library.
  Zvfbfa relates to fused-byte floating-point additions, and Zvfofp8min adds 8-bit
  floating-point operations. The implementation updates the `riscv_multi_subset_supports`
  functions to recognize these extensions and adds corresponding test cases. The changes
  ensure that binutils can correctly assemble and disassemble code utilizing these
  upcoming vector features, aligning with the evolving RISC-V ISA specifications.
primer_glossary:
- term: RISC-V
  definition: An open-standard instruction set architecture (ISA).
- term: Zvfbfa
  definition: A RISC-V vector extension for fused-byte floating-point additions.
- term: Zvfofp8min
  definition: A RISC-V vector extension for minimum-precision 8-bit floating-point
    operations.
- term: Zve32f
  definition: A RISC-V extension providing single-precision floating-point operations.
- term: Zfbfmin
  definition: A RISC-V extension related to floating-point operations, likely involving
    minimum precision.
- term: BFD
  definition: Binary File Descriptor library, part of GNU Binutils, handling object
    file formats.
- term: GAS
  definition: GNU Assembler, part of GNU Binutils.
- term: XLEN
  definition: The register width of the RISC-V architecture (e.g., 32 or 64 bits).
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/20261201125148.712163-1-chendongyan@isrc.iscas.ac.cn
bugzilla_url: null
date: '2026-12-01'
is_stub: false
stub_reason: ''
---

This RFC proposes adding assembler and disassembler support for two new RISC-V vector floating-point extensions: Zvfbfa and Zvfofp8min. The changes are based on current drafts of the RISC-V ISA manual and rebase previous work. Zvfbfa requires Zve32f and Zfbfmin, while Zvfofp8min requires Zve32f. The patch implements necessary instruction encodings and updates support in binutils (BFD and GAS) to handle these extensions correctly across different RISC-V architectures (XLENs) and syntaxes.
