---
project: gcc
subsystem: libgfortran
patch_id: null
tags:
- fortran
- io
- async
- error handling
- bugfix
commit_hash: e9fd970e6c47b30080dd7c5347859f4f99735760
source_type: github
author: Jerry DeLisle
headline: 'libgfortran: Errno and error termination for asynchronous I/O'
tldr: Improves error reporting for asynchronous I/O in libgfortran by preserving errno
  and ensuring proper error termination.
impact_score: 5
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `async_wait` function in `libgfortran/io/async.c` previously only
  recorded the error family but not the specific `errno` from the I/O thread. This
  resulted in the main thread reporting its own `errno`, often leading to `iostat
  0` and incorrect error messages. This patch modifies `async_unit` to store a copy
  of the error message and the `os_errno`. `async_wait` now restores the `errno` of
  the failed transfer and uses `generate_error` (from `runtime/error.c`) to initiate
  error termination when required by F2023 12.11.2, rather than just setting a flag.
primer_glossary:
- term: asynchronous I/O
  definition: Input/output operations that do not block the main program execution.
    The I/O operation can proceed in a separate thread, allowing the program to continue
    with other tasks.
- term: errno
  definition: A thread-local integer variable in C/C++ that holds the error code of
    the last system call or library function that failed.
- term: error termination
  definition: The process of halting program execution due to an unrecoverable error,
    typically printing an error message and stack trace.
- term: IOSTAT=
  definition: An optional specifier in Fortran I/O statements that returns a status
    code indicating the success or failure of the I/O operation.
- term: ERR=
  definition: An optional specifier in Fortran I/O statements that provides a label
    to branch to if an error occurs during the I/O operation.
- term: F2023
  definition: The 2023 revision of the Fortran programming language standard.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/e9fd970e6c47b30080dd7c5347859f4f99735760
date: '2026-12-18'
is_stub: false
stub_reason: ''
---

Errors occurring during asynchronous I/O in libgfortran were not properly reported, leading to incorrect errno values and programs continuing after errors. This commit enhances error handling by recording the specific `errno` and a copy of the error message. It ensures that `generate_error` is used for proper error termination when I/O status or error specifiers are absent, aligning with Fortran standards. New test cases are added to verify these fixes.
