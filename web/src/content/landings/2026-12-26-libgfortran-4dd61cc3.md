---
project: gcc
subsystem: libgfortran
patch_id: null
tags:
- fortran
- io
- parsing
- bugfix
commit_hash: 4dd61cc3e122c8ad6cbd4955c9f0e70eea949001
source_type: github
author: Jerry DeLisle
headline: 'libgfortran: Fix logical values and separators in list reads'
tldr: Corrects parsing of logical values, separators, and buffer handling in libgfortran's
  list-directed and namelist reads.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `read_logical` function in `libgfortran/io/list_read.c` incorrectly
  searched for namelist object names within logical values, causing subsequent separators
  to be lost. This commit restricts that behavior to namelist reads. It also fixes
  `l_push_char` to prevent buffer overflows by not writing past the end, and `read_logical`
  now correctly frees line buffers after null values or comments. The `eat_separator`
  function is updated to handle decimal point/comma modes correctly, and `internal_unit_line`
  and `namelist_read` fix line number and text reporting for internal units.
primer_glossary:
- term: list-directed READ
  definition: A Fortran input operation that reads data according to a flexible format
    determined by the data's type, rather than a fixed format specification.
- term: namelist READ
  definition: A Fortran input operation that reads data based on a namelist group,
    where variable names and values are explicitly provided in the input.
- term: separator
  definition: A character (like comma or slash) that delimits different data items
    or components in a Fortran input record.
- term: DECIMAL='POINT' / DECIMAL='COMMA'
  definition: Fortran compiler options that control whether a period or a comma is
    used as the decimal separator in formatted input/output.
- term: internal unit
  definition: A Fortran input/output unit that reads from or writes to memory buffers
    rather than external files.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/4dd61cc3e122c8ad6cbd4955c9f0e70eea949001
date: '2026-12-26'
is_stub: false
stub_reason: ''
---

This commit addresses several parsing issues in libgfortran's list-directed and namelist READ operations. It fixes incorrect handling of longer logical values, ensures separators are not misinterpreted after blanks, and prevents buffer overflows by properly discarding saved characters and checking buffer sizes. Additionally, it corrects line numbering and text copying for namelist errors in internal units. New test cases are included.
