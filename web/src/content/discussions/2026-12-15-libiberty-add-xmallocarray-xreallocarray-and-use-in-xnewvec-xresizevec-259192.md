---
project: binutils
subsystem: libiberty
patch_id: null
tags:
- memory
- security
- libiberty
- overflow
discussion_id: CAE=dQ1PQCp+LMO7SX1Qv0K2KyXdTUBUWJLxMJyAGfgzZXmLc5g@mail.gmail.com
source_type: public_inbox
title: '[PATCH] libiberty: add xmallocarray/xreallocarray and use in XNEWVEC/XRESIZEVEC'
headline: 'libiberty: add xmallocarray/xreallocarray and use in XNEWVEC/XRESIZEVEC'
tldr: Adds `xmallocarray` and `xreallocarray` to libiberty to prevent integer overflow
  when calculating array sizes, fixing potential buffer overflows in binutils to…
proposer: gofursp@gmail.com
consensus: Proposed
outcome: under_review
impact_score: 6
sentiment_score: 7
technical_tradeoffs:
- Slight performance overhead due to multiplication overflow checks.
- Adds new functions to libiberty, increasing its size slightly.
exchanges:
- author: gofursp@gmail.com
  role: proposer
  position: Proposes adding `xmallocarray` and `xreallocarray` to libiberty to check
    for integer overflow during array size calculations, preventing buffer allocation
    issues.
  quote: 'This patch adds xmallocarray and xreallocarray, which check the multip

    lication for overflow and fail through xmalloc_failed on overflow, matching the
    existing out-of-memory semantics of xmalloc. XNEWVEC and XRESIZEVEC are routed
    through the new helpers; no call sites change.'
- author: Sam James <sam@gentoo.org>
  role: reviewer
  position: Acknowledges the problem and the proposed solution for preventing integer
    overflow in array allocations.
  quote: 'libiberty provides xcalloc (nelem, elsize) for checked array allocation,

    but XNEWVEC and XRESIZEVEC compute sizeof (T) * (N) inline and pass the

    result to xmalloc/xrealloc unchecked.  The counts at many call sites in

    the binutils tools come from parsed object-file and DWARF data, so on

    32-bit targets the multiplication can wrap and allocate a buffer smaller

    than the caller expects.'
primer_expert: The `libiberty` `xmalloc` family of functions provides safe memory
  allocation. Previously, `XNEWVEC` and `XRESIZEVEC` computed `N * sizeof(T)` directly,
  risking overflow on 32-bit systems with large `N` or `sizeof(T)`, as the multiplication
  could wrap. This patch adds `xmallocarray` and `xreallocarray` which explicitly
  check for overflow before allocation, ensuring that memory requests are handled
  robustly, similar to `xcalloc` but for arbitrary types.
primer_glossary:
- term: libiberty
  definition: A library of common utility functions used by GNU programs, including
    binutils, GCC, and GDB. It provides functions for string manipulation, memory
    allocation, regular expressions, and more.
- term: xmalloc
  definition: A memory allocation function in libiberty that checks for allocation
    failures and aborts the program if memory cannot be allocated. It's a safer alternative
    to standard `malloc`.
- term: xcalloc
  definition: Similar to `xmalloc`, but also initializes the allocated memory to zero.
    It takes the number of elements and the size of each element as arguments.
- term: XNEWVEC
  definition: A macro in libiberty that allocates an array of a specific type and
    size, likely using `xmalloc` internally.
- term: XRESIZEVEC
  definition: A macro in libiberty that resizes an existing array, likely using `xrealloc`
    internally.
- term: integer overflow
  definition: A condition that occurs when an arithmetic operation attempts to create
    a numeric value that is too large to be stored within the allocated memory space
    for that data type.
- term: DWARF
  definition: A debugging data format used by many compilers and linkers to store
    information about variables, types, and source code locations.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/CAE=dQ1PQCp+LMO7SX1Qv0K2KyXdTUBUWJLxMJyAGfgzZXmLc5g@mail.gmail.com
bugzilla_url: null
date: '2026-12-15'
is_stub: false
stub_reason: ''
---

This patch introduces `xmallocarray` and `xreallocarray` to libiberty to address potential integer overflow issues when calculating array sizes. The existing `XNEWVEC` and `XRESIZEVEC` macros computed `sizeof(T) * N` unchecked, which could lead to smaller-than-expected allocations on 32-bit targets when counts came from parsed data. The new functions check for multiplication overflow, aligning with `xmalloc`'s error handling and preventing security vulnerabilities.
