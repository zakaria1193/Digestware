---
project: binutils
subsystem: risc-v
patch_id: null
tags:
- risc-v
- uefi
- coff
- linker
- firmware
discussion_id: 20261203154453.3464527-1-jiawei@iscas.ac.cn
source_type: public_inbox
title: '[RFC PATCH 0/4] RISC-V: Experimental RV64 COFF object relocations for UEFI'
headline: 'RISC-V: Experimental RV64 COFF object relocations for UEFI'
tldr: RFC patch series introduces experimental support for RV64 COFF object files
  for UEFI applications in GNU as, BFD, and GNU ld.
proposer: Jiawei <jiawei@iscas.ac.cn>
consensus: Proposed
outcome: proposed
impact_score: 7
sentiment_score: 8
technical_tradeoffs:
- Enables support for a new target environment (RV64 UEFI using COFF).
- Introduces experimental features and relocation types, requiring careful validation
  and potential future standardization.
exchanges:
- author: Jiawei
  role: proposer
  position: Submits an RFC patch series to implement experimental RV64 COFF support
    for UEFI, detailing the relocation types and testing results.
  quote: This series patch implements riscv64-unknown-pe and riscv64-unknown-uefi
    in GNU as, BFD and GNU ld. It targets static, little-endian LP64 code with PC-relative
    addressing and linker relaxation disabled.
primer_expert: This RFC patch series introduces experimental support for the COFF
  (Common Object File Format) object file format for the RISC-V 64-bit architecture,
  specifically for UEFI (Unified Extensible Firmware Interface) targets. It enables
  the assembler (GAS), BFD, and linker (ld) to handle RV64 COFF objects, facilitating
  the development of EFI applications. The implementation focuses on static LP64 code
  with PC-relative addressing and disables linker relaxation, defining eleven new
  relocation types for various addressing needs.
primer_glossary:
- term: RFC
  definition: Request For Comments. A type of publication that proposes a standard
    or technology, seeking feedback from the community.
- term: RV64
  definition: The 64-bit version of the RISC-V instruction set architecture.
- term: COFF
  definition: Common Object File Format. An object file format used on various systems,
    including Windows and older Unix systems. This patch proposes its use for RISC-V
    UEFI targets.
- term: UEFI
  definition: Unified Extensible Firmware Interface. A modern firmware interface that
    replaces the traditional BIOS, used to boot operating systems.
- term: GAS
  definition: GNU Assembler. The assembler included in the GNU Binutils package.
- term: BFD
  definition: Binary File Descriptor library. A library within binutils that provides
    a common interface for reading and writing various object file formats.
- term: GNU ld
  definition: The GNU linker, part of the GNU Binutils package, responsible for combining
    object files into executables or libraries.
- term: LP64
  definition: A data model where 'long' and 'pointer' types are 64 bits wide, and
    'int' is 32 bits. Common in 64-bit Unix-like systems.
- term: PC-relative addressing
  definition: A method of addressing memory where the address is calculated based
    on the current value of the program counter (PC).
- term: linker relaxation
  definition: A linker optimization process that adjusts instructions and addresses
    after initial linking to use more efficient forms, often involving PC-relative
    addressing.
series_id: 'binutils:risc-v: experimental rv64 coff object relocations for uefi'
series_role: cover
series_parts: []
url: https://inbox.sourceware.org/binutils/20261203154453.3464527-1-jiawei@iscas.ac.cn
bugzilla_url: null
date: '2026-12-03'
is_stub: false
stub_reason: ''
---

Jiawei presents an RFC patch series introducing experimental support for RV64 COFF object files, targeting UEFI applications. This enables static, little-endian LP64 code with PC-relative addressing and disabled linker relaxation. The series covers necessary changes across GAS, BFD, and GNU ld, including eleven new relocation types and tests demonstrating successful linking and loading of EFI images.
