---
project: binutils
subsystem: loongarch
patch_id: null
tags:
- loongarch
- linker
- relaxation
- elf
discussion_id: 20261229120854.64651-1-zhaozhou@loongson.cn
source_type: public_inbox
title: '[PATCH v3] LoongArch: Check pending relaxation delete ranges'
headline: 'LoongArch: Check pending relaxation delete ranges'
tldr: Adds checks for pending relaxation delete ranges in the LoongArch linker to
  prevent out-of-range deletions during relaxation.
proposer: zhaozhou <zhaozhou@loongson.cn>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Ensuring the correctness of relaxation by adding an explicit range check.
- Updating associated test cases to cover the new validation logic.
exchanges:
- author: zhaozhou <zhaozhou@loongson.cn>
  role: proposer
  position: Submits a patch series (v3) to enhance the LoongArch linker's relaxation
    process by adding checks for pending delete ranges to prevent out-of-range deletions.
  quote: 'Use _bfd_elf_relax_delete_range_ok to check each deletion before

    computing the number of bytes to move, to avoid out-of-range

    deletions during relaxation.'
primer_expert: This patch targets the relaxation process in the LoongArch linker,
  specifically within `bfd/elfnn-loongarch.c`. It adds a call to `_bfd_elf_relax_delete_range_ok`
  to validate delete ranges before calculating move offsets, preventing potential
  out-of-bounds operations during relaxation. The series also updates test cases for
  the LoongArch ELF linker.
primer_glossary:
- term: Relaxation
  definition: A linker optimization process where code or data addresses are adjusted
    after the initial link to accommodate changes in layout, often involving placeholder
    instructions or data.
- term: LoongArch
  definition: A RISC instruction set architecture developed in China.
- term: BFD
  definition: Binary Descriptor File. A library used by GNU binary utilities to support
    various executable file formats.
- term: ELF
  definition: Executable and Linkable Format. A standard file format for executables,
    object code, shared libraries, and core dumps, most commonly used on Unix-like
    systems.
series_id: 20261229120854.64651-1-zhaozhou@loongson.cn
series_role: cover
series_parts: []
url: https://inbox.sourceware.org/binutils/20261229120854.64651-1-zhaozhou@loongson.cn
bugzilla_url: null
date: '2026-12-29'
is_stub: false
stub_reason: ''
---

This patch introduces a check using `_bfd_elf_relax_delete_range_ok` before performing delete operations during relaxation on LoongArch targets. The goal is to prevent out-of-range deletions that could occur when computing the number of bytes to move. The patch also includes adjustments to test cases and resolves code conflicts.
