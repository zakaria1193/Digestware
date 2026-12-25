---
project: binutils
subsystem: binutils/bfd
patch_id: null
tags:
- release
- binutils
commit_hash: 1f888be5ccfe41d3ec7139b34337ec771b6326d2
source_type: public_inbox
author: GDB Administrator <gdbadmin@sourceware.org>
headline: 'Binutils: Update BFD version date for release branch.'
tldr: Binutils BFD version date updated for the 2.47 release branch.
impact_score: 1
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This commit increments the `BFD_VERSION_DATE` macro in `bfd/version.h`
  from `20261224` to `20261225`. This is part of the release process for the `binutils-gdb/binutils-2_47-branch`,
  ensuring the version information accurately reflects the release date.
primer_glossary:
- term: BFD
  definition: The Binary File Descriptor library, a low-level interface used by binutils
    to parse and manipulate object file formats.
- term: version date
  definition: A macro representing the date a specific version of the library was
    released or built, typically used for tracking and identification.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://inbox.sourceware.org/binutils-cvs/20261225000046.D38AB451559C@sourceware.org
date: '2026-12-25'
is_stub: true
stub_reason: low_score
---

The build system automatically updates the BFD version date in `version.h` to December 25, 2026. This is a routine update for the `binutils-gdb/binutils-2_47-branch` release.
