---
project: binutils
subsystem: risc-v
patch_id: null
tags:
- risc-v
- linker
- relaxation
- relocation
discussion_id: 20261201024818.482152-1-kito.cheng@sifive.com
source_type: public_inbox
title: '[PATCH] RISC-V: Account for deleted bytes in cross-section call relaxation
  [PR35029]'
headline: 'RISC-V: Account for deleted bytes in cross-section call relaxation'
tldr: Fixes RISC-V call relaxation to correctly calculate distances between calls
  and targets in different output sections.
proposer: Kito Cheng <kito.cheng@sifive.com>
consensus: Proposed
outcome: ready
impact_score: 5
sentiment_score: 8
technical_tradeoffs:
- Introduces slightly more complex logic for calculating inter-section call distances.
- Ensures correctness for a previously broken edge case in relaxation.
exchanges:
- author: Kito Cheng <kito.cheng@sifive.com>
  role: proposer
  position: Proposes to adjust the call relaxation logic in BFD and LD for RISC-V
    to account for byte deletions between output sections. This prevents relocation
    errors by correctly estimating inter-section call distances.
  quote: '_bfd_riscv_relax_call and _bfd_riscv_relax_jal assume that deleting bytes

    can only make a PC-relative distance shorter.  That holds when the call

    and its target are in the same output section, but not when the target

    is in another output section that does not move with the caller, for

    example one placed in a different MEMORY region or at a fixed address.

    Bytes deleted before the call then move th…'
- author: Jiawei <jiawei@iscas.ac.cn>
  role: reviewer
  position: Acknowledges the problem description and the proposed solution's logic
    for handling inter-section call relaxation.
  quote: 'On 2026/12/1 10:48, Kito Cheng wrote:

    > _bfd_riscv_relax_call and _bfd_riscv_relax_jal assume that deleting bytes

    > can only make a PC-relative distance shorter.  That holds when the call

    > and its target are in the same output section, but not when the target

    > is in another output section that does not move with the caller, for

    > example one placed in a different MEMORY region or at a fixed add…'
primer_expert: The RISC-V BFD library's relaxation logic for `CALL` and `JAL` instructions,
  specifically when targets reside in different output sections, was underestimating
  relocation distances. This occurs because input sections are relaxed before their
  output offsets are finalized, and byte deletions within sections are handled later.
  The patch adjusts the slack calculation for inter-section calls by considering the
  offsets within their respective output sections, ensuring that calls remain within
  range even when sections are rearranged or shortened during relaxation.
primer_glossary:
- term: relaxation
  definition: A linker optimization process that adjusts branch and call instructions
    to use shorter, more efficient encodings when possible. This involves re-calculating
    target addresses after all sections have been laid out.
- term: output section
  definition: A contiguous block of memory in the final executable or library that
    contains code or data. Output sections are constructed from one or more input
    sections.
- term: input section
  definition: A section from an individual object file that is combined by the linker
    to form an output section.
- term: PC-relative
  definition: An addressing mode where the target address of an instruction is specified
    as an offset from the current program counter (PC).
- term: BFD
  definition: Binary File Descriptor library, used by GNU binutils to provide a common
    interface for reading and writing various object file formats.
- term: LD
  definition: The GNU linker, responsible for combining object files and libraries
    into an executable or shared library.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/20261201024818.482152-1-kito.cheng@sifive.com
bugzilla_url: null
date: '2026-12-01'
is_stub: false
stub_reason: ''
---

This patch addresses an issue in the RISC-V linker where call instructions could go out of range due to byte deletions, particularly when the call and its target are in different output sections. The current relaxation logic incorrectly assumes byte deletions always shorten distances. The fix calculates the slack needed based on the relative positions and sizes of output sections to ensure calls remain in range.
