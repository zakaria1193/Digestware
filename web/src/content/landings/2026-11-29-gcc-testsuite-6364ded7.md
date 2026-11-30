---
project: gcc
subsystem: gcc/testsuite
patch_id: null
tags:
- gcc
- testsuite
- libstdc++
- internationalization
commit_hash: 6364ded77a6d94b04d5561fe0a99cd268424a59e
source_type: github
author: John David Anglin
headline: Testsuite checks iconv support and fixes non-unicode failures.
tldr: Testsuite now checks for iconv character set conversion support, fixing regressions
  in libstdc++ format tests.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The testsuite framework now includes a cached effective-target check
  for 'iconv'. This complements existing target-support checks by verifying if the
  compiler can successfully compile and link an executable using a specified execution
  charset, addressing issues where missing iconv support caused link errors on specific
  toolchain configurations. The libstdc++ format tests were updated to use this new
  check, replacing older literal requirement macros and adding locale requirements
  for robustness.
primer_glossary: []
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/6364ded77a6d94b04d5561fe0a99cd268424a59e
date: '2026-11-29'
is_stub: false
stub_reason: ''
---

The GCC testsuite gains a new effective-target check for iconv to verify compilation with execution charset arguments. This resolves regressions in libstdc++ format tests that occurred on toolchains lacking iconv support. Additionally, the format tests are updated to use this check and explicitly require the 'en_US.ISO8859-1' locale for stable runtime formatting.
