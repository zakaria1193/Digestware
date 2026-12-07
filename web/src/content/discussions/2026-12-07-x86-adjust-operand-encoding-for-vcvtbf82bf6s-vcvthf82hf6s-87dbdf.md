---
project: binutils
subsystem: x86
patch_id: null
tags:
- x86
- AVX
- instruction
- ACE
- assembler
discussion_id: 20261207064031.3688831-4-haochen.jiang@intel.com
source_type: public_inbox
title: 'x86: Adjust operand encoding for vcvtbf82bf6s/vcvthf82hf6s'
headline: 'x86: Adjust operand encoding for vcvtbf82bf6s/vcvthf82hf6s'
tldr: Corrects operand encoding for vcvtbf82bf6s/vcvthf82hf6s instructions to match
  ACEv1 spec.
proposer: Haochen Jiang <haochen.jiang@intel.com>
consensus: Proposed
outcome: proposed
impact_score: 4
sentiment_score: null
technical_tradeoffs:
- Aligning with the latest specifications ensures correctness and compatibility with
  future hardware.
- Modifying operand order requires careful updates to opcode tables and test cases
  to prevent regressions.
exchanges:
- author: Haochen Jiang
  role: proposer
  position: Adjusts operand order for vcvtbf82bf6s/vcvthf82hf6s to match ACEv1 spec,
    updating opcodes and tests.
  quote: 'As latest ACEv1 v1.16.3 SPEC, vcvtbf82bf6s/vcvthf82hf6s take

    the first operand as modrm.r/m and second operand as modrd.reg.

    Change the implementation accordingly.'
primer_expert: This patch updates the operand encoding for two specific AVX-512-related
  instructions (`vcvtbf82bf6s` and `vcvthf82hf6s`) in binutils. The ACEv1 specification
  (v1.16.3.1) mandates a particular order for operands using ModR/M and Reg fields.
  This patch ensures that the assembler and disassembler correctly interpret and generate
  these instructions according to this updated specification. It modifies `opcodes/i386-opc.tbl`
  to include the `RegMem` attribute and updates test cases.
primer_glossary:
- term: vcvtbf82bf6s
  definition: A VCVT (Vector Convert) instruction for FP8 to FP16 conversion, part
    of Intel's instruction set extensions.
- term: vcvthf82hf6s
  definition: A VCVT (Vector Convert) instruction for FP16 to FP16 conversion, part
    of Intel's instruction set extensions.
- term: ACEv1
  definition: A specific Intel instruction set extension, version 1.16.3.1, defining
    new instructions and their encodings.
- term: MODRM
  definition: A ModR/M byte in x86 instruction encoding that specifies operands (register
    or memory).
- term: RegMem attribute
  definition: An attribute in the opcode table indicating that an operand can be either
    a register or memory.
series_id: 'binutils:x86: adjust operand encoding for vcvtbf82bf6s/vcvthf82hf6s'
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/20261207064031.3688831-4-haochen.jiang@intel.com
bugzilla_url: null
date: '2026-12-07'
is_stub: false
stub_reason: ''
---

This patch corrects the operand encoding for the `vcvtbf82bf6s` and `vcvthf82hf6s` instructions according to the latest ACEv1 specification (v1.16.3.1). The specification dictates that the first operand uses `modrm.r/m` and the second uses `modrm.reg`. The changes involve adjusting the opcode table and related files to reflect this order, along with updating test cases.
