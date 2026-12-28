---
project: binutils
subsystem: binutils/loongarch
patch_id: null
tags:
- binutils
- loongarch
- linker
- relocation
commit_hash: 375607906b04c9203f1f1f73d901cdfb467df7d2
source_type: public_inbox
author: liu zhensong <liuzhensong@sourceware.org>
headline: 'LoongArch: Add range checks for relocations'
tldr: Binutils linker for LoongArch now checks if relocations fall within section
  boundaries, improving reliability.
impact_score: 5
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This patch introduces range checking for LoongArch relocations in `bfd/elfnn-loongarch.c`.
  The new function `loongarch_align_range_ok` and the updated `loongarch_check_reloc_range`
  validate that relocations, including variable-width ULEB128 and dynamic relocations,
  and symbolic R_LARCH_ALIGN addends, do not exceed section boundaries. It correctly
  uses the raw input section size for ULEB128 fields to counter `.eh_frame` optimization
  effects and rejects invalid alignment exponents for `R_LARCH_ALIGN`. This enhances
  the robustness of the linker's relaxation and relocation processing.
primer_glossary:
- term: Relocation
  definition: A process performed by the linker to resolve symbolic addresses and
    modify machine code or data in an object file to correctly reference symbols defined
    in other object files or shared libraries.
- term: LoongArch
  definition: A 64-bit RISC instruction set architecture developed in China.
- term: ULEB128
  definition: Unsigned Little Endian Base 128. A variable-length encoding used for
    representing unsigned integers, often found in DWARF debugging information and
    some ELF relocation types.
- term: BFD
  definition: Binary File Descriptor library. A GNU library that provides a generic
    interface to binary object file formats.
- term: Section
  definition: A part of an object file or executable that contains code, data, or
    other information. Examples include .text (code), .data (initialized data), and
    .bss (uninitialized data).
- term: Relaxation
  definition: A linker optimization technique where instructions are modified to use
    a different encoding or address, often to fit within the available space or to
    resolve addresses relative to the current instruction.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://inbox.sourceware.org/binutils-cvs/20261228062213.50D4043F9BDD@sourceware.org
date: '2026-12-28'
is_stub: false
stub_reason: ''
---

The Binutils linker for LoongArch now includes checks to ensure that relocations do not extend beyond their respective section boundaries. This is achieved by verifying relocation ranges against the section size, considering variable-width encodings and specific alignment constraints. The changes also improve handling of section sizes that may have been reduced by optimizations, ensuring accurate relocation processing and preventing potential errors.
