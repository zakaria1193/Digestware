---
project: binutils
subsystem: ld
patch_id: null
tags:
- ld
- pdb
- security
- buffer overflow
- parsing
discussion_id: k5d1aTIiKLmIaMbJvJxEmpYRcX8VM1w1K6xVzHGw_0KXoVvhbE3qwfxy-kM3rfDHo7sZG1zX0ULlSclr1mtv68_r_JIq59hgyeoy4tWhxOI=@pm.me
source_type: public_inbox
title: '[PATCH v3] ld: bounds-check second extended leaf in PDB LF_VBCLASS parsing'
headline: 'ld: bounds-check second extended leaf in PDB LF_VBCLASS parsing'
tldr: Fixes a buffer overflow vulnerability in the PDB parser when handling LF_VBCLASS
  and LF_IVBCLASS types.
proposer: Anthony Hurtado <amhurtado@pm.me>
consensus: Proposed
outcome: proposed
impact_score: 7
sentiment_score: null
technical_tradeoffs: []
exchanges: []
primer_expert: This patch modifies `ld/pdb.c` to fix a bounds checking issue in the
  PDB (Program Database) parser, specifically within the `handle_type` function when
  parsing `LF_VBCLASS` and `LF_IVBCLASS` type records. The vulnerability arises from
  an insufficient check before reading a second extended value leaf and a subsequent
  `uint16_t`, potentially causing a read out-of-bounds if the first leaf consumes
  most of the allocated buffer space. The fix unifies the bounds checks to cover both
  reads.
primer_glossary:
- term: PDB
  definition: Program Database, a file format used by Microsoft Visual C++ for storing
    type information and debugging data about executables.
- term: LF_VBCLASS / LF_IVBCLASS
  definition: Specific CodeView leaf types within PDB files that represent variable-length
    class definitions and interface virtual base classes, respectively.
- term: Bounds check
  definition: A programming check to ensure that data access (reads or writes) stays
    within the allocated memory boundaries of an array or buffer, preventing buffer
    overflows or underflows.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/k5d1aTIiKLmIaMbJvJxEmpYRcX8VM1w1K6xVzHGw_0KXoVvhbE3qwfxy-kM3rfDHo7sZG1zX0ULlSclr1mtv68_r_JIq59hgyeoy4tWhxOI=@pm.me
bugzilla_url: null
date: '2027-01-01'
is_stub: false
stub_reason: ''
---

This patch addresses a potential buffer overflow in the `ld` parser for CodeView PDB files. Specifically, when processing `LF_VBCLASS` or `LF_IVBCLASS` type records, the code reads a second extended-value leaf without adequately checking if enough space remains in the buffer. This could lead to reading past the record boundary if the initial extended value consumes most of the available space. The fix consolidates bounds checks to ensure sufficient space for the second leaf and the subsequent `uint16_t` read.
