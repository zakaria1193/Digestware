---
project: binutils
subsystem: mips
patch_id: null
tags:
- binutils
- mips
- linker
- disassembler
- micromips
discussion_id: 20261215113237.24554-1-jovan.dmitrovic@htecgroup.com
source_type: public_inbox
title: '[PATCH 0/3] MIPS: microMIPS fixes regarding the set ISA bit.'
headline: 'MIPS: microMIPS fixes regarding the set ISA bit.'
tldr: A series of patches addresses several issues in microMIPS handling related to
  the ISA bit and instruction disassembly.
proposer: Jovan Dmitrovic <jovan.dmitrovic@htecgroup.com>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- The series splits previous work into smaller, more focused patches, improving reviewability
  but potentially increasing the number of patch series overall.
- Fixes to relaxation and disassembly improve code generation correctness and debugging
  capabilities for microMIPS targets.
exchanges:
- author: Jovan Dmitrović <jovan.dmitrovic@htecgroup.com>
  role: proposer
  position: Submits a series of patches to fix microMIPS issues related to the ISA
    bit and instruction handling. Explains that these patches are thematically similar
    and split from earlier work.
  quote: this is series related to a series sent earlier this year [1]. It makes more
    sense for those patches to be split into multiple series that are thematically
    similar, so these are patches regarding microMIPS (pre Release 6), specifically
    the handling of the set ISA bit.
primer_expert: This series addresses several microMIPS specific issues within binutils.
  Patch 1/3 fixes relaxation with addends in `bfd/elfxx-mips.c`. Patch 2/3 (not detailed
  here but implied by the title) likely fixes debug line information generation for
  microMIPS. Patch 3/3 (also implied) likely adjusts the MIPS disassembler in `opcodes/mips-dis.c`
  to correctly handle the ISA bit when disassembling compressed code, possibly relating
  to instruction decoding or attribute setting.
primer_glossary:
- term: microMIPS
  definition: A subset of the MIPS instruction set architecture, designed for embedded
    systems. It has a different instruction encoding and some different features compared
    to standard MIPS.
- term: ISA bit
  definition: Instruction Set Architecture bit. In MIPS, this bit (often the least
    significant bit of an instruction) can indicate whether the instruction is MIPS16
    or microMIPS, affecting how it's decoded and executed.
- term: Relaxation
  definition: A process in linkers where instruction operands (like immediate values
    or addresses) that are initially too large for their target fields are adjusted
    or 'relaxed' to fit. This often involves changing instruction opcodes or adding
    pseudo-instructions.
- term: Debug line info
  definition: Information embedded in object files that maps executable code addresses
    back to source code lines, enabling source-level debugging.
- term: Disassembling
  definition: The process of converting machine code (binary instructions) back into
    human-readable assembly language.
- term: Compressed code
  definition: Refers to instruction sets like MIPS16 or microMIPS that use shorter,
    16-bit instructions to improve code density, often at the cost of some flexibility
    or performance.
series_id: 'binutils:mips: micromips fixes regarding the set isa bit'
series_role: cover
series_parts: []
url: https://inbox.sourceware.org/binutils/20261215113237.24554-1-jovan.dmitrovic@htecgroup.com
bugzilla_url: null
date: '2026-12-15'
is_stub: false
stub_reason: ''
---

This patch series introduces fixes for microMIPS (pre-Release 6) related to how the ISA bit is handled, particularly concerning instruction disassembly and relaxation. It aims to correct issues that were found to be loosely based on earlier work, splitting them into more thematically coherent series. The series includes fixes for HI16/LO16 relaxation, debug line info, and masked disassembly of compressed code.
