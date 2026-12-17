---
project: binutils
subsystem: binutils
patch_id: null
tags:
- linker
- elf
- attributes
- validation
- bugfix
discussion_id: 20261216113334.1782422-1-matthieu.longo@arm.com
source_type: public_inbox
title: '[PATCH v1 0/5] validate Object Attributes v2 subsection properties before
  merging'
headline: validate Object Attributes v2 subsection properties before merging
tldr: Series validates OAv2 subsection properties before merging, fixing bug 35163
  and preventing crashes.
proposer: Matthieu Longo <matthieu.longo@arm.com>
consensus: Proposed
outcome: proposed
impact_score: 7
sentiment_score: null
technical_tradeoffs:
- Increased robustness and security of the linker by performing upfront validation
  versus the potential for slightly increased link times due to added checks.
- Catching subtle data corruption and type-confusion errors early in the linking process,
  preventing downstream crashes or incorrect behavior.
exchanges:
- author: Matthieu Longo
  role: proposer
  position: Proposes a five-patch series to fix bug 35163 by validating Object Attributes
    v2 subsection properties before merging, preventing crashes and ensuring correct
    attribute interpretation.
  quote: This series fixes bug 35163 [1] by validating Object Attributes v2 (OAv2)
    subsection properties before GNU ld merges their attributes. The linker now reports
    invalid properties and fails the link before the merge code can interpret an attribute
    using the wrong encoding.
- author: Alejandro Pacheco
  role: contributor
  position: Reported a crash where the GNU testing MERGE_ADD policy passed a ULEB128
    value to strlen(), highlighting the need for encoding validation.
  quote: https://inbox.sourceware.org/binutils/p7BAczjRHn0lbOnBvhTHeYqmZCk3iIMjYEyZ@alepacheco.dev/
primer_expert: This is the cover letter for a five-patch series in binutils (BFD and
  ld) that addresses bug 35163. It improves the validation of Object Attributes v2
  (OAv2) by checking subsection properties (encoding, comprehension) *before* merging
  attributes. Previously, invalid properties in the first input object (merge reference)
  could lead to linker crashes. The series also fixes issues with GNU testing subsections
  where incorrect encodings (e.g., ULEB128 for string operations) were causing problems.
  The patches include refactoring, new tests, and the core validation logic.
primer_glossary:
- term: Object Attributes v2
  definition: A mechanism within binutils (specifically the linker `ld` and BFD library)
    for encoding and merging metadata about object files. It uses subsections within
    the ELF file to store this information.
- term: Subsection
  definition: A named section within an object file that contains specific types of
    metadata or code. In OAv2, these subsections store information about the object's
    build properties.
- term: Merge
  definition: The process by which the linker combines attribute information from
    multiple input object files into a single, coherent set for the final executable
    or library.
- term: Bug 35163
  definition: A specific bug report in the sourceware.org Bugzilla system that this
    series of patches aims to fix. The bug involved crashes and incorrect behavior
    related to Object Attributes v2 validation.
- term: GNU ld
  definition: The GNU linker, a common linker used in the GNU toolchain for creating
    executable files and shared libraries from object files.
- term: ULEB128
  definition: Unsigned Little Endian Base 128. A variable-length encoding for integers
    used in DWARF debugging information and other contexts.
- term: NTBS
  definition: Null-Terminated Byte String. A standard C-style string that is terminated
    by a null byte (\0).
series_id: binutils:validate object attributes v2 subsection properties before merging
series_role: cover
series_parts: []
url: https://inbox.sourceware.org/binutils/20261216113334.1782422-1-matthieu.longo@arm.com
bugzilla_url: null
date: '2026-12-16'
is_stub: false
stub_reason: ''
---

This series addresses bug 35163 by ensuring that Object Attributes v2 (OAv2) subsection properties are validated *before* GNU ld merges them. This prevents crashes and incorrect attribute interpretation by validating encodings and properties in all input objects, including the first (merge reference). The patches refactor attribute checking, add tests for invalid AArch64 AEABI subsections, and implement checks for GNU testing subsections' encodings.
