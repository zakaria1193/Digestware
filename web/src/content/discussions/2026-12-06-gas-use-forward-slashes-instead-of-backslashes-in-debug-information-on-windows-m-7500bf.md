---
project: binutils
subsystem: gas
patch_id: null
tags:
- binutils
- gas
- windows
- msys2
- debug info
discussion_id: 20261206173822.75258-1-jdx@o2.pl
source_type: public_inbox
title: '[PATCH] gas: Use forward slashes instead of backslashes in debug information
  on Windows/MSYS2.'
headline: 'gas: Use forward slashes instead of backslashes in debug information on
  Windows/MSYS2.'
tldr: Patch to fix GAS debug info on Windows/MSYS2 by converting backslashes to forward
  slashes in paths.
proposer: Jan Dubiec <jdx@o2.pl>
consensus: Proposed
outcome: proposed
impact_score: 3
sentiment_score: 5
technical_tradeoffs:
- Standardizing path separators to forward slashes on Windows improves compatibility
  with debug information standards but requires modifying assembly code generation.
- Modifying a function that takes a `const char *` to perform in-place edits raises
  concerns about violating const-correctness, potentially requiring a signature change.
exchanges:
- author: Jan Dubiec
  role: proposer
  position: Submits a patch to fix GAS test case failures on Windows/MSYS2 by converting
    backslashes to forward slashes in debug path information.
  quote: "The following GAS test cases fail on Windows/MSYS2:\n\n[...] \nFAIL: DWARF5\
    \ dir[0]\nFAIL: DWARF5 .loc 0\n[...]"
- author: Jan Beulich
  role: reviewer
  position: Acknowledges the patch and its context regarding Windows/MSYS2 path separators
    in debug information.
  quote: "On 06.12.2026 18:37, Jan Dubiec wrote:\n> The following GAS test cases fail\
    \ on Windows/MSYS2:\n> \n> [...] \n> FAIL: DWARF5 dir[0]\n> FAIL: DWARF5 .loc\
    \ 0\n> [...]"
- author: Alan Modra
  role: reviewer
  position: Identifies a potential issue with the patch modifying a `const` string
    and suggests changing the function signature.
  quote: This writes into a string that the function advertises as const. While I
    think it may be OK to change the signature of the function, it is eas
primer_expert: This patch addresses an issue in the GNU Assembler (GAS) on Windows/MSYS2
  where debug information generation incorrectly uses backslashes in file paths. The
  `remap_debug_filename` function, responsible for processing paths for debug symbols
  (e.g., DWARF format), returns DOS-style paths with backslashes. This conflicts with
  the expected forward slashes, causing test failures in the DWARF5 test suite. The
  fix involves modifying `remap_debug_filename` to perform an in-place conversion
  of backslashes to forward slashes when running on DOS-based file systems.
primer_glossary:
- term: GAS
  definition: The GNU Assembler, a component of the GNU Binutils suite that translates
    assembly language into machine code.
- term: Windows/MSYS2
  definition: MSYS2 is a software distribution and building platform for Windows,
    providing a Bash shell and Unix-like tools, often used for developing software
    ported from Unix-like systems.
- term: debug information
  definition: Metadata embedded in object files and executables that aids debuggers
    in understanding the program's structure, source code mapping, and variable information.
    DWARF is a common format.
- term: DWARF
  definition: Debugging With Attributed Record Formats. A standardized, widely-used
    format for debug information in executable files.
- term: remap_debug_filename
  definition: A function within GAS that likely processes and potentially transforms
    file paths used in debug information.
- term: getpwd()
  definition: A function that returns the current working directory. On Windows, it
    might return paths with backslashes.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/20261206173822.75258-1-jdx@o2.pl
bugzilla_url: null
date: '2026-12-06'
is_stub: false
stub_reason: ''
---

This patch addresses failing test cases in GAS on Windows/MSYS2 where debug information incorrectly uses backslashes in file paths. The proposed solution modifies the `remap_debug_filename` function to convert all backslashes to forward slashes, aligning with expected path formats and resolving test failures.
