---
project: gcc
subsystem: libgfortran
patch_id: null
tags:
- fortran
- io
- async
- bugfix
- crash
commit_hash: 1e0e6b6e88ad22b31f174a3fae38a43b597e819c
source_type: github
author: Jerry DeLisle
headline: 'libgfortran: Crash when async statements share a format'
tldr: Fixes crashes in libgfortran caused by shared format parsing between asynchronous
  I/O operations.
impact_score: 5
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `parse_format` function in `libgfortran/io/format.c` caches parsed
  formats using a hash table keyed by the I/O unit. When a subsequent statement reused
  a format, `parse_format` reset the traversal state of the cached copy. For asynchronous
  I/O, this reset could occur in the main thread while an I/O thread was still processing
  the format, leading to corruption. This patch introduces an `ASYNC` argument to
  `parse_format` and `save_parsed_format`. For asynchronous statements, formats are
  no longer reset in the cache; instead, the statement's format pointer is updated
  to reference the cached…
primer_glossary:
- term: asynchronous I/O
  definition: Input/output operations that do not block the main program execution.
    The I/O operation can proceed in a separate thread, allowing the program to continue
    with other tasks.
- term: format string
  definition: A string in Fortran that specifies the layout and type of data to be
    read or written in formatted I/O operations.
- term: hash table
  definition: A data structure that uses a hash function to map keys to values, providing
    efficient lookups, insertions, and deletions.
- term: I/O thread
  definition: A separate thread of execution specifically dedicated to handling input
    and output operations, often used to implement asynchronous I/O.
- term: PR libfortran/129671
  definition: A bug report filed against the libgfortran library, identified by the
    number 129671, which this commit addresses.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/1e0e6b6e88ad22b31f174a3fae38a43b597e819c
date: '2026-12-18'
is_stub: false
stub_reason: ''
---

Asynchronous I/O operations in libgfortran that shared a format string could crash due to race conditions when parsing. The format parsing mechanism cached formats and reset their state, which interfered with I/O threads processing the same format. This change modifies the format caching to prevent resetting cached formats for asynchronous statements and ensures the format string points to the cached copy, resolving the crash and associated issues. A new test case is added.
