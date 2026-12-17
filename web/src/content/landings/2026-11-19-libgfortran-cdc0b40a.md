---
project: gcc
subsystem: libgfortran
patch_id: null
tags:
- libgfortran
- io
commit_hash: cdc0b40a3bdb425c26bb300d7cd0ca1f3271f66e
source_type: github
author: Federico Perini
headline: Unlock unit on REWIND seek failure
tldr: Libgfortran now unlocks I/O units when REWIND fails during a seek operation,
  preventing deadlocks.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: In `libgfortran`'s `io/file_pos.c`, the `st_rewind` function attempts
  to seek to the beginning of a file. If the underlying stream is not seekable (e.g.,
  a pipe or terminal), `seek` fails. Previously, `st_rewind` would return after reporting
  the error, leaving the unit locked. This commit modifies `st_rewind` to explicitly
  unlock the unit and any active asynchronous I/O lock before returning on a seek
  failure. It also correctly initializes `needs_unlock` to `false` and only sets it
  if the asynchronous lock is actually acquired, preventing accidental unlocking.
primer_glossary:
- term: libgfortran
  definition: The Fortran runtime library used by the GNU Fortran compiler.
- term: REWIND
  definition: A Fortran statement that repositions a file to its beginning.
- term: seek
  definition: An operation to move the file position indicator to a specific location
    within a file.
- term: I/O unit
  definition: A Fortran concept representing an open file or data stream.
- term: asynchronous I/O
  definition: Input/output operations that do not block the execution of the program;
    they complete in the background.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/cdc0b40a3bdb425c26bb300d7cd0ca1f3271f66e
date: '2026-11-19'
is_stub: false
stub_reason: ''
---

This change fixes a bug in libgfortran's file I/O where a failed seek operation during `st_rewind` would leave the I/O unit locked. This lock prevents subsequent I/O operations, leading to errors like 'Recursive I/O not allowed' or infinite waits. The fix ensures that the unit and its asynchronous I/O lock are properly unlocked before returning from `st_rewind` when a seek fails, resolving the deadlock.
