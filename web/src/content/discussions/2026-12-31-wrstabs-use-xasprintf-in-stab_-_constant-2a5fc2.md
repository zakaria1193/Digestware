---
project: binutils
subsystem: wrstabs
patch_id: null
tags:
- binutils
- stabs
- security
- buffer overflow
discussion_id: CAAzjcYb8CVTnJwzkcJu7mFFYTvTMaOw4o6cTK=HFNJ4uQHW0Lg@mail.gmail.com
source_type: public_inbox
title: '[PATCH] wrstabs: use xasprintf in stab_*_constant'
headline: 'wrstabs: use xasprintf in stab_*_constant'
tldr: Replaces fixed-size buffer allocation and sprintf with xasprintf in wrstabs
  to prevent buffer overflows when formatting constants for stabs.
proposer: Alhuda Khan <alhuda@research.digiscrypt.com>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Using `xasprintf` adds a small overhead due to dynamic memory allocation compared
  to a precisely sized pre-allocated buffer, but significantly improves safety.
exchanges:
- author: Alhuda Khan <alhuda@research.digiscrypt.com>
  role: proposer
  position: Proposes replacing fixed-size buffer allocations and `sprintf` with `xasprintf`
    in `stab_*_constant` functions to prevent buffer overflows when formatting constants
    for stabs.
  quote: 'This patch replaces those xmalloc and sprintf pairs with xasprintf so

    the allocated buffer size is exact.'
primer_expert: The `wrstabs` component of binutils is responsible for generating debugging
  information in the STABS format. This patch targets functions within `wrstabs.c`
  that format integer, float, and typed constants for inclusion in STABS entries.
  The issue arises from fixed-size buffers allocated before `sprintf`, which are insufficient
  for certain large constant values, particularly on LP64 systems. Replacing `xmalloc`/`sprintf`
  with `xasprintf` ensures that the buffer size is determined by the actual formatted
  string length, preventing overflows and improving reliability.
primer_glossary:
- term: STABS
  definition: A debugging information format historically used by Unix systems, predating
    DWARF. It stores information about variables, types, and functions for debuggers.
- term: wrstabs
  definition: A component within binutils responsible for writing STABS debugging
    information.
- term: LP64
  definition: A data model where pointers and long integers are 64 bits wide, and
    ordinary integers are 32 bits wide. This is common on 64-bit Unix-like systems.
- term: xasprintf
  definition: A function similar to `sprintf` that allocates memory for the resulting
    string dynamically. It's a safer alternative to `sprintf` when the output buffer
    size is unknown or can exceed a fixed limit.
- term: xmalloc
  definition: A memory allocation function (likely a wrapper around `malloc`) that
    may include error checking or specific allocation strategies.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/CAAzjcYb8CVTnJwzkcJu7mFFYTvTMaOw4o6cTK=HFNJ4uQHW0Lg@mail.gmail.com
bugzilla_url: null
date: '2026-12-31'
is_stub: false
stub_reason: ''
---

This patch addresses a potential buffer overflow vulnerability in the `wrstabs` component of binutils. Specifically, `stab_int_constant`, `stab_float_constant`, and `stab_typed_constant` previously used `xmalloc` with a fixed buffer size followed by `sprintf`. This could lead to overflows on systems where the formatted constants exceed the allocated space. The patch replaces these calls with `xasprintf`, which dynamically allocates the correct buffer size, thus enhancing robustness.
