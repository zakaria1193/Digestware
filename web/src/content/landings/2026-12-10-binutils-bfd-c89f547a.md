---
project: binutils
subsystem: binutils/bfd
patch_id: null
tags:
- binutils
- bfd
- release
commit_hash: c89f547abb3345adad4d93b98243889e82ea9a32
source_type: public_inbox
author: GDB Administrator <gdbadmin@sourceware.org>
headline: Update version date for binutils-gdb branches
tldr: The version date in bfd/version.h has been updated to December 10, 2026.
impact_score: 1
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This commit updates the `BFD_VERSION_DATE` macro in `bfd/version.h`.
  This is a standard practice for release branching to reflect the current date in
  versioning information. The change is applied to multiple branches, including `binutils-2_47-branch`,
  `gdb-18-branch`, and the main `binutils-gdb` branch.
primer_glossary:
- term: BFD
  definition: Binary File Descriptor library. A low-level library used by binutils
    and GDB to abstract away the details of different object file formats.
- term: version date
  definition: A timestamp embedded in the build or source code to indicate when a
    particular version of the software was created or released.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://inbox.sourceware.org/binutils-cvs/20261210000013.9662246EAC55@sourceware.org
date: '2026-12-10'
is_stub: true
stub_reason: low_score
---

The version date in the BFD library's version header file has been updated from December 9, 2026, to December 10, 2026. This is a routine update for the binutils-gdb and gdb branches.
