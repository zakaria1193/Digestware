---
project: binutils
subsystem: risc-v
patch_id: null
tags:
- risc-v
- mips
- instruction set
- testing
discussion_id: ecee38e8-8e7e-4be8-a983-800b116e28fe@iscas.ac.cn
source_type: public_inbox
title: 'Re: [PATCH] RISC-V: Restrict mips.ldp and mips.sdp to RV64'
headline: 'RISC-V: Restrict mips.ldp and mips.sdp to RV64'
tldr: Confirms that the RISC-V mips.ldp and mips.sdp instructions require RV64 and
  that the proposed patch correctly restricts them.
proposer: Jiawei <jiawei@iscas.ac.cn>
consensus: Proposed
outcome: ready
impact_score: 4
sentiment_score: null
technical_tradeoffs: []
exchanges:
- author: Jiawei <jiawei@iscas.ac.cn>
  role: maintainer
  position: Confirms the RV64 requirement for `mips.ldp` and `mips.sdp` and agrees
    with the patch that restricts them.
  quote: 'Both instructions transfer one doubleword per integer register and

    therefore require XLEN = 64.'
primer_expert: The RISC-V `mips.ldp` and `mips.sdp` instructions, which likely relate
  to MIPS-like load/store operations within the RISC-V ecosystem, were not correctly
  restricted to RV64. These instructions operate on doublewords (64-bit values) per
  register, necessitating XLEN=64. The patch adds RV32-specific failure tests and
  updates `riscv-opc.c` to enforce this RV64-only constraint.
primer_glossary:
- term: RISC-V
  definition: An open-standard instruction set architecture (ISA) based on Reduced
    Instruction Set Computing principles. It is designed to be simple, modular, and
    extensible.
- term: RV64
  definition: The 64-bit version of the RISC-V ISA. It uses 64-bit registers and addresses.
- term: RV32
  definition: The 32-bit version of the RISC-V ISA. It uses 32-bit registers and addresses.
- term: mips.ldp
  definition: A specific instruction within the RISC-V context that likely implements
    a load operation inspired by MIPS architecture, potentially for loading doublewords.
- term: mips.sdp
  definition: A specific instruction within the RISC-V context that likely implements
    a store operation inspired by MIPS architecture, potentially for storing doublewords.
- term: XLEN
  definition: The register width of a RISC-V processor. For RV32, XLEN=32; for RV64,
    XLEN=64.
- term: doubleword
  definition: A unit of data consisting of 64 bits.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/ecee38e8-8e7e-4be8-a983-800b116e28fe@iscas.ac.cn
bugzilla_url: null
date: '2026-12-15'
is_stub: false
stub_reason: ''
---

This discussion confirms that the RISC-V `mips.ldp` and `mips.sdp` instructions are exclusively for the RV64 architecture because they transfer doublewords per integer register. The patch correctly restricts these instructions to RV64 by adding new test cases for failed RV32 compilation and updating the opcode definitions.
