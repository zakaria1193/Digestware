---
project: binutils
subsystem: ia64
patch_id: null
tags:
- linker
- ia64
- relaxation
- relocations
discussion_id: f6818c37-469d-4473-ae28-0b74a40c3e5c@suse.com
source_type: public_inbox
title: 'Re: [PATCH v2] ia64: Fix .rela.got sizing for __ehdr_start during relaxation'
headline: 'ia64: Fix .rela.got sizing for __ehdr_start during relaxation'
tldr: Jan Beulich acknowledges and accepts a patch that fixes .rela.got sizing issues
  for __ehdr_start during relaxation on IA-64.
proposer: Jan Beulich <jbeulich@suse.com>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- None, this is a bug fix.
exchanges:
- author: Jan Beulich <jbeulich@suse.com>
  role: reviewer
  position: Accepts the patch, indicating that the proposed fix for IA-64 relaxation
    issues is satisfactory.
  quote: Okay.
primer_expert: This discussion concerns a patch for the ia64 backend of the GNU linker
  (part of binutils). The patch addresses an assertion failure (`elfnn-ia64.c:3238`)
  occurring during the relaxation phase of linking, specifically when dealing with
  the `.rela.got` section and the linker-defined symbol `__ehdr_start`. The problem
  arises because `__ehdr_start`, like some symbols on other architectures (e.g., RISC-V),
  can be initially treated as `undefweak` during relaxation but is guaranteed to be
  defined later. The patch, similar to one applied to RISC-V, ensures these symbols
  are not subject to the same r…
primer_glossary:
- term: ia64
  definition: Intel Itanium Architecture, a 64-bit processor architecture developed
    by Intel. It uses EPIC (Explicitly Parallel Instruction Computing) principles.
- term: relaxation
  definition: A process during linking where the linker adjusts code and data addresses
    to optimize for position-independent code (PIC) or other layout requirements.
    It can involve resolving symbolic references and finalizing relocation entries.
- term: .rela.got
  definition: A section in an ELF object file that contains relocation entries for
    the Global Offset Table (GOT). The GOT is used to store addresses of global variables
    and functions in position-independent code.
- term: __ehdr_start
  definition: A special linker-defined symbol that typically points to the beginning
    of the ELF header in the executable or shared library. Its address is crucial
    for certain runtime operations.
- term: undefweak
  definition: A symbol that is declared as 'weak' (allowing it to be overridden by
    a stronger definition) and is currently undefined. Linkers often have specific
    handling for such symbols during different stages of the linking process.
- term: BFD
  definition: Binary File Descriptor library. A low-level library used by binutils
    and GDB to parse and manipulate various executable file formats, including ELF.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/f6818c37-469d-4473-ae28-0b74a40c3e5c@suse.com
bugzilla_url: null
date: '2026-12-11'
is_stub: false
stub_reason: ''
---

Jan Beulich provides a brief acknowledgement and acceptance of a patch submitted by Frank Scheiner. The patch addresses an assertion failure in `ld.bfd` on IA-64 related to the sizing of `.rela.got` entries for the linker-defined symbol `__ehdr_start` during relaxation. The fix ensures that linker-defined symbols, which may initially appear as undefined weak but are guaranteed to be defined later, are handled correctly in the relaxation process.
