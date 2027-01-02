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
discussion_id: 20261231154753.3107083-3-jiawei@iscas.ac.cn
source_type: public_inbox
title: '[PATCH 2/2] RISC-V: ld: Use the current input address for ALIGN'
headline: 'RISC-V: ld: Use the current input address for ALIGN'
tldr: RISC-V linker now accounts for shrinking inputs when calculating ALIGN padding.
proposer: Jiawei <jiawei@iscas.ac.cn>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Using the current output extent directly rather than relying on input section sizes
  ensures that ALIGN padding is accurate even if preceding inputs have been reduced,
  without affecting fixed-size sections.
exchanges:
- author: Jiawei <jiawei@iscas.ac.cn>
  role: proposer
  position: Proposes to adjust the ALIGN relocation processing in the RISC-V linker
    to use the current output extent, ensuring correct placement of subsequent inputs
    even when preceding inputs have shrunk.
  quote: 'Account for earlier deletions in the same ALIGN pass when placing

    the next input.  Keep the existing calculation for fixed-size outputs.'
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
- term: SEC_FIXED_SIZE
  definition: A section flag indicating that the size of the section is fixed and
    should not be altered during relaxation or other dynamic adjustments by the linker.
series_id: 'binutils:risc-v: ld: use the current input address for align'
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/20261231154753.3107083-3-jiawei@iscas.ac.cn
bugzilla_url: null
date: '2026-12-31'
is_stub: false
stub_reason: ''
---

This patch addresses an issue in the RISC-V linker where the calculation for ALIGN relocation padding did not account for shrinking input sections. It modifies the `_bfd_riscv_relax_section` function to use the current output extent, including any script-defined bytes, when determining the placement of the next input. This ensures that even if a preceding input section has been reduced in size during the relaxation process, the subsequent ALIGN padding is calculated correctly.
