---
project: binutils
subsystem: ld/pdb
patch_id: null
tags:
- ld
- PDB
- CodeView
- overflow
- security
discussion_id: tencent_8303D499D084AB5CD00B15A2FF869BD64609@qq.com
source_type: public_inbox
title: 'ld/pdb: Fix uint16_t overflow in calculate_symbols_size and parse_symbols'
headline: 'ld/pdb: Fix uint16_t overflow in calculate_symbols_size and parse_symbols'
tldr: Fixes integer overflows and potential buffer overflows in CodeView symbol parsing
  that could lead to infinite loops or crashes.
proposer: 762233433@qq.com
consensus: Proposed
outcome: proposed
impact_score: 7
sentiment_score: null
technical_tradeoffs:
- Using `unsigned int` instead of `uint16_t` for lengths prevents overflow but might
  use slightly more memory for the length variable.
- Adding bounds checks ensures robustness against malformed input but adds a small
  runtime overhead.
exchanges:
- author: Haolin Xue
  role: proposer
  position: Submits a fix to prevent uint16_t overflows in CodeView symbol size calculation
    and parsing, which could cause infinite loops or buffer overflows.
  quote: "The calculate_symbols_size() and parse_symbols() functions in ld/pdb.c\n\
    use a uint16_t variable to hold the length of CodeView symbol records:\n\n  uint16_t\
    \ len = bfd_getl16 (data) + sizeof (uint16_t);\n\nWhen bfd_getl16() returns 0xFFFE,\
    \ the addition produces 0x10000, which\ntruncates to 0 when stored in uint16_t.\
    \  This causes the loop to stall\n(data += 0, size -= 0) resulting in an infinite\
    \ loop."
- author: Jan Beulich
  role: reviewer
  position: Suggests a change to testcase naming for consistency.
  quote: 'Changes from v1: in test12, use "pdb5a" consistently for output file

    names (pdb5a.exe/pdb5a.pdb) instead of "pdb5" (pdb5.exe/pdb5.pdb), to

    match the pattern in test13 which uses pdb5b consistently.'
primer_expert: This patch addresses integer overflow vulnerabilities in the CodeView
  PDB symbol parsing routines within GNU ld. Specifically, `calculate_symbols_size`
  and `parse_symbols` use `uint16_t` for record lengths. When `bfd_getl16` returns
  `0xFFFE`, the calculated length `len` wraps around to `0` due to `uint16_t` overflow
  after adding `sizeof(uint16_t)`. This allows malformed PDB files to cause infinite
  loops or buffer overflows. The fix promotes `len` to `unsigned int` and adds necessary
  bounds checks.
primer_glossary:
- term: CodeView
  definition: A symbol file format developed by Microsoft, used by debuggers to map
    executable code back to source code.
- term: PDB
  definition: Program Database file, typically used by Microsoft compilers and linkers
    to store symbol and debug information.
- term: ld
  definition: The GNU linker, responsible for combining object files into executables
    or shared libraries.
- term: uint16_t
  definition: An unsigned integer type that occupies exactly 16 bits.
- term: bfd_getl16
  definition: A function from the BFD (Binary File Descriptor) library to read a 16-bit
    little-endian integer from a data stream.
- term: Heap buffer overflow
  definition: A security vulnerability that occurs when a program writes data beyond
    the allocated buffer on the heap, potentially corrupting adjacent memory.
series_id: null
series_role: cover
series_parts: []
url: https://inbox.sourceware.org/binutils/tencent_8303D499D084AB5CD00B15A2FF869BD64609@qq.com
bugzilla_url: null
date: '2026-12-07'
is_stub: false
stub_reason: ''
---

This patch addresses critical issues in the `ld/pdb.c` file concerning the parsing of CodeView symbol records. It fixes integer overflows when calculating symbol record lengths using `uint16_t`, which could previously lead to infinite loops. Additionally, it resolves potential heap buffer overflows in `parse_symbols` by adjusting buffer reads and adding necessary bounds checks. The fix involves changing `uint16_t` to `unsigned int` and refining loop conditions and bounds checking.
