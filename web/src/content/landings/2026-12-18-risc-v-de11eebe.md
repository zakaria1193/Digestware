---
project: gcc
subsystem: risc-v
patch_id: null
tags:
- risc-v
- abi
- floating-point
commit_hash: de11eebe837631c1276ec417de589847bdeb10c8
source_type: github
author: Eldar Osmanovic
headline: 'RISC-V: Extend big-endian float scalar GPR ordering.'
tldr: Floating-point scalars now follow 2*XLEN GPR ordering in big-endian mode.
impact_score: 5
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This commit extends the `riscv_2xlen_significance_scalar_p` logic in
  `config/riscv/riscv.cc` to accommodate scalar floating-point modes and types for
  big-endian `2*XLEN` GPR ordering. When `2*XLEN` floating-point scalars are passed
  or returned via GPRs in big-endian mode, their low-order `XLEN` bits now reside
  in the lower-numbered GPR and high-order bits in the higher-numbered GPR. This follows
  the existing GPR-pair handling for integers. Tests for RV32BE and RV64BE are updated
  or added to verify this ABI ABI.
primer_glossary:
- term: XLEN
  definition: A macro representing the native word size of the RISC-V architecture,
    typically 32 or 64 bits.
- term: GPR
  definition: General-Purpose Register. A register in a CPU that can be used for various
    data manipulation tasks.
- term: FPR
  definition: Floating-Point Register. A register specifically designed to hold floating-point
    values.
- term: ABI
  definition: Application Binary Interface. Defines how software components interact
    at the binary level, including function calling conventions, data representation,
    and system calls.
- term: RV64BE
  definition: RISC-V 64-bit architecture in Big-Endian mode.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/de11eebe837631c1276ec417de589847bdeb10c8
date: '2026-12-18'
is_stub: false
stub_reason: ''
---

The RISC-V ABI has been updated to include scalar floating-point types in the big-endian 2*XLEN GPR-pair ordering. This means that for floating-point scalars passed or returned via general-purpose registers, the lower XLEN bits will be placed in the lower-numbered GPR and the higher XLEN bits in the higher-numbered GPR. This change affects how floating-point values are handled in registers when using big-endian execution, with new and updated tests ensuring compliance.
