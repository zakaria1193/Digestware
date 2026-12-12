---
project: gcc
subsystem: makefile
patch_id: null
tags:
- build
- warnings
commit_hash: ef57ece4ca03a4d035d11ba1bf9d045229e95f4e
source_type: github
author: Andrea Pinski
headline: 'Makefile: Enable STRICT_WARN for sym-exec and stdbackport directories'
tldr: Enables stricter compiler warnings in new GCC subdirectories to catch errors
  early.
impact_score: 3
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The GCC Makefile traditionally had specific `-warn` variables for compiler
  subsystems. This change introduces `sym-exec-warn` and `stdbackport-warn` to enforce
  `STRICT_WARN` (and thus `-Werror`) in newly added subdirectories. This is a proactive
  measure to maintain code quality standards across the compiler codebase, even as
  new language standards are adopted.
primer_glossary: []
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/ef57ece4ca03a4d035d11ba1bf9d045229e95f4e
date: '2026-11-28'
is_stub: true
stub_reason: low_score
---

The GCC Makefile now enables STRICT_WARN for the sym-exec and stdbackport directories. This ensures that the -Werror flag is applied to code in these new subdirectories, promoting better code quality and catching potential issues during compilation. This change aims to prevent future compilations from failing due to unaddressed warnings in these critical areas.
