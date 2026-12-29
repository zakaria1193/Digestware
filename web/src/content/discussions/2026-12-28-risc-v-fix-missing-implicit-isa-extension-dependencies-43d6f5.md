---
project: binutils
subsystem: risc-v
patch_id: null
tags:
- RISC-V
- assembler
- ISA extensions
- compliance
discussion_id: 20261228134515.352520-1-jiawei@iscas.ac.cn
source_type: public_inbox
title: '[PATCH 0/4] RISC-V: Fix missing implicit ISA extension dependencies'
headline: 'RISC-V: Fix missing implicit ISA extension dependencies'
tldr: Corrects RISC-V ISA extension dependencies in the assembler to ensure proper
  support for various extensions.
proposer: Jiawei <jiawei@iscas.ac.cn>
consensus: Proposed
outcome: proposed
impact_score: 6
sentiment_score: null
technical_tradeoffs:
- Ensures correct RISC-V ISA extension handling, improving compiler/assembler compliance.
- Fixes several specific instruction rejection and warning issues.
exchanges: []
primer_expert: This is a cover letter for a series of four patches that rectify inconsistencies
  in how the GNU assembler (GAS) handles implied RISC-V ISA extensions. The core issue
  is that certain extensions require others to be present, but these dependencies
  were not fully encoded in GAS's internal tables. This led to incorrect behavior,
  such as rejecting valid instructions or issuing spurious warnings. The series systematically
  adds the missing implications, covering vector extensions (`zbc`, `zvknhb`, `zvkt`,
  `zve64x`), atomic memory operations (`zicfiss`, `zaamo`), and supervisor control
  extensions (`s…
primer_glossary:
- term: ISA extension
  definition: An optional set of instructions and features that can be added to a
    base RISC-V architecture.
- term: -march
  definition: A compiler/assembler flag used to specify the target RISC-V architecture
    and its enabled ISA extensions.
- term: implied extension
  definition: An ISA extension that is automatically enabled when another extension
    is selected, due to shared or prerequisite functionality.
- term: Zvbc
  definition: RISC-V Vector Byte Collect extension.
- term: Zicfiss
  definition: RISC-V Compressed Floating-Point Immediate Store/Load extension.
- term: Smctr
  definition: RISC-V Supervisor Counter extension.
- term: Zaamo
  definition: RISC-V Atomic Memory Operations extension.
- term: Sscsrind
  definition: RISC-V extension related to Supervisor CSR indirect access.
series_id: 'binutils:risc-v: fix missing implicit isa extension dependencies'
series_role: cover
series_parts: []
url: https://inbox.sourceware.org/binutils/20261228134515.352520-1-jiawei@iscas.ac.cn
bugzilla_url: null
date: '2026-12-28'
is_stub: false
stub_reason: ''
---

This series of patches addresses missing implicit dependencies between RISC-V ISA extensions when using the `-march` flag. For example, the assembler previously rejected instructions like `vle64.v` with `-march=rv64i_zvbc` and `amoadd.w` with `-march=rv64i_zicfiss`. It also caused warnings for `sireg2` when `Smctr` or `Ssctr` were enabled. The patches introduce necessary implications between extensions like Zvbc, Zvknhb, Zvkt, Zicfiss, Zaamo, Smctr, Ssctr, and Sscsrind, ensuring correct behavior and alignment with the RISC-V ISA specification. The changes have been tested on both RV32 and RV64 architectures without regressions.
