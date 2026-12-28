---
project: gcc
subsystem: libgfortran
patch_id: null
tags:
- libgfortran
- Fortran
- performance
- I/O
commit_hash: 7fcf0ec62389d6bdf3997e74da9e4b9613a9c80b
source_type: github
author: Jerry DeLisle
headline: 'libgfortran: Optimizes array transfers by merging contiguous dimensions'
tldr: Array transfers in libgfortran are now more efficient by merging contiguous
  dimensions, reducing function calls.
impact_score: 5
performance_win: true
breaking_change: false
outcome: committed
primer_expert: This change in `libgfortran/io/transfer.c` (`transfer_array_inner`)
  optimizes array I/O by optimizing how contiguous array sections are handled. Previously,
  a rank-2 or higher contiguous array was processed column by column, and an array
  like `B(1, N)` was processed element by element, with each element passing through
  a unit buffer. The fix identifies leading dimensions that are contiguous in memory
  and merges them into the first dimension's processing, allowing larger, contiguous
  memory blocks to be transferred in a single I/O operation. Dimensions with an extent
  of 1 are dropped. This avoi…
primer_glossary:
- term: libgfortran
  definition: The runtime library for the GNU Fortran compiler (gfortran).
- term: array transfer
  definition: The process of reading data from or writing data to an array in Fortran,
    typically involving I/O operations.
- term: contiguous
  definition: Describes memory layout where elements of an array are stored in adjacent
    memory locations without gaps.
- term: dimension
  definition: A single index or extent of an array.
- term: unit buffer
  definition: An internal buffer used by the I/O system to temporarily hold data during
    read or write operations.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/7fcf0ec62389d6bdf3997e74da9e4b9613a9c80b
date: '2026-12-18'
is_stub: false
stub_reason: ''
---

This update to libgfortran optimizes array transfers by merging contiguous dimensions of arrays. Previously, multi-dimensional arrays were processed one 'column' or element at a time, leading to numerous calls to the transfer routine. The new logic merges leading contiguous dimensions into the first, allowing larger contiguous blocks of memory to be transferred in a single call, significantly improving performance for such operations. Strided sections, however, continue to be processed element by element.
