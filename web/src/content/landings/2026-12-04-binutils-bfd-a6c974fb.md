---
project: binutils
subsystem: binutils/bfd
patch_id: null
tags:
- binutils
- release management
- versioning
commit_hash: a6c974fb4774155acb68aca63728404e282ed4a8
source_type: public_inbox
author: GDB Administrator <gdbadmin@sourceware.org>
headline: 'binutils: Update version date in version.h'
tldr: Updated the release version date in binutils' version.h for the 2.47 branch.
impact_score: 1
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This commit updates the `BFD_VERSION_DATE` macro in `bfd/version.h`
  for the `binutils-2_47-branch`. The date is automatically updated during the release
  process or for daily snapshots. The change increments the day from 03 to 04, aligning
  the version file with the commit date. This macro is typically used to construct
  version strings and sonames, though it is omitted in final releases.
primer_glossary:
- term: BFD
  definition: Binary File Descriptor library. It's a low-level library within GNU
    Binutils that provides a common interface for reading and writing various binary
    file formats (like ELF, COFF, a.out).
- term: version.h
  definition: A header file that typically defines macros related to the version of
    the software, such as version numbers, dates, and package names.
- term: Macro
  definition: A piece of code defined by a name, typically used in C/C++ preprocessor
    directives (#define). Macros allow for code substitution, conditional compilation,
    and defining constants.
- term: Soname
  definition: Shared object name. It's a name embedded in a shared library, used by
    the dynamic linker to find the correct library version at runtime.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://inbox.sourceware.org/binutils-cvs/20261204000042.A87064B99F79@sourceware.org
date: '2026-12-04'
is_stub: true
stub_reason: low_score
---

The version date in `bfd/version.h` has been updated from `20261203` to `20261204` for the `binutils-gdb/binutils-2_47-branch`. This is a routine update reflecting the current development date for the release branch, ensuring accurate version information is maintained.
