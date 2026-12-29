---
project: binutils
subsystem: risc-v
patch_id: null
tags:
- RISC-V
- assembler
- ISA extensions
- CSR
discussion_id: 20261228134515.352520-3-jiawei@iscas.ac.cn
source_type: public_inbox
title: '[PATCH 3/4] RISC-V: Make Smctr and Ssctr imply Sscsrind'
headline: 'RISC-V: Make Smctr and Ssctr imply Sscsrind'
tldr: Ensures that RISC-V Smctr and Ssctr extensions correctly imply the Sscsrind
  extension.
proposer: Jiawei <jiawei@iscas.ac.cn>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Correctly models ISA extension dependencies, improving assembler behavior.
- Ensures consistency with the RISC-V ISA manual's extension requirements.
exchanges: []
primer_expert: This patch updates the RISC-V ISA extension implication logic in the
  assembler's `elfxx-riscv.c`. The `smctr` (Supervisor Counter) and `ssctr` (Supervisor
  Statistical Counter) extensions both rely on the `sscsrind` (Supervisor CSR Indirect)
  mechanism to access their respective buffer entries. Currently, when these extensions
  are selected, the assembler may issue warnings because `sscsrind` is not explicitly
  implied. This change adds `smctr` and `ssctr` to the `riscv_implicit_subsets` table,
  making them imply `sscsrind`, thus resolving the warning and ensuring correct dependency
  tracking.
primer_glossary:
- term: Smctr
  definition: A RISC-V Supervisor Counter extension.
- term: Ssctr
  definition: A RISC-V Supervisor Statistical Counter extension.
- term: Sscsrind
  definition: A RISC-V extension related to Supervisor CSR indirect access.
- term: CSR
  definition: Control and Status Register. Special registers in a processor used for
    controlling and monitoring system behavior.
- term: implied extension
  definition: An ISA extension that is automatically enabled when another extension
    is selected, due to shared or prerequisite functionality.
series_id: 'binutils:risc-v: make zicfiss imply zaamo'
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/20261228134515.352520-3-jiawei@iscas.ac.cn
bugzilla_url: null
date: '2026-12-28'
is_stub: false
stub_reason: ''
---

This patch makes the RISC-V Smctr and Ssctr extensions imply Sscsrind. Both CTR extensions utilize the supervisor indirect CSR interface for accessing CTR buffer entries, and the assembler currently warns about missing Sscsrind when these are enabled. By adding this implication, the assembler will correctly recognize Sscsrind as a prerequisite, avoiding unnecessary warnings.
