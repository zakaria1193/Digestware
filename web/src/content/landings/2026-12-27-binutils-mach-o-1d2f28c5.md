---
project: binutils
subsystem: binutils/mach-o
patch_id: null
tags:
- binutils
- macho
- security
- memory
commit_hash: 1d2f28c53e67f32e0ca882c41d440931590015a8
source_type: public_inbox
author: Alan Modra <amodra@sourceware.org>
headline: Fix use-after-free in mach-o symbol table parsing
tldr: Corrects a use-after-free bug in the Mach-O symbol table reading function.
impact_score: 7
performance_win: false
breaking_change: false
outcome: committed
primer_expert: 'The `bfd_mach_o_read_symtab_symbols` function in `bfd/mach-o.c` is
  responsible for reading the symbol table from Mach-O objects. PR 35220 identified
  a use-after-free bug: if `bfd_release(abfd, sym->symbols)` is called due to an error,
  `sym->strtab` might still point to freed memory. This patch adds `sym->strtab =
  NULL;` to ensure the pointer is invalidated after release, preventing potential
  crashes or security issues.'
primer_glossary:
- term: use-after-free
  definition: A memory corruption vulnerability that occurs when a program continues
    to use a pointer after the memory it points to has been freed.
- term: Mach-O
  definition: Mach Object file format, the executable file format used by macOS, iOS,
    and other Darwin-based operating systems.
- term: symbol table
  definition: A data structure used by linkers and debuggers to store information
    about symbols (e.g., function names, variable names) in an object file.
- term: strtab
  definition: String table, a section in object files that stores string data, typically
    used for symbol names.
- term: bfd_release
  definition: A function within the Binary File Descriptor (BFD) library that frees
    allocated memory associated with an object file.
discussion_id_link: public_inbox:binutils#35220
bugzilla_pr: null
series_id: null
series_parts: []
url: https://inbox.sourceware.org/binutils-cvs/20261227201644.850944BA2E22@sourceware.org
date: '2026-12-27'
is_stub: false
stub_reason: ''
---

This commit fixes a use-after-free vulnerability in `bfd_mach_o_read_symtab_symbols` within the Mach-O parsing code. When an error occurs during symbol table reading, the `strtab` pointer is now correctly cleared to `NULL` after memory is released, preventing subsequent use of dangling pointers.
