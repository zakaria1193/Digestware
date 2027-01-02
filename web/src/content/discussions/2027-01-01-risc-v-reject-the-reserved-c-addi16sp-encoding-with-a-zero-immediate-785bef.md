---
project: binutils
subsystem: risc-v
patch_id: null
tags:
- risc-v
- gas
- disassembler
- instruction decoding
- reserved instructions
discussion_id: 20270101112431.163414-1-zeyi2@nekoarch.cc
source_type: public_inbox
title: '[PATCH] RISC-V: Reject the reserved c.addi16sp encoding with a zero immediate'
headline: 'RISC-V: Reject the reserved c.addi16sp encoding with a zero immediate'
tldr: Fixes a regression in RISC-V compressed instruction disassembly by rejecting
  reserved encodings with zero immediates.
proposer: Zeyi Xu <zeyi2@nekoarch.cc>
consensus: Proposed
outcome: proposed
impact_score: 4
sentiment_score: null
technical_tradeoffs: []
exchanges: []
primer_expert: This patch addresses a correctness issue in the RISC-V compressed instruction
  decoder, specifically for the `c.addi16sp` instruction. Commit `5a9f5403c75c` inadvertently
  allowed disassembly of a reserved encoding where the immediate field is zero. This
  RFC adds a check in `opcodes/riscv-opc.c`'s `match_c_addi16sp` function to reject
  such cases, aligning with the RISC-V ISA manual's specification that reserves this
  encoding. New test cases are added to `gas/testsuite/gas/riscv/` to verify this
  fix.
primer_glossary:
- term: c.addi16sp
  definition: A compressed instruction in the RISC-V ISA used for adding a 16-bit
    immediate value to the stack pointer (sp).
- term: Immediate
  definition: A constant value embedded directly within an instruction.
- term: Reserved encoding
  definition: An instruction encoding that is not defined by the current ISA specification
    and is reserved for future use or specific purposes.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/20270101112431.163414-1-zeyi2@nekoarch.cc
bugzilla_url: null
date: '2027-01-01'
is_stub: false
stub_reason: ''
---

This patch corrects a regression in the RISC-V assembler (gas) and disassembler where a reserved encoding for the `c.addi16sp` instruction, specifically when used with a zero immediate, was being accepted and disassembled as valid. The RISC-V C extension specification reserves this encoding. The fix adds a check to ensure the immediate value is non-zero when matching the `c.addi16sp` instruction, aligning the behavior with the architecture specification and preventing incorrect disassembly.
