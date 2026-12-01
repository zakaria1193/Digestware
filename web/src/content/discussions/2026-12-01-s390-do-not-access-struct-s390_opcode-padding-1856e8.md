---
project: binutils
subsystem: s390
patch_id: null
tags:
- s390
- disassembler
- assembler
- bugfix
discussion_id: 20261201161558.4178305-2-jremus@linux.ibm.com
source_type: public_inbox
title: '[PATCH] s390: Do not access struct s390_opcode padding'
headline: 's390: Do not access struct s390_opcode padding'
tldr: Fixes s390 disassembler to avoid accessing padding in the s390_opcode struct,
  enhancing robustness and safety.
proposer: Jens Remus <jremus@linux.ibm.com>
consensus: Proposed
outcome: proposed
impact_score: 4
sentiment_score: null
technical_tradeoffs: []
exchanges: []
primer_expert: The s390 architecture's instruction encoding relies on an `s390_opcode`
  struct. This patch corrects an issue where the disassembler logic, when parsing
  operands, might read past the allocated `operands` array into unused padding space
  within the struct. This padding is zero-initialized due to the `.rodata` section
  placement. The fix increases the `operands` array size and refines operand parsing
  logic in the assembler to prevent such unsafe memory access, ensuring correct interpretation
  of opcodes and malformed inputs.
primer_glossary:
- term: s390
  definition: IBM's mainframe computer architecture, also known as System/360 and
    its successors.
- term: struct s390_opcode
  definition: A data structure used by the binutils assembler and disassembler to
    represent the format and operands of an s390 instruction.
- term: padding
  definition: Unused bytes within a data structure, often included for alignment or
    future expansion. Accessing padding can lead to undefined behavior.
- term: zero terminator
  definition: A null byte (0) used to mark the end of a sequence, such as an array
    of operands in this case.
- term: PIE
  definition: Position Independent Executable, a type of executable file that can
    be loaded at any address in memory.
- term: GAS
  definition: The GNU Assembler, part of the GNU Binutils.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/20261201161558.4178305-2-jremus@linux.ibm.com
bugzilla_url: null
date: '2026-12-01'
is_stub: false
stub_reason: ''
---

This patch addresses a potential issue in the s390 disassembler where it might access padding within the `s390_opcode` struct. The problem arises when opcodes use all six elements of the `operands` array, potentially losing the zero terminator. The fix involves defining `S390_MAX_OPERANDS` to accommodate the terminator and ensures the assembler doesn't incorrectly process malformed input. This improves the robustness and safety of the s390 disassembly process.
