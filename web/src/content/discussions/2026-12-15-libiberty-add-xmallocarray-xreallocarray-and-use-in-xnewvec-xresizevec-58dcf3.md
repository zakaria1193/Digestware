---
project: binutils
subsystem: libiberty
patch_id: null
tags:
- libiberty
- security
- memory
- allocation
- overflow
discussion_id: 878q1qsok2.fsf@gentoo.org
source_type: public_inbox
title: 'Re: [PATCH] libiberty: add xmallocarray/xreallocarray and use in XNEWVEC/XRESIZEVEC'
headline: 'libiberty: add xmallocarray/xreallocarray and use in XNEWVEC/XRESIZEVEC'
tldr: Adds checked array allocation functions to libiberty to prevent multiplication
  overflows.
proposer: gofur triad
consensus: Under Review
outcome: under_review
impact_score: 7
sentiment_score: null
technical_tradeoffs:
- Adds a new layer of safety for array allocations by checking for multiplication
  overflows, preventing potential crashes or security issues.
- The tradeoff involves the added complexity of the new functions and the need for
  thorough testing to ensure correct behavior across all scenarios.
exchanges:
- author: gofur triad
  role: proposer
  position: Proposes a patch to add checked array allocation functions to libiberty
    to fix multiplication overflow issues.
  quote: 'This patch adds xmallocarray and xreallocarray, which check the

    multiplication for overflow and fail through xmalloc_failed on overflow,

    matching the existing out-of-memory semantics of xmalloc.  XNEWVEC and

    XRESIZEVEC are routed through the new helpers; no call sites change.'
- author: Sam James
  role: reviewer
  position: Critiques the patch's description regarding honesty, AI usage, and testing,
    urging the proposer to perform full testing themselves.
  quote: 'I''d sure hope it was honest? That reads like LLM-generated text. Please

    try to write it yourself or at least copyedit it.


    Please install them and test with it. That is not appropriate to defer

    to maintainers or CI.'
primer_expert: This patch introduces `xmallocarray` and `xreallocarray` into `libiberty`
  to address integer overflow vulnerabilities in array allocation. Existing macros
  like `XNEWVEC` and `XRESIZEVEC` computed `sizeof(T) * N` directly, risking overflow
  on 32-bit systems when parsing object file or DWARF data. The new functions perform
  explicit multiplication overflow checks, aborting via `xmalloc_failed` if an overflow
  is detected, aligning with `xmalloc`'s error handling semantics. This enhances the
  security and reliability of binutils tools parsing potentially malformed inputs.
primer_glossary:
- term: libiberty
  definition: A common library of utility functions used by various GNU projects,
    including binutils, GCC, and others. It provides functions for memory allocation,
    string manipulation, etc.
- term: xmalloc
  definition: A memory allocation function in libiberty that calls `malloc` and aborts
    if allocation fails, providing a more robust alternative to standard `malloc`.
- term: XNEWVEC
  definition: A macro in libiberty for allocating and initializing a new array of
    a given type and size, typically using `xmalloc`.
- term: XRESIZEVEC
  definition: A macro in libiberty for resizing an existing array, typically using
    `xrealloc`.
- term: integer overflow
  definition: A condition that occurs when an arithmetic operation produces a result
    that is too large to be stored within the allocated data type, potentially leading
    to incorrect values or security vulnerabilities.
- term: DWARF
  definition: A standardized debugging data format used by compilers and debuggers
    to represent program information like variables, types, and source code locations.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/878q1qsok2.fsf@gentoo.org
bugzilla_url: null
date: '2026-12-15'
is_stub: false
stub_reason: ''
---

This discussion revolves around a patch that introduces `xmallocarray` and `xreallocarray` to `libiberty`. These new functions provide checked array allocations, preventing multiplication overflows that can occur when calculating buffer sizes (e.g., `sizeof(T) * N`). Such overflows were previously unhandled, especially on 32-bit targets, leading to smaller-than-expected allocations and potential security vulnerabilities. The patch routes `XNEWVEC` and `XRESIZEVEC` through these new helpers. A reviewer raised concerns about the patch's testing honesty, the use of AI assistance without proper attribution, and the deferral of full testing to maintainers.
