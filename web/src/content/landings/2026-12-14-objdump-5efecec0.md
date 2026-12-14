---
project: binutils
subsystem: objdump
patch_id: null
tags:
- objdump
- binutils
- dwarf
- security
- bugfix
commit_hash: 5efecec04167f9e44b7ff3ab6f742a6e9493f046
source_type: public_inbox
author: Jan Beulich <jbeulich@sourceware.org>
headline: objdump fixes heap use-after-free in DWARF processing
tldr: Objdump now correctly resets list pointers after freeing DWARF mapping info,
  preventing use-after-free bugs.
impact_score: 7
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This commit addresses a heap use-after-free in `binutils/dwarf.c` related
  to the `--map-global-vars` option. The `free_mapping_info_struct` function freed
  nodes from lists like `base_type_list` but failed to set `head` and `tail` pointers
  to NULL. Subsequent calls to `dump_global_variable_info` (which can be invoked multiple
  times for different sections or files) would re-process freed nodes or attempt to
  free them again, triggering the bug. The fix ensures these list pointers are reset
  after freeing the associated data.
primer_glossary:
- term: objdump
  definition: A utility in the binutils package that displays information from object
    files, including disassembly and symbol tables.
- term: DWARF
  definition: A debugging data format used by compilers and debuggers to represent
    source code information in compiled programs.
- term: --map-global-vars
  definition: An objdump option that maps global variables and their types, often
    used in conjunction with DWARF debugging information.
- term: Heap use-after-free
  definition: A memory corruption bug where a program attempts to access memory after
    it has been deallocated (freed) from the heap, leading to undefined behavior.
- term: COMDAT
  definition: COMDAT (COMDAT sections) are sections in object files that have the
    same name and properties across different compilation units. They are typically
    used for shared or identical code/data that the linker can merge.
- term: Type units
  definition: In DWARF v5, type units are a mechanism for organizing type information
    independently, allowing for better caching and incremental compilation.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://inbox.sourceware.org/binutils-cvs/20261214094827.A02374B19730@sourceware.org
date: '2026-12-14'
is_stub: false
stub_reason: ''
---

A use-after-free bug in `objdump` when processing DWARF debugging information with the `--map-global-vars` option has been fixed. The `free_mapping_info_struct` function previously freed memory but did not reset the head and tail pointers of its internal lists. This led to subsequent calls attempting to free already-freed memory, causing crashes and heap corruption, particularly when processing multiple object files or DWARF type units.
