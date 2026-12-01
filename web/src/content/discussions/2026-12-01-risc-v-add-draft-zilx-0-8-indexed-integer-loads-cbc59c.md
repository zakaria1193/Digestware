---
project: binutils
subsystem: risc-v
patch_id: null
tags:
- risc-v
- extension
- assembler
- debugger
discussion_id: 20261201120724.522723-1-chendongyan@isrc.iscas.ac.cn
source_type: public_inbox
title: '[PATCH] RISC-V: Add draft Zilx 0.8 indexed integer loads'
headline: 'RISC-V: Add draft Zilx 0.8 indexed integer loads'
tldr: Adds assembler and disassembler support for the draft RISC-V Zilx 0.8 extension
  for indexed integer loads.
proposer: Dongyan Chen <chendongyan@isrc.iscas.ac.cn>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Provides support for a new RISC-V extension.
- Requires comprehensive testing due to the number of new instructions and variations.
exchanges: []
primer_expert: This patch implements support for the `Zilx` extension (draft 0.8)
  in binutils. `Zilx` introduces indexed integer load instructions (e.g., `lx<size>`)
  that use a base register plus an offset calculated from another register. The patch
  updates BFD to handle the `INSN_CLASS_ZILX` and GAS to recognize the new instructions
  and their syntax. It specifically mentions that GCC's support is limited to recognition
  and inline assembly, not automatic instruction selection. The implementation ensures
  correct handling of these instructions across different RISC-V word sizes (XLEN)
  and includes extensive t…
primer_glossary:
- term: RISC-V
  definition: An open-standard instruction set architecture (ISA).
- term: Zilx
  definition: A RISC-V extension that adds indexed integer load instructions.
- term: Indexed integer loads
  definition: Instructions that load data from memory using an address calculated
    from a base register and an offset, which itself can be determined by another
    register.
- term: BFD
  definition: Binary File Descriptor library, part of GNU Binutils, handling object
    file formats.
- term: GAS
  definition: GNU Assembler, part of GNU Binutils.
- term: XLEN
  definition: The register width of the RISC-V architecture (e.g., 32 or 64 bits).
- term: Inline assembly
  definition: Allows embedding assembly language code directly within source code
    written in a higher-level language like C.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/20261201120724.522723-1-chendongyan@isrc.iscas.ac.cn
bugzilla_url: null
date: '2026-12-01'
is_stub: false
stub_reason: ''
---

This patch introduces support for the draft RISC-V Zilx 0.8 extension, which adds indexed integer load instructions. The changes update binutils (GAS and BFD) to recognize and correctly process these new instructions. It supports all 19 instructions and two byte aliases, noting that Zilx has no architectural dependency on the 'A' (atomic) extension. GCC's involvement is limited to extension recognition and inline assembly, with automatic indexed-load selection planned as follow-up work.
