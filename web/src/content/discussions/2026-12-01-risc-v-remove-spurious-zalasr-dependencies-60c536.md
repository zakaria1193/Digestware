---
project: binutils
subsystem: risc-v
patch_id: null
tags:
- risc-v
- assembler
- isa
- extensions
discussion_id: 20261201135144.9223-1-jinma@linux.alibaba.com
source_type: public_inbox
title: '[PATCH] RISC-V: Remove spurious Zalasr dependencies'
headline: 'RISC-V: Remove spurious Zalasr dependencies'
tldr: Corrects RISC-V ISA handling in binutils by removing unnecessary dependencies
  for the Zalasr extension.
proposer: Jin Ma <jinma@linux.alibaba.com>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Ensures correct ISA attribute reporting and instruction validation.
- Simplifies the dependency graph for RISC-V extensions.
exchanges: []
primer_expert: The RISC-V Zalasr extension provides indexed integer load instructions.
  According to the RISC-V ISA specification, Zalasr is designed to be independent
  of other atomic extensions (Zaamo, Zalrsc, Zabha). However, a previous change in
  binutils incorrectly added Zalasr as a dependency of these other extensions. This
  led to situations where enabling Zalasr implicitly enabled others, resulting in
  incorrect ELF architecture flags and allowing the assembler to accept instructions
  from those implicitly enabled extensions, even if not explicitly requested. This
  patch corrects the `riscv_implicit_subse…
primer_glossary:
- term: RISC-V
  definition: An open-standard instruction set architecture (ISA).
- term: Zalasr
  definition: A RISC-V extension that provides atomic indexed integer load instructions.
- term: Zaamo, Zalrsc, Zabha
  definition: Other RISC-V extensions related to atomic memory operations.
- term: ELF
  definition: Executable and Linkable Format, a file format used for executables,
    object code, and shared libraries.
- term: GAS
  definition: The GNU Assembler, part of the GNU Binutils.
- term: ISA
  definition: Instruction Set Architecture, the set of commands a processor understands.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/20261201135144.9223-1-jinma@linux.alibaba.com
bugzilla_url: null
date: '2026-12-01'
is_stub: false
stub_reason: ''
---

This patch removes spurious dependencies for the RISC-V Zalasr extension in binutils. Zalasr, which deals with atomic integer loads, can be implemented independently of other atomic extensions like Zaamo, Zalrsc, and Zabha. Previously, binutils incorrectly implied these other extensions when Zalasr was enabled, leading to inaccurate ELF architecture attributes and the acceptance of unsupported instructions. This change ensures that the ELF attributes are accurate and that GAS (GNU Assembler) only accepts instructions within the specified ISA.
