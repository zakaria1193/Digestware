---
project: binutils
subsystem: bfd
patch_id: null
tags:
- bfd
- elf
- hppa
- hpux
- debug
discussion_id: ayGvfOEhD7EuPA1X@mx3210.local
source_type: public_inbox
title: '[PATCH] BFD: Handle HP-UX 64-bit ELF objects and zero-sized debug sections'
headline: 'BFD: Handle HP-UX 64-bit ELF objects and zero-sized debug sections'
tldr: Fixes BFD to correctly handle HP-UX 64-bit ELF objects and zero-sized debug
  sections.
proposer: John David Anglin
consensus: Under Review
outcome: under_review
impact_score: 5
sentiment_score: 7
technical_tradeoffs:
- Corrects specific platform behavior for HP-UX ELF objects to ensure proper linking
  and section handling.
- The change to `elf_fake_sections` ensures that zero-sized debug sections are handled
  correctly when compression is enabled, preventing build failures.
exchanges:
- author: John David Anglin
  role: proposer
  position: Submits a patch to improve BFD's handling of HP-UX 64-bit ELF objects
    and debug sections.
  quote: 'The HP-UX 64-bit linker sets sh_info to 0 on .dynsym, leaves SHT_NULL

    section headers with non-zero sh_size, and mixes local symbols into the

    dynamic symbol table.  In addition, elf_fake_sections deferred naming

    zero-sized debug sections when --compress-debug-sections was enabled,

    causing relocatable links with empty DWARF sections to fail.'
- author: Alan Modra
  role: reviewer
  position: Suggests a minor simplification to the patch by removing an unnecessary
    check.
  quote: Let's just try
primer_expert: 'This patch targets the BFD library''s ELF parsing logic, specifically
  for HP-UX 64-bit targets. It corrects two main issues: 1) the `sh_info` field for
  `.dynsym` on HP-PA, which the HP-UX linker erroneously sets to 0, and 2) the handling
  of zero-sized debug sections under `--compress-debug-sections`, which previously
  caused problems for relocatable linking. Changes also involve validating `SHT_NULL`
  section headers and filtering local symbols from dynamic symbol tables.'
primer_glossary:
- term: BFD
  definition: Binary File Descriptor library, a low-level interface for manipulating
    object files.
- term: ELF
  definition: Executable and Linkable Format, a standard file format for executables,
    object code, shared libraries, and core dumps.
- term: HP-UX
  definition: Hewlett-Packard's proprietary Unix operating system.
- term: sh_info
  definition: A field in an ELF section header that provides information about the
    section, such as the index of the symbol table section for a dynamic symbol table.
- term: SHT_NULL
  definition: A special section type in ELF that signifies the end of the section
    header table or an unused entry.
- term: DWARF
  definition: A standardized debugging data format used by compilers and debuggers
    to represent program information like variables, types, and source code locations.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/ayGvfOEhD7EuPA1X@mx3210.local
bugzilla_url: null
date: '2026-12-15'
is_stub: false
stub_reason: ''
---

This patch addresses several issues in the BFD library's handling of HP-UX 64-bit ELF objects. It corrects the `sh_info` value for `.dynsym` sections on HP-PA, which the HP-UX linker incorrectly sets to 0. It also ensures that zero-sized debug sections are not deferred when debug section compression is enabled, preventing failures in relocatable linking. Additionally, it skips file size validation for `SHT_NULL` sections and filters local symbols from dynamic objects.
