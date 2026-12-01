---
project: binutils
subsystem: binutils
patch_id: null
tags:
- s390
- binutils
- disassembler
- bugfix
discussion_id: aw4gxaSnIr46-UJ2@squeak.grove.modra.org
source_type: public_inbox
title: s390_opcode struct padding access
headline: s390_opcode struct padding access
tldr: Addresses an issue where the s390 disassembler might access padding in the s390_opcode
  struct, potentially leading to incorrect behavior.
proposer: Alan Modra <amodra@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 4
sentiment_score: 9
technical_tradeoffs: []
exchanges:
- author: Jens Remus
  role: contributor
  position: Confirms the issue also affects the assembler's `tc-s390.c` code and provides
    a patch to address it.
  quote: Likewise code in tc-s390.c.
primer_expert: This discussion focuses on the `s390_opcode` struct used in Binutils
  for s390/s390x architecture support. The `operands` field, an array of 6 `unsigned
  char`, is intended to be zero-terminated to denote the end of the operand list.
  However, some opcodes utilize all 6 bytes, leaving no room for the terminator. The
  array is followed by 2 bytes of padding in `.rodata`. The disassembler code in `s390-dis.c`
  (and assembler code in `tc-s390.c`) iterates until a zero byte is found, which happens
  to be in the padding. This patch increases the `operands` array size to 8 to explicitly
  accommodate the t…
primer_glossary:
- term: struct s390_opcode
  definition: A data structure in Binutils representing an s390 instruction, including
    its operands.
- term: operands
  definition: The arguments or parameters of an instruction.
- term: zero terminator
  definition: A null byte used to signify the end of a data sequence, such as an array.
- term: padding
  definition: Unused bytes in a data structure, often for alignment or future use.
- term: .rodata
  definition: A read-only data section in an executable file.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/aw4gxaSnIr46-UJ2@squeak.grove.modra.org
bugzilla_url: null
date: '2026-12-01'
is_stub: false
stub_reason: ''
---

Alan Modra reports a potential bug in the s390 disassembler where it accesses padding within the `s390_opcode` struct. This occurs because some opcodes use all six elements of the `operands` array, causing the zero terminator to be lost. The padding is currently zero-initialized, so the terminator is found, but relying on this is unsafe. The proposed fix is to increase the size of the `operands` field in `struct s390_opcode` to 8 bytes, ensuring there is always space for the terminator.
