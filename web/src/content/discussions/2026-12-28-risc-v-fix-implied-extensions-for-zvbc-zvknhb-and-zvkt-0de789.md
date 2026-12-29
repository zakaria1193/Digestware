---
project: binutils
subsystem: risc-v
patch_id: null
tags:
- RISC-V
- assembler
- ISA extensions
- vector extensions
discussion_id: 20261228134515.352520-2-jiawei@iscas.ac.cn
source_type: public_inbox
title: '[PATCH 1/4] RISC-V: Fix implied extensions for Zvbc, Zvknhb and Zvkt'
headline: 'RISC-V: Fix implied extensions for Zvbc, Zvknhb and Zvkt'
tldr: Corrects RISC-V ISA extension dependencies for Zvbc, Zvknhb, and Zvkt to ensure
  proper assembler behavior.
proposer: Jiawei <jiawei@iscas.ac.cn>
consensus: Proposed
outcome: proposed
impact_score: 6
sentiment_score: null
technical_tradeoffs:
- Corrects ISA extension dependencies, enabling valid instructions.
- Ensures proper behavior for vector extensions by fixing implicit dependencies.
exchanges: []
primer_expert: This patch addresses issues with how the GNU assembler (GAS) handles
  implicit RISC-V ISA extension dependencies. Specifically, the `zbc` (Vector Byte
  Collect) and `zvknhb` (Vector Narrow Horizontal Byte) extensions require `zve64x`
  (Vector Extension 64-bit) for certain operations, but GAS was only implying `zve32x`.
  This led to errors when using instructions like `vle64.v` with these extensions.
  The patch corrects the `riscv_implicit_subsets` table to make `zbc` and `zvknhb`
  imply `zve64x`. Additionally, it ensures that `zvkt` (Vector Bit Shift) correctly
  implies `zve32x` even when selected i…
primer_glossary:
- term: Zvbc
  definition: RISC-V Vector Byte Collect extension.
- term: Zvknhb
  definition: RISC-V Vector Narrow Horizontal Byte extension.
- term: Zvkt
  definition: RISC-V Vector Bit Shift extension.
- term: Zve64x
  definition: RISC-V Vector Extension for 64-bit operations.
- term: Zve32x
  definition: RISC-V Vector Extension for 32-bit operations.
- term: implied extension
  definition: An ISA extension that is automatically enabled when another extension
    is selected, due to shared or prerequisite functionality.
- term: vle64.v
  definition: A RISC-V vector instruction for loading 64-bit elements.
series_id: 'binutils:risc-v: fix implied extensions for zvbc, zvknhb and zvkt'
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/20261228134515.352520-2-jiawei@iscas.ac.cn
bugzilla_url: null
date: '2026-12-28'
is_stub: false
stub_reason: ''
---

This patch corrects the implied ISA extensions for Zvbc, Zvknhb, and Zvkt in the RISC-V assembler. Zvbc and Zvknhb require Zve64x, not just Zve32x, to avoid assembler rejections for certain instructions like `vle64.v`. The patch also ensures Zvkt correctly implies Zve32x on its own. These changes align the assembler's behavior with the RISC-V ISA specification.
