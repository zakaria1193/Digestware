---
project: binutils
subsystem: risc-v
patch_id: null
tags:
- risc-v
- binutils
- assembler
- compiler
- standardization
discussion_id: 20261209023554.191748-1-jiawei@iscas.ac.cn
source_type: public_inbox
title: '[PATCH] RISC-V: Default Zibi to ratified version 1.0'
headline: 'RISC-V: Default Zibi to ratified version 1.0'
tldr: Updates the default version for the RISC-V Zibi extension to 1.0.
proposer: Jiawei <jiawei@iscas.ac.cn>
consensus: Proposed
outcome: proposed
impact_score: 4
sentiment_score: null
technical_tradeoffs:
- Aligns the toolchain with the ratified version of the Zibi extension.
- Simplifies usage by setting a stable, official default version.
exchanges:
- author: Jiawei <jiawei@iscas.ac.cn>
  role: proposer
  position: Proposes to set the default version for the RISC-V Zibi extension to 1.0,
    updating BFD and GAS, and adding tests to verify the change.
  quote: 'Set the default to 1.0 and check the version shown by -march=help and

    in the Tag_RISCV_arch attribute.'
primer_expert: This patch standardizes the default version of the RISC-V Zibi extension
  to 1.0. Previously, Zibi's default version in the assembler (`gas`) and BFD was
  an older, unratified version (0.9). This change ensures that when the Zibi extension
  is used without an explicit version specified (e.g., via `-march=..._zibi`), the
  toolchain defaults to the official 1.0 release. The update includes modifications
  to `bfd/elfxx-riscv.c` and `gas/` test suites to reflect this new default and verify
  its correctness.
primer_glossary:
- term: Zibi
  definition: A RISC-V extension that provides specific instructions, likely for a
    particular domain or optimization. This patch updates its default version to the
    ratified 1.0.
- term: RISC-V
  definition: An open-standard instruction set architecture based on Reduced Instruction
    Set Computer principles.
- term: GAS
  definition: GNU Assembler. The assembler component of the GNU Binutils package.
- term: BFD
  definition: Binary File Descriptor library. A low-level library within GNU Binutils
    used to abstract the complexities of reading and writing various object file formats.
- term: ELF
  definition: Executable and Linkable Format. A standard file format for object files,
    executables, shared libraries, and core dumps on many Unix-like systems.
- term: Tag_RISCV_arch
  definition: An ELF file attribute that specifies the RISC-V architecture features
    and versions used by the code.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/20261209023554.191748-1-jiawei@iscas.ac.cn
bugzilla_url: null
date: '2026-12-09'
is_stub: false
stub_reason: ''
---

This patch sets the default version for the RISC-V Zibi extension to 1.0, aligning with its ratified specification. It updates the BFD library and the GNU Assembler to reflect this change and includes new test cases to verify the updated default behavior in `Tag_RISCV_arch` attributes and `-march=help` output.
