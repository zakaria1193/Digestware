---
project: binutils
subsystem: bfd
patch_id: null
tags:
- binutils
- bfd
- security
- XCOFF
- vulnerability
discussion_id: X4nKh-nYSaKQVJkdw-InBFMjppofejpct53irJ4EBEbMfdq7inXpJ2AWQmA6exFDCMkX-JprkbxDuyXMz2zy7GKrMCjxgzyX7zfqJT-pDhU=@protonmail.com
source_type: public_inbox
title: '[PATCH] bfd,binutils: Fix XCOFF symbol index and loader section bounds checks'
headline: 'bfd,binutils: Fix XCOFF symbol index and loader section bounds checks'
tldr: A patch series for binutils fixes several bounds checking issues in XCOFF symbol
  handling and loader sections.
proposer: Anthony Hurtado <amhurtado@protonmail.com>
consensus: Proposed
outcome: proposed
impact_score: 6
sentiment_score: null
technical_tradeoffs:
- Fixes critical security vulnerabilities by introducing necessary bounds checks,
  improving the robustness of XCOFF file parsing at the minor cost of slightly increased
  code complexity.
exchanges: []
primer_expert: 'This patch series addresses several memory safety vulnerabilities
  in binutils'' handling of the XCOFF object file format. The issues primarily involve
  incorrect or missing bounds checks when accessing arrays or memory regions based
  on indices or offsets parsed from XCOFF headers. Specific problems include: off-by-one
  errors in symbol index checks (`xcoff_mark`), validation occurring after array access
  (`bfd_xcoff_size_stubs`), missing checks for symbol indices (`xcoff_link_input_bfd`),
  auxiliary entry loops exceeding symbol counts (`xcoff32_read_symbols`), and loader
  section offsets being used…'
primer_glossary:
- term: XCOFF
  definition: Extended Common Object File Format. An object file format used on some
    platforms, including AIX and older Unix systems.
- term: BFd
  definition: Binary File Descriptor library. A part of binutils that provides a common
    interface to various object file formats.
- term: symbol index
  definition: A numerical identifier referencing a symbol (e.g., a variable or function
    name) within an object file's symbol table.
- term: loader section
  definition: A section within an object file that contains information relevant to
    the dynamic loader, such as import/export tables or relocation information.
- term: heap buffer overflow
  definition: A vulnerability where a program writes data beyond the allocated buffer
    on the heap, potentially corrupting adjacent memory and leading to crashes or
    arbitrary code execution.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/X4nKh-nYSaKQVJkdw-InBFMjppofejpct53irJ4EBEbMfdq7inXpJ2AWQmA6exFDCMkX-JprkbxDuyXMz2zy7GKrMCjxgzyX7zfqJT-pDhU=@protonmail.com
bugzilla_url: null
date: '2026-12-29'
is_stub: false
stub_reason: ''
---

Anthony Hurtado submitted a patch series to binutils to fix multiple issues with bounds checking in XCOFF symbol indexing and loader sections. The fixes address off-by-one errors in symbol index checks, reposition validation to occur before array access, ensure auxiliary entry loops don't go out of bounds, and validate loader section offsets against buffer sizes. These issues could lead to heap buffer overflows.
