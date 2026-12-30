---
project: binutils
subsystem: libctf
patch_id: null
tags:
- libctf
- binutils
- CTF
- security
- validation
discussion_id: 6b33f944.69a3684e.1398d1.70d2@mx.google.com
source_type: public_inbox
title: '[PATCH v3 05/20] libctf: reject corrupt CTF archive member tables'
headline: 'libctf: reject corrupt CTF archive member tables'
tldr: Adds validation to `libctf` to reject malformed CTF archive member tables, preventing
  crashes and heap overflows.
proposer: Ilias Aberkane <iliasaberkane2908@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 6
sentiment_score: null
technical_tradeoffs:
- Improves security and robustness by validating archive structure.
- Adds overhead for CTF archive parsing, though expected to be minor for valid archives.
exchanges:
- author: Ilias Aberkane <iliasaberkane2908@gmail.com>
  role: proposer
  position: Introduces `ctf_arc_members_in_bounds` to validate member table entries,
    offsets, lengths, and names against buffer bounds. Updates `ctf_arc_bufpreamble`
    to bounds-check `ctfa_ctfs` offset and modifies opening functions to use the new
    validation, returning `ECTF_CORRUPT` on failure.
  quote: 'Validate the whole table up front in a shared helper used by both

    the buffer and the mmap path, and bound the ctfa_ctfs offset used by

    ctf_arc_bufpreamble() so callers peeking at the first member before

    opening do not dereference out-of-bounds either.'
primer_expert: The `libctf` library handles Compressed Type Format (CTF) debugging
  information. This patch addresses vulnerabilities in how CTF archives (collections
  of CTF data) are parsed. Previously, `ctf_arc_bufopen` and `ctf_arc_open_internal`
  trusted offsets and lengths within the archive's member table, leading to out-of-bounds
  reads and potential heap overflows when processing malformed archives. The changes
  add robust validation to `ctf-archive.c` to ensure all archive member data (offsets,
  lengths, names) lies within the expected buffer boundaries, returning a specific
  corruption error code.
primer_glossary:
- term: CTF
  definition: Compressed Type Format. A compact debugging data format used primarily
    by DTrace and other systems for runtime type information.
- term: libctf
  definition: A library that provides functionality for reading and writing CTF data.
- term: archive member table
  definition: A data structure within a CTF archive that lists and describes the individual
    members (e.g., separate CTF objects or data blocks) contained within the archive.
- term: heap overflow
  definition: A type of buffer overflow vulnerability where data written beyond the
    allocated buffer on the heap overwrites adjacent memory, potentially leading to
    crashes or arbitrary code execution.
series_id: 'binutils:libctf: reject corrupt ctf archive member tables'
series_role: reply
series_parts:
- title: 'libctf: reject corrupt CTF archive member tables'
  url: https://inbox.sourceware.org/binutils/CA+DP1epG2E=KmZE8Y1r=pX4DgEi=hoDRuE7c9ZZ6rG9QREFUcw@mail.gmail.com
  n: 5
  total: 20
url: https://inbox.sourceware.org/binutils/6b33f944.69a3684e.1398d1.70d2@mx.google.com
bugzilla_url: null
date: '2026-12-29'
is_stub: false
stub_reason: ''
---

This patch enhances `libctf` to validate CTF archive member tables, preventing vulnerabilities. Previously, functions like `ctf_arc_bufopen` and `ctf_arc_open_internal` trusted on-disk table data, including offsets and lengths, without validation. Corrupted or truncated archives could cause subsequent operations like inflating a member or comparing names to read out of bounds, potentially leading to heap overflows. The fix introduces checks to ensure the entire table, including member offsets, lengths, and names, resides within the allocated buffer, returning an `ECTF_CORRUPT` error for invalid archives.
