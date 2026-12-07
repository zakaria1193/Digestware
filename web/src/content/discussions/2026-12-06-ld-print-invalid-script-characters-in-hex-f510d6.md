---
project: binutils
subsystem: ld
patch_id: null
tags:
- ld
- linker scripts
- error reporting
- hexadecimal
discussion_id: 3dc6233de318f5d341094fef299fe7005a9453e3.1796580819.git.harshit7kr@gmail.com
source_type: public_inbox
title: '[PATCH v2 2/4] ld: print invalid script characters in hex'
headline: 'ld: print invalid script characters in hex'
tldr: Modify ld to display invalid script characters in hexadecimal format, matching
  gas's behavior.
proposer: Harshit Kumar <harshit7kr@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 3
sentiment_score: null
technical_tradeoffs:
- Harmonizes error reporting format with `gas`.
- Improves clarity of diagnostic messages for non-printable characters.
exchanges: []
primer_expert: This patch updates the `lex_warn_invalid` function in `ld/ldlex.l`
  to display non-printable characters found in linker scripts using hexadecimal notation
  instead of octal. This aligns `ld`'s diagnostic output with that of `gas`, providing
  a more consistent user experience when encountering errors in script files. The
  corresponding test case in `ld/testsuite/ld-scripts/inputlist.exp` is updated to
  reflect this change in output format.
primer_glossary:
- term: ld
  definition: The GNU linker, responsible for combining object files and libraries
    into an executable or shared library.
- term: linker script
  definition: A file that provides instructions to the linker on how to map sections
    from object files into memory regions and how to resolve symbols.
- term: gas
  definition: The GNU assembler, which converts assembly language code into machine
    code.
- term: hexadecimal
  definition: A base-16 numbering system, often used in computing for representing
    memory addresses and byte values.
- term: octal
  definition: A base-8 numbering system.
series_id: 'binutils:ld: print invalid script characters in hex'
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/3dc6233de318f5d341094fef299fe7005a9453e3.1796580819.git.harshit7kr@gmail.com
bugzilla_url: null
date: '2026-12-06'
is_stub: false
stub_reason: ''
---

This patch changes how `ld` reports invalid characters in linker scripts. Instead of displaying them in octal format (e.g., '\001'), it will now use hexadecimal format (e.g., '0x01'), consistent with how `gas` reports such characters. This provides a more uniform and potentially clearer diagnostic message.
