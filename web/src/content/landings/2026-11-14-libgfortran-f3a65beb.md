---
project: gcc
subsystem: libgfortran
patch_id: null
tags:
- libgfortran
- asynchronous I/O
- memory leak
commit_hash: f3a65beb7a6663b6fdac669adb0565e06ef974ca
source_type: github
author: Suvarchal Kumar Cheedela
headline: 'libgfortran: Release skipped items after an async I/O error'
tldr: Fixes memory leaks in libgfortran's asynchronous I/O by releasing skipped items
  after an error.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This patch corrects resource management in libgfortran's asynchronous
  I/O subsystem, specifically when an error condition causes subsequent I/O operations
  to be skipped. Previously, for skipped `AIO_DATA_TRANSFER_INIT` operations, the
  parameter block was not freed, and for skipped `AIO_TRANSFER_ARRAY` operations,
  the array descriptor was not freed, leading to memory leaks. Furthermore, `io_lock`
  was being released for every skipped `AIO_*_DONE` item, even if the corresponding
  initialization had not acquired the lock, potentially causing issues. The fix ensures
  that parameter blocks and array…
primer_glossary:
- term: libgfortran
  definition: The runtime library for the GNU Fortran compiler (gfortran).
- term: asynchronous I/O
  definition: Input/output operations that do not block the main program execution;
    they complete in the background.
- term: AIO_DATA_TRANSFER_INIT
  definition: An internal asynchronous I/O operation type likely related to initiating
    data transfer.
- term: AIO_TRANSFER_ARRAY
  definition: An internal asynchronous I/O operation type likely related to transferring
    array data.
- term: parameter block
  definition: A data structure containing parameters or configuration information
    for an I/O operation.
- term: array descriptor
  definition: A data structure that holds information about an array, such as its
    bounds, type, and memory location.
- term: io_lock
  definition: A synchronization primitive used to protect shared I/O resources from
    concurrent access.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/f3a65beb7a6663b6fdac669adb0565e06ef974ca
date: '2026-11-14'
is_stub: false
stub_reason: ''
---

This commit addresses a memory leak in libgfortran's asynchronous I/O handling. When an error occurs during asynchronous I/O, the system skips remaining queue items. Previously, it failed to release allocated memory for skipped `AIO_DATA_TRANSFER_INIT` parameter blocks and `AIO_TRANSFER_ARRAY` descriptors. Additionally, it incorrectly unlocked the `io_lock` for skipped items. The fix ensures proper memory release and correct lock management, preventing leaks and potential deadlocks, and includes a new test case.
