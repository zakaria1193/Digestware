---
project: binutils
subsystem: ld
patch_id: null
tags:
- linker
- PE
- export
- duplicate-handling
discussion_id: SL2P216MB2271EF3B768017BDCA8B387AEF27A@SL2P216MB2271.KORP216.PROD.OUTLOOK.COM
source_type: public_inbox
title: '[PATCH] ld: Compare duplicate PE exports with the last retained export'
headline: 'ld: Compare duplicate PE exports with the last retained export'
tldr: Fixes duplicate PE export handling in the linker by comparing new exports against
  the most recently retained one.
proposer: Zhongteng Gui <dragon-archer@outlook.com>
consensus: Proposed
outcome: proposed
impact_score: 4
sentiment_score: null
technical_tradeoffs:
- Improves the correctness of duplicate export merging for PE files.
- Prevents potential memory corruption issues related to handling freed entries.
exchanges:
- author: Zhongteng Gui <dragon-archer@outlook.com>
  role: proposer
  position: Submits a patch to the linker (`ld`) that corrects the comparison logic
    for duplicate PE exports to use the last retained export.
  quote: 'When merging duplicate exports, compare each export with the last

    retained entry.  The preceding input entry may already have been free''d

    if it was itself a duplicate.'
primer_expert: In `bfd/pe-dll.c`'s `process_def_file_and_drectve`, when processing
  exports from a `.def` file or directvies, duplicate entries need careful handling.
  The original code compared `e[i].name` with `e[i-1].name`. However, if `e[i-1]`
  was also a duplicate and already processed and potentially freed, this comparison
  could be invalid. The corrected code changes the comparison to `e[j-1].name`, where
  `j` is the index of the last *retained* valid export entry. This ensures that duplicates
  are correctly identified and merged against a stable, already processed entry, preventing
  use-after-free or incor…
primer_glossary:
- term: PE
  definition: Portable Executable, the file format used for executables, object code,
    DLLs, and other files on 32-bit and 64-bit versions of Windows.
- term: linker
  definition: A program that combines various pieces of code and data (from object
    files and libraries) and resolves references between them to create a single executable
    file or library.
- term: export
  definition: In the context of DLLs (Dynamic Link Libraries), an export is a function
    or variable made available for use by other programs.
- term: duplicate export
  definition: When the same symbol or entry is listed multiple times for export from
    a DLL.
- term: use-after-free
  definition: A type of memory corruption vulnerability where a program attempts to
    access memory after it has been deallocated (freed).
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/SL2P216MB2271EF3B768017BDCA8B387AEF27A@SL2P216MB2271.KORP216.PROD.OUTLOOK.COM
bugzilla_url: null
date: '2026-12-23'
is_stub: false
stub_reason: ''
---

This patch refines the duplicate export handling in the PE (Portable Executable) export processing logic within the GNU linker (`ld`). Previously, when merging duplicate exports, the comparison might have been made against an entry that was itself a duplicate and subsequently freed. The fix ensures that each new export is compared against the last *retained* export, preventing potential issues and correctly managing duplicate entries.
