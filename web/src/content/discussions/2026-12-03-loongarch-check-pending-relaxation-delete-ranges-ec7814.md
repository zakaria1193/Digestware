---
project: binutils
subsystem: loongarch
patch_id: null
tags:
- linker
- loongarch
- relaxation
- binutils
- bugfix
discussion_id: 20261203120351.51758-1-zhaozhou@loongson.cn
source_type: public_inbox
title: '[PATCH] LoongArch: Check pending relaxation delete ranges'
headline: 'LoongArch: Check pending relaxation delete ranges'
tldr: Introduces range checks for deletions during linker relaxation on LoongArch,
  preventing out-of-bounds operations.
proposer: zhaozhou <zhaozhou@loongson.cn>
consensus: Committed
outcome: committed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Improves robustness of the linker relaxation process by preventing out-of-bounds
  operations.
- Introduces a slight overhead due to the additional range check calls.
exchanges:
- author: zhaozhou
  role: proposer
  position: Submits a patch to add range checks to the linker relaxation process on
    LoongArch, including new test cases.
  quote: Use _bfd_elf_relax_delete_range_ok to check each deletion before computing
    the number of bytes to move, to avoid out-of-range deletions during relaxation.
primer_expert: This patch enhances the linker relaxation process for the LoongArch
  architecture by introducing bounds checking. During relaxation, the linker may delete
  code or data sections. This change ensures that the `_bfd_elf_relax_delete_range_ok`
  function is called to validate the start and end points of these deletions *before*
  calculating the byte offsets to be moved. This prevents potential buffer overflows
  or incorrect memory manipulation if the deletion range extends beyond valid boundaries
  within the section.
primer_glossary:
- term: LoongArch
  definition: A RISC instruction set architecture developed by Loongson Technology.
- term: linker relaxation
  definition: A process used by some linkers where instructions are modified after
    the initial linking pass to optimize code size or performance, typically by replacing
    unaligned or distant branches with shorter or more efficient ones.
- term: out-of-range deletions
  definition: An operation where a process attempts to delete data or code from a
    memory region that falls outside the allocated or valid boundaries, leading to
    potential corruption or crashes.
- term: bfd
  definition: Binary File Descriptor library. A library within binutils that provides
    a common interface for reading and writing various object file formats.
- term: section
  definition: A distinct part of an object file, such as the .text section for code,
    .data for initialized data, or .bss for uninitialized data.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/20261203120351.51758-1-zhaozhou@loongson.cn
bugzilla_url: null
date: '2026-12-03'
is_stub: false
stub_reason: ''
---

zhaozhou submits a patch for the LoongArch linker that incorporates checks using `_bfd_elf_relax_delete_range_ok`. This ensures that before calculating the bytes to move during relaxation, the deletion ranges are validated to prevent out-of-bounds operations. The patch also includes new test cases to cover these scenarios.
