---
project: binutils
subsystem: binutils
patch_id: null
tags:
- vax
- disassembler
- buffer overflow
- security
discussion_id: aw4gQlJCFRB2tGaY@squeak.grove.modra.org
source_type: public_inbox
title: vax disassembler buffer overflow
headline: VAX disassembler buffer overflow
tldr: Increases VAX instruction length limit to prevent buffer overflows when disassembling
  malformed input.
proposer: Alan Modra <amodra@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 6
sentiment_score: null
technical_tradeoffs:
- Slightly increases memory usage for instruction decoding buffers.
- Prevents crashes and potential security exploits.
exchanges: []
primer_expert: The VAX disassembler's `print_insn_vax` function relies on `MAXLEN`
  to define the maximum possible length of an instruction. A previous value of 25
  was insufficient to handle complex VAX instructions where a single-byte opcode can
  be followed by multiple arguments, each potentially consuming several bytes (mode
  byte + up to 4 data bytes). The increase to 32 accommodates the worst-case scenario
  (1 + 6 * 5 = 31 bytes), preventing buffer overflows when disassembling arbitrary
  or malformed data that might mimic such long instructions. Comments related to operand
  parsing and return values have als…
primer_glossary:
- term: VAX
  definition: A superminicomputer instruction set architecture developed by Digital
    Equipment Corporation (DEC), known for its complex instruction set.
- term: disassembler
  definition: A program that translates machine code (binary instructions) back into
    assembly language.
- term: buffer overflow
  definition: A condition where a program attempts to write data beyond the allocated
    buffer boundaries, potentially corrupting adjacent memory and leading to crashes
    or security vulnerabilities.
- term: opcode
  definition: Operation code, the part of a machine language instruction that specifies
    the operation to be performed.
- term: operand
  definition: A value or variable on which an operation is to be performed.
- term: bfd
  definition: Binary File Descriptor library, used by GNU binutils to provide a common
    interface for reading and writing various object file formats.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/aw4gQlJCFRB2tGaY@squeak.grove.modra.org
bugzilla_url: null
date: '2026-12-01'
is_stub: false
stub_reason: ''
---

This patch addresses a potential buffer overflow in the VAX disassembler by increasing the `MAXLEN` macro from 25 to 32. This change accounts for instructions with one-byte opcodes and up to six arguments, each potentially consuming up to five bytes, leading to a maximum instruction length of 31 bytes plus an extra byte for safety. The change also updates comments in `vax-dis.c` to reflect the new maximum length and clarify the operand parsing logic.
