---
project: binutils
subsystem: mips
patch_id: null
tags:
- mips
- debugging
- DWARF
- linker
- compressed code
discussion_id: 20261215113237.24554-4-jovan.dmitrovic@htecgroup.com
source_type: public_inbox
title: '[PATCH 3/3] MIPS: Fix finding adequate debug line info'
headline: 'MIPS: Fix finding adequate debug line info'
tldr: Corrects debug line info lookup in MIPS code with mixed compressed/non-compressed
  instructions by using relocation proximity and masking the lowest bit of addr…
proposer: Jovan Dmitrovic <jovan.dmitrovic@htecgroup.com>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Relies on the specific layout of relocations, making it potentially fragile if linker
  behavior changes.
- Adds complexity to debug info processing logic.
exchanges:
- author: Jovan Dmitrovic <jovan.dmitrovic@htecgroup.com>
  role: proposer
  position: Submits the third patch in a series to fix MIPS debug line info by using
    relocation proximity and masking the lowest bit.
  quote: 'When there is code with a mixture of compressed and non-compressed

    MIPS code, there is an issue with debug info, where DW_AT_high_pc

    of a function can overlap with the DW_AT_low_pc of the following

    function.'
primer_expert: In MIPS object files, compressed instruction addresses (microMIPS/MIPS16)
  are sometimes indicated by setting the least significant bit (LSB) of the address.
  This can lead to overlapping `DW_AT_low_pc` and `DW_AT_high_pc` debug info entries
  for adjacent functions. This patch improves `mips_elf_calculate_relocation` and
  `_bfd_mips_elf_find_nearest_line` to correctly handle these overlaps by considering
  the proximity of relocations for a function's low and high PC and by masking the
  LSB when processing addresses in microMIPS contexts.
primer_glossary:
- term: debug line info
  definition: Debugging information that maps executable code addresses back to source
    code lines, enabling source-level debugging.
- term: DW_AT_high_pc
  definition: A DWARF attribute that specifies the highest address of a code entry
    (e.g., a function).
- term: DW_AT_low_pc
  definition: A DWARF attribute that specifies the lowest address of a code entry
    (e.g., a function).
- term: compressed instructions
  definition: Instructions that use fewer bits than standard instructions, allowing
    for denser code but sometimes requiring special handling for addressing and alignment.
- term: microMIPS
  definition: A variant of the MIPS instruction set that uses 16-bit instructions,
    offering code density at the cost of some complexity in addressing and instruction
    decoding.
- term: relocation
  definition: A process performed by the linker to resolve addresses and symbols in
    an object file or executable. Relocation entries specify how to modify addresses
    to correctly link code and data.
series_id: 'binutils:mips: fix finding adequate debug line info'
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/20261215113237.24554-4-jovan.dmitrovic@htecgroup.com
bugzilla_url: null
date: '2026-12-15'
is_stub: false
stub_reason: ''
---

This patch resolves an issue where debug line information could be incorrect in MIPS code containing a mix of compressed and non-compressed instructions. The problem arose because the linker's marking of compressed addresses (setting the least significant bit) caused `DW_AT_high_pc` to overlap with the next function's `DW_AT_low_pc`. The fix leverages the proximity of low and high PC relocations for the same symbol and accounts for the microMIPS bit, ensuring accurate line number lookup.
