---
project: binutils
subsystem: bfd
patch_id: null
tags:
- bfd
- objdump
- VMS
- archive
- crash
discussion_id: 6b33f965.22568085.2fe213.a033@mx.google.com
source_type: public_inbox
title: '[PATCH v3 09/20] bfd: don''t use arelt_size of archive members lacking arelt_data'
headline: 'bfd: don''t use arelt_size of archive members lacking arelt_data'
tldr: Fixes objdump crashes by avoiding NULL pointer dereferences for VMS library
  members.
proposer: Ilias Aberkane <iliasaberkane2908@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Fixes a crash vulnerability by correctly handling archive members that lack specific
  relocation data structures.
exchanges:
- author: Ilias Aberkane
  role: proposer
  position: Adds a check for `abfd->arelt_data` before using `arelt_size` in `_bfd_generic_get_section_contents`,
    preventing NULL pointer dereferences for VMS library members.
  quote: VMS library modules are read through a record based iovec, never get an areltdata
    struct, and are bounded by the reader itself, so the check dereferenced NULL.
primer_expert: The `_bfd_generic_get_section_contents` function in `bfd/libbfd.c`
  performs boundary checks before reading section contents. For archive members, it
  checks against `arelt_size`. However, VMS library modules are handled differently;
  they do not have `arelt_data` and are bounded by their own iovec reader. The original
  code would dereference a NULL `abfd->arelt_data` when processing these VMS modules,
  causing a crash. This patch introduces a condition `abfd->arelt_data == NULL` to
  skip the `arelt_size` check for such members, resolving the crash and adding a test
  case for VMS library members.
primer_glossary:
- term: arelt_size
  definition: A macro or function that returns the size of an archive member's relocation
    information.
- term: arelt_data
  definition: Data structure associated with an archive member that holds relocation
    information.
- term: VMS library modules
  definition: Code modules contained within a library file on the VMS (Virtual Memory
    System) operating system. These have a specific format.
- term: iovec
  definition: Input/Output Vector. A structure used in Unix-like systems to describe
    a block of data for I/O operations, allowing multiple buffers to be processed
    in a single system call.
- term: objdump
  definition: A utility that displays information from object files, including disassembled
    code and symbol tables.
series_id: 'binutils:bfd: don''t use arelt_size of archive members lacking arelt_data'
series_role: reply
series_parts:
- title: 'bfd: don''t use arelt_size of archive members lacking arelt_data'
  url: https://inbox.sourceware.org/binutils/CA+DP1erWgYZGOt0Aupn+xKdF81yEyAYXTHz2QznBGyY_g6+3mw@mail.gmail.com
  n: 9
  total: 20
url: https://inbox.sourceware.org/binutils/6b33f965.22568085.2fe213.a033@mx.google.com
bugzilla_url: null
date: '2026-12-29'
is_stub: false
stub_reason: ''
---

This patch prevents crashes in `objdump` when processing VMS library modules. These modules lack `arelt_data` but are read via an iovec interface. The previous code incorrectly used `arelt_size` on these members, leading to a NULL pointer dereference. The fix adds a check for `abfd->arelt_data` before using `arelt_size`, ensuring it's only accessed when valid. A new test case is included.
