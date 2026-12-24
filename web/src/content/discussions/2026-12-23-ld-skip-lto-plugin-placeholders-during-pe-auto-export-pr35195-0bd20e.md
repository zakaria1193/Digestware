---
project: binutils
subsystem: ld
patch_id: null
tags:
- linker
- PE
- LTO
- export
discussion_id: SL2P216MB22711386F8F1D081A56B4589EF27A@SL2P216MB2271.KORP216.PROD.OUTLOOK.COM
source_type: public_inbox
title: '[PATCH] ld: Skip LTO plugin placeholders during PE auto-export [PR35195]'
headline: 'ld: Skip LTO plugin placeholders during PE auto-export [PR35195]'
tldr: Fixes PE auto-export to correctly handle LTO plugin placeholders, ensuring functions
  are exported as functions and data as data.
proposer: Zhongteng Gui <dragon-archer@outlook.com>
consensus: Proposed
outcome: proposed
impact_score: 6
sentiment_score: null
technical_tradeoffs:
- Correctly classifies LTO-generated symbols as functions or data, improving import
  library generation.
- Fixes a bug that could lead to runtime issues due to missing function thunks.
exchanges:
- author: Zhongteng Gui <dragon-archer@outlook.com>
  role: proposer
  position: Submits a patch to the linker (`ld`) to skip LTO plugin placeholders during
    PE auto-export, fixing an issue where functions were misclassified as data.
  quote: 'PE auto-export can see an LTO plugin placeholder before the COFF symbol

    emitted by LTRANS.  The placeholder lacks BSF_FUNCTION, so the export is

    marked as DATA and the import library omits the function thunk.


    Skip plugin placeholders during auto-export so the real COFF symbols

    determine the export type.  Test that LTO functions are exported as

    functions and data exports retain the DATA flag.'
primer_expert: The PE linker backend in `bfd/pe-dll.c`'s `process_def_file_and_drectve`
  function iterates through symbols for auto-exporting to a DLL import library. During
  LTO builds, the LTRANS tool may emit placeholder symbols before the actual COFF
  symbols. These placeholders lack the `BSF_FUNCTION` flag. The patch adds a check
  (`if (b->flags & BFD_PLUGIN) continue;`) to skip these plugin placeholders, ensuring
  that only genuine COFF symbols determine the export type (function vs. data), thereby
  fixing Problem Reports (PR) like ld/35195.
primer_glossary:
- term: PE
  definition: Portable Executable, the file format used for executables, object code,
    DLLs, and other files on 32-bit and 64-bit versions of Windows.
- term: LTO
  definition: Link-Time Optimization, a compiler optimization technique where the
    linker performs optimizations on the entire program after all object files have
    been compiled.
- term: LTRANS
  definition: The LTO transformation tool, part of the LLVM toolchain, responsible
    for performing link-time optimization.
- term: COFF symbol
  definition: A symbol table entry within the COFF (Common Object File Format) or
    its derivatives (like PE), representing functions, variables, or other program
    elements.
- term: BSF_FUNCTION
  definition: A symbol flag within the COFF/PE format indicating that the symbol represents
    a function.
- term: import library
  definition: A library used by Windows linkers that contains information about functions
    and variables exported by a DLL, allowing other programs to link against the DLL
    without needing the DLL itself at link time.
- term: function thunk
  definition: A small piece of code used as an intermediary, often to bridge calls
    between different code segments or to handle indirect calls, such as those related
    to DLL exports.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/SL2P216MB22711386F8F1D081A56B4589EF27A@SL2P216MB2271.KORP216.PROD.OUTLOOK.COM
bugzilla_url: null
date: '2026-12-23'
is_stub: false
stub_reason: ''
---

This patch addresses a bug in the PE (Portable Executable) auto-export mechanism within the GNU linker (`ld`) where LTO (Link-Time Optimization) plugin placeholders were incorrectly processed. These placeholders, lacking the `BSF_FUNCTION` flag, caused functions to be exported as data, leading to omitted function thunks in import libraries. The fix ensures that these placeholders are skipped, allowing the linker to correctly identify and export LTO functions as functions and data exports with the `DATA` flag.
