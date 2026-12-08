---
project: binutils
subsystem: readelf
patch_id: null
tags:
- binutils
- readelf
- elf
- section group
- bugfix
discussion_id: CAO9RCZWCgKPBafV=zWPSbz1TR7T22wdA5SQwTaXkXjRDbd6tzw@mail.gmail.com
source_type: public_inbox
title: '[PATCH] readelf: do not use sh_entsize to size SHT_GROUP members'
headline: 'readelf: Correctly size SHT_GROUP members using GRP_ENTRY_SIZE'
tldr: Patch corrects readelf to use GRP_ENTRY_SIZE instead of sh_entsize for SHT_GROUP
  members, preventing incorrect calculations and potential truncation.
proposer: mustafa <mustafa@medios.digiscrypt.com>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: 6
technical_tradeoffs:
- Using `GRP_ENTRY_SIZE` directly is more correct and robust than relying on `sh_entsize`
  which can be variable or incorrect.
- Employing `uint64_t` for counts prevents truncation on 32-bit systems but uses more
  memory per count.
exchanges:
- author: mustafa
  role: proposer
  position: Submits a patch to fix readelf's SHT_GROUP member sizing logic.
  quote: 'process_section_groups divided sh_size by sh_entsize to find the number
    of group members, but the section is an array of GRP_ENTRY_SIZE byte words whatever
    sh_entsize says: a flag word followed by the member section indices.'
- author: Jan Beulich
  role: reviewer
  position: Acknowledges the issue and the proposed fix, noting that normal readelf
    runs would have corrected `sh_entsize`.
  quote: Normal readelf runs replace a wrong sh_entsize by GRP_ENTRY_SIZE when the
    section headers are loaded, so the division by zero was not reachable that way,
    but the function should not depend on that.
primer_expert: 'The `readelf` utility''s handling of SHT_GROUP sections in binutils
  has a flaw: it uses `sh_entsize` to calculate the number of group members, whereas
  the section''s structure dictates that each entry (flag word + member indices) is
  always `GRP_ENTRY_SIZE` bytes. This mismatch could lead to incorrect counts or division-by-zero
  errors if `sh_entsize` is not properly corrected by other parts of readelf. This
  patch rectifies this by always using `GRP_ENTRY_SIZE` for the calculation, ensuring
  correctness and robustness, and also promotes the count and loop index to `uint64_t`
  to avoid truncation.'
primer_glossary:
- term: readelf
  definition: A utility in the binutils package that displays information about ELF
    (Executable and Linkable Format) files.
- term: SHT_GROUP
  definition: A section type in ELF files that groups related sections, typically
    used for versioning information.
- term: sh_entsize
  definition: The size, in bytes, of each entry in a section.
- term: GRP_ENTRY_SIZE
  definition: A constant defining the fixed size, in bytes, of an entry within an
    SHT_GROUP section.
- term: uint64_t
  definition: An unsigned integer type that uses 64 bits to store a value, capable
    of representing a wider range of numbers than smaller integer types.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/CAO9RCZWCgKPBafV=zWPSbz1TR7T22wdA5SQwTaXkXjRDbd6tzw@mail.gmail.com
bugzilla_url: null
date: '2026-12-07'
is_stub: false
stub_reason: ''
---

This patch corrects an issue in readelf where the `process_section_groups` function incorrectly used `sh_entsize` to determine the number of members in SHT_GROUP sections. The actual size of group members is fixed at `GRP_ENTRY_SIZE` bytes, comprising a flag word and member indices. The patch ensures this fixed size is used, handles sections too small to contain the flag word, and uses `uint64_t` for counts to prevent truncation. This resolves potential division-by-zero errors and incorrect member counts.
