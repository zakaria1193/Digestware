---
project: binutils
subsystem: risc-v
patch_id: null
tags:
- RISC-V
- assembler
- ISA extensions
- ELF
discussion_id: 20261228134515.352520-4-jiawei@iscas.ac.cn
source_type: public_inbox
title: '[PATCH 4/4] RISC-V: Make Za64rs imply Za128rs'
headline: 'RISC-V: Make Za64rs imply Za128rs'
tldr: Ensures that the RISC-V Za64rs extension correctly implies Za128rs in the assembler's
  extension checking.
proposer: Jiawei <jiawei@iscas.ac.cn>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Correctly models ISA extension dependencies, preventing incorrect configurations.
- Adds a new implication to the extension table, increasing its size slightly.
exchanges: []
primer_expert: This change in the RISC-V ELF backend for binutils (specifically `elfxx-riscv.c`)
  formalizes an ISA extension dependency. The Za64rs extension, dealing with 64-byte
  reservation sets for atomic operations, implicitly requires the capabilities of
  the Za128rs extension, which handles 128-byte reservation sets. The patch adds this
  implication to the `riscv_implicit_subsets` table, ensuring the assembler correctly
  enforces this dependency. This corrects a previous omission where the implication
  was noted but not implemented in the code.
primer_glossary:
- term: Za64rs
  definition: A RISC-V ISA extension that provides support for 64-byte reservation
    sets for atomic operations.
- term: Za128rs
  definition: A RISC-V ISA extension that provides support for 128-byte reservation
    sets for atomic operations.
- term: implied extension
  definition: An ISA extension that is automatically enabled when another extension
    is selected, due to shared or prerequisite functionality.
- term: ELF attributes
  definition: Metadata within an ELF file that describes the characteristics and requirements
    of the code, such as supported ISA extensions.
- term: RVA23U64
  definition: A RISC-V profile indicating a 64-bit architecture with specific extensions
    (e.g., RVA23).
- term: RVB23U64
  definition: A RISC-V profile indicating a 64-bit architecture with specific extensions
    (e.g., RVB23).
series_id: 'binutils:risc-v: make smctr and ssctr imply sscsrind'
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/20261228134515.352520-4-jiawei@iscas.ac.cn
bugzilla_url: null
date: '2026-12-28'
is_stub: false
stub_reason: ''
---

This patch establishes the implication that the RISC-V Za64rs extension requires Za128rs, as both need contiguous, naturally aligned reservation sets. The 64-byte alignment of Za64rs satisfies the 128-byte requirement of Za128rs. The change updates the ELF attributes to reflect this one-way implication and includes tests for both directions, addressing a missing entry from a previous patch.
