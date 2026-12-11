---
project: binutils
subsystem: binutils/testsuite
patch_id: null
tags:
- binutils
- testsuite
- debug-info
- compression
commit_hash: 62ee68d1e606b526d9a4fb137cb2933ef3cb2262
source_type: public_inbox
author: Jan Beulich <jbeulich@sourceware.org>
headline: 'binutils/testsuite: Add test for compressed debug info round trip'
tldr: A new binutils testsuite case verifies that debug information remains intact
  after compression and decompression across various BFD targets.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This commit introduces `binutils/testsuite/binutils-all/compress.exp`,
  a test designed to validate the round-trip behavior of compressed DWARF debug sections
  for numerous BFD targets. The test workflow involves compilation, `objcopy` conversion,
  debug section compression (`--compress-debug-sections`), inspection (`objdump --dwarf=info`),
  decompression (`--decompress-debug-sections`), and re-inspection. It strategically
  selects targets compatible with DWARF sections and avoids formats like SREC or older
  COFF variants that lack sufficient section support. Failures during target conversion
  are m…
primer_glossary:
- term: BFD
  definition: Binary File Descriptor library, an abstraction layer in GNU Binutils
    for handling various executable file formats.
- term: DWARF
  definition: A debugging data format used by many compilers and debuggers to represent
    information about source code, variables, and types.
- term: objcopy
  definition: A binutils utility used to copy and translate object files from one
    format to another, and to modify their sections.
- term: objdump
  definition: A binutils utility that displays information from object files, including
    disassembly and symbol tables.
- term: debug info
  definition: Metadata embedded in an executable or object file that aids debuggers
    in mapping compiled code back to the original source code.
- term: testsuite
  definition: A collection of tests used to verify the correctness and functionality
    of a software project.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://inbox.sourceware.org/binutils-cvs/20261211124427.BD10F48532A2@sourceware.org
date: '2026-12-11'
is_stub: false
stub_reason: ''
---

The binutils testsuite now includes a test case to verify the round-trip integrity of compressed debug information. This test exercises `objcopy`'s compression and decompression features for debug sections across many BFD targets. It converts a compiled program to various target formats, compresses its debug sections, checks the debug info with `objdump`, decompresses the sections, and verifies the info again. The test aims for broad coverage by generating multiple test targets from a single source, focusing on targets that support DWARF sections.
