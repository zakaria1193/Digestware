---
project: binutils
subsystem: risc-v
patch_id: null
tags:
- binutils
- risc-v
- maintainability
- extensions
- backend
discussion_id: 131a17e4-eb41-4153-b3f0-b27dcfd1e370@iscas.ac.cn
source_type: public_inbox
title: 'Re: [PATCH 0/2] RISC-V: Define the extensions in riscv-ext.def'
headline: 'RISC-V: Define the extensions in riscv-ext.def'
tldr: Reviewer confirms that two patches to define RISC-V extensions in `riscv-ext.def`
  improve maintainability and do not introduce regressions.
proposer: Jiawei <jiawei@iscas.ac.cn>
consensus: Proposed
outcome: ready
impact_score: 6
sentiment_score: null
technical_tradeoffs:
- Centralizing definitions improves maintainability at the cost of potentially needing
  to adjust the macro-based generation if complex, non-standard extension behaviors
  arise.
- The changes streamline the process of adding new extensions, reducing the chance
  of errors.
exchanges:
- author: Jiawei <jiawei@iscas.ac.cn>
  role: reviewer
  position: Confirms that the two patches centralizing RISC-V extension definitions
    improve maintainability, simplify adding new extensions, and have passed all binutils
    tests without regressions.
  quote: 'Adding a RISC-V extension means editing several tables and switches in

    bfd and include, and it is easy to miss one or get the order wrong.


    Patch 1 moves the name, the default version and the implied extensions of

    each extension to riscv-ext.def, like GCC does.  Patch 2 makes the

    instruction classes for single extensions from the same file, so most new

    extensions need just one entry there, plus t…'
- author: Kito Cheng
  role: proposer
  position: Submitted two patches to consolidate RISC-V extension definitions into
    `riscv-ext.def` to improve maintainability and ease the addition of new extensions.
  quote: 'Adding a RISC-V extension means editing several tables and switches in

    bfd and include, and it is easy to miss one or get the order wrong.


    Patch 1 moves the name, the default version and the implied extensions of

    each extension to riscv-ext.def, like GCC does.  Patch 2 makes the

    instruction classes for single extensions from the same file, so most new

    extensions need just one entry there, plus t…'
primer_expert: This patch series modifies how RISC-V extensions are defined and managed
  within binutils. Previously, adding a new extension required changes across multiple
  BFD and opcode header files. The patches consolidate these definitions into a single
  file, `riscv-ext.def`, and also leverage this file to automatically generate instruction
  class definitions. This mirrors the approach taken in GCC's own RISC-V code generation,
  aiming to make the RISC-V backend in binutils more maintainable and easier to update
  as the RISC-V architecture evolves.
primer_glossary:
- term: RISC-V
  definition: An open-source instruction set architecture (ISA) based on RISC principles.
- term: extension
  definition: In the context of RISC-V, refers to optional sets of instructions that
    add new capabilities to the base ISA (e.g., 'M' for integer multiplication and
    division, 'A' for atomic operations).
- term: riscv-ext.def
  definition: A definition file introduced to centralize the naming, versioning, and
    implied extensions for various RISC-V processor extensions.
- term: bfd
  definition: Binary File Descriptor library. A GNU library that provides a common
    interface for manipulating various object file formats, including ELF.
- term: opcode
  definition: In computer architecture, an opcode (operation code) is the portion
    of a machine language instruction that specifies the operation to be performed.
- term: GAS
  definition: The GNU Assembler, part of the GNU Binutils package.
- term: ld
  definition: The GNU linker, part of the GNU Binutils package.
series_id: 'binutils:risc-v: define the extensions in riscv-ext.def'
series_role: cover
series_parts:
- title: 'RISC-V: Define the extensions in riscv-ext.def'
  url: https://inbox.sourceware.org/binutils/20261230150613.2907154-1-kito.cheng@sifive.com
  n: 0
  total: 2
- title: 'RISC-V: Define the extensions in riscv-ext.def'
  url: https://inbox.sourceware.org/binutils/20261230150613.2907154-2-kito.cheng@sifive.com
  n: 1
  total: 2
url: https://inbox.sourceware.org/binutils/131a17e4-eb41-4153-b3f0-b27dcfd1e370@iscas.ac.cn
bugzilla_url: null
date: '2026-12-31'
is_stub: false
stub_reason: ''
---

This email confirms that the two patches, which centralize RISC-V extension definitions into `riscv-ext.def` (similar to GCC's approach), have been reviewed and are ready. The changes aim to simplify the process of adding new RISC-V extensions by reducing the number of files and tables that need modification. The review found no functional changes and verified that all binutils tests for `riscv64-unknown-linux-gnu` pass, indicating no regressions.
