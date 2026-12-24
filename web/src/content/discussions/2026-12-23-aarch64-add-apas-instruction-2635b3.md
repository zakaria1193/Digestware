---
project: binutils
subsystem: aarch64
patch_id: null
tags:
- aarch64
- instruction-set
- ARM
- assembler
discussion_id: 20261223171712.63036-1-Ezra.Sitorus@arm.com
source_type: public_inbox
title: '[PATCH 0/2] aarch64: Add APAS instruction'
headline: 'aarch64: Add APAS instruction'
tldr: Introduces support for the new APAS instruction in the AArch64 architecture.
proposer: Ezra Sitorus <Ezra.Sitorus@arm.com>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Extends binutils support to a new AArch64 instruction.
- Ensures correct assembly and disassembly of code using the APAS instruction.
exchanges:
- author: Ezra Sitorus <Ezra.Sitorus@arm.com>
  role: proposer
  position: Submits a two-part patch series to add support for the new APAS instruction
    to the AArch64 architecture.
  quote: 'Add APAS instruction.


    Regression tested on aarch64-*-*. Ok for master?'
primer_expert: This patch series adds support for the `APAS` instruction to binutils'
  AArch64 backend. `APAS` is likely a new instruction for managing memory access attributes
  or security features within the ARM architecture. The changes involve adding test
  cases in `gas/testsuite/gas/aarch64/` and updating opcode definitions and disassembler
  logic in `opcodes/aarch64-dis-2.c` and `opcodes/aarch64-tbl-2.h`.
primer_glossary:
- term: AArch64
  definition: The 64-bit execution state of the ARMv8-A architecture and later.
- term: APAS
  definition: An instruction (Always Pass Address Space) that is new to the AArch64
    architecture, likely related to memory access control or security features.
- term: gas
  definition: The GNU Assembler, part of the binutils package, responsible for converting
    assembly language code into machine code.
- term: disassembler
  definition: A tool that translates machine code back into assembly language, allowing
    humans to understand the program's instructions.
- term: opcode
  definition: The part of a machine language instruction that specifies the operation
    to be performed.
series_id: 'binutils:aarch64: add apas instruction'
series_role: cover
series_parts:
- title: 'aarch64: Add APAS instruction'
  url: https://inbox.sourceware.org/binutils/20261223171712.63036-2-Ezra.Sitorus@arm.com
  n: 1
  total: 2
url: https://inbox.sourceware.org/binutils/20261223171712.63036-1-Ezra.Sitorus@arm.com
bugzilla_url: null
date: '2026-12-23'
is_stub: false
stub_reason: ''
---

This patch series adds support for the APAS (Always Pass Address Space) instruction to the AArch64 architecture's assembler and disassembler. The first patch introduces the instruction itself, including gas testsuite files, and the second patch regenerates necessary opcode tables and disassembler logic.
