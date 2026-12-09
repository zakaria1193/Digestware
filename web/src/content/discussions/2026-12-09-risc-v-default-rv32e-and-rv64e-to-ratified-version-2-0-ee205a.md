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
discussion_id: 20261209023700.192118-1-jiawei@iscas.ac.cn
source_type: public_inbox
title: '[PATCH] RISC-V: Default RV32E and RV64E to ratified version 2.0'
headline: 'RISC-V: Default RV32E and RV64E to ratified version 2.0'
tldr: Updates the default version for RISC-V RV32E and RV64E to the ratified 2.0 standard.
proposer: Jiawei <jiawei@iscas.ac.cn>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Aligns the toolchain with the latest ratified RISC-V specification.
- Ensures consistent behavior across different tools by standardizing the default
  version for the 'E' extension.
exchanges:
- author: Jiawei <jiawei@iscas.ac.cn>
  role: proposer
  position: Proposes to set the default version for RISC-V RV32E and RV64E ISAs to
    2.0, updating BFD and GAS to reflect the ratified specification and adjusting
    relevant tests.
  quote: 'The unprivileged ISA specification gives RV32E and RV64E version 2.0

    [1].  GAS still records e1p9 when the architecture string omits the

    version.


    Use 2.0 for the E base ISA.  Check the ELF architecture attributes at

    both XLENs and update the RV32E mapping symbol and -march=help tests.  The existing
    attribute-08 test covers an explicit rv32e1p9.'
primer_expert: This patch updates the default version for the RISC-V 'E' extension
  (RV32E and RV64E) from its previous informal version to the ratified 2.0 specification.
  This change impacts how the assembler (`gas`) and the BFD library interpret and
  report the architecture, specifically when the version is omitted in command-line
  flags like `-march`. It ensures that the ELF architecture attributes and internal
  mappings align with the official ISA manual, updating associated test suites (`gas/testsuite/gas/riscv/`)
  accordingly.
primer_glossary:
- term: RV32E / RV64E
  definition: The 'E' extension for RISC-V. RV32E is a 32-bit embedded variant with
    a reduced register set (16 general-purpose registers), and RV64E is its 64-bit
    counterpart.
- term: ISA
  definition: Instruction Set Architecture. Defines the set of instructions that a
    processor can execute.
- term: GAS
  definition: GNU Assembler. The assembler component of the GNU Binutils package.
- term: BFD
  definition: Binary File Descriptor library. A low-level library within GNU Binutils
    used to abstract the complexities of reading and writing various object file formats.
- term: ELF
  definition: Executable and Linkable Format. A standard file format for object files,
    executables, shared libraries, and core dumps on many Unix-like systems.
- term: XLEN
  definition: Register width for a RISC-V processor. XLEN is 32 for RV32, 64 for RV64,
    and 128 for RV128.
- term: Tag_RISCV_arch
  definition: An ELF file attribute that specifies the RISC-V architecture features
    and versions used by the code.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/20261209023700.192118-1-jiawei@iscas.ac.cn
bugzilla_url: null
date: '2026-12-09'
is_stub: false
stub_reason: ''
---

This patch updates the assembler and BFD library to default to version 2.0 for the RISC-V RV32E and RV64E base ISAs, aligning with the ratified specification. It modifies the ELF architecture attributes and updates test cases to reflect this change, ensuring compatibility with the latest standard.
