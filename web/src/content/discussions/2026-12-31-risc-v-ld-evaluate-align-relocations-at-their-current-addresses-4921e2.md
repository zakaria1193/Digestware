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
discussion_id: 20261231154753.3107083-1-jiawei@iscas.ac.cn
source_type: public_inbox
title: '[PATCH 0/2] RISC-V: ld: Evaluate ALIGN relocations at their current addresses'
headline: 'RISC-V: ld: Evaluate ALIGN relocations at their current addresses'
tldr: RISC-V linker series corrects ALIGN relocation evaluation to fix label misplacement.
proposer: Jiawei <jiawei@iscas.ac.cn>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Separating the ordering of ALIGN relocations from other relocation types minimizes
  the impact on general relocation handling while specifically addressing alignment
  issues.
- Adjusting the ALIGN pass to consider the current output extent provides a more accurate
  padding calculation, accommodating dynamic changes in input section sizes during
  relaxation.
exchanges:
- author: Jiawei <jiawei@iscas.ac.cn>
  role: proposer
  position: Submits a two-patch series to fix issues with RISC-V ALIGN relocations,
    ensuring correct label placement by reordering ALIGN records and accounting for
    shrinking input sections during the alignment pass.
  quote: 'Two cases leave an aligned label four bytes too far into the output.


    An explicit .reloc can put two R_RISCV_ALIGN records in reverse

    address order.  Deleting the later padding first can invalidate that

    decision when the earlier padding is removed.  Patch 1 orders only

    the ALIGN slots.  Other relocations keep their relative positions.


    Even with ordered records, an earlier input can shrink before…'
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
- term: .reloc
  definition: A directive used in assembly code to explicitly define relocation entries,
    allowing fine-grained control over how symbols and addresses are resolved by the
    linker.
series_id: 'binutils:risc-v: ld: evaluate align relocations at their current addresses'
series_role: cover
series_parts: []
url: https://inbox.sourceware.org/binutils/20261231154753.3107083-1-jiawei@iscas.ac.cn
bugzilla_url: null
date: '2026-12-31'
is_stub: false
stub_reason: ''
---

This two-patch series addresses issues in the RISC-V linker's handling of ALIGN relocations that can cause labels to be misplaced by up to four bytes. The first patch reorders only the ALIGN relocation records by their addresses, preventing the incorrect removal of padding when multiple ALIGN records are present. The second patch ensures that the linker uses the current output extent when calculating padding during the ALIGN pass, accounting for any reductions in preceding input sections. These changes aim to fix the alignment of labels in both ordered and unordered relocation scenarios.
