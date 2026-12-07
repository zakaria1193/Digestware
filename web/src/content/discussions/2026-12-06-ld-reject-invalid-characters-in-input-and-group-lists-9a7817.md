---
project: binutils
subsystem: ld
patch_id: null
tags:
- ld
- linker scripts
- error handling
- robustness
discussion_id: cc0c83ed34c3d85456cf4695f25ba3e8538991d6.1796580819.git.harshit7kr@gmail.com
source_type: public_inbox
title: '[PATCH v2 1/4] ld: reject invalid characters in INPUT and GROUP lists'
headline: 'ld: reject invalid characters in INPUT and GROUP lists'
tldr: Ensure ld rejects invalid characters in INPUT, GROUP, and AS_NEEDED lists within
  linker scripts.
proposer: Harshit Kumar <harshit7kr@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 4
sentiment_score: null
technical_tradeoffs:
- Improves error detection in linker script input lists.
- Prevents silent acceptance of invalid characters.
exchanges: []
primer_expert: This patch fixes a parsing deficiency in `ld`'s linker script handling.
  Specifically, the `INPUTLIST` state, which parses file lists for `INPUT`, `GROUP`,
  and `AS_NEEDED` directives, lacked a default rule to catch characters not matching
  any valid token. This allowed invalid characters (like '@' or '#') to be silently
  appended to filenames or otherwise ignored. The patch adds a `.` rule to `INPUTLIST`
  that invokes `lex_warn_invalid`, ensuring these characters trigger a diagnostic
  and are not silently processed, improving the robustness of linker script parsing.
primer_glossary:
- term: ld
  definition: The GNU linker, responsible for combining object files and libraries
    into an executable or shared library.
- term: linker script
  definition: A file that provides instructions to the linker on how to map sections
    from object files into memory regions and how to resolve symbols.
- term: INPUTLIST state
  definition: A parsing state within the `ld` lexer specifically designed to handle
    lists of input files specified in linker scripts.
- term: flex
  definition: A tool for generating lexical analyzers (scanners) from a specification.
series_id: 'binutils:ld: reject invalid characters in input and group lists'
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/cc0c83ed34c3d85456cf4695f25ba3e8538991d6.1796580819.git.harshit7kr@gmail.com
bugzilla_url: null
date: '2026-12-06'
is_stub: false
stub_reason: ''
---

This patch adds a catch-all rule to the `INPUTLIST` state in `ld`'s lexer, ensuring that any invalid characters within `INPUT`, `GROUP`, or `AS_NEEDED` clauses of linker scripts are now rejected. Previously, such characters could be silently ignored or passed to standard output, potentially leading to incorrect linking. This change provides a diagnostic warning, consistent with how other script errors are handled.
