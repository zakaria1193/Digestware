---
project: binutils
subsystem: ld
patch_id: null
tags:
- linker
- pe
- windows
- initialization
- binutils
discussion_id: 20261212214810.30302-1-pali@kernel.org
source_type: public_inbox
title: '[PATCH] Fix comments for PE .CRT$XC and .CRT$XI sections'
headline: Fix comments for PE .CRT\$XC and .CRT\$XI sections
tldr: Corrects comments for PE sections .CRT$XC and .CRT$XI in linker scripts, swapping
  'C++ initialization' and 'C initialization'.
proposer: Pali Rohár <pali@kernel.org>
consensus: Proposed
outcome: committed
impact_score: 2
sentiment_score: 10
technical_tradeoffs:
- Correcting comments improves code clarity and maintainability without altering functionality,
  ensuring accurate understanding of section purposes.
exchanges:
- author: Pali Rohár
  role: proposer
  position: Submits a patch to correct swapped comments for PE sections .CRT$XC and
    .CRT$XI in linker scripts.
  quote: null
- author: Alan Modra
  role: reviewer
  position: Reviewed and merged the patch.
  quote: null
primer_expert: This patch corrects a comment error in the linker scripts for the Portable
  Executable (PE) format. The `.CRT$XC` and `.CRT$XI` sections are used for C and
  C++ runtime initialization, respectively. The comments were historically swapped,
  and this patch aligns them with their correct purpose within the linker script templates.
primer_glossary:
- term: PE
  definition: Portable Executable. The file format for executables, object code, DLLs,
    and system files used in 32-bit and 64-bit versions of Windows operating systems.
- term: .CRT\$XC
  definition: A specific section in the PE format, typically used for C++ constructor
    initialization routines. The linker sorts and processes these sections during
    executable startup.
- term: .CRT\$XI
  definition: A specific section in the PE format, typically used for C runtime initialization
    routines. The linker sorts and processes these sections during executable startup.
- term: linker script
  definition: A file used by the linker to control how input sections from object
    files are mapped into output sections of the executable or shared library. They
    define memory layouts and symbol placement.
- term: ld
  definition: The GNU linker, part of the GNU Binutils package, responsible for combining
    object files and libraries into an executable or library.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/20261212214810.30302-1-pali@kernel.org
bugzilla_url: null
date: '2026-12-12'
is_stub: false
stub_reason: ''
---

Pali Rohár submits a patch to fix comments in the PE linker scripts (`pe.sc` and `pep.sc`). The comments for the `.CRT$XC` and `.CRT$XI` sections were swapped; this patch corrects them to accurately reflect that `.CRT$XC` is for C++ initialization and `.CRT$XI` is for C initialization. Alan Modra has reviewed and pushed the change.
