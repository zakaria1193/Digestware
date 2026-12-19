---
project: binutils
subsystem: risc-v
patch_id: null
tags:
- risc-v
- binutils
- linker
- crash
- relaxation
discussion_id: 20261218090254.2097944-1-kito.cheng@sifive.com
source_type: public_inbox
title: '[PATCH] RISC-V: Do not index the section table with SHN_ABS during relaxation'
headline: 'RISC-V: Do not index the section table with SHN_ABS during relaxation'
tldr: Fixes a crash in binutils' RISC-V relaxation process when encountering local
  symbols with SHN_ABS.
proposer: Kito Cheng <kito.cheng@sifive.com>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Fixes a crash by correctly handling the `SHN_ABS` symbol type during relaxation.
- Adds robustness by ensuring that symbols without a valid section are not processed,
  preventing potential errors.
exchanges: []
primer_expert: The `_bfd_riscv_relax_section` function in `bfd/elfnn-riscv.c` was
  incorrectly indexing `elf_elfsections` using `isym->st_shndx` when `st_shndx` was
  `SHN_ABS`. This leads to an out-of-bounds read because `SHN_ABS` is a special value,
  not a valid index into the section header table. This patch aligns the behavior
  with `elf_link_input_bfd` by mapping `SHN_ABS` to `bfd_abs_section_ptr` and also
  adds a check to skip relaxation for symbols that do not map to a valid section,
  addressing PR ld/35108.
primer_glossary:
- term: RISC-V
  definition: An open-standard instruction set architecture based on Reduced Instruction
    Set Computing principles.
- term: relaxation
  definition: A linker optimization process where certain relocations are adjusted
    after the initial linking phase to use more efficient instructions or addressing
    modes, often based on final section addresses.
- term: SHN_ABS
  definition: Section Header Number Absolute. A special value in the ELF format indicating
    that a symbol is absolute and not associated with any particular section.
- term: BFD
  definition: Binary File Descriptor library. A low-level library used by GNU Binutils
    to interface with object file formats.
- term: relocation
  definition: Information in an object file that describes how to modify memory addresses
    when linking code. It tells the linker which parts of the code need to be updated
    with specific address values.
- term: local symbol
  definition: A symbol that is defined within a single object file and is not visible
    or used by other object files. These symbols are often used for internal references.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/20261218090254.2097944-1-kito.cheng@sifive.com
bugzilla_url: null
date: '2026-12-18'
is_stub: false
stub_reason: ''
---

This patch corrects a bug in the RISC-V relaxation process within binutils' BFD library. The relaxation code incorrectly used `SHN_ABS` (Absolute Section) as an index into the ELF section table, leading to out-of-bounds reads and crashes. The fix maps `SHN_ABS` to the absolute section, similar to how `elf_link_input_bfd` handles it, and ensures that relocations associated with symbols that have no section are skipped during relaxation, thereby preventing the crash and improving robustness.
