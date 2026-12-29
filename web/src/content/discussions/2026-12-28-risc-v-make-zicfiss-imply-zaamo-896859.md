---
project: binutils
subsystem: risc-v
patch_id: null
tags:
- RISC-V
- assembler
- ISA extensions
- atomic operations
discussion_id: 20261228134515.352520-3-jiawei@iscas.ac.cn
source_type: public_inbox
title: '[PATCH 2/4] RISC-V: Make Zicfiss imply Zaamo'
headline: 'RISC-V: Make Zicfiss imply Zaamo'
tldr: Ensures the RISC-V Zicfiss extension correctly implies the Zaamo extension for
  atomic operations.
proposer: Jiawei <jiawei@iscas.ac.cn>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Correctly models ISA extension dependencies, preventing incorrect instruction acceptance.
- Aligns assembler behavior with the RISC-V ISA specification for atomic operations.
exchanges: []
primer_expert: This patch modifies the RISC-V ISA extension implication logic in `elfxx-riscv.c`.
  The `zicfiss` extension, related to compressed floating-point immediate instructions,
  requires atomic memory operations (`zaamo`) in addition to `zicsr` (Control and
  Status Register) and `zimop` (Integer Move). The current implementation only implies
  `zicsr` and `zimop`, leading to incorrect acceptance of some atomic swap instructions
  while rejecting others. By adding `zaamo` to the implied extensions for `zicfiss`,
  the assembler correctly enforces the full set of prerequisites.
primer_glossary:
- term: Zicfiss
  definition: RISC-V Compressed Floating-Point Immediate Store/Load extension.
- term: Zaamo
  definition: RISC-V Atomic Memory Operations extension.
- term: Zicsr
  definition: RISC-V Control and Status Register extension.
- term: Zimop
  definition: RISC-V Integer Move Operations extension.
- term: implied extension
  definition: An ISA extension that is automatically enabled when another extension
    is selected, due to shared or prerequisite functionality.
- term: ssamoswap.w
  definition: A RISC-V atomic swap instruction for word-sized data.
- term: amoadd.w
  definition: A RISC-V atomic add instruction for word-sized data.
series_id: 'binutils:risc-v: make zicfiss imply zaamo'
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/20261228134515.352520-3-jiawei@iscas.ac.cn
bugzilla_url: null
date: '2026-12-28'
is_stub: false
stub_reason: ''
---

This patch corrects the RISC-V assembler by making the Zicfiss (Compressed Floating-Point Immediate Store/Load) extension imply the Zaamo (Atomic Memory Operations) extension. Currently, the assembler accepts `ssamoswap.w` with `-march=rv64i_zicfiss` but rejects `amoadd.w`, indicating an incomplete dependency. This change ensures Zaamo is included when Zicfiss is selected, resolving the inconsistency.
