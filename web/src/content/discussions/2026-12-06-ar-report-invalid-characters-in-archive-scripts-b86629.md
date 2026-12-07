---
project: binutils
subsystem: ar
patch_id: null
tags:
- ar
- error reporting
- archive scripts
discussion_id: a68c5151d78c44284cc3db9f1c92953b69d14009.1796580819.git.harshit7kr@gmail.com
source_type: public_inbox
title: '[PATCH v2 3/4] ar: report invalid characters in archive scripts'
headline: 'ar: report invalid characters in archive scripts'
tldr: Make `ar` report invalid characters in archive scripts (ar -M) instead of silently
  outputting them.
proposer: Harshit Kumar <harshit7kr@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 3
sentiment_score: null
technical_tradeoffs:
- Improves error reporting for archive scripts.
- Ensures invalid characters are flagged rather than ignored.
exchanges: []
primer_expert: This patch improves the robustness of `ar`'s script parsing by addressing
  how it handles unexpected characters in archive scripts specified with the `-M`
  option. The lexer (`arlex.l`) previously had a catch-all rule that would simply
  print unknown characters to stdout. This change modifies that rule to treat tabs
  and carriage returns as whitespace, and for all other unrecognized characters, it
  calls a new function `ar_invalid_char` to issue a diagnostic warning on stderr,
  aligning with `ld`'s behavior for linker scripts.
primer_glossary:
- term: ar
  definition: The GNU archiver, used to group multiple object files into a single
    archive file.
- term: archive script
  definition: A script file used with the `ar -M` command to perform complex archive
    manipulations.
- term: flex
  definition: A tool for generating lexical analyzers (scanners) from a specification.
series_id: 'binutils:ar: report invalid characters in archive scripts'
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/a68c5151d78c44284cc3db9f1c92953b69d14009.1796580819.git.harshit7kr@gmail.com
bugzilla_url: null
date: '2026-12-06'
is_stub: false
stub_reason: ''
---

This patch enhances `ar`'s handling of archive scripts (`-M` option) by reporting invalid characters. Previously, characters not matching any command or filename rule were silently copied to standard output. This change treats tab and carriage return as whitespace, and any other unrecognized character triggers a warning on stderr, similar to how `ld` handles invalid characters in linker scripts.
