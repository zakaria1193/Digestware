---
project: binutils
subsystem: ld
patch_id: null
tags:
- ld
- PE
- exports
- use-after-free
- security
discussion_id: ccb15049-f8c0-482a-bd8f-e9950eebee8b@aol.com
source_type: public_inbox
title: 'Re: [PATCH] ld: Compare duplicate PE exports with the last retained export'
headline: 'ld: Compare duplicate PE exports with the last retained export'
tldr: Fixes duplicate PE export handling in `ld` by comparing against the most recently
  retained export, not a potentially freed prior entry.
proposer: Jan Beulich <jbeulich@aol.com>
consensus: Proposed
outcome: proposed
impact_score: 7
sentiment_score: null
technical_tradeoffs: []
exchanges:
- author: Jan Beulich <jbeulich@aol.com>
  role: reviewer
  position: Approved the patch, indicating it's okay.
  quote: Okay.
primer_expert: This change to `ld/pe-dll.c` (`process_def_file_and_drectve`) resolves
  a potential use-after-free vulnerability when processing duplicate exports in PE
  files. The original logic would compare subsequent duplicate entries against a predecessor
  entry. If that predecessor was also a duplicate and had already been freed, the
  comparison would be against invalid memory. The corrected logic ensures that each
  duplicate is compared against the last *retained* (i.e., not yet freed) export entry,
  guaranteeing the validity of the comparison target.
primer_glossary:
- term: PE
  definition: Portable Executable, the file format used for executables, object code,
    and DLLs on 32-bit and 64-bit versions of Windows.
- term: Export
  definition: A symbol (function or variable) made available by a DLL or executable
    for other modules to use.
- term: Use-after-free
  definition: A type of software vulnerability that occurs when a program attempts
    to access memory after it has been freed (deallocated).
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/ccb15049-f8c0-482a-bd8f-e9950eebee8b@aol.com
bugzilla_url: null
date: '2026-12-31'
is_stub: false
stub_reason: ''
---

This patch addresses an issue in `ld` related to merging duplicate exports in Portable Executable (PE) files. The previous logic could compare a new duplicate export against an entry that had already been freed if it was itself a duplicate. The fix ensures that each duplicate export is compared against the 'last retained entry', which is guaranteed to still be valid. This prevents potential use-after-free scenarios and ensures correct handling of duplicate PE exports.
