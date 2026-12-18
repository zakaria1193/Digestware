---
project: binutils
subsystem: libiberty
patch_id: null
tags:
- binutils
- libiberty
- memory allocation
- integer overflow
- security
discussion_id: CAE=dQ1M+315SEtXhGgEQTT+UVygY9ftMAZr+8obVhO41n2ObSw@mail.gmail.com
source_type: public_inbox
title: '[PATCH v2] libiberty: add xmallocarray/xreallocarray and use in XNEWVEC/XRESIZEVEC'
headline: 'libiberty: add xmallocarray/xreallocarray and use in XNEWVEC/XRESIZEVEC'
tldr: Introduces `xmallocarray` and `xreallocarray` to `libiberty` to prevent integer
  overflows when calculating buffer sizes, and uses them in `XNEWVEC`/`XRESIZEVEC…
proposer: gofursp@gmail.com
consensus: Proposed
outcome: proposed
impact_score: 7
sentiment_score: 8
technical_tradeoffs:
- Introducing new functions adds slight overhead compared to direct multiplication
  but significantly enhances safety by preventing integer overflows, which can lead
  to security vulnerabilities and crashes.
exchanges:
- author: gofur triad <gofursp@gmail.com>
  role: proposer
  position: Submits v2 of a patch that adds `xmallocarray` and `xreallocarray` to
    `libiberty` to prevent integer overflows in array allocation size calculations,
    and updates `XNEWVEC`/`XRESIZEVEC` to use them.
  quote: 'XNEWVEC and XRESIZEVEC multiply sizeof (T) * (N) inline and pass the result

    to xmalloc/xrealloc. Nothing checks that multiplication, even though N

    often comes from object-file or DWARF data. On a 32-bit host the value can

    wrap around, so the caller gets a buffer smaller than it asked for.

    This change adds xmallocarray and xreallocarray. They check the

    multiplication and call xmalloc_failed if it…'
- author: gofur triad <gofursp@gmail.com>
  role: proposer
  position: Provides additional testing details, confirming that full builds and test
    suites pass for libiberty, binutils, gas, and ld, with no unexpected failures.
  quote: 'I installed flex, bison and makeinfo and ran the

    full testsuites myself, on x86_64-pc-linux-gnu with GCC 13.3. The full

    tools build clean (binutils, gas, ld), and:


    make check-libiberty: 73 PASS, no failures

    make check-binutils: 379 expected passes, 4 unsupported

    make check-gas: 2146 expected passes, 4 unsupported

    make check-ld: 3341 expected passes, 60 expected failures, 58 unsupported


    No unexp…'
primer_expert: This patch addresses a potential integer overflow vulnerability in
  `libiberty`'s memory allocation helpers, specifically `XNEWVEC` and `XRESIZEVEC`.
  These macros perform size calculations (sizeof(T) * N) inline before calling `xmalloc`
  or `xrealloc`. When N or sizeof(T) are large, this multiplication can wrap around
  on 32-bit systems, leading to allocations of smaller-than-requested sizes. This
  is particularly concerning as N can originate from object file or DWARF data, which
  might not be subject to strict size validation. The solution introduces `xmallocarray`
  and `xreallocarray`, which exp…
primer_glossary:
- term: libiberty
  definition: A library of auxiliary functions used by various GNU programs, including
    Binutils and GCC. It provides common utilities like string manipulation, memory
    allocation, and math functions.
- term: xmalloc
  definition: A wrapper function around `malloc` in `libiberty` that includes error
    checking. It exits the program if `malloc` fails.
- term: xrealloc
  definition: A wrapper function around `realloc` in `libiberty` that includes error
    checking. It exits the program if `realloc` fails.
- term: XNEWVEC
  definition: A macro in `libiberty` used for allocating and zero-initializing a vector
    (array) of a specified type and size, previously prone to overflow.
- term: XRESIZEVEC
  definition: A macro in `libiberty` used for resizing an existing vector (array),
    previously prone to overflow.
- term: integer overflow
  definition: A condition that occurs when an arithmetic operation attempts to create
    a numeric value that is too large to be represented within the available storage
    space, causing the value to wrap around or be truncated.
- term: DWARF
  definition: A debugging data format used by many compilers, including GCC, to store
    information about variables, types, and code structure for use by debuggers.
series_id: CAE=dQ1M+315SEtXhGgEQTT+UVygY9ftMAZr+8obVhO41n2ObSw@mail.gmail.com
series_role: cover
series_parts: []
url: https://inbox.sourceware.org/binutils/CAE=dQ1M+315SEtXhGgEQTT+UVygY9ftMAZr+8obVhO41n2ObSw@mail.gmail.com
bugzilla_url: null
date: '2026-12-17'
is_stub: false
stub_reason: ''
---

This patch introduces new memory allocation functions, `xmallocarray` and `xreallocarray`, to `libiberty`. These functions are designed to safely calculate the total size for array allocations by checking for integer overflows during multiplication. The existing macros `XNEWVEC` and `XRESIZEVEC`, which previously performed unchecked multiplications, now utilize these safer functions. This change prevents potential buffer overflows and memory corruption issues that could arise from size calculations wrapping around on 32-bit systems.
