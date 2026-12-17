---
project: gcc
subsystem: libgfortran
patch_id: null
tags:
- libgfortran
- windows
- file descriptor
- bugfix
commit_hash: d92ad0b873038ed26575cc791a5df1191a851f7a
source_type: github
author: Federico Perini
headline: Libgfortran avoids passing negative file descriptors to C library.
tldr: Libgfortran now prevents negative file descriptors from being passed to C library
  functions, avoiding crashes on certain Windows environments.
impact_score: 5
performance_win: false
breaking_change: false
outcome: committed
primer_expert: In libgfortran, standard I/O units (0, 5, 6) can be left uninitialized
  if not explicitly opened. When these units are used, particularly on Windows or
  in certain library contexts without a Fortran main program, a negative file descriptor
  (-1) might be passed to underlying C library functions. This commit modifies `id_from_fd`
  to return 0 for invalid handles and ensures raw I/O functions and `stream_isatty`
  handle these cases by failing with EBADF, thus preventing crashes or silent failures.
primer_glossary: []
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/d92ad0b873038ed26575cc791a5df1191a851f7a
date: '2026-11-19'
is_stub: false
stub_reason: ''
---

This change in libgfortran prevents negative file descriptors from being passed to C library functions like write, fstat, and others. Previously, uninitialized standard descriptors could result in fd -1 being stored and subsequently passed to C library calls. This could lead to application crashes on Windows systems (e.g., with pythonw.exe) when using the Universal CRT, or silent data loss on POSIX systems. The fix ensures that id_from_fd returns 0 for invalid handles, causing subsequent I/O operations to fail gracefully with EBADF.
