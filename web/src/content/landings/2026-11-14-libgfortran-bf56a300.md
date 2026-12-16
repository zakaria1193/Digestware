---
project: gcc
subsystem: libgfortran
patch_id: null
tags:
- libgfortran
- fortran
- io
- asynchronous
commit_hash: bf56a30006733199e0d86b21f5c290d3e3acc3e2
source_type: github
author: Suvarchal Kumar Cheedela
headline: Fixes defined I/O in asynchronous Fortran data transfers [PR128720].
tldr: Libgfortran now handles derived type I/O in asynchronous data transfer statements
  correctly, preventing crashes and fixing record advancement issues.
impact_score: 7
performance_win: false
breaking_change: false
outcome: committed
primer_expert: Libgfortran's asynchronous I/O handling is corrected for Derived Type
  I/O (DTIO) statements. The issue involved the I/O thread not seeing the DTIO procedure
  stored in the caller's parameter block. The fix synchronizes DTIO statements, ensuring
  they complete after pending operations and run on the correct thread. This also
  rectifies incorrect record advancement for synchronous reads on asynchronous units
  and adds DTIO-specific error handling for asynchronous statements.
primer_glossary:
- term: Derived Type I/O (DTIO)
  definition: A Fortran feature allowing user-defined procedures to control how derived
    (structured) data types are read from or written to external files.
- term: Asynchronous I/O
  definition: Input/output operations that do not block the execution of the main
    program. The program can continue executing while the I/O operation takes place
    in the background.
- term: Data Transfer Statement
  definition: A Fortran statement (like READ or WRITE) that moves data between internal
    variables and external files or devices.
- term: Record Advancement
  definition: In Fortran I/O, refers to moving to the next record (line or block of
    data) in a file after a READ or WRITE operation.
- term: PR128720
  definition: Problem Report 128720, indicating a bug that has been reported and tracked
    within the GCC bug tracking system.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/bf56a30006733199e0d86b21f5c290d3e3acc3e2
date: '2026-11-14'
is_stub: false
stub_reason: ''
---

This commit resolves a crash in libgfortran involving derived type I/O (DTIO) within asynchronous data transfer statements. The issue occurred because the DTIO procedure was stored in the caller's parameter block, inaccessible to the I/O thread. The fix ensures such statements are completed synchronously after pending operations. It also corrects a bug where synchronous READ operations on asynchronously opened units did not advance to the next record and adds error reporting for DTIO items in asynchronous statements.
