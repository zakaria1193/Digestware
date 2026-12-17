---
project: gcc
subsystem: testsuite
patch_id: null
tags:
- testsuite
- cleanup
- bugfix
- unicode
commit_hash: ec7eb1d091819b7fcb5864e9eb96abe104093fd9
source_type: github
author: Joseph Myers
headline: GCC testsuite removes non-breaking spaces from .exp files.
tldr: Non-breaking spaces have been removed from GCC testsuite comments to prevent
  patch application issues.
impact_score: 1
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This commit cleans up testsuite configuration files (`.exp`) by replacing
  Unicode non-breaking spaces (NBSP) with regular ASCII spaces in comments. The author
  encountered patch application failures attributed to potential character encoding
  issues with NBSP, particularly when processed by the Sashiko patch management system.
  The fix involves a wide range of `.exp` files across GCC, libatomic, libitm, and
  libvtv testsuites to preempt future similar issues.
primer_glossary:
- term: .exp files
  definition: Files used in the GCC testsuite to define test cases and their expected
    outcomes, often controlling how tests are run and analyzed.
- term: NBSP
  definition: Non-Breaking Space (U+00A0), a Unicode character that prevents line
    breaking at its position and is visually similar to a regular space.
- term: Sashiko
  definition: A tool or system used for managing and applying code patches, likely
    within the GCC development workflow.
- term: character set conversion
  definition: The process of translating text from one character encoding (like UTF-8)
    to another, which can lead to errors if not handled correctly.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/ec7eb1d091819b7fcb5864e9eb96abe104093fd9
date: '2026-12-16'
is_stub: true
stub_reason: low_score
---

Non-breaking spaces (U+00A0) have been removed from comments in various `.exp` files within the GCC testsuite. This change aims to resolve issues encountered during automated patch application, suspected to be related to character set conversion problems. Replacing these characters with standard spaces should improve the reliability of patch processing by tools like Sashiko.
