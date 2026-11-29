---
project: binutils
subsystem: risc-v
patch_id: null
tags:
- binutils
- risc-v
- assembly
- architecture
- patch
discussion_id: 20261128094000.1426714-1-zeyi2@nekoarch.cc
source_type: public_inbox
title: '[PATCH] RISC-V: Require H for hinval.vvma and hinval.gvma'
headline: 'RISC-V: Require H for hinval.vvma and hinval.gvma'
tldr: Adds checks to binutils to ensure RISC-V hinval.vvma and hinval.gvma instructions
  are only supported when both Svinval and H extensions are present.
proposer: Zeyi Xu <zeyi2@nekoarch.cc>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Enforces strict adherence to the RISC-V specification, improving correctness.
- Adds complexity to the assembler and linker's internal logic for handling extension
  requirements.
exchanges:
- author: Zeyi Xu <zeyi2@nekoarch.cc>
  role: proposer
  position: Submits patches to enforce RISC-V Svinval and H extension requirements
    for hinval.vvma and hinval.gvma instructions.
  quote: 'According to the RISC-V Privileged Specification, the Svinval

    instructions hinval.vvma and hinval.gvma are only available when both

    the Svinval and H extensions are implemented.'
primer_expert: This patch series modifies binutils to correctly handle the `hinval.vvma`
  and `hinval.gvma` instructions for the RISC-V architecture. It enforces the requirement
  that these instructions are only valid when both the Svinval and H extensions are
  present, as per the RISC-V Privileged Specification. Changes are made across BFD,
  gas, and opcodes components, including the addition of a new instruction class and
  comprehensive test suite updates.
primer_glossary:
- term: RISC-V
  definition: An open-source instruction set architecture (ISA) based on Reduced Instruction
    Set Computing principles.
- term: Svinval
  definition: A RISC-V extension related to invalidating virtual memory mappings.
- term: H extension
  definition: A RISC-V extension that provides hypervisor support, which is required
    for certain privileged instructions like hinval.vvma and hinval.gvma.
- term: hinval.vvma
  definition: A specific RISC-V instruction for invalidating virtual memory address
    mappings, requiring Svinval and H extensions.
- term: hinval.gvma
  definition: A specific RISC-V instruction for invalidating global virtual memory
    address mappings, requiring Svinval and H extensions.
- term: bfd
  definition: Binary File Descriptor library, part of binutils, used to abstract different
    object file formats.
- term: gas
  definition: The GNU Assembler, part of binutils.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/20261128094000.1426714-1-zeyi2@nekoarch.cc
bugzilla_url: null
date: '2026-11-28'
is_stub: false
stub_reason: ''
---

This patch series updates binutils to enforce that the RISC-V `hinval.vvma` and `hinval.gvma` instructions are only recognized and supported when both the Svinval and H extensions are implemented. This aligns with the RISC-V Privileged Specification. The changes involve modifying the `riscv_multi_subset_supports` and `riscv_multi_subset_supports_ext` functions in `bfd/elfxx-riscv.c`, adding a new instruction class `INSN_CLASS_SVINVAL_AND_H` in `include/opcode/riscv.h`, and updating the opcode definitions in `opcodes/riscv-opc.c`. New test cases are also added to the gas test suite to verify this requirement.
