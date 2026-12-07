---
project: binutils
subsystem: dlltool
patch_id: null
tags:
- dlltool
- error reporting
- def files
discussion_id: e05bc2536a100fe532d2d9c769b2091006b16df2.1796580819.git.harshit7kr@gmail.com
source_type: public_inbox
title: '[PATCH v2 4/4] dlltool: report invalid characters in def files'
headline: 'dlltool: report invalid characters in def files'
tldr: Make dlltool report invalid characters in .def files instead of silently outputting
  them.
proposer: Harshit Kumar <harshit7kr@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 3
sentiment_score: null
technical_tradeoffs:
- Improves error reporting for def files.
- Ensures invalid characters are flagged rather than ignored.
exchanges: []
primer_expert: This patch addresses a flaw in `dlltool`'s def file parsing where unrecognised
  characters, not matching any defined token, would be passed to flex's default rule.
  This rule simply echoed the character to stdout, with no diagnostic. This change
  introduces a new function `def_invalid_char` that `deflex.l` calls when the default
  rule is matched. This function now generates a user-facing warning message indicating
  the location and the specific invalid character, aligning `dlltool`'s error reporting
  with other binutils components.
primer_glossary:
- term: dlltool
  definition: A utility that creates import libraries and exports symbols for DLLs
    on Windows.
- term: .def file
  definition: A definition file used by `dlltool` to specify exported functions and
    data for a DLL.
- term: flex
  definition: A tool for generating lexical analyzers (scanners) from a specification.
series_id: 'binutils:dlltool: report invalid characters in def files'
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/e05bc2536a100fe532d2d9c769b2091006b16df2.1796580819.git.harshit7kr@gmail.com
bugzilla_url: null
date: '2026-12-06'
is_stub: false
stub_reason: ''
---

This patch modifies `dlltool` to report invalid characters found in its definition (.def) files. Previously, such characters were copied to standard output without a diagnostic, potentially leading to silent errors. The change ensures that `dlltool` now issues a warning for these invalid characters, improving the robustness of the tool.
