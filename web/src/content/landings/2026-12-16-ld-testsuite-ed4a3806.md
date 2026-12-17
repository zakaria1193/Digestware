---
project: binutils
subsystem: ld/testsuite
patch_id: null
tags:
- linker
- testsuite
- arm
commit_hash: ed4a38064038cf8dc6f13a5f96158613e65ed504
source_type: public_inbox
author: John David Anglin <danglin@sourceware.org>
headline: Fix linker testsuite for ARM PIC/non-PIC mix
tldr: Corrects a linker testsuite failure on ARM targets.
impact_score: 3
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `mix_pic_and_non_pic` linker test in `shared.exp` had an incorrect
  `xfails` setting that caused a test expecting failure to pass ('XPASS') on ARM targets.
  This commit splits the generic `xfails` parameter into `xfails_undef` and `xfails_def`,
  allowing target-specific XFAIL annotations for the undefined and defined function
  subtests, thus fixing the testsuite's accuracy.
primer_glossary:
- term: PIC
  definition: Position-Independent Code. Code that can be loaded and executed at any
    memory address without modification. Essential for shared libraries.
- term: XPASS
  definition: 'Test Result: Expected to FAIL, but PASSED. Indicates a potential issue
    where a test designed to catch a bug did not. This is treated as a test failure.'
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://inbox.sourceware.org/binutils-cvs/20261216154814.3C3034BA2E25@sourceware.org
date: '2026-12-16'
is_stub: true
stub_reason: low_score
---

A linker testcase for mixing PIC and non-PIC code on ARM targets incorrectly passed when it should have failed. This commit modifies the testsuite to differentiate expected failures for undefined and defined function subtests, resolving the spurious 'XPASS' on ARM.
