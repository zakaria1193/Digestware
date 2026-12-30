---
project: binutils
subsystem: binutils/bfd
patch_id: null
tags:
- maintenance
- versioning
commit_hash: fac3793d8e459c45bbcaa9381d35ee4ba6e06525
source_type: public_inbox
author: GDB Administrator <gdbadmin@sourceware.org>
headline: Update binutils release date in version.h
tldr: The BFD version date in version.h is updated to December 30, 2026.
impact_score: 1
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `BFD_VERSION_DATE` macro in `bfd/version.h` is incremented from
  `20261229` to `20261230`. This change affects the release versioning string of the
  BFD library, a component of GNU Binutils responsible for object file format manipulation.
  It does not alter any functionality or ABI.
primer_glossary:
- term: BFD
  definition: The Binary File Descriptor library, a component of GNU Binutils that
    provides a common interface for reading and writing various object file formats.
- term: version.h
  definition: A header file in the binutils-gdb project that defines version-related
    macros for the BFD library.
- term: macro
  definition: A piece of code in a source file that is replaced by another piece of
    code before compilation begins, often used for constants or simple code substitutions.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://inbox.sourceware.org/binutils-cvs/20261230000045.5EEAE409B5EE@sourceware.org
date: '2026-12-30'
is_stub: true
stub_reason: low_score
---

This commit updates the BFD_VERSION_DATE macro in `bfd/version.h` to reflect the current release date of December 30, 2026. This is a routine maintenance update for version tracking within the binutils project.
