---
project: binutils
subsystem: ia64
patch_id: null
tags:
- binutils
- ia64
- linker
- relaxation
- assertion
discussion_id: bb8e511c-63a1-4731-85da-5178bd6215a1@web.de
source_type: public_inbox
title: '[PATCH v2] ia64: Fix .rela.got sizing for __ehdr_start during relaxation'
headline: 'ia64: Fix .rela.got sizing for __ehdr_start during relaxation'
tldr: Patch to fix an assertion failure in the ia64 linker related to .rela.got sizing
  of __ehdr_start during relaxation.
proposer: Frank Scheiner <frank.scheiner@web.de>
consensus: Proposed
outcome: proposed
impact_score: 6
sentiment_score: 5
technical_tradeoffs:
- Correctly handling linker-defined symbols during relaxation prevents assertion failures
  but requires careful management of symbol states across multiple optimization passes.
- Applying architecture-specific fixes, like the one for ia64 mirroring RISC-V, ensures
  correctness but can lead to code duplication if not abstracted properly.
exchanges:
- author: Frank Scheiner
  role: proposer
  position: Submits a patch to fix an assertion failure in the ia64 linker related
    to relaxation of `__ehdr_start`.
  quote: 'Trying to link the dynamic libc.so of musl for ia64 failed an assertion
    in ld.bfd (BFD version 2.46-slack151 for me locally):


    ```

    /usr/bin/ld.bfd: BFD version 2.46-slack151 assertion fail elfnn-ia64.c:3238

    ```'
- author: Frank Scheiner
  role: proposer
  position: Clarifies that the v2 patch is identical to the RISC-V solution and addresses
    a potential commit order conflict with another series.
  quote: The v2 change added for ia64 is practically identical to the riscv one. I
    positioned it so it does only add lines and not change existing lines apart from
    their positioning.
- author: Frank Scheiner
  role: contributor
  position: Follows up to report a typo in the 'From:' line of the v2 patch and asks
    if a v3 is needed.
  quote: 'I just noticed a typo in the From: line of the v2 patch (i.e. the domain
    is wen.de when it should be web.de). Should I create a v3 to fix that, or can
    it be done by the committer?'
primer_expert: This patch targets the GNU BFD linker for the ia64 architecture, specifically
  addressing an assertion failure (elfnn-ia64.c:3238) encountered when linking musl
  libc. The root cause is incorrect sizing of the `.rela.got` section for the linker-defined
  symbol `__ehdr_start` during relaxation. `__ehdr_start` is a `linker_def` symbol
  that might appear as `undefweak` early in relaxation but is guaranteed to be defined
  later. The patch prevents relaxation of such symbols, mirroring a fix applied to
  RISC-V, to resolve the mismatch between symbol states across different sizing passes.
primer_glossary:
- term: ia64
  definition: An Itanium-architecture 64-bit processor family developed by Intel.
    Though not widely adopted, it had a significant impact on compiler and OS development.
- term: BFD
  definition: Binary File Descriptor library, a part of GNU Binutils that provides
    a portable interface to object file formats like ELF.
- term: ld.bfd
  definition: The GNU linker that uses the BFD library.
- term: .rela.got
  definition: A section in ELF object files containing relocation entries for the
    Global Offset Table (GOT). The GOT is used for position-independent code to resolve
    addresses of external symbols.
- term: __ehdr_start
  definition: A linker-defined symbol that typically points to the beginning of the
    ELF executable header in memory.
- term: relaxation
  definition: A linker optimization pass that adjusts addresses and sizes of code
    and data to optimize for position-independent code or reduce code size, especially
    for relative branches and calls.
- term: musl libc
  definition: A lightweight, standards-compliant C library designed for embedded systems
    and static linking, often used as an alternative to glibc.
- term: undefweak
  definition: A symbol state indicating a weak symbol that has not yet been defined.
    Weak symbols allow for alternative definitions.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/bb8e511c-63a1-4731-85da-5178bd6215a1@web.de
bugzilla_url: null
date: '2026-12-06'
is_stub: false
stub_reason: ''
---

This patch addresses an assertion failure in the BFD linker for ia64 targets when linking musl libc. The issue stems from a mismatch in symbol state for the linker-defined symbol `__ehdr_start` during relaxation passes. The proposed fix mirrors a similar solution applied to the RISC-V architecture, preventing incorrect relaxation of `linker_def` symbols that are guaranteed to be defined later in the linking process.
