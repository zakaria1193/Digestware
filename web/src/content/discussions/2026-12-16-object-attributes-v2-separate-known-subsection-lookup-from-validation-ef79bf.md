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
discussion_id: 20261216113334.1782422-2-matthieu.longo@arm.com
source_type: public_inbox
title: '[PATCH v1 1/5] Object attributes v2: separate known subsection lookup from
  validation'
headline: 'Object attributes v2: separate known subsection lookup from validation'
tldr: Separates OAv2 known subsection lookup from property validation for cleaner
  code.
proposer: Matthieu Longo <matthieu.longo@arm.com>
consensus: Proposed
outcome: proposed
impact_score: 3
sentiment_score: null
technical_tradeoffs:
- Improved code organization and modularity through separation of concerns versus
  the minor overhead of an additional function call.
- Making the codebase more amenable to future enhancements in attribute validation
  by establishing clearer responsibilities.
exchanges: []
primer_expert: This is the first implementation patch in a series improving OAv2 attribute
  validation. It targets `bfd/elf-attrs.c` by decoupling the process of identifying
  a known subsection from validating its properties. Previously, `oav2_subsection_match_known`
  performed both lookup and validation. This patch extracts the validation part into
  `oav2_known_subsec_check_props`, making the code more modular. The lookup remains
  in `oav2_subsection_match_known`, which now calls the new validation helper. This
  facilitates subsequent patches that need to perform validation at different points
  in the merging log…
primer_glossary:
- term: Object Attributes v2
  definition: A mechanism within binutils (specifically the linker `ld` and BFD library)
    for encoding and merging metadata about object files. It uses subsections within
    the ELF file to store this information.
- term: Subsection
  definition: A named section within an object file that contains specific types of
    metadata or code. In OAv2, these subsections store information about the object's
    build properties.
- term: BFD
  definition: Binary File Descriptor library. A library used by GNU toolchain components
    (like `ld` and `gas`) to abstract the details of different object file formats
    (e.g., ELF, COFF).
- term: Lookup
  definition: The process of searching for and retrieving information about a known
    entity, in this case, identifying a specific OAv2 subsection based on its name
    and associated properties.
- term: Validation
  definition: The process of checking whether data conforms to expected rules or properties.
    Here, it means verifying that the encoding and comprehension of a subsection are
    correct.
series_id: 'binutils:object attributes v2: separate known subsection lookup from validation'
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/20261216113334.1782422-2-matthieu.longo@arm.com
bugzilla_url: null
date: '2026-12-16'
is_stub: false
stub_reason: ''
---

This patch refactors the handling of Object Attributes v2 (OAv2) known subsections within the BFD library. It extracts the property validation logic into a new function, `oav2_known_subsec_check_props`, while keeping the lookup mechanism in `oav2_subsection_match_known`. This separation allows callers to perform validation when they already possess the known subsection information, improving code organization and maintainability without changing existing return values or diagnostics.
