---
project: binutils
subsystem: binutils/bfd
patch_id: null
tags:
- maintenance
- release
- GDB
commit_hash: c60d488ff8d8081d937f1514f283e5add3feaefe
source_type: public_inbox
author: GDB Administrator <gdbadmin@sourceware.org>
headline: Update GDB version date
tldr: Updates the GDB version date in version.in to December 15, 2026.
impact_score: 1
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This commit updates the `BFD_VERSION_DATE` macro in `bfd/version.h`
  for the `gdb-18-branch`. This is a standard maintenance activity for release branches,
  ensuring the versioning information accurately reflects the current state of the
  code. The date is likely used in generated version strings or internal tracking.
primer_glossary:
- term: version.in
  definition: A template file used in build systems (like Autoconf) to generate version
    information files.
- term: BFD
  definition: The Binary File Descriptor library is a low-level library used by binutils
    and GDB to abstract the details of various object file formats.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://inbox.sourceware.org/binutils-cvs/20261215000031.737454BCC3A0@sourceware.org
date: '2026-12-15'
is_stub: true
stub_reason: low_score
---

This commit updates the version date for the GDB debugger within the `version.in` file. The `BFD_VERSION_DATE` macro is changed from 20261214 to 20261215, reflecting the current date for this branch.
