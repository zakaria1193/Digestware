---
project: binutils
subsystem: loongarch
patch_id: null
tags:
- binutils
- loongarch
- relocation
- elf
- memory leak
discussion_id: 20261218063303.1036164-1-mengqinggang@loongson.cn
source_type: public_inbox
title: '[PATCH] LoongArch: Fix pcrel relocation cleanup on error'
headline: 'LoongArch: Fix pcrel relocation cleanup on error'
tldr: Patch fixes a resource leak in LoongArch ELF relocation processing by ensuring
  proper cleanup of pcrel relocation data during error conditions.
proposer: mengqinggang <mengqinggang@loongson.cn>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Improving error handling robustness by ensuring resource cleanup, which adds a small
  amount of complexity to the control flow but prevents memory leaks.
exchanges:
- author: mengqinggang <mengqinggang@loongson.cn>
  role: proposer
  position: Submits a patch to fix a resource leak in LoongArch ELF relocation handling
    by ensuring pcrel relocation data is freed during error exits.
  quote: 'loongarch_elf_relocate_section initializes pcrel_relocs before processing
    relocations, but an unrecognized relocation returns directly and leaks the hash
    table and any recorded low relocations.


    Use the existing fatal flag to route all exits through a common cleanup path.
    Stop the relocation loop immediately after a failure and skip resolving recorded
    low relocations after an earlier failure.'
primer_expert: This patch targets the `loongarch_elf_relocate_section` function within
  `bfd/elfnn-loongarch.c`. The issue is that upon encountering an unrecognized relocation
  type (r_type), the function would immediately return via `_bfd_unrecognized_reloc`,
  bypassing the cleanup logic for `pcrel_relocs`. This results in a memory leak of
  the allocated hash table and recorded low relocations. The fix introduces a `fatal`
  flag and a `break` statement to ensure that all exit paths correctly deallocate
  `pcrel_relocs` and that the resolution of low relocations is skipped if an earlier
  error occurred.
primer_glossary:
- term: pcrel relocation
  definition: Position-Independent Code (PIC) or Position-Independent Executable (PIE)
    relocations, which are adjustments needed in object code to ensure it can run
    correctly regardless of where it is loaded in memory. 'pcrel' specifically refers
    to PC-relative addressing.
- term: ELF
  definition: Executable and Linkable Format, a common standard file format for object
    files, executables, shared libraries, and core dumps on Unix-like operating systems.
- term: LoongArch
  definition: A RISC-based instruction set architecture (ISA) developed by Loongson
    Technology.
- term: relocation
  definition: The process of updating symbolic references in an object file to absolute
    addresses during the linking phase. Relocations specify how memory addresses in
    the code or data need to be adjusted.
- term: BFD
  definition: Binary File Descriptor library, a GNU library used by Binutils to abstract
    the details of various object file formats.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/20261218063303.1036164-1-mengqinggang@loongson.cn
bugzilla_url: null
date: '2026-12-18'
is_stub: false
stub_reason: ''
---

This patch addresses a resource leak in the LoongArch ELF relocation processing function `loongarch_elf_relocate_section`. Previously, if an unrecognized relocation type was encountered, the function would exit prematurely without freeing allocated pcrel relocation data. The fix modifies the error handling to route all exits through a common cleanup path, ensuring data is freed and preventing leaks.
