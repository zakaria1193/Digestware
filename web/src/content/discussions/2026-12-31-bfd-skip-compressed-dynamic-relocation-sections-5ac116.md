---
project: binutils
subsystem: bfd
patch_id: null
tags:
- binutils
- bfd
- elf
- compression
- objdump
discussion_id: 6b368178.70fd2f39.127ee4.6875@mx.google.com
source_type: public_inbox
title: '[PATCH v5 06/20] bfd: skip compressed dynamic relocation sections'
headline: 'bfd: skip compressed dynamic relocation sections'
tldr: Skip compressed relocation sections in BFD to prevent crashes with objdump.
proposer: Ilias Aberkane <iliasaberkane2908@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Skipping compressed sections entirely is a safe approach as these sections are not
  expected in valid objects and thus should not impact legitimate use cases.
exchanges:
- author: Ilias Aberkane <iliasaberkane2908@gmail.com>
  role: proposer
  position: Proposes to skip compressed relocation sections in BFD to prevent crashes
    in objdump by ensuring that sections with a compress_status other than COMPRESS_SECTION_NONE
    are skipped in _bfd_elf_canonicalize_dynamic_reloc.
  quote: 'The canonicalizer cannot legitimately produce any entries from a

    compressed section without decompressing it, no matter which size

    field is counted.  The loop already expresses this for sections

    carrying SHF_COMPRESSED by skipping them entirely.  Extend the skip

    to any section BFD treats as compressed, covering the .zdebug by

    name mechanism as well.'
primer_expert: The BFD library's ELF backend incorrectly handles compressed relocation
  sections (e.g., .zdebug_*). When `elf_slurp_reloc_table` reads a compressed section,
  it may leave the relocation table pointer NULL if the uncompressed size is zero.
  However, `_bfd_elf_canonicalize_dynamic_reloc` proceeds to count entries based on
  the compressed section size, leading to NULL pointer dereferences in tools like
  objdump when accessing relocation entries.
primer_glossary: []
series_id: 'binutils:bfd: skip compressed dynamic relocation sections'
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/6b368178.70fd2f39.127ee4.6875@mx.google.com
bugzilla_url: null
date: '2026-12-31'
is_stub: false
stub_reason: ''
---

This patch addresses a bug in BFD where compressed dynamic relocation sections, specifically .zdebug_* sections, could cause crashes in objdump. The issue arises because BFD incorrectly handles section sizes for compressed sections, leading to null pointer dereferences when objdump processes these sections. The fix involves skipping these sections entirely, as they are not expected in valid objects and thus won't affect legitimate use cases.
