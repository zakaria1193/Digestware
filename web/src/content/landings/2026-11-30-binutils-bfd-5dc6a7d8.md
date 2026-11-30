---
project: binutils
subsystem: binutils/bfd
patch_id: null
tags:
- binutils
- maintenance
commit_hash: 5dc6a7d81c6268cbb2c900bd2cc54d2b560fa8c2
source_type: public_inbox
author: GDB Administrator <gdbadmin@sourceware.org>
headline: Update BFD version date to November 30, 2026.
tldr: Binutils BFD version date updated.
impact_score: 1
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This commit updates the `BFD_VERSION_DATE` macro in `bfd/version.h`
  to reflect the current date for the `2_47-branch` of binutils-gdb. This macro is
  used in version strings and sonames during release builds to indicate the build
  date.
primer_glossary:
- term: BFD
  definition: Binary File Descriptor library. A low-level library used by GNU Binutils
    and GDB to access and manipulate object files in various formats.
- term: soname
  definition: Shared object name. A naming convention for shared libraries on Unix-like
    systems that helps the dynamic linker find the correct version of a library.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://inbox.sourceware.org/binutils-cvs/20261130000044.F18734BB246E@sourceware.org
date: '2026-11-30'
is_stub: true
stub_reason: low_score
---

The version date defined in `bfd/version.h` has been updated from 20261129 to 20261130. This is a routine maintenance update for the Binutils BFD library.
