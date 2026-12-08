---
project: binutils
subsystem: binutils/bfd
patch_id: null
tags:
- release
- binutils
commit_hash: a797af933a3277d01a376f9525bad5494cdd7523
source_type: public_inbox
author: GDB Administrator <gdbadmin@sourceware.org>
headline: Update BFD version date to December 8, 2026
tldr: Binutils BFD version header date updated for release.
impact_score: 1
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This commit updates the `BFD_VERSION_DATE` macro in `bfd/version.h`.
  This macro is used in release builds to control version strings and sonames, and
  its update is a standard part of the release engineering process for binutils.
primer_glossary:
- term: BFDG
  definition: The Binary File Descriptor library, a part of GNU Binutils, which provides
    a common interface for reading and writing various executable file formats.
- term: soname
  definition: Shared object name. A runtime identifier for a shared library, typically
    embedded in the library file itself and used by the dynamic linker to locate and
    load the correct library version.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://inbox.sourceware.org/binutils-cvs/20261208000012.EF94440A3BB0@sourceware.org
date: '2026-12-08'
is_stub: true
stub_reason: low_score
---

The BFD version header file has been updated to reflect the current date. This is a routine update for the release process, ensuring the versioning information is accurate.
