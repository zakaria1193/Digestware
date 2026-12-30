---
project: binutils
subsystem: bfd
patch_id: null
tags:
- bfd
- XCOFF
- objdump
- security
- string table
discussion_id: 6b33f95d.923bab2b.d203d.77bb@mx.google.com
source_type: public_inbox
title: '[PATCH v3 08/20] bfd: reject XCOFF .loader string tables that are not NUL
  terminated'
headline: 'bfd: reject XCOFF .loader string tables that are not NUL terminated'
tldr: Improves XCOFF handling by rejecting non-NUL-terminated .loader string tables
  to prevent reading past section bounds.
proposer: Ilias Aberkane <iliasaberkane2908@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 6
sentiment_score: null
technical_tradeoffs:
- Enhances security by rejecting malformed XCOFF files with non-terminated .loader
  string tables, preventing out-of-bounds reads.
exchanges:
- author: Ilias Aberkane
  role: proposer
  position: Modifies `xcoff_get_ldhdr` to require the .loader string table to be NUL-terminated,
    preventing out-of-bounds reads.
  quote: Loader symbol names are handed out as pointers into the string table and
    used as C strings; the offset check alone does not stop a name that runs to the
    end of the table from being read past the section.
primer_expert: The `xcoff_get_ldhdr` function in `bfd/xcofflink.c` processes the `.loader`
  string table in XCOFF files. Loader symbol names are C-style strings accessed via
  offsets within this table. Previously, if a string extended to the very end of the
  table without a NUL terminator, `objdump` could read past the allocated section
  boundary when attempting to null-terminate or interpret the string. This patch enhances
  the validation by checking if the last byte of the `.loader` string table is a NUL
  character. If not, it rejects the file, preventing potential out-of-bounds reads
  and associated security ri…
primer_glossary:
- term: XCOFF
  definition: Extended Common Object File Format, a variant of COFF used on AIX and
    other IBM systems.
- term: .loader section
  definition: A section in XCOFF files that contains information about loader symbols.
- term: NUL terminated
  definition: A string that ends with a null character (\0).
- term: objdump
  definition: A utility that displays information from object files, including disassembled
    code and symbol tables.
- term: C string
  definition: A sequence of characters terminated by a null character (\0).
series_id: 'binutils:bfd: reject xcoff .loader string tables that are not nul terminated'
series_role: reply
series_parts:
- title: 'bfd: reject XCOFF .loader string tables that are not NUL terminated'
  url: https://inbox.sourceware.org/binutils/CA+DP1erpzfwouq7xPnUjPHR0GaNbh8Rgn7K4uXEOaqeKua+_Lg@mail.gmail.com
  n: 8
  total: 20
url: https://inbox.sourceware.org/binutils/6b33f95d.923bab2b.d203d.77bb@mx.google.com
bugzilla_url: null
date: '2026-12-29'
is_stub: false
stub_reason: ''
---

This patch addresses a security vulnerability in `bfd/xcofflink.c` where XCOFF files with non-NUL-terminated `.loader` string tables could cause `objdump` to read past the end of the section. Loader symbol names are treated as C strings, and the lack of a NUL terminator combined with an offset check could allow reading beyond the table's bounds. The fix requires the last byte of the `.loader` string table to be a NUL byte. A new test case is included.
