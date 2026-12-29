---
project: binutils
subsystem: risc-v
patch_id: null
tags:
- RISC-V
- linker
- ELF
- bugfix
- crash
discussion_id: 1a2bd4917a9.7677b514176528.4504738608281753657@argmax.in
source_type: public_inbox
title: '[PATCH] RISC-V: Avoid sreloc NULL dereference in riscv_elf_append_rela'
headline: 'RISC-V: Avoid sreloc NULL dereference in riscv_elf_append_rela'
tldr: Prevents a NULL pointer dereference in the RISC-V ELF backend when handling
  specific relocation errors.
proposer: Subhadip Roy Chowdhury <git@argmax.in>
consensus: Proposed
outcome: under_review
impact_score: 7
sentiment_score: 9
technical_tradeoffs:
- Fixes a critical crash by adding necessary checks.
- Introduces a regression test to prevent recurrence.
exchanges:
- author: Subhadip Roy Chowdhury
  role: proposer
  position: Submits a patch to add NULL checks in `riscv_elf_append_rela` to prevent
    a segmentation fault.
  quote: 'Guard against NULL s or s->contents in riscv_elf_append_rela so ld

    exits with an error, and add a regression test in ld/testsuite/ld-riscv-elf.'
- author: Alan Modra
  role: reviewer
  position: Reviews the proposed patch, indicating it seems correct.
  quote: I reckon this
primer_expert: In the RISC-V ELF backend for the GNU linker (ld), specifically within
  `elfnn-riscv.c`, this patch guards against a NULL pointer dereference in `riscv_elf_append_rela`.
  This function is called during section relocation. The bug occurs when linking a
  non-PIC shared object that contains invalid relocations (like R_RISCV_HI20 or R_RISCV_CALL_PLT)
  alongside dynamic relocations, and the section's `sreloc` pointer is NULL. The `riscv_elf_relocate_section`
  function proceeds erroneously, leading to the crash. The fix ensures that `s` and
  `s->contents` are checked before access.
primer_glossary:
- term: PIC
  definition: Position-Independent Code. Code that can be loaded and executed at any
    memory address without modification.
- term: relocation
  definition: A process performed by the linker to resolve symbolic references between
    different object files and libraries.
- term: R_RISCV_HI20
  definition: A RISC-V relocation type used for the upper 20 bits of an immediate
    value.
- term: R_RISCV_CALL_PLT
  definition: A RISC-V relocation type used for calls via the Procedure Linkage Table
    (PLT).
- term: dynamic relocation
  definition: A relocation that needs to be resolved at runtime by the dynamic linker.
- term: SEC_ALLOC
  definition: A section flag indicating that the section should be allocated memory
    in the final executable or shared object.
- term: sreloc
  definition: A pointer to relocation information for a section.
- term: ld
  definition: The GNU linker.
- term: bfd
  definition: Binary File Descriptor library, used by GNU binary utilities for accessing
    object file formats.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/1a2bd4917a9.7677b514176528.4504738608281753657@argmax.in
bugzilla_url: null
date: '2026-12-28'
is_stub: false
stub_reason: ''
---

This patch addresses a crash in the RISC-V ELF linker when processing objects with disallowed non-PIC relocations combined with dynamic relocations in a SEC_ALLOC section where sreloc is NULL. The `riscv_elf_append_rela` function previously dereferenced a NULL pointer in this scenario. The fix adds checks for NULL `s` or `s->contents` to ensure the linker exits gracefully with an error.
