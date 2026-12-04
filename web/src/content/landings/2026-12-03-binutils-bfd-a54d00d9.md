---
project: binutils
subsystem: binutils/bfd
patch_id: null
tags:
- release management
- maintenance
commit_hash: a54d00d9cc0209f922bc6a5ffdf6414300699dc7
source_type: public_inbox
author: GDB Administrator <gdbadmin@sourceware.org>
headline: Update BFD version date to December 3, 2026 for GDB 18 branch
tldr: The BFD library's version date is updated for the GDB 18 branch.
impact_score: 1
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This commit updates the `BFD_VERSION_DATE` macro in `bfd/version.h`
  for the `gdb-18-branch`. This is a routine maintenance task to ensure the version
  information embedded in the build accurately reflects the release date.
primer_glossary: []
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://inbox.sourceware.org/binutils-cvs/20261203000027.B37724B94574@sourceware.org
date: '2026-12-03'
is_stub: true
stub_reason: low_score
---

This commit updates the BFD_VERSION_DATE macro in bfd/version.h to 20261203 for the gdb-18-branch. This change aligns the version date with the current release cycle.
