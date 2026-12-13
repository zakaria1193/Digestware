---
project: binutils
subsystem: binutils
patch_id: null
tags:
- binutils
- bfd
- portability
- formatting
- c
discussion_id: ax0qkaskTu8FnrFq@squeak.grove.modra.org
source_type: public_inbox
title: remove some long and unsigned long casts when printing values
headline: Remove some long and unsigned long casts when printing values
tldr: Replaces %ld and %lu format specifiers with %z and PRI macros for printing size_t
  and other unsigned types, improving correctness and portability.
proposer: Alan Modra <amodra@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 3
sentiment_score: null
technical_tradeoffs:
- Using `%z` and `PRI` macros ensures correctness and portability across architectures
  where `long` may have different sizes than `size_t` or other integer types. This
  avoids potential truncation or misinterpretation of values.
- This change improves code quality and robustness without altering program behavior
  or performance.
exchanges:
- author: Alan Modra
  role: proposer
  position: Proposes replacing `%ld` and `%lu` with `%z` and `PRI` macros for printing
    `size_t` and other unsigned types to improve correctness and portability.
  quote: null
primer_expert: This patch series modifies various `bfd` functions that print numerical
  values, particularly sizes and offsets. It replaces the use of `%ld` and `%lu` format
  specifiers, which are intended for `long` and `unsigned long`, with `%zu` (for `size_t`)
  and `PRI*` macros from `<inttypes.h>`. This is a common C programming practice to
  ensure that format specifiers correctly match the data types, avoiding potential
  issues on different architectures where `long` may have different sizes than `size_t`
  or other unsigned types.
primer_glossary:
- term: bfd
  definition: Binary File Descriptor library. A GNU library that provides a generic
    interface to a wide variety of object file formats.
- term: format specifier
  definition: A sequence in a string literal that specifies the type and format of
    data to be printed by functions like `printf`. Examples include `%d` for integers,
    `%s` for strings, and `%ld` for long integers.
- term: size_t
  definition: An unsigned integer type used to represent the size of objects in memory.
    It is guaranteed to be large enough to hold the size of any object.
- term: PRI macros
  definition: Macros defined in `<inttypes.h>` (e.g., `PRIx64`, `PRId32`) that provide
    portable format specifiers for fixed-width integer types, ensuring correct output
    across different platforms.
- term: casting
  definition: The process of converting a value from one data type to another. In
    this context, explicit casts to `long` or `unsigned long` were used before printing.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/ax0qkaskTu8FnrFq@squeak.grove.modra.org
bugzilla_url: null
date: '2026-12-12'
is_stub: false
stub_reason: ''
---

Alan Modra submits a patch to replace casts to `long` and `unsigned long` with more appropriate format specifiers like `%z` (for `size_t`) and `PRI` macros in various `bfd` functions. This change improves correctness and portability by using format specifiers that match the actual types being printed, especially for pointer differences and sizes.
