---
project: binutils
subsystem: binutils/bfd
patch_id: null
tags:
- binutils
- maintenance
- release
commit_hash: f77d0ef155a0323777120764f41383ec0443646a
source_type: public_inbox
author: GDB Administrator <gdbadmin@sourceware.org>
headline: 'Binutils: Update version date for the 2.47 branch'
tldr: Updates the build date in the BFD version header for the 2.47 branch.
impact_score: 1
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This commit updates the `BFD_VERSION_DATE` macro in `bfd/version.h`
  for the `binutils-gdb/binutils-2_47-branch`. This macro is used to embed a date
  into the BFD library's version information, which is primarily for release tracking
  and not typically part of runtime version strings or sonames in release builds.
primer_glossary:
- term: BFD
  definition: The Binary File Descriptor library. It's a part of GNU Binutils that
    provides a common interface for reading and writing various executable file formats
    (like ELF, a.out, COFF).
- term: version.h
  definition: A header file that stores version-related information for a library
    or tool. This often includes version numbers, dates, and package names.
- term: soname
  definition: Shared object name. A string embedded in a shared library that identifies
    the library and its compatibility version. It's used by the dynamic linker to
    find the correct library at runtime.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://inbox.sourceware.org/binutils-cvs/20261226000047.6F7E7440910C@sourceware.org
date: '2026-12-26'
is_stub: true
stub_reason: low_score
---

The build date in `bfd/version.h` for the binutils 2.47 branch has been updated. This is a routine maintenance change to reflect the current release or development date.
