---
project: binutils
subsystem: binutils/gas/risc-v
patch_id: null
tags:
- risc-v
- assembler
- isa
commit_hash: 09ec5b6500f68d54853ad2a3cbd28c099907eb5c
source_type: public_inbox
author: Jiawei Chen <jiawei@sourceware.org>
headline: 'RISC-V: Correctly handle Zalasr extension dependencies'
tldr: GAS no longer incorrectly assumes Zalasr depends on other RISC-V extensions,
  improving ISA accuracy.
impact_score: 5
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The RISC-V ELF backend in BFD and the GAS assembler are corrected to
  reflect that the Zalasr extension is not implicitly dependent on Zaamo, Zalrsc,
  or Zabha. Previously, `riscv_implicit_subsets` in `elfxx-riscv.c` incorrectly added
  these dependencies when Zalasr was enabled. This commit removes that entry, ensuring
  that enabling Zalasr alone does not pull in other extensions, thus maintaining accurate
  ELF architecture flags and preventing GAS from accepting instructions outside the
  user-specified ISA subset.
primer_glossary:
- term: RISC-V
  definition: An open-standard instruction set architecture (ISA) based on reduced
    instruction set computer (RISC) principles.
- term: Zalasr
  definition: A specific extension for the RISC-V architecture, likely related to
    atomic operations or specific instruction sets.
- term: GAS
  definition: The GNU Assembler, part of the GNU Binutils project, responsible for
    translating assembly language code into machine code.
- term: ISA
  definition: Instruction Set Architecture. The vocabulary of commands a computer
    processor understands.
- term: ELF
  definition: Executable and Linkable Format. A common standard file format for executables,
    object code, shared libraries, and core dumps, used on many Unix-like systems.
- term: BFD
  definition: Binary File Descriptor. A library within GNU Binutils that provides
    a common interface to various object file formats, including ELF.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://inbox.sourceware.org/binutils-cvs/20261203043817.3E47B4BA900C@sourceware.org
date: '2026-12-03'
is_stub: false
stub_reason: ''
---

This commit removes spurious dependencies of the RISC-V Zalasr extension from the assembler's ISA parsing. The Zalasr extension can be implemented independently, and incorrectly linking it with Zaamo, Zalrsc, and Zabha could lead to accurate ELF architecture attributes and prevent the assembler from accepting unsupported instructions. New test cases verify this correction.
