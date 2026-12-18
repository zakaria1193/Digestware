---
project: binutils
subsystem: fyi
patch_id: null
tags:
- binutils
- bfd
- gdb
- compiler warning
- fyi
discussion_id: aySdsy_DFMMe5a28@adacore.com
source_type: public_inbox
title: 'FYI - warning in bfd.c::_bfd_doprnt [gdbadmin@sourceware.org: make-snapshot
  gdb current failed]'
headline: FYI - warning in bfd.c::_bfd_doprnt
tldr: 'FYI: A warning has been introduced in bfd.c::_bfd_doprnt during the build process
  for GDB snapshots.'
proposer: Joel Brobecker <brobecker@adacore.com>
consensus: Proposed
outcome: proposed
impact_score: null
sentiment_score: null
technical_tradeoffs: []
exchanges:
- author: Joel Brobecker <brobecker@adacore.com>
  role: proposer
  position: Notifies the team about a new compiler warning in `bfd.c::_bfd_doprnt`
    observed during GDB snapshot builds.
  quote: 'Just FYI, it looks like there is a warning when building BFD that was

    probably introduced a few days ago. See the forwarded email.


    I noticed this because I have been receiving the attached notification

    from the script we use for building the daily GDB snapshots. I haven''t

    looked into more detail why the warning is triggered.'
primer_expert: This is an 'For Your Information' (FYI) message regarding a compiler
  warning that has surfaced in the `bfd.c` file, specifically within the `_bfd_doprnt`
  function. This warning is impacting the automated build process for GDB snapshots,
  as indicated by the forwarding of a `make-snapshot gdb current failed` notification.
  The exact cause of the warning is not yet determined by the reporter.
primer_glossary:
- term: BFD
  definition: Binary File Descriptor library, a GNU library used by Binutils to abstract
    the details of various object file formats.
- term: bfd.c
  definition: The C source file containing the implementation of the Binary File Descriptor
    library.
- term: _bfd_doprnt
  definition: A function within the BFD library, likely related to printing or formatting
    binary file information, which is currently triggering a compiler warning.
- term: make-snapshot
  definition: A build process or script used to create regular, automated snapshots
    (or builds) of the GDB source code.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/aySdsy_DFMMe5a28@adacore.com
bugzilla_url: null
date: '2026-12-18'
is_stub: false
stub_reason: ''
---

This is a heads-up notification regarding a compiler warning that has appeared in `bfd.c::_bfd_doprnt`. The warning was detected during the process of building daily GDB snapshots. The author notes that they have not yet investigated the specific cause of the warning.
