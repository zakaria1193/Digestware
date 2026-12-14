---
project: binutils
subsystem: binutils
patch_id: null
tags:
- binutils
- bfd
- ld
- analysis
- bugfix
discussion_id: ax8TeCoo47QfGHaf@squeak.grove.modra.org
source_type: public_inbox
title: memset clearing past struct field
headline: Avoid memset overflow with struct fields
tldr: Adjusts memset calls to prevent buffer overflows when clearing struct fields.
proposer: Alan Modra <amodra@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Avoids potential false positive warnings from static analysis tools.
- Slightly more verbose code for memset calls.
exchanges: []
primer_expert: This series modifies linker scripts and object file parsing code across
  BFD, binutils, and ld to address a static analysis warning. Specifically, it changes
  how `memset` is used when initializing parts of hash table entries (e.g., `struct
  elf64_hppa_link_hash_entry`, `struct ppc_link_hash_entry`) to avoid what static
  analyzers perceive as an out-of-bounds write. The problematic pattern is `memset(&entry->field,
  0, sizeof(*entry) - offsetof(struct entry, field))`, which is rewritten to use `memset(((char*)entry)
  + offsetof(struct entry, field), 0, sizeof(*entry) - offsetof(struct entry, field)…
primer_glossary:
- term: memset
  definition: A C standard library function that fills a block of memory with a particular
    byte value. It is often used to zero out data structures.
- term: struct
  definition: A composite data type in C that groups together variables of different
    data types under a single name. These variables are known as members or fields.
- term: offsetof
  definition: A macro defined in the C standard library that calculates the offset
    (in bytes) of a specified member within a struct. It is used to determine the
    exact memory address of a field relative to the start of the structure.
- term: BFd
  definition: A Binary File Descriptor library used by GNU Binutils to provide a common
    interface for manipulating various object file formats like ELF, COFF, and a.out.
- term: ld
  definition: The GNU linker, part of binutils, which combines multiple object files
    and libraries into a single executable or library.
- term: ELF
  definition: Executable and Linkable Format, a standard file format for executables,
    object code, shared libraries, and core dumps on many Unix-like systems.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/ax8TeCoo47QfGHaf@squeak.grove.modra.org
bugzilla_url: null
date: '2026-12-13'
is_stub: false
stub_reason: ''
---

This patch series addresses an issue where `memset` calls were potentially clearing memory past the end of a struct field, triggering warnings from analysis tools. The changes involve rewriting the `memset` calls to calculate the offset from the beginning of the structure to the field being cleared, rather than calculating the size from the field onwards. This fix is applied to several files within bfd, binutils, and ld.
