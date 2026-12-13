---
project: binutils
subsystem: ia64
patch_id: null
tags:
- ia64
- linker
- assertion
- relaxation
- elf
discussion_id: ax0l6zfphsz5SHD3@squeak.grove.modra.org
source_type: public_inbox
title: 'Re: [PATCH v2] ia64: Fix .rela.got sizing for __ehdr_start during relaxation'
headline: 'ia64: Fix .rela.got sizing for __ehdr_start during relaxation'
tldr: ' ia64 linker assertion related to __ehdr_start during relaxation is fixed.'
proposer: Alan Modra <amodra@gmail.com>
consensus: Committed
outcome: committed
impact_score: 6
sentiment_score: null
technical_tradeoffs:
- Fixes a specific assertion failure in the ia64 linker.
- Improves robustness when linking certain types of dynamic libraries.
exchanges:
- author: Frank Scheiner
  role: proposer
  position: Reports an assertion failure in `ld.bfd` on ia64 related to `__ehdr_start`
    symbol state during relaxation. Proposes a fix similar to one applied for RISC-V.
  quote: 'Trying to link the dynamic libc.so of musl for ia64 failed an assertion
    in

    ld.bfd (BFD version 2.46-slack151 for me locally):


    ```

    /usr/bin/ld.bfd: BFD version 2.46-slack151 assertion fail elfnn-ia64.c:3238

    ```


    The reason is a mismatch between the symbol state seen by different

    sizing passes, specifically for the linker defined __ehdr_start.


    Being linker defined it carries a linker_def property…'
- author: Jan Beulich
  role: reviewer
  position: Acknowledges the proposed fix.
  quote: Okay.
- author: Alan Modra
  role: maintainer
  position: Accepted and pushed the patch.
  quote: Pushed.
primer_expert: This commit resolves an assertion in `elfnn-ia64.c` within binutils'
  BFD library, triggered during linking of ia64 targets. The assertion `BFD_ASSERT(elf->ia64_undefweak_relaxations_ok)`
  fails because linker-defined symbols like `__ehdr_start`, which may appear `UNDEFWEAK`
  early in relaxation but are definitely defined later, were incorrectly subjected
  to `undefweak` relaxation processing. The fix, analogous to a RISC-V patch, ensures
  that these specific linker-defined symbols are not relaxed if they are not yet defined,
  preventing the assertion failure.
primer_glossary:
- term: ia64
  definition: Instruction Set Architecture for Intel's Itanium processors.
- term: relaxation
  definition: A linker optimization process where short, potentially relative, branch
    or address instructions are adjusted to their final, absolute addresses after
    the initial linking pass.
- term: __ehdr_start
  definition: A linker-defined symbol that typically points to the beginning of the
    ELF executable header.
- term: undefweak
  definition: A type of symbol reference that is weak (meaning it can be resolved
    by a later definition, and if no definition exists, it resolves to zero or some
    default) and currently undefined.
- term: musl libc
  definition: A lightweight C standard library derived from musl, often used in embedded
    systems and containers.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/ax0l6zfphsz5SHD3@squeak.grove.modra.org
bugzilla_url: null
date: '2026-12-12'
is_stub: false
stub_reason: ''
---

This commit addresses an assertion failure in the ia64 linker (`ld.bfd`) that occurred during the relaxation phase when linking musl's dynamic libc.so. The issue stemmed from a mismatch in symbol state for the linker-defined `__ehdr_start` symbol. Similar to a previous fix for RISC-V, this patch ensures correct handling of linker-defined symbols that might be undefined during early linking stages but are guaranteed to be defined later.
