---
project: binutils
subsystem: readelf
patch_id: null
tags:
- security
- readelf
- dwarf
- debug
- buffer overflow
discussion_id: 6b33f99f.28353a41.266000.d66c@mx.google.com
source_type: public_inbox
title: '[PATCH v3 17/20] readelf: don''t dereference an out-of-section .debug_loc
  view offset'
headline: 'readelf: don''t dereference an out-of-section .debug_loc view offset'
tldr: Fixes readelf's .debug_loc handling to prevent out-of-bounds reads by ensuring
  view offsets are within the section.
proposer: Ilias Aberkane <iliasaberkane2908@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 7
sentiment_score: null
technical_tradeoffs:
- Adding a bounds check for `voffset` to ensure it falls within the `.debug_loc` section.
- Introducing a new test case to specifically verify the fix for out-of-bounds offsets.
exchanges:
- author: Ilias Aberkane <iliasaberkane2908@gmail.com>
  role: proposer
  position: Submits a patch to `readelf` to fix a bug where out-of-section offsets
    in `.debug_loc` could lead to out-of-bounds reads.
  quote: 'display_debug_loc computes vnext = section_begin + voffset from the

    loc_views attribute without checking that voffset lies inside the

    .debug_loc section.  A huge voffset wraps the pointer below the buffer

    start so the ''vnext < next'' test passes and display_view_pair_list

    reads the view pairs out of bounds.'
primer_expert: This patch corrects a vulnerability in `readelf`'s DWARF `.debug_loc`
  section parsing. The `display_debug_loc` function previously calculated `vnext`
  based on `voffset` without verifying that `voffset` fell within the bounds of the
  `.debug_loc` section. This could lead to pointer wrap-around and subsequent out-of-bounds
  reads when processing view pairs or reporting holes. The fix introduces a `voffset
  < bytes` check to ensure offsets are section-relative before further processing.
primer_glossary:
- term: .debug_loc section
  definition: A section in DWARF debugging information that stores location lists,
    which describe where variables or expressions are valid.
- term: readelf
  definition: A binutils utility that displays information about ELF (Executable and
    Linkable Format) files.
- term: DWARF
  definition: A debugging data format used by many compilers and debuggers.
- term: voffset
  definition: Likely refers to a 'view offset' within the .debug_loc section, specifying
    a location within that section.
- term: out-of-bounds read
  definition: A memory access error where a program reads data beyond the boundaries
    of an allocated buffer, potentially leading to crashes or incorrect behavior.
series_id: 'binutils:readelf: don''t dereference an out-of-section .debug_loc view
  offset'
series_role: reply
series_parts:
- title: 'readelf: don''t dereference an out-of-section .debug_loc view offset'
  url: https://inbox.sourceware.org/binutils/CA+DP1eokv+Jgttq=3e88ZRjm9DMXeeqrMo9=e-PNY4G8CGHisg@mail.gmail.com
  n: 17
  total: 20
url: https://inbox.sourceware.org/binutils/6b33f99f.28353a41.266000.d66c@mx.google.com
bugzilla_url: null
date: '2026-12-29'
is_stub: false
stub_reason: ''
---

This patch addresses a bug in `readelf`'s `display_debug_loc` function where it could dereference out-of-section offsets within the `.debug_loc` section. A large `voffset` could wrap around, causing the `vnext < next` check to pass incorrectly, leading to out-of-bounds reads. The fix adds a check (`voffset < bytes`) to ensure that the offset points within the section before decoding view pairs or issuing warnings about holes.
