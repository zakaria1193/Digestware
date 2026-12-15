---
project: binutils
subsystem: bfd
patch_id: null
tags:
- build
- warning
- bfd
discussion_id: 20261215131111.268488-1-christophe.lyon@arm.com
source_type: public_inbox
title: '[PATCH] Fix build breakage in bfd.c (initialize result)'
headline: Fix build breakage in bfd.c (initialize result)
tldr: Initializes the `result` variable in `_bfd_doprnt` to -1 to fix an uninitialized
  variable warning triggered by recent GCC versions.
proposer: Christophe Lyon <christophe.lyon@arm.com>
consensus: Proposed
outcome: proposed
impact_score: 3
sentiment_score: null
technical_tradeoffs: []
exchanges:
- author: Christophe Lyon <christophe.lyon@arm.com>
  role: proposer
  position: Submits a patch to initialize the `result` variable in `_bfd_doprnt` to
    -1, resolving an uninitialized variable warning from newer GCC versions.
  quote: 'A recent commit made GCC (at least version 11.4) emit an error: bfd/bfd.c:1355:10:
    error: ''result'' may be used uninitialized in this function


    Initialize ''result'' to -1 to avoid this problem.'
primer_expert: In `bfd/bfd.c`, the `_bfd_doprnt` function formats output for BFD.
  A recent change in GCC's static analysis (likely related to its `-Werror=maybe-uninitialized`
  or similar flags) now flags the `result` variable as potentially uninitialized.
  This patch adds ` = -1;` to its declaration, satisfying the compiler and preserving
  the existing logic.
primer_glossary:
- term: bfd.c
  definition: A source file within the Binary File Descriptor (BFD) library, which
    provides a common interface for handling various executable file formats.
- term: _bfd_doprnt
  definition: A function within the BFD library that likely handles the formatting
    of print data, similar to `sprintf` or `printf`.
- term: uninitialized variable
  definition: A variable that has been declared but has not yet been assigned a specific
    value. Using an uninitialized variable can lead to unpredictable program behavior.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/20261215131111.268488-1-christophe.lyon@arm.com
bugzilla_url: null
date: '2026-12-15'
is_stub: false
stub_reason: ''
---

This patch addresses a build breakage in `bfd/bfd.c` caused by recent GCC versions (11.4 and later) that now issue warnings about the uninitialized use of the `result` variable in the `_bfd_doprnt` function. The fix involves initializing `result` to -1, resolving the warning and ensuring correct behavior.
