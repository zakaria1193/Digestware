---
project: binutils
subsystem: ld
patch_id: null
tags:
- ld
- linker
- CTF
- buffer overflow
- debugging
discussion_id: 6b33f973.15c6bccc.32c806.965e@mx.google.com
source_type: public_inbox
title: '[PATCH v3 11/20] ld: fix buffer overflow with multiple .ctf input sections'
headline: 'ld: fix buffer overflow with multiple .ctf input sections'
tldr: Prevents ld buffer overflows by correctly handling multiple .ctf sections in
  input objects.
proposer: Ilias Aberkane <iliasaberkane2908@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 6
sentiment_score: null
technical_tradeoffs:
- Fixes a critical bug that could lead to buffer overflows and crashes when linking
  objects with multiple .ctf sections.
exchanges:
- author: Ilias Aberkane
  role: proposer
  position: Modifies `ldlang_open_ctf` to iterate over all sections named '.ctf' in
    input objects, preventing buffer overflows.
  quote: An object containing several .ctf sections had the excess ones copied by
    the link-order machinery into the merged output .ctf section, overflowing its
    (smaller) merged contents.
primer_expert: The `ldlang_open_ctf` function in `ld/ldlang.c` is responsible for
  processing `.ctf` sections during linking. This patch addresses a bug where only
  the first `.ctf` section encountered in an input object was properly adjusted (its
  size set to 0 and flags modified). Subsequent `.ctf` sections in the same object
  were then copied into the merged output `.ctf` section, potentially overflowing
  its buffer. The fix modifies the function to iterate through all sections of an
  input object and apply the necessary adjustments to every section named `.ctf`,
  thus preventing the overflow.
primer_glossary:
- term: .ctf
  definition: Call Target Format. A debugging information format used by some compilers
    and linkers.
- term: GNU linker (ld)
  definition: The standard linker used in the GNU toolchain, responsible for combining
    object files and libraries into an executable or shared library.
- term: buffer overflow
  definition: A condition where a program attempts to write data beyond the allocated
    buffer boundaries, which can lead to corruption, crashes, or security vulnerabilities.
- term: SEC_NEVER_LOAD
  definition: A section flag indicating that the section should not be loaded into
    memory during program execution.
- term: SEC_HAS_CONTENTS
  definition: A section flag indicating that the section contains data.
- term: SEC_LINKER_CREATED
  definition: A section flag indicating that the section was created by the linker
    itself.
- term: SEC_EXCLUDE
  definition: A section flag indicating that the section should be excluded from the
    final output.
series_id: 'binutils:ld: fix buffer overflow with multiple .ctf input sections'
series_role: reply
series_parts:
- title: 'ld: fix buffer overflow with multiple .ctf input sections'
  url: https://inbox.sourceware.org/binutils/CA+DP1eqYwbAb+EjEqTYq7HsQbWj63fN1f07VZH5sAFduxsa1kg@mail.gmail.com
  n: 11
  total: 20
url: https://inbox.sourceware.org/binutils/6b33f973.15c6bccc.32c806.965e@mx.google.com
bugzilla_url: null
date: '2026-12-29'
is_stub: false
stub_reason: ''
---

This patch resolves a buffer overflow vulnerability in the GNU linker (`ld`) related to the handling of Call Target Format (.ctf) sections. Previously, `ldlang_open_ctf` only processed the first .ctf section in each input object. If an object contained multiple .ctf sections, the excess ones were copied into the merged output .ctf section, overwriting its allocated buffer. The fix iterates over all sections named '.ctf' in input objects, ensuring proper handling and preventing overflows. A new test case is included.
