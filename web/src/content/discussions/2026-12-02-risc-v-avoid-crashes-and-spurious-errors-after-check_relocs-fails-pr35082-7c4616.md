---
project: binutils
subsystem: risc-v
patch_id: null
tags:
- risc-v
- linker
- binutils
- bugfix
discussion_id: 20261202115733.774743-1-xeonacid@archlinuxcn.org
source_type: public_inbox
title: '[PATCH] RISC-V: Avoid crashes and spurious errors after check_relocs fails
  [PR35082]'
headline: 'RISC-V: Avoid crashes and spurious errors after check_relocs fails [PR35082]'
tldr: Fixes RISC-V linker crashes and errors by preventing later processing of sections
  whose relocations failed earlier checks.
proposer: Zhuo Zhi <xeonacid@archlinux.cn>
consensus: Proposed
outcome: proposed
impact_score: 6
sentiment_score: null
technical_tradeoffs:
- This change prevents crashes and incorrect diagnostics by skipping potentially problematic
  sections after a relocation check failure.
- It ensures consistent error handling for relocation failures across different input
  files and matches behavior of other ELF backends.
exchanges: []
primer_expert: This patch for the RISC-V linker backend (ld) corrects a bug where
  an early failure in `riscv_elf_check_relocs` for static relocations leads to crashes
  and incorrect error messages later in the linking process. The problem arises because
  `_bfd_elf_link_iterate_on_relocs` stops scanning, but other parts of the linker
  continue to operate on incomplete or invalid data from the failed input BFD. The
  fix introduces a flag to mark failed relocation checks and gates off subsequent
  problematic operations, mirroring behavior in other ELF backends like x86.
primer_glossary:
- term: Relocation
  definition: A piece of information in an object file that describes how to modify
    memory or register contents to implement symbolic addresses after the code is
    loaded into memory. Linkers use relocations to resolve references between different
    object files.
- term: RISC-V
  definition: An open-standard instruction set architecture (ISA) based on reduced
    instruction set computer (RISC) principles. It is modular and extensible, with
    various standard and non-standard extensions.
- term: LD
  definition: The GNU linker, responsible for combining object files and libraries
    into an executable or shared library.
- term: BFD
  definition: Binutils Frontend Description. A library within binutils that provides
    a common interface for handling different object file formats.
- term: SIGSEGV
  definition: A POSIX signal indicating a segmentation fault, typically caused by
    a program trying to access a memory location it doesn't have permission to access.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/20261202115733.774743-1-xeonacid@archlinuxcn.org
bugzilla_url: null
date: '2026-12-02'
is_stub: false
stub_reason: ''
---

This patch addresses issues in the RISC-V linker (ld) that occur when `riscv_elf_check_relocs` fails due to invalid static relocations. When this check fails, the linker stops processing further relocations for that BFD. However, subsequent phases incorrectly continue to process sections of the failed BFD, leading to crashes (SIGSEGV due to NULL `elf_section_data`), assertion failures, misleading diagnostics, and bogus errors. The fix involves tracking relocation check failures and skipping subsequent processing for affected input BFDs.
