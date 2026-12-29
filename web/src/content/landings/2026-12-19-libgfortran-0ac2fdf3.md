---
project: gcc
subsystem: libgfortran
patch_id: null
tags:
- bugfix
- libgfortran
- memory leak
commit_hash: 0ac2fdf3604123f4fa77a972300cbfc6e5b9bb77
source_type: github
author: Jerry DeLisle
headline: 'libgfortran: Fix DT v-list overflow and format node leak'
tldr: Corrected buffer overflow and memory leak in libgfortran's format parsing.
impact_score: 4
performance_win: true
breaking_change: false
outcome: committed
primer_expert: The `parse_format_list` function in `io/format.c` previously used a
  fixed-size stack buffer (64 elements) for DT v-list values without bounds checking,
  leading to overflows. Additionally, `parse_format` zeroed the first block of format
  nodes on each parse, and `free_format_data` used this zeroed tail to delimit nodes,
  causing leaks of nodes beyond the first block. The fix involves storing v-list values
  in a growable descriptor and enhancing `free_format_data`'s bounds checking to prevent
  leaks and improve efficiency.
primer_glossary:
- term: DT v-list
  definition: A 'Dynamic Type' variable-length list, likely used within libgfortran's
    internal representation for format strings or related data.
- term: format node
  definition: A data structure within libgfortran representing a component of a format
    string, used for I/O operations.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/0ac2fdf3604123f4fa77a972300cbfc6e5b9bb77
date: '2026-12-19'
is_stub: false
stub_reason: ''
---

This commit addresses two issues in libgfortran's format parsing: a buffer overflow when parsing a DT v-list and a memory leak of format nodes. The previous implementation lacked bound checks for v-list values, leading to overflows. It also incorrectly relied on zeroed memory for tracking format nodes, causing leaks of dynamically allocated nodes. The fix stores v-list values directly in the descriptor and improves node management, reducing parsing costs and fixing memory leaks.
