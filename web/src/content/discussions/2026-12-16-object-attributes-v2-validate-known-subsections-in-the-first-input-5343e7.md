---
project: binutils
subsystem: binutils
patch_id: null
tags:
- linker
- elf
- attributes
- validation
- aarch64
discussion_id: 20261216113334.1782422-5-matthieu.longo@arm.com
source_type: public_inbox
title: '[PATCH v1 4/5] Object attributes v2: validate known subsections in the first
  input'
headline: 'Object attributes v2: validate known subsections in the first input'
tldr: Validates known subsections in the first input object to prevent crashes.
proposer: Matthieu Longo <matthieu.longo@arm.com>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Improved linker stability and error detection by validating the merge reference
  object versus the overhead of performing validation checks earlier in the linking
  process.
- Catching errors related to known AArch64 AEABI subsections that were previously
  only detected after the merge, potentially leading to segfaults.
exchanges: []
primer_expert: 'Continuing the series on OAv2 attribute validation, this patch addresses
  a critical gap: the initial merge reference object (typically the first input file
  processed by `ld`) was not being fully validated. This could lead to crashes if
  that object contained known AArch64 AEABI subsections with invalid encodings or
  properties. This change integrates validation for the first input into the merging
  logic, ensuring all inputs are checked consistently and corrupt subsections are
  handled gracefully. The tests are updated to reflect the new diagnostic behavior.'
primer_glossary:
- term: Object Attributes v2
  definition: A mechanism within binutils (specifically the linker `ld` and BFD library)
    for encoding and merging metadata about object files. It uses subsections within
    the ELF file to store this information.
- term: Merge reference
  definition: In the context of merging attributes from multiple object files, the
    merge reference is the object file whose attributes are used as the initial basis
    for the merged result. Typically, this is the first object file processed by the
    linker.
- term: AEABI
  definition: The ARM Embedded Application Binary Interface, a standard for the interfaces
    between application software and the underlying system in embedded systems using
    ARM processors.
- term: Subsection
  definition: A named section within an object file that contains specific types of
    metadata or code. In Object Attributes v2, these subsections store information
    about the build or features of the object.
series_id: 'binutils:object attributes v2: validate known subsections in the first
  input'
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/20261216113334.1782422-5-matthieu.longo@arm.com
bugzilla_url: null
date: '2026-12-16'
is_stub: false
stub_reason: ''
---

This patch ensures that known subsections within the first input object (the merge reference) are validated for correct encoding and comprehension properties before merging. Previously, errors in the first input could go unnoticed, leading to crashes. This change validates all inputs, marks invalid subsections as corrupted, and updates AArch64 regression tests.
