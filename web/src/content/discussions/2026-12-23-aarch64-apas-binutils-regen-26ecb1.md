---
project: binutils
subsystem: aarch64
patch_id: null
tags:
- aarch64
- instruction-set
- disassembler
- regeneration
discussion_id: 20261223171712.63036-3-Ezra.Sitorus@arm.com
source_type: public_inbox
title: '[PATCH 2/2] aarch64: APAS binutils regen'
headline: 'aarch64: APAS binutils regen'
tldr: Regenerates opcode tables and disassembler logic to incorporate the new APAS
  instruction for AArch64.
proposer: Ezra Sitorus <Ezra.Sitorus@arm.com>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Completes the integration of the APAS instruction by updating related backend code.
- Ensures the disassembler correctly handles the new instruction.
exchanges:
- author: Ezra Sitorus <Ezra.Sitorus@arm.com>
  role: proposer
  position: Provides the second patch in a series, which regenerates opcode tables
    and disassembler logic to include the APAS instruction.
  quote: ''
primer_expert: Following the addition of the `APAS` instruction definition, this patch
  in the binutils AArch64 backend regenerates the opcode tables and related disassembler
  code. Specifically, it updates `opcodes/aarch64-dis-2.c` and `opcodes/aarch64-tbl-2.h`
  to include the new instruction's opcode index and associated logic, ensuring that
  the disassembler can correctly parse and represent `APAS` instructions.
primer_glossary:
- term: AArch64
  definition: The 64-bit execution state of the ARMv8-A architecture and later.
- term: APAS
  definition: An instruction (Always Pass Address Space) that is new to the AArch64
    architecture, likely related to memory access control or security features.
- term: opcode table
  definition: A data structure used by assemblers and disassemblers to map instruction
    mnemonics and operands to their corresponding machine code representations, and
    vice versa.
- term: disassembler
  definition: A tool that translates machine code back into assembly language, allowing
    humans to understand the program's instructions.
series_id: 'binutils:aarch64: apas binutils regen'
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/20261223171712.63036-3-Ezra.Sitorus@arm.com
bugzilla_url: null
date: '2026-12-23'
is_stub: false
stub_reason: ''
---

This is the second part of a patch series adding support for the APAS instruction to the AArch64 architecture in binutils. It focuses on regenerating the necessary opcode tables and disassembler code to correctly recognize and handle the new instruction after its definition was added.
