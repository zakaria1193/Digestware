---
project: binutils
subsystem: bfd
patch_id: null
tags:
- linker
- elf
- attributes
- refactoring
- bfd
discussion_id: 20261216113334.1782422-3-matthieu.longo@arm.com
source_type: public_inbox
title: '[PATCH v1 2/5] Object attributes v2: simplify subsection property checks in
  merge callers'
headline: 'Object attributes v2: simplify subsection property checks in merge callers'
tldr: Refactors property checking in OAv2 merge callers for cleaner logic.
proposer: Matthieu Longo <matthieu.longo@arm.com>
consensus: Proposed
outcome: proposed
impact_score: 4
sentiment_score: null
technical_tradeoffs:
- Improved code clarity and maintainability through refactoring versus the risk of
  introducing regressions in the attribute merging logic.
- Centralizing the 'corrupted' status marking within the property checking function
  simplifies logic in the calling functions.
exchanges: []
primer_expert: This patch is part of a series that enhances the validation of Object
  Attributes v2 (OAv2) in binutils. It refactors the core logic within `bfd/elf-attrs.c`
  responsible for comparing subsection properties during the attribute merging process.
  The key changes involve renaming a function for clarity and inverting its return
  logic to signify a successful property match. Crucially, it introduces a mechanism
  to mark subsections as 'corrupted' if their properties are invalid. The merge callers
  then use this status to decide whether to proceed with merging, improving robustness.
primer_glossary:
- term: Object Attributes v2
  definition: A mechanism within binutils (specifically the linker `ld` and BFD library)
    for encoding and merging metadata about object files. It uses subsections within
    the ELF file to store this information.
- term: Subsection
  definition: A named section within an object file that contains specific types of
    attributes or metadata. In OAv2, these subsections hold information about the
    object's build properties.
- term: Merge callers
  definition: Functions within the linker or BFD library that are responsible for
    combining attribute information from multiple object files.
- term: Corrupted
  definition: In this context, refers to an object attribute subsection whose properties
    (like encoding or type) are found to be invalid or inconsistent with the expected
    format.
series_id: 'binutils:object attributes v2: simplify subsection property checks in
  merge callers'
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/20261216113334.1782422-3-matthieu.longo@arm.com
bugzilla_url: null
date: '2026-12-16'
is_stub: false
stub_reason: ''
---

This patch refactors the property checking mechanism for Object Attributes v2 subsections within the merge callers. It renames `oav2_subsection_mismatching_params` to `oav2_subsec_match_props` and adjusts its return value to indicate a successful match rather than a mismatch. The helper function now also marks corrupted subsections. The merge callers are updated to use this new logic, ensuring that merging proceeds only when the input subsection's status is OK.
