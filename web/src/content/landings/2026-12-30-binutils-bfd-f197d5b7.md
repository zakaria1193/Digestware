---
project: binutils
subsystem: binutils/bfd
patch_id: null
tags:
- maintenance
- versioning
commit_hash: f197d5b7c060fe3e44e8172c5da7ae9fbecc1a05
source_type: public_inbox
author: GDB Administrator <gdbadmin@sourceware.org>
headline: Update mainline binutils release date in version.in
tldr: The mainline binutils release date in version.in is updated to December 30,
  2026.
impact_score: 1
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `BFD_VERSION_DATE` macro in `bfd/version.h` is advanced to `20261230`
  from `20261229`. This change is part of the routine version management for the mainline
  binutils release. It ensures that the release date embedded in version strings is
  current and does not affect binary compatibility or functionality.
primer_glossary:
- term: version.in
  definition: A template file used in the binutils-gdb build system to generate version
    information for the release.
- term: BFD_VERSION_DATE
  definition: A preprocessor macro defined in `bfd/version.h` that holds the release
    date of the BFD library.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://inbox.sourceware.org/binutils-cvs/20261230000014.304EB409F940@sourceware.org
date: '2026-12-30'
is_stub: true
stub_reason: low_score
---

This commit updates the `BFD_VERSION_DATE` macro in `bfd/version.h` (used by `version.in`) to December 30, 2026. This is a standard update for version tracking in the main binutils release branch.
