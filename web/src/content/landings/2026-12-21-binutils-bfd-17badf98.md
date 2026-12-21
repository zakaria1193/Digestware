---
project: binutils
subsystem: binutils/bfd
patch_id: null
tags:
- release
- maintenance
commit_hash: 17badf9856e622d6d3cc8c7467eaf6b1fa4c4a88
source_type: public_inbox
author: GDB Administrator <gdbadmin@sourceware.org>
headline: Update GDB branch version date
tldr: Increments the release date in BFD's version header for the GDB 18 branch.
impact_score: 1
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The BFD_VERSION_DATE macro in bfd/version.h is updated to reflect the
  current release date for the gdb-18 branch. This value is used in version strings
  and sonames.
primer_glossary:
- term: BFD
  definition: The Binary File Descriptor library, a low-level interface for reading
    and writing various binary file formats.
- term: soname
  definition: A 'soname' or 'shared object name' is a field within a shared library
    file that specifies the name of the library as needed by the linker and runtime
    loader.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://inbox.sourceware.org/binutils-cvs/20261221000029.EA0C34BA2E08@sourceware.org
date: '2026-12-21'
is_stub: true
stub_reason: low_score
---

The release date in the BFD version header has been updated to December 21, 2026. This change is for the gdb-18 branch.
