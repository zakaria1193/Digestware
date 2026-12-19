---
project: binutils
subsystem: risc-v
patch_id: null
tags:
- risc-v
- binutils
- disassembly
- floating-point
discussion_id: 20261218145219.1062948-1-jiawei@iscas.ac.cn
source_type: public_inbox
title: '[PATCH] RISC-V: Disassemble exact FCVT instructions with nonzero rm'
headline: 'RISC-V: Disassemble exact FCVT instructions with nonzero rm'
tldr: Enhances binutils' objdump to correctly disassemble RISC-V FCVT instructions
  using rounding modes other than RNE.
proposer: Jiawei <jiawei@iscas.ac.cn>
consensus: Proposed
outcome: proposed
impact_score: 3
sentiment_score: null
technical_tradeoffs:
- Improves disassembly accuracy for a specific set of instructions without affecting
  the assembler's behavior or code generation.
- The change focuses on disassembling valid but less common instruction encodings.
exchanges: []
primer_expert: This patch adjusts the RISC-V opcode matching logic in binutils' `opcodes/riscv-opc.c`.
  It modifies the `match_fcvt_exact` function to ignore the rounding mode (rm) field
  when disassembling certain FCVT instructions, allowing them to be correctly identified
  even when `rm` is not RNE (0). This is a disassembly-only change, as GAS continues
  to assemble only RNE for these instructions.
primer_glossary:
- term: FCVT
  definition: Floating-point Convert instruction in RISC-V, used to convert between
    floating-point types (e.g., single-precision to double-precision).
- term: rounding mode (rm)
  definition: Specifies how to handle the result of a floating-point operation when
    it cannot be represented exactly. RISC-V defines several rounding modes, including
    RNE (Round to Nearest, ties to Even).
- term: objdump
  definition: A command-line utility that displays information from object files,
    including disassembly of code sections.
- term: .insn
  definition: A pseudo-instruction used in assembly language to represent raw machine
    code, often when the assembler cannot directly recognize the instruction.
- term: RNE
  definition: Round to Nearest, ties to Even. A common rounding mode in floating-point
    arithmetic.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/20261218145219.1062948-1-jiawei@iscas.ac.cn
bugzilla_url: null
date: '2026-12-18'
is_stub: false
stub_reason: ''
---

This patch updates binutils' disassembler to correctly handle RISC-V FCVT instructions that use rounding modes other than the recommended RNE. Currently, objdump disassembles these as generic '.insn' directives. The change modifies the disassembly logic to recognize and display the specific FCVT instruction with its rounding mode, improving the accuracy of disassembly for these floating-point conversion operations.
