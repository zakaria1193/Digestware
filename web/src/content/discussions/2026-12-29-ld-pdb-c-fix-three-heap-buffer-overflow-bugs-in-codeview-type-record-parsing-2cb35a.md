---
project: binutils
subsystem: ld/pdb.c
patch_id: null
tags:
- security
- ld
- pdb
- debug
discussion_id: DKhalgkm45jYsMwcte-7PTSZfjHpp2RbGPZSEqDk4iz3ERNz0qhjinBJ1N4Ix2ovDauQX06Jua8qmCyvBjs5Jn4qJaW1io8mRpw96HRlAqo=@protonmail.com
source_type: public_inbox
title: '[PATCH] ld/pdb.c: Fix three heap-buffer-overflow bugs in CodeView type record
  parsing'
headline: 'ld/pdb.c: Fix three heap-buffer-overflow bugs in CodeView type record parsing'
tldr: Fixes three heap buffer overflow vulnerabilities in binutils' CodeView type
  record parsing when generating PDB files.
proposer: Anthony Hurtado <amhurtado@protonmail.com>
consensus: Proposed
outcome: proposed
impact_score: 6
sentiment_score: null
technical_tradeoffs:
- Adds new test cases to ensure the fixes are effective and prevent regressions.
exchanges:
- author: Anthony Hurtado <amhurtado@protonmail.com>
  role: proposer
  position: Proposes fixes for three heap buffer overflow vulnerabilities in binutils'
    PDB file generation when parsing CodeView type records.
  quote: 'Three distinct bounds-check errors in handle_type() allowed crafted

    .debug$T sections to trigger heap OOB reads when generating PDB files.'
primer_expert: This patch corrects heap buffer overflows in ld/pdb.c's PDB generation.
  Specifically, it addresses incorrect size checks for LF_MFUNCTION records and insufficient
  bounds checking for LF_POINTER and LF_VBCLASS/LF_IVBCLASS type records within the
  CodeView debugging information. These vulnerabilities could be exploited by crafted
  input files.
primer_glossary: []
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/DKhalgkm45jYsMwcte-7PTSZfjHpp2RbGPZSEqDk4iz3ERNz0qhjinBJ1N4Ix2ovDauQX06Jua8qmCyvBjs5Jn4qJaW1io8mRpw96HRlAqo=@protonmail.com
bugzilla_url: null
date: '2026-12-29'
is_stub: false
stub_reason: ''
---

This patch addresses three distinct heap buffer overflow vulnerabilities found in the `handle_type()` function within `ld/pdb.c`. These bugs could be triggered by crafted .debug$T sections, leading to out-of-bounds reads when generating PDB files. The fixes involve correcting size checks and ensuring sufficient remaining bytes for parsing specific type record structures.
