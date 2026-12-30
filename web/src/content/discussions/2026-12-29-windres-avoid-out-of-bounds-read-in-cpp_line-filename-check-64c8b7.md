---
project: binutils
subsystem: windres
patch_id: null
tags:
- windres
- security
- heap-buffer-overflow
- cpp
discussion_id: 6b33f8b2.2c9ae57e.1d8d58.5540@mx.google.com
source_type: public_inbox
title: '[PATCH v3 01/20] windres: avoid out-of-bounds read in cpp_line filename check'
headline: 'windres: avoid out-of-bounds read in cpp_line filename check'
tldr: Fixes a heap-buffer-overflow in windres when processing cpp line markers with
  filenames shorter than two characters.
proposer: Ilias Aberkane <iliasaberkane2908@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 3
sentiment_score: null
technical_tradeoffs:
- No functional change for valid inputs.
- Prevents a crash on malformed inputs.
exchanges:
- author: Ilias Aberkane <iliasaberkane2908@gmail.com>
  role: proposer
  position: Proposes to skip the '.h' suffix comparison when the filename length is
    less than 2, preventing an out-of-bounds read.
  quote: 'Filenames shorter than two bytes cannot end in ".h", so take the

    non-".h" path (suppress_cpp_data = 0) without touching the buffer.'
primer_expert: The `cpp_line` function in `windres` parses C preprocessor directives.
  It checks if a filename ends with `.h` to decide whether to suppress C++ data. A
  bug exists where filenames shorter than 2 characters lead to an out-of-bounds read
  when calculating the substring for comparison. This patch adds a length check before
  the substring comparison to prevent this crash.
primer_glossary: []
series_id: 'binutils:windres: avoid out-of-bounds read in cpp_line filename check'
series_role: reply
series_parts:
- title: 'windres: avoid out-of-bounds read in cpp_line filename check'
  url: https://inbox.sourceware.org/binutils/CA+DP1eoj=J+fYnzDBBhevh_u+BNMN7S6vXZ5wTinkkJHomHvDQ@mail.gmail.com
  n: 1
  total: 20
- title: 'windres: avoid out-of-bounds read in cpp_line filename check'
  url: https://inbox.sourceware.org/binutils/CA+DP1eo8TNwfSNVdhjdx2-7Kt10s7kvnonAhN2OjjekccWyn1A@mail.gmail.com
  n: 1
  total: 20
url: https://inbox.sourceware.org/binutils/6b33f8b2.2c9ae57e.1d8d58.5540@mx.google.com
bugzilla_url: null
date: '2026-12-29'
is_stub: false
stub_reason: ''
---

This patch addresses a heap-buffer-overflow vulnerability in the windres tool. The vulnerability occurs in the cpp_line function when it processes C preprocessor line markers with filenames shorter than two characters. The comparison logic for checking the '.h' suffix would read out of bounds. The fix ensures that filenames shorter than two characters are handled correctly, preventing the out-of-bounds read and associated crash.
