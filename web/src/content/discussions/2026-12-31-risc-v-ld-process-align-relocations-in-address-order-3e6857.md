---
project: binutils
subsystem: risc-v
patch_id: null
tags:
- binutils
- risc-v
- ld
- relocation
- alignment
discussion_id: 20261231154753.3107083-2-jiawei@iscas.ac.cn
source_type: public_inbox
title: '[PATCH 1/2] RISC-V: ld: Process ALIGN relocations in address order'
headline: 'RISC-V: ld: Process ALIGN relocations in address order'
tldr: RISC-V linker now processes ALIGN relocations in address order to fix padding
  issues.
proposer: Jiawei <jiawei@iscas.ac.cn>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Ordering only ALIGN relocations preserves the relative order of other relocation
  types, minimizing disruption to existing linker logic while addressing the specific
  alignment issue.
exchanges:
- author: Jiawei <jiawei@iscas.ac.cn>
  role: proposer
  position: Proposes to sort out-of-order ALIGN relocation records by their addresses
    to ensure correct padding calculations in the RISC-V linker.
  quote: 'Sort out-of-order ALIGN records in their own slots.  Leave other

    relocation pairs in place.'
primer_expert: This patch series for the RISC-V ld target addresses issues with relaxation,
  specifically concerning the R_RISCV_ALIGN relocation type. The core problem is that
  out-of-order ALIGN relocations or changes in preceding section sizes can lead to
  incorrect padding, misplacing labels. Patch 1 reorders only ALIGN relocations by
  their offset, preserving the relative order of other relocations. Patch 2 further
  refines this by using the current output extent during the ALIGN pass to account
  for shrinking inputs.
primer_glossary:
- term: R_RISCV_ALIGN
  definition: A RISC-V specific relocation type used to indicate that the target address
    should be aligned to a specific power of two. This is often used for instruction
    or data alignment.
- term: ld
  definition: The GNU linker. It combines object files and libraries into an executable
    or shared library, performing address assignments and symbol resolution.
- term: relaxation
  definition: A linker optimization where short-range branches or other instructions
    are initially emitted with placeholder offsets. The linker then calculates the
    final offsets and rewrites these instructions to potentially reduce code size
    or enable features that depend on final addresses.
- term: relocation
  definition: Information in an object file that tells the linker how to modify certain
    addresses (e.g., jump targets, data references) after the object file has been
    loaded into memory at a specific address. Relocations involve adding an offset
    or resolving a symbol's address.
series_id: 'binutils:risc-v: ld: process align relocations in address order'
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/20261231154753.3107083-2-jiawei@iscas.ac.cn
bugzilla_url: null
date: '2026-12-31'
is_stub: false
stub_reason: ''
---

This patch introduces changes to the RISC-V linker to correctly process ALIGN relocations. It sorts out-of-order ALIGN records by their addresses, ensuring that padding is applied correctly based on the current address. Other relocation pairs are left in their original relative order. This addresses issues where the order of ALIGN records could lead to incorrect padding and subsequent alignment problems.
