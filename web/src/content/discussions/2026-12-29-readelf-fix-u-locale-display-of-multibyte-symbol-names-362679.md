---
project: binutils
subsystem: readelf
patch_id: null
tags:
- readelf
- i18n
- utf-8
- symbol names
discussion_id: d3ffe753-87bc-49db-bac1-27d1b18a1be5@aol.com
source_type: public_inbox
title: 'Re: [PATCH] readelf: fix -U locale display of multibyte symbol names'
headline: 'readelf: fix -U locale display of multibyte symbol names'
tldr: Discussion on the correctness of UTF-8 character length determination in readelf's
  multibyte symbol name display.
proposer: Jan Beulich <jbeulich@aol.com>
consensus: Proposed
outcome: proposed
impact_score: 4
sentiment_score: null
technical_tradeoffs:
- Choosing between a range-based check for UTF-8 character length and a potentially
  more robust bitwise method.
- Ensuring correct display of symbol names across different locales and encodings.
exchanges:
- author: Reini Urban
  role: proposer
  position: Submitted a patch to `readelf.c` to fix the locale display of multibyte
    symbol names using UTF-8 character length calculation.
  quote: "static size_t\nutf8_char_length (const char *s)\n{\n  unsigned char c =\
    \ *s;\n  size_t len, i;\n\n  if (c >= 0xc2 && c <= 0xdf)\n    len = 2;\n  else\
    \ if (c >= 0xe0 && c <= 0xef)\n    len = 3;\n  else if (c >= 0xf0 && c <= 0xf4)\n\
    \    len = 4;\n  else\n    return 1;"
- author: Jan Beulich <jbeulich@aol.com>
  role: reviewer
  position: Questions the correctness of the UTF-8 character length determination
    in the patch, proposing an alternative bitwise method and asking for the origin
    of the specific boundary values used.
  quote: 'Where do the 0xc2 and 0xf4 boundaries come from? Iirc the determination

    can be done by single mask-and-compare operations each. This is what I

    have in an old piece of source code that I had worked on some 25 years

    ago:'
primer_expert: This discussion revolves around the `readelf` utility's handling of
  multibyte symbol names, specifically within the context of locale-aware display
  (`-U` flag). A patch introduces a `utf8_char_length` function, but a reviewer questions
  its specific range checks (0xc2-0xf4) and suggests an alternative, potentially more
  robust, bitwise determination of UTF-8 character lengths, citing older implementations.
primer_glossary:
- term: readelf
  definition: A binutils utility that displays information about ELF (Executable and
    Linkable Format) files.
- term: multibyte symbol names
  definition: Symbol names that contain characters represented by more than one byte,
    typically found in UTF-8 encoded strings.
- term: locale
  definition: The language, country, and other factors that define the user's cultural
    conventions. In computing, it affects character encoding, sorting, and formatting.
- term: UTF-8
  definition: A variable-width character encoding capable of encoding all possible
    character code points in Unicode. It is the dominant character encoding for the
    World Wide Web.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/d3ffe753-87bc-49db-bac1-27d1b18a1be5@aol.com
bugzilla_url: null
date: '2026-12-29'
is_stub: false
stub_reason: ''
---

Jan Beulich questions the implementation of `utf8_char_length` in a patch for `readelf`, specifically the boundary values (0xc2 and 0xf4) used for determining UTF-8 character lengths. He suggests an alternative approach based on mask-and-compare operations, referencing older code that used a bitwise method for character length determination.
