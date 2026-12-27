---
project: gcc
subsystem: libgfortran
patch_id: null
tags:
- fortran
- io
- bugfix
commit_hash: ddff36aee0a996a5f8b2e5c077a3da36c75e8569
source_type: github
author: Jerry DeLisle
headline: 'libgfortran: Missing end of file in reads of internal units'
tldr: Fixes infinite loops and incorrect EOF handling for internal unit reads in libgfortran.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `next_char_internal` function in `libgfortran/io/list_read.c` incorrectly
  handled zero-sized arrays, leading to infinite loops by expecting records when EOF
  was reached. This commit corrects `next_char_internal` and `namelist_read` to return
  EOF for zero-sized arrays and internal units, respectively, aligning behavior with
  external file reads. The `eat_spaces` function also avoids lookahead on zero-sized
  arrays.
primer_glossary:
- term: internal unit
  definition: A Fortran input/output unit that reads from or writes to memory buffers
    rather than external files.
- term: list-directed READ
  definition: A Fortran input operation that reads data according to a flexible format
    determined by the data's type, rather than a fixed format specification.
- term: namelist READ
  definition: A Fortran input operation that reads data based on a namelist group,
    where variable names and values are explicitly provided in the input.
- term: EOF
  definition: End Of File, a condition indicating that there is no more data to be
    read from an input stream or file.
- term: IOSTAT
  definition: An optional specifier in Fortran I/O statements that returns a status
    code indicating the success or failure of the I/O operation.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/ddff36aee0a996a5f8b2e5c077a3da36c75e8569
date: '2026-12-26'
is_stub: false
stub_reason: ''
---

Internal unit reads in libgfortran could enter infinite loops when encountering zero-sized arrays during list-directed or namelist READ operations. This change ensures that end-of-file conditions are correctly detected and reported for these cases, preventing hangs and improving error handling. New test cases are included to verify the fixes.
