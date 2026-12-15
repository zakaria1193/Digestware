---
project: binutils
subsystem: mips
patch_id: null
tags:
- mips
- disassembler
- compressed code
- opcodes
discussion_id: 20261215113237.24554-3-jovan.dmitrovic@htecgroup.com
source_type: public_inbox
title: '[PATCH 2/3] MIPS: Mask off lowest bit when disassembling compressed code'
headline: 'MIPS: Mask off lowest bit when disassembling compressed code'
tldr: Ensures that the disassembler correctly handles compressed MIPS instructions
  (mips16, microMIPS) by masking off the least significant bit of addresses.
proposer: Jovan Dmitrovic <jovan.dmitrovic@htecgroup.com>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Assumes the LSB is solely used to indicate compressed code, which might be fragile
  if other addressing schemes use it.
exchanges:
- author: Jovan Dmitrovic <jovan.dmitrovic@htecgroup.com>
  role: proposer
  position: Submits the second patch in a series to fix MIPS disassembly by masking
    the lowest bit of addresses for compressed code.
  quote: 'The instructions for microMIPS must be at least 2 byte aligned,

    but sometimes the address is supplied with the least significant

    bit being set to 1 in order to indicate compressed code.'
primer_expert: When disassembling MIPS16 and microMIPS code, addresses may have their
  least significant bit (LSB) set to indicate compressed instructions, which are typically
  2-byte aligned. Passing such addresses directly to the disassembler can lead to
  errors or incorrect disassembly. This patch modifies the `print_insn_mips16` and
  `print_insn_micromips` functions to mask out the LSB of the incoming address, ensuring
  that the disassembler operates on the correct 2-byte aligned address.
primer_glossary:
- term: mips16
  definition: A 16-bit instruction set extension for MIPS processors, designed to
    improve code density.
- term: microMIPS
  definition: A subset of the MIPS ISA that uses 16-bit instructions, offering improved
    code density and faster instruction fetching.
- term: disassembler
  definition: A program that translates machine code (binary instructions) back into
    assembly language.
- term: compressed code
  definition: Code generated using instruction set extensions that provide shorter,
    variable-length instructions, leading to smaller executable sizes.
- term: byte aligned
  definition: An address that is a multiple of the specified byte size. For example,
    2-byte alignment means the address is a multiple of 2.
series_id: 'binutils:mips: mask off lowest bit when disassembling compressed code'
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/20261215113237.24554-3-jovan.dmitrovic@htecgroup.com
bugzilla_url: null
date: '2026-12-15'
is_stub: false
stub_reason: ''
---

This patch addresses an issue where the MIPS disassembler could attempt to disassemble instructions from odd addresses in mips16 and microMIPS modes. For these compressed instruction sets, addresses are typically 2-byte aligned, and the least significant bit (LSB) might be set to indicate compressed code. The patch modifies `print_insn_mips16` and `print_insn_micromips` to mask off the LSB from the base address, ensuring correct disassembly.
