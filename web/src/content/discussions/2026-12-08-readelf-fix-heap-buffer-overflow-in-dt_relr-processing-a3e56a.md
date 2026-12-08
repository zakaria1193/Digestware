---
project: binutils
subsystem: readelf
patch_id: null
tags:
- binutils
- readelf
- elf
- relocation
- security
discussion_id: CAO9RCZXCp=uFS0sXHJ6vfO5pqrsvxfsnUTD8hXMNykO72shQaA@mail.gmail.com
source_type: public_inbox
title: '[PATCH] readelf: reserve relocation slots for DT_RELR'
headline: 'readelf: Fix heap buffer overflow in DT_RELR processing'
tldr: Patch corrects readelf to properly reserve space for DT_RELR relocations, preventing
  heap buffer overflows.
proposer: mustafa <mustafa@medios.digiscrypt.com>
consensus: Proposed
outcome: proposed
impact_score: 6
sentiment_score: null
technical_tradeoffs:
- Using `uint64_t` for counts increases memory usage slightly but prevents overflow
  on 32-bit systems.
- Implementing safer memory allocation functions like `xcmalloc` and `xcrealloc` adds
  robustness at a potential minor performance cost.
exchanges: []
primer_expert: The readelf utility in binutils has a bug where processing DT_RELR
  relocation entries can lead to a heap buffer overflow. This occurs because the section
  size calculation for these entries incorrectly assumes prior relocation types (DT_REL
  or DT_RELA) have already sized the buffer, leading to insufficient space for DT_RELR
  entries. The fix modifies `update_all_relocations` to always reserve space for DT_RELR
  relocations, uses safer memory allocation functions, and promotes the relocation
  count to `uint64_t` to handle larger counts and prevent truncation on 32-bit systems.
primer_glossary:
- term: readelf
  definition: A utility in the binutils package that displays information about ELF
    (Executable and Linkable Format) files.
- term: DT_RELR
  definition: A dynamic section tag in ELF files that refers to a table of relocation
    entries used for linking.
- term: Heap buffer overflow
  definition: A vulnerability where a program writes data beyond the allocated buffer
    on the heap, potentially corrupting adjacent memory and leading to crashes or
    security exploits.
- term: xcmalloc
  definition: A memory allocation function used in binutils, likely a custom or wrapper
    function for improved safety or performance.
- term: uint64_t
  definition: An unsigned integer type that uses 64 bits to store a value, capable
    of representing a wider range of numbers than smaller integer types.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/CAO9RCZXCp=uFS0sXHJ6vfO5pqrsvxfsnUTD8hXMNykO72shQaA@mail.gmail.com
bugzilla_url: null
date: '2026-12-08'
is_stub: false
stub_reason: ''
---

This patch addresses a heap buffer overflow vulnerability in readelf when processing DT_RELR relocations. Previously, the relocation array was not always correctly sized, leading to overflows if DT_REL or DT_RELA sections were encountered first. The fix ensures that DT_RELR relocations are always counted and their slots reserved, and also improves robustness by using xcmalloc/xcrealloc and checking for overflow with uint64_t counts.
