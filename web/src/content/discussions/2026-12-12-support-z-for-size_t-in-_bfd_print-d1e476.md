---
project: binutils
subsystem: binutils
patch_id: null
tags:
- binutils
- bfd
- formatting
- size_t
- error messages
discussion_id: ax0pZYNN6kQAAdef@squeak.grove.modra.org
source_type: public_inbox
title: support %z integer length modifier in _bfd_print
headline: Support %z for size_t in _bfd_print
tldr: Add %z format specifier to _bfd_print for correct size_t handling.
proposer: Alan Modra <amodra@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 3
sentiment_score: null
technical_tradeoffs:
- Ensures correct formatting of `size_t` in error messages.
- Fixes potential incorrect output on platforms with different `size_t` and `long`
  sizes.
- Improves code clarity by refactoring length modifier handling.
exchanges: []
primer_expert: This patch enhances the `_bfd_print` formatting utility within BFD.
  It adds support for the `%z` length modifier, allowing `size_t` arguments to be
  correctly formatted in error messages. The motivation stems from issues on platforms
  like Windows 64-bit where `size_t` (64-bit) differs from `long` (32-bit), causing
  incorrect output when `%lu` was used. The patch also refactors the length modifier
  handling code for clarity. This aligns `_bfd_print` with modern C standards and
  improves robustness.
primer_glossary:
- term: BFD
  definition: The Binary File Descriptor library, a core component of GNU Binutils
    responsible for handling various object file formats.
- term: _bfd_print
  definition: A function within the BFD library used for formatted output, similar
    to printf, typically for error messages and debugging.
- term: size_t
  definition: An unsigned integer type that is large enough to contain the size of
    any object in bytes. It is commonly used for array indexing and sizes.
- term: length modifier
  definition: In formatted string functions like printf, a character (e.g., 'l', 'll',
    'z') that specifies the size of the argument to be printed.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/ax0pZYNN6kQAAdef@squeak.grove.modra.org
bugzilla_url: null
date: '2026-12-12'
is_stub: false
stub_reason: ''
---

This patch introduces support for the `%z` length modifier in the `_bfd_print` function, which is used for formatting error messages within the BFD library. Previously, `size_t` arguments were often incorrectly cast to `long`, leading to issues on platforms where `size_t` is larger than `long` (e.g., Windows 64-bit). This change ensures accurate formatting of `size_t` values, improving the correctness of error reporting.
