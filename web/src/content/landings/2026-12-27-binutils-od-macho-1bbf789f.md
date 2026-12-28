---
project: binutils
subsystem: binutils/od-macho
patch_id: null
tags:
- binutils
- macho
- security
- parsing
commit_hash: 1bbf789f437bcc6ec201e5695a9a9924f221f877
source_type: public_inbox
author: Alan Modra <amodra@sourceware.org>
headline: Add sanity checks to od-macho to prevent crashes and security issues
tldr: The 'od-macho' tool now includes numerous sanity checks to prevent out-of-bounds
  reads and unbounded recursion.
impact_score: 7
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `od-macho.c` file, part of the binutils package, is responsible
  for dumping information from Mach-O object files. This patch addresses PR 35221
  by adding numerous boundary checks and loop condition fixes in functions like `dump_dysymtab`,
  `dump_code_signature_superblob`, and several unwind-related dumping routines. The
  goal is to prevent integer overflows, out-of-bounds reads, and infinite loops when
  parsing potentially corrupted Mach-O structures, improving fuzzer robustness.
primer_glossary:
- term: od-macho
  definition: A utility within binutils that displays the contents of Mach-O files
    in an octal-dump-like format.
- term: Mach-O
  definition: Mach Object file format, the executable file format used by macOS, iOS,
    and other Darwin-based operating systems.
- term: dysymtab
  definition: Dynamic symbol table, a section in Mach-O files that stores information
    about symbols used in dynamic linking.
- term: out-of-bounds read
  definition: An operation that accesses memory outside the allocated buffer, potentially
    leading to data corruption or security vulnerabilities.
- term: unbounded recursion
  definition: A condition where a recursive function calls itself indefinitely without
    a proper base case, leading to stack overflow and program termination.
- term: leb128
  definition: Little-endian base 128, a variable-length encoding used in DWARF debugging
    information and some Mach-O structures to represent integers.
discussion_id_link: public_inbox:binutils#35221
bugzilla_pr: null
series_id: null
series_parts: []
url: https://inbox.sourceware.org/binutils-cvs/20261227201653.E4A8E44074C6@sourceware.org
date: '2026-12-27'
is_stub: false
stub_reason: ''
---

This commit significantly enhances the robustness of the `od-macho` utility by introducing a comprehensive suite of sanity checks. These checks address potential out-of-bounds reads and unbounded recursion vulnerabilities within various parsing functions, including those for dysymtab, code signature blobs, segment split info, and unwind encoding. The changes aim to make the tool more resilient to malformed Mach-O files.
