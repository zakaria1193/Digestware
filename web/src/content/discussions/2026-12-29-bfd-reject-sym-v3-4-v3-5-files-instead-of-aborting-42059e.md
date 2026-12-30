---
project: binutils
subsystem: bfd
patch_id: null
tags:
- binutils
- bfd
- sym
- stability
- error-handling
discussion_id: 6b33f92e.b3b85e3c.2be05b.60f3@mx.google.com
source_type: public_inbox
title: '[PATCH v3 02/20] bfd: reject SYM v3.4/v3.5 files instead of aborting'
headline: 'bfd: reject SYM v3.4/v3.5 files instead of aborting'
tldr: Prevents binutils tools from crashing when encountering unimplemented SYM file
  formats (v3.4/v3.5).
proposer: Ilias Aberkane <iliasaberkane2908@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 4
sentiment_score: null
technical_tradeoffs:
- Replaces a crash with a graceful error message for unsupported file formats.
- No change in functionality for supported SYM file versions.
exchanges:
- author: Ilias Aberkane <iliasaberkane2908@gmail.com>
  role: proposer
  position: Replaces the abort() call for unimplemented SYM v3.4/v3.5 headers with
    a return value of -1, allowing the caller to report the format as unrecognized.
  quote: 'The version 3.4 and 3.5 SYM header formats are not implemented.

    Report the file as unreadable rather than crashing.'
primer_expert: The BFD library's `bfd_sym_read_version` function accepts magic numbers
  for SYM file versions 3.4 and 3.5. However, `bfd_sym_read_header_v34` unconditionally
  called `abort()`. This patch changes it to return -1, so that BFD consumers correctly
  identify the format as unrecognized rather than crashing.
primer_glossary:
- term: BFD
  definition: Binutils Forger Definition. A low-level library used by GNU binutils
    (like `objdump`, `nm`, `gdb`) to parse object file formats.
- term: SYM file
  definition: A symbol file format, potentially used for debugging information or
    symbol tables.
- term: abort()
  definition: A standard C library function that terminates the program immediately,
    usually indicating a severe error.
series_id: 'binutils:bfd: reject sym v3.4/v3.5 files instead of aborting'
series_role: reply
series_parts:
- title: 'bfd: reject SYM v3.4/v3.5 files instead of aborting'
  url: https://inbox.sourceware.org/binutils/CA+DP1er0bmCAiHLAfu6wt+tTvEd9yWS8TLX_soQbYvyf+bj0CQ@mail.gmail.com
  n: 2
  total: 20
url: https://inbox.sourceware.org/binutils/6b33f92e.b3b85e3c.2be05b.60f3@mx.google.com
bugzilla_url: null
date: '2026-12-29'
is_stub: false
stub_reason: ''
---

This patch modifies the BFD library to gracefully handle unimplemented SYM file versions 3.4 and 3.5, instead of aborting. Previously, encountering these versions would cause tools like objdump, nm, or gdb to crash with an 'internal error'. The change ensures these files are reported as having an unrecognized format, aligning with the handling of other unimplemented file readers.
