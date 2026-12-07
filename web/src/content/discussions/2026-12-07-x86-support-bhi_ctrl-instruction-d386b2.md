---
project: binutils
subsystem: x86
patch_id: null
tags:
- x86
- assembler
- disassembler
- instruction
- ACE
discussion_id: 20261207065223.3717252-1-haochen.jiang@intel.com
source_type: public_inbox
title: 'x86: Support BHI_CTRL instruction'
headline: 'x86: Support BHI_CTRL instruction'
tldr: Adds support for the BHI_CTRL instruction (ibhf) to the GNU assembler and disassembler.
proposer: Haochen Jiang <haochen.jiang@intel.com>
consensus: Proposed
outcome: proposed
impact_score: 3
sentiment_score: null
technical_tradeoffs:
- Adding support for new instructions increases the assembler's and disassembler's
  complexity but is necessary for supporting modern CPUs.
- Ensuring correct handling of REX prefixes and MODRM encoding for `ibhf` is critical
  for accuracy.
exchanges:
- author: Haochen Jiang
  role: proposer
  position: Submits a patch series to add support for the BHI_CTRL instruction (ibhf)
    to gas and objdump, including updated test cases and fixups.
  quote: "I finally got some time to address BHI_CTRL since previously I am working\n\
    on ACEv2 and AVX10.3.\n\nChanges in v3:\n\n  - Adjust testcases on style and also\
    \ after the rex2 info showup change.\n  - Revise IBHF_Fixup on using OP_Skip_MODRM\
    \ and keep the same behavior\n    as repz nopQ.\n  - Imply x64 for BHI_CTRL."
primer_expert: This patch adds support for the Intel Branch History Injection (BHI)
  Control instruction (`ibhf`) to binutils. The `gas` component needs to recognize
  and encode this instruction, while `objdump` (via `opcodes`) needs to be able to
  disassemble it. The changes involve updating opcode tables (`i386-opc.tbl`), disassembler
  logic (`i386-dis.c`), and adding relevant test cases (`gas/testsuite/gas/i386/`).
  The instruction uses REX.W or REX2.W prefixes, which need to be handled correctly
  by the assembler and disassembler.
primer_glossary:
- term: BHI_CTRL
  definition: An instruction set extension related to Branch History Injection, featuring
    the 'ibhf' mnemonic.
- term: gas
  definition: The GNU Assembler, part of the GNU Binutils package.
- term: REX.W / REX2.W
  definition: Extended instruction prefix bits in x86-64 architecture that modify
    instruction behavior, such as operand size or addressing mode.
- term: MODRM
  definition: A ModR/M byte in x86 instruction encoding that specifies operands (register
    or memory).
- term: Fixup
  definition: In the context of disassembly, a fixup refers to a specific rule or
    adjustment applied to correctly interpret an instruction's encoding or operands.
series_id: null
series_role: cover
series_parts: []
url: https://inbox.sourceware.org/binutils/20261207065223.3717252-1-haochen.jiang@intel.com
bugzilla_url: null
date: '2026-12-07'
is_stub: false
stub_reason: ''
---

This patch series introduces support for the BHI_CTRL instruction, specifically the 'ibhf' mnemonic, into the GNU assembler (gas) and disassembler. The changes include updating opcode tables, adding new test cases, and handling specific fixups required for correct disassembly. The proposer has tested the changes on x86-64 and seeks approval for merging into the trunk.
