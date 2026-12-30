---
project: binutils
subsystem: objcopy
patch_id: null
tags:
- objcopy
- padding
- ELF
- memory allocation
discussion_id: 6b33f991.f5fbe1df.233294.b857@mx.google.com
source_type: public_inbox
title: '[PATCH v3 15/20] objcopy: don''t --pad-to a non-loadable last section'
headline: 'objcopy: don''t pad to non-loadable last section'
tldr: Prevents objcopy from padding non-loadable last sections, avoiding excessive
  memory allocations and potential crashes.
proposer: Ilias Aberkane <iliasaberkane2908@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Improves robustness by preventing excessive memory allocation and potential crashes
  when dealing with non-loadable sections and padding.
exchanges:
- author: Ilias Aberkane
  role: proposer
  position: Proposes to only grow the last section to pad_to when it is loadable and
    has contents, preventing excessive allocations for non-loadable sections.
  quote: When the last section by LMA is non-loadable, such as a SHT_GROUP, this grows
    the section to the pad address and writing its contents then allocates a buffer
    of that size - a ~19GiB allocation for --pad-to 0x1300001000 - and the group contents
    no longer fit.
primer_expert: The `copy_object` function in `objcopy.c` handles padding the output
  file to a specified size using the `--pad-to` option. This patch adds a check to
  ensure that padding is only applied to the last section if it's loadable and contains
  data (`SEC_LOAD | SEC_HAS_CONTENTS`). This prevents an issue where non-loadable
  sections, like `SHT_GROUP`, could be artificially expanded to the `--pad-to` address,
  leading to enormous memory allocations and potential corruption.
primer_glossary:
- term: LMA
  definition: Load Memory Address. The address where a section is loaded into memory.
- term: SHT_GROUP
  definition: A section type in ELF objects that groups related sections, often used
    for linker scripts or symbol table information. It is typically not directly loadable
    into memory.
- term: SEC_LOAD
  definition: A section flag indicating that the section should be loaded into memory
    when the program is executed.
- term: SEC_HAS_CONTENTS
  definition: A section flag indicating that the section contains data.
series_id: 'binutils:objcopy: don''t --pad-to a non-loadable last section'
series_role: reply
series_parts:
- title: 'objcopy: don''t --pad-to a non-loadable last section'
  url: https://inbox.sourceware.org/binutils/CA+DP1eoq9jCXPD5oHXLr1=YifEXjCvRW22R-h5v+mv9OgJX3uw@mail.gmail.com
  n: 15
  total: 20
url: https://inbox.sourceware.org/binutils/6b33f991.f5fbe1df.233294.b857@mx.google.com
bugzilla_url: null
date: '2026-12-29'
is_stub: false
stub_reason: ''
---

This patch modifies objcopy to avoid padding the last section up to the --pad-to address if that section is non-loadable (e.g., SHT_GROUP). Previously, this could lead to massive memory allocations and the overflow of the section's contents. The change restricts padding to loadable sections with contents and adds a new test case.
