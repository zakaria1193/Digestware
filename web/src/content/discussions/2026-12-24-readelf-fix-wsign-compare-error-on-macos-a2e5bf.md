---
project: binutils
subsystem: readelf
patch_id: null
tags:
- binutils
- readelf
- build
- macOS
- compiler warning
discussion_id: 20261224140137.2588157-1-zeyi2@nekoarch.cc
source_type: public_inbox
title: '[PATCH] readelf: Fix -Wsign-compare error on macOS'
headline: 'readelf: Fix -Wsign-compare error on macOS'
tldr: Patch corrects a -Wsign-compare compiler warning on macOS by ensuring type consistency
  in comparisons.
proposer: Zeyi Xu <zeyi2@nekoarch.cc>
consensus: Proposed
outcome: proposed
impact_score: 3
sentiment_score: null
technical_tradeoffs:
- Resolves a build issue preventing compilation on macOS with strict warning flags.
- Ensures correct type handling in comparisons, improving code correctness.
exchanges:
- author: Zeyi Xu <zeyi2@nekoarch.cc>
  role: proposer
  position: Submits a patch to fix a `-Wsign-compare` compiler warning on macOS by
    correctly handling the type of `MB_CUR_MAX` during comparison.
  quote: The comparison therefore triggers -Wsign-compare, and the build fails with
    -Werror, which is enabled by default in development builds.
primer_expert: This patch targets the `readelf` utility, specifically the `dump_section_as_strings`
  function. On macOS, the `MB_CUR_MAX` macro, intended to be `size_t`, is implemented
  via a function call that returns `int`. This mismatch causes a `-Wsign-compare`
  warning when `size_t` is compared against it, which, with `-Werror` enabled, breaks
  the build. The fix involves casting `MB_CUR_MAX` to `size_t` to ensure a proper
  signed/unsigned comparison.
primer_glossary:
- term: readelf
  definition: A utility that displays information about ELF (Executable and Linkable
    Format) files, commonly used for inspecting object files and executables.
- term: -Wsign-compare
  definition: A compiler warning flag that flags comparisons between signed and unsigned
    types, which can lead to unexpected behavior or errors.
- term: macOS
  definition: The desktop operating system developed by Apple for its Mac computers.
- term: MB_CUR_MAX
  definition: A C standard macro that defines the maximum number of bytes that a multi-byte
    character can occupy in the current locale.
- term: size_t
  definition: An unsigned integer type that is capable of representing a memory object's
    size. It is defined in the `<stddef.h>` header.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/20261224140137.2588157-1-zeyi2@nekoarch.cc
bugzilla_url: null
date: '2026-12-24'
is_stub: false
stub_reason: ''
---

This patch addresses a compiler warning (`-Wsign-compare`) that occurs on macOS builds of `readelf`. The issue arises from comparing a `size_t` type with `MB_CUR_MAX`, which on macOS expands to an `int` return type from `___mb_cur_max`. To resolve this, the patch stores `MB_CUR_MAX` in a `size_t` variable before the comparison, ensuring type compatibility and preventing the build from failing when `-Werror` is enabled.
