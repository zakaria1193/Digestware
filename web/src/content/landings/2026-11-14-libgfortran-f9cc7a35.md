---
project: gcc
subsystem: libgfortran
patch_id: null
tags:
- libgfortran
- asynchronous I/O
- bugfix
commit_hash: f9cc7a3521beff5a420f9fac7760d9c9d7862ad2
source_type: github
author: Suvarchal Kumar Cheedela
headline: Fix libgfortran WAIT for asynchronous I/O with ID=
tldr: Corrected an issue in libgfortran's async I/O wait that caused premature returns.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `async_wait_id` function in libgfortran's asynchronous I/O subsystem
  was incorrectly checking `id.low >= i` when it should have been `id.low > i`. This
  caused the `WAIT` statement to return prematurely, as it only waited for the transfer
  *before* the requested ID to complete. Additionally, a stale `id.done` signal could
  cause a subsequent wait to return immediately. This patch corrects the wait condition,
  clears the `id.done` signal before waiting, and rejects unassigned IDs.
primer_glossary:
- term: asynchronous I/O
  definition: Input/Output operations that do not block the program's execution. The
    program can continue with other tasks while the I/O operation proceeds in the
    background.
- term: WAIT statement
  definition: In Fortran, a statement used to synchronize with asynchronous I/O operations,
    ensuring they are complete before proceeding.
- term: ID=
  definition: A specifier in Fortran's `WAIT` statement that identifies a specific
    asynchronous I/O operation to wait for.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/f9cc7a3521beff5a420f9fac7760d9c9d7862ad2
date: '2026-11-14'
is_stub: false
stub_reason: ''
---

This commit addresses a bug in libgfortran's asynchronous I/O handling where the `WAIT` statement with an `ID=` specifier returned too early. The problem stemmed from an incorrect condition in `async_wait_id`, causing it to return before the specified I/O operation was truly complete. The fix ensures the wait condition is met correctly and clears stale completion signals before waiting.
