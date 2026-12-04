---
project: gcc
subsystem: risc-v
patch_id: null
tags:
- risc-v
- optimization
- bugfix
commit_hash: feecc8d1aa45b9c268a1a21a86437e5a9d8750b8
source_type: github
author: Robin Dapp
headline: 'RISC-V: Correctly set alignment for VLS vector modes and fix unaligned
  access handling.'
tldr: Corrects alignment for RISC-V VLS modes and improves handling of unaligned vector
  accesses.
impact_score: 6
performance_win: true
breaking_change: false
outcome: committed
primer_expert: This patch revises alignment handling for RISC-V vector modes, particularly
  VLS modes. Previously, VLS modes were assigned an alignment based on their full
  size, rather than their element size, which could lead to suboptimal or incorrect
  code generation for unaligned accesses. The commit adjusts `VLS_ALIGNMENT` and `ADJUST_ALIGNMENT`
  in `riscv-modes.def` and corrects `riscv_slow_unaligned_access` in `riscv.cc` to
  use bit alignments and properly account for `TARGET_VECTOR_MISALIGN_SUPPORTED`.
  This brings the alignment behavior closer to the hardware's capabilities and resolves
  issues reported…
primer_glossary:
- term: RISC-V
  definition: An open-standard instruction set architecture (ISA) based on reduced
    instruction set computing principles.
- term: VLS modes
  definition: Vector Load/Store modes in RISC-V, likely referring to specific vector
    instructions that handle memory loads and stores.
- term: alignment
  definition: A memory access constraint where the address must be a multiple of the
    data size. Proper alignment is crucial for performance and correctness on many
    architectures.
- term: element size
  definition: The size of a single data item within a vector. For example, in a vector
    of 32-bit integers, the element size is 4 bytes.
- term: TARGET_VECTOR_MISALIGN_SUPPORTED
  definition: A GCC target configuration macro that indicates whether the target architecture
    supports unaligned vector memory accesses.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/feecc8d1aa45b9c268a1a21a86437e5a9d8750b8
date: '2026-09-25'
is_stub: false
stub_reason: ''
---

This commit addresses incorrect alignment settings for RISC-V VLS (Vector Load/Store) modes, setting their alignment to the element size instead of the full vector size. It also fixes issues with `riscv_slow_unaligned_access` by correctly handling bit-based alignment and the `TARGET_VECTOR_MISALIGN_SUPPORTED` flag. These changes, including extensive test cases, ensure more accurate and efficient handling of vector memory operations.
