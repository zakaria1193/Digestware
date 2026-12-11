---
project: binutils
subsystem: readelf
patch_id: null
tags:
- readelf
- ELF
- relocations
- security
- bugfix
discussion_id: 3f330f48-4f70-4d16-825b-b642618b7711@suse.com
source_type: public_inbox
title: 'Re: [PATCH] readelf: reserve relocation slots for DT_RELR'
headline: 'readelf: reserve relocation slots for DT_RELR'
tldr: Jan Beulich acknowledges and accepts a patch that fixes heap buffer overflows
  in readelf when processing DT_RELR relocations.
proposer: Jan Beulich <jbeulich@suse.com>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Introduces slightly more overhead by always allocating for DT_RELR, even if not
  present, though this is likely negligible compared to the safety gain.
exchanges:
- author: Jan Beulich <jbeulich@suse.com>
  role: reviewer
  position: Accepts the patch, acknowledging the fix for heap buffer overflows and
    related improvements in relocation handling.
  quote: Okay.
primer_expert: This discussion revolves around a patch for `binutils/readelf.c` that
  fixes a heap buffer overflow. The overflow happened because the `process_relocs`
  function, when dumping `DT_RELR` relocations, would only allocate space if no prior
  relocations (`DT_REL` or `DT_RELA`) had been processed. If `DT_RELR` came later,
  it would write into a buffer sized incorrectly for the earlier relocation types.
  The patch ensures `DT_RELR` relocations are always counted and allocated for, regardless
  of the order. Additionally, it enhances relocation counting to use `uint64_t` to
  prevent truncation on 32-bit hos…
primer_glossary:
- term: readelf
  definition: A command-line utility that displays information about ELF (Executable
    and Linkable Format) files, including sections, symbols, and relocation entries.
- term: DT_RELR
  definition: A dynamic tag in an ELF file that indicates the presence of relocation
    entries in a compact, relative-only format. This is a more recent and often more
    space-efficient relocation format compared to DT_REL or DT_RELA.
- term: DT_REL
  definition: A dynamic tag in an ELF file indicating the presence of standard relocation
    entries (type Elf32_Rel or Elf64_Rel).
- term: DT_RELA
  definition: A dynamic tag in an ELF file indicating the presence of relocated entries
    with addends (type Elf32_Rela or Elf64_Rela).
- term: heap buffer overflow
  definition: A type of buffer overflow that occurs when writing data to a buffer
    allocated on the heap, exceeding its boundaries and potentially corrupting adjacent
    memory or control structures.
- term: relaxation
  definition: A process during linking where the linker adjusts code and data addresses
    to optimize for position-independent code (PIC) or other layout requirements.
    It can involve resolving symbolic references and finalizing relocation entries.
- term: xcmalloc/xcrealloc
  definition: Custom memory allocation functions, likely optimized for performance
    or specific memory management strategies within binutils.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/3f330f48-4f70-4d16-825b-b642618b7711@suse.com
bugzilla_url: null
date: '2026-12-11'
is_stub: false
stub_reason: ''
---

Jan Beulich acknowledges and accepts a patch submitted by Mustafa that addresses a heap buffer overflow vulnerability in the `readelf` utility. The overflow occurred when processing `DT_RELR` relocations, particularly if `DT_REL` or `DT_RELA` entries were present first. The patch ensures that `DT_RELR` relocations are always counted and their slots reserved, preventing writes beyond the allocated buffer. It also includes improvements for relocation counting and memory allocation.
