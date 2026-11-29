---
project: binutils
subsystem: binutils/bfd
patch_id: null
tags:
- release
- versioning
commit_hash: b1e0ee89081e5f219e5199c1644759c078447c83
source_type: public_inbox
author: GDB Administrator <gdbadmin@sourceware.org>
headline: Update BFD version date to November 29, 2026.
tldr: Updates the version date for the Binutils BFD library.
impact_score: 1
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This commit updates the `BFD_VERSION_DATE` macro in `bfd/version.h`.
  This macro is used to embed a date into version strings or sonames, distinguishing
  different releases of the Binary File Descriptor library. The update from `20261128`
  to `20261129` signifies a new build or release snapshot.
primer_glossary:
- term: BFD
  definition: The Binary File Descriptor library, a part of GNU Binutils. It provides
    a low-level interface to a variety of object file formats (like ELF, COFF, a.out)
    and is used by other tools in the Binutils suite.
- term: BFD_VERSION_DATE
  definition: A preprocessor macro defined in `bfd/version.h` that holds a date, typically
    in YYYYMMDD format. It's used to version the BFD library itself.
- term: soname
  definition: Shared object name. A name embedded in a shared library that indicates
    its compatibility. Libraries with different sonames are not considered compatible,
    even if they are binary compatible.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://inbox.sourceware.org/binutils-cvs/20261129000028.B8EAD485A898@sourceware.org
date: '2026-11-29'
is_stub: true
stub_reason: low_score
---

This commit updates the BFD_VERSION_DATE macro in `bfd/version.h` from `20261128` to `20261129`. This is a routine update to reflect the current date for release versioning purposes.
