---
project: binutils
subsystem: binutils/bfd
patch_id: null
tags:
- maintenance
- release
- binutils
commit_hash: fb039dc439edb827342d55cb1810185ff58f65ed
source_type: public_inbox
author: GDB Administrator <gdbadmin@sourceware.org>
headline: Update binutils-gdb version date
tldr: Updates the binutils-gdb version date to December 15, 2026.
impact_score: 1
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This commit updates the `BFD_VERSION_DATE` macro in `bfd/version.h`
  for the main `binutils-gdb` repository. This is a standard practice to advance the
  date associated with the library's version, often performed during release cycles
  or for ongoing development branches to maintain up-to-date versioning information.
primer_glossary:
- term: BFD
  definition: The Binary File Descriptor library is a low-level library used by binutils
    and GDB to abstract the details of various object file formats.
- term: version.h
  definition: A header file that typically defines version-related macros for a library
    or project.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://inbox.sourceware.org/binutils-cvs/20261215000014.B33FA4BA2E0F@sourceware.org
date: '2026-12-15'
is_stub: true
stub_reason: low_score
---

This commit increments the `BFD_VERSION_DATE` macro in `bfd/version.h` from 20261214 to 20261215. This is a routine update to reflect the current date, likely as part of a release preparation or branch maintenance for the main binutils-gdb repository.
