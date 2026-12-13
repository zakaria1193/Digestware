---
project: binutils
subsystem: risc-v
patch_id: null
tags:
- risc-v
- assembler
- instruction set
- rv64
discussion_id: 20261213141649.1060387-1-zeyi2@nekoarch.cc
source_type: public_inbox
title: '[PATCH] RISC-V: Restrict mips.ldp and mips.sdp to RV64'
headline: 'RISC-V: Restrict mips.ldp and mips.sdp to RV64'
tldr: Adds new test cases and restricts mips.ldp/mips.sdp instructions in GNU Assembler
  to RV64, as they require XLEN=64.
proposer: Zeyi Xu <zeyi2@nekoarch.cc>
consensus: Proposed
outcome: proposed
impact_score: 4
sentiment_score: null
technical_tradeoffs:
- Restricting instructions to RV64 ensures correctness and avoids potential issues
  on RV32, but limits their use on 32-bit RISC-V systems if they were intended for
  broader application.
exchanges:
- author: Zeyi Xu
  role: proposer
  position: Proposes restricting mips.ldp and mips.sdp instructions to RV64 in GNU
    Assembler, as they require XLEN=64, and adds relevant test cases.
  quote: null
primer_expert: This patch addresses instruction restrictions in GNU Assembler for
  the RISC-V architecture. Specifically, it targets the `mips.ldp` and `mips.sdp`
  instructions, which are newly introduced or being integrated, and restricts their
  use to 64-bit variants (RV64) because they operate on doublewords. The change affects
  `opcodes/riscv-opc.c` and adds gas testsuite entries.
primer_glossary:
- term: RISC-V
  definition: An open-standard Instruction Set Architecture (ISA) based on Reduced
    Instruction Set Computer principles. It is designed to be simple, modular, and
    extensible.
- term: RV64
  definition: A configuration of the RISC-V ISA that uses 64-bit general-purpose registers
    and addresses (XLEN=64).
- term: XLEN
  definition: The architecture-dependent parameter in RISC-V that defines the native
    integer and address width in bits. For RV64, XLEN is 64.
- term: mips.ldp
  definition: A specific instruction in the RISC-V context, likely related to loading
    data from memory, that requires a 64-bit architecture.
- term: mips.sdp
  definition: A specific instruction in the RISC-V context, likely related to storing
    data to memory, that requires a 64-bit architecture.
- term: GNU Assembler (gas)
  definition: The assembler included in the GNU Binutils package, responsible for
    converting assembly language code into machine code.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/20261213141649.1060387-1-zeyi2@nekoarch.cc
bugzilla_url: null
date: '2026-12-13'
is_stub: false
stub_reason: ''
---

Zeyi Xu submits a patch to restrict the use of mips.ldp and mips.sdp instructions in the GNU Assembler to the RV64 architecture. These instructions transfer a doubleword per integer register, necessitating XLEN=64. The patch includes new test cases to verify this restriction and updates the RISC-V opcode definitions.
