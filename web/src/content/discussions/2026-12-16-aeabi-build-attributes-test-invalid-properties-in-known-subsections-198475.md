---
project: binutils
subsystem: binutils
patch_id: null
tags:
- aarch64
- linker
- attributes
- testing
- bfd
discussion_id: 20261216113334.1782422-4-matthieu.longo@arm.com
source_type: public_inbox
title: '[PATCH v1 3/5] AEABI build attributes: test invalid properties in known subsections'
headline: 'AEABI build attributes: test invalid properties in known subsections'
tldr: Adds tests for invalid properties in known AArch64 AEABI subsections.
proposer: Matthieu Longo <matthieu.longo@arm.com>
consensus: Proposed
outcome: proposed
impact_score: 4
sentiment_score: null
technical_tradeoffs:
- Increased test coverage for error conditions in AArch64 AEABI build attributes versus
  the time investment in writing and maintaining new test cases.
- Exposing a known bug (lack of validation for the first input object) through tests,
  which is a prerequisite for fixing it.
exchanges: []
primer_expert: This patch introduces new test cases for the AArch64 AEABI build attributes
  mechanism within binutils. It focuses on the scenario where known subsections have
  invalid encoding or comprehension properties. The existing implementation in `bfd/elf-attrs.c`
  correctly diagnoses such issues for objects processed *after* the merge reference
  but fails to do so for the merge reference itself. These tests highlight this deficiency,
  demonstrating crashes or assertion failures that will be fixed by a later patch
  in the series.
primer_glossary:
- term: AEABI
  definition: The ARM Embedded Application Binary Interface, a standard for the interfaces
    between application software and the underlying system in embedded systems using
    ARM processors.
- term: Build attributes
  definition: Metadata embedded in object files that describes the build environment,
    processor features, or other characteristics relevant to linking and execution.
    In this context, it refers to AArch64 AEABI-specific attributes.
- term: Subsection
  definition: A named section within an object file that contains specific types of
    metadata or code. In this case, AEABI build attributes are organized into subsections.
- term: Merge reference
  definition: In the context of merging attributes from multiple object files, the
    merge reference is the object file whose attributes are used as the initial basis
    for the merged result. Typically, this is the first object file processed by the
    linker.
series_id: 'binutils:aeabi build attributes: test invalid properties in known subsections'
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/20261216113334.1782422-4-matthieu.longo@arm.com
bugzilla_url: null
date: '2026-12-16'
is_stub: false
stub_reason: ''
---

This patch introduces regression tests for AArch64 AEABI subsections to capture the current behavior regarding invalid properties. While ld reports these errors, the checks only apply to objects processed after the merge reference. This means invalid properties in the first input object are not caught, leading to segfaults. The tests are designed to expose this limitation, paving the way for a subsequent patch that addresses validation of the first input.
