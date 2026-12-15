---
project: binutils
subsystem: mips
patch_id: null
tags:
- binutils
- mips
- linker
- relocation
- micromips
discussion_id: 20261215113237.24554-2-jovan.dmitrovic@htecgroup.com
source_type: public_inbox
title: '[PATCH 1/3] MIPS: Fix microMIPS HI16/LO16 relaxation with addends'
headline: 'MIPS: Fix microMIPS HI16/LO16 relaxation with addends'
tldr: Correctly handle section-relative addends in microMIPS HI16/LO16 relaxation
  for MIPS.
proposer: Jovan Dmitrovic <jovan.dmitrovic@htecgroup.com>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- The change adds complexity to the relaxation logic to correctly handle addends,
  which is necessary for correctness but may have a minor performance impact during
  linking.
- The addition of new test cases improves test coverage and validation for microMIPS
  relaxation scenarios.
exchanges:
- author: Eldar Osmanovic <eldar.osmanovic@htecgroup.com>
  role: proposer
  position: Submits a patch to fix microMIPS HI16/LO16 relaxation logic by including
    relocation addends in range checks and preserving them in the relaxed relocation.
    Adds new test cases for section-relative addends.
  quote: The microMIPS HI16/LO16 relaxation logic used only the reloaction symbol
    value when checking the HI0_LO16 and PC23_S2 ranges.  This ignored section-relative
    addends and could incorrectly relax an out-of-range target or lose a nonzero addend
    when producing ADDIUPC.
primer_expert: This patch series targets the MIPS ELF backend in binutils, specifically
  the `_bfd_mips_elf_relax_section` function within `bfd/elfxx-mips.cc`. It corrects
  how microMIPS HI16/LO16 relocations, particularly `R_MICROMIPS_PC23_S2`, handle
  addends. The issue lies in the relaxation logic not accounting for section-relative
  offsets when determining if a target is within range, potentially leading to incorrect
  code generation. New test cases are added to the `ld/testsuite` to verify the fix.
primer_glossary:
- term: microMIPS
  definition: A subset of the MIPS instruction set architecture, designed for embedded
    systems. It has a different instruction encoding and some different features compared
    to standard MIPS.
- term: HI16/LO16 relaxation
  definition: A linking process where the assembler/linker adjusts the immediate values
    of instructions (like LUI and ADDIU) to fit within a smaller (16-bit) immediate
    field. This is done when the target address is known at link time and can be represented
    relative to a base address.
- term: Addend
  definition: An extra value added to a symbol's value or a relocation's calculated
    value to produce the final address or offset. In this case, it refers to a section-relative
    offset.
- term: R_MICROMIPS_PC23_S2
  definition: A specific relocation type used in microMIPS for a 23-bit PC-relative
    offset with a shift of 2. This is relevant for certain branch or jump instructions.
- term: BFD
  definition: Binary File Descriptor library. It's a layer in binutils that provides
    a common interface for reading and writing various object file formats, including
    ELF.
- term: ELF
  definition: Executable and Linkable Format. A common standard file format for executables,
    object code, shared libraries, and core dumps, particularly on Unix-like systems.
series_id: 'binutils:mips: fix micromips hi16/lo16 relaxation with addends'
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/20261215113237.24554-2-jovan.dmitrovic@htecgroup.com
bugzilla_url: null
date: '2026-12-15'
is_stub: false
stub_reason: ''
---

This patch addresses an issue in microMIPS relaxation where section-relative addends were ignored, potentially causing incorrect relaxation or loss of addend information. The changes ensure that addends are included in range checks and preserved in the relaxed relocation, with new tests added to cover various scenarios.
