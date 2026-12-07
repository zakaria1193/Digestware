---
project: binutils
subsystem: x86
patch_id: null
tags:
- gas
- x86
- assembler
discussion_id: 20261207064031.3688831-2-haochen.jiang@intel.com
source_type: public_inbox
title: '[PATCH 1/3] x86: Drop operand for bsrinit'
headline: 'x86: Drop operand for bsrinit'
tldr: Remove special handling for bsrinit in gas to align with ACEv1 documentation.
proposer: Haochen Jiang <haochen.jiang@intel.com>
consensus: Proposed
outcome: proposed
impact_score: 3
sentiment_score: null
technical_tradeoffs:
- Simplifies assembler code by removing special case.
- Aligns with updated instruction documentation.
exchanges: []
primer_expert: This patch simplifies the gas assembler's handling of the `bsrinit`
  instruction by removing special operand processing. The change aligns the assembler
  with the latest ACEv1 documentation, which no longer specifies an operand for this
  instruction. The modifications affect `tc-i386.c` and related opcode definitions
  and tests.
primer_glossary: []
series_id: 'binutils:x86: drop operand for bsrinit'
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/20261207064031.3688831-2-haochen.jiang@intel.com
bugzilla_url: null
date: '2026-12-07'
is_stub: false
stub_reason: ''
---

This patch removes special handling for the bsrinit instruction in the gas assembler. The ACEv1 v1.16.3.1 documentation no longer includes an operand for bsrinit, and this change aligns the assembler with that updated specification. It modifies gas and opcodes to drop the special handling and associated test cases.
