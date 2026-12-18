---
project: binutils
subsystem: testsuite
patch_id: null
tags:
- testsuite
- hppa
- hpux
- linker
- regression
discussion_id: 64be2a00-82ce-4968-973e-43d8ce6a52d7@bell.net
source_type: public_inbox
title: 'Re: [PATCH] testsuite: Add hppa*64*-*-hpux* XFAILs and UNSUPPORTED markers'
headline: 'testsuite: Add hppa*64*-*-hpux* XFAILs and UNSUPPORTED markers'
tldr: Patch adds XFAIL and UNSUPPORTED markers for hppa*64*-*-hpux* targets in binutils
  testsuite.
proposer: John David Anglin <dave.anglin@bell.net>
consensus: Needs Revision
outcome: needs_revision
impact_score: 4
sentiment_score: null
technical_tradeoffs:
- Reduces noise from expected failures on specific platforms, improving test result
  clarity.
- Risk of masking actual regressions if XFAIL markers are applied too broadly or incorrectly.
exchanges:
- author: John David Anglin
  role: proposer
  position: Submits a patch to add XFAIL and UNSUPPORTED markers for hppa*64*-*-hpux*
    targets to reduce test failures.
  quote: Tested on hppa64-hp-hpux11.11. This reduces test fails to zero when binutils
    is built with GCC configured to use GNU ld.
- author: Alan Modra
  role: reviewer
  position: Identified that a previous version of the patch caused widespread test
    failures and requests a fix, suspecting an incorrect test reordering.
  quote: 'Causes FAIL: Build pr26590 (1) on lots of targets.


    OK with that fixed. I suspect you shouldn''t reorder that test.'
- author: John David Anglin
  role: contributor
  position: Responds to the reviewer, stating they will investigate the test failures
    and confirming the reordering was done intentionally after testing on specific
    platforms.
  quote: I'll investigate. I did reorder that test and checked on both hppa64-hp-hpux11.11
    and x86_64-linux-gnu. Test passed on both.
primer_expert: This change affects the binutils testsuite, specifically how it handles
  the hppa64 architecture running on HP-UX. The patch adds `XFAIL` (expected to fail)
  and `UNSUPPORTED` markers. These markers are used to manage known test failures
  or to indicate that a test is not applicable to a particular platform, preventing
  noise in the test results when using GNU ld as the linker on these HP-UX systems.
primer_glossary:
- term: testsuite
  definition: A collection of automated tests designed to verify the correct functionality
    of a software project.
- term: XFAIL
  definition: Expected Failure. A marker in a testsuite indicating that a particular
    test is known to fail on a specific configuration or platform, but the test itself
    is not disabled.
- term: UNSUPPORTED
  definition: A marker in a testsuite indicating that the test is not supported or
    applicable to the current platform or configuration.
- term: hppa*64*-*-hpux*
  definition: A target triplet specifying the architecture (HP PA-RISC 64-bit), vendor
    (HP), and operating system (HP-UX) for which the software is being built or tested.
- term: GNU ld
  definition: The GNU linker, the default linker used in many GNU/Linux distributions
    and often within the binutils project itself.
- term: pr26590
  definition: Likely refers to Problem Report 26590, a bug or issue filed in the binutils
    bug tracking system.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/64be2a00-82ce-4968-973e-43d8ce6a52d7@bell.net
bugzilla_url: null
date: '2026-12-16'
is_stub: false
stub_reason: ''
---

This patch introduces XFAIL (expected to fail) and UNSUPPORTED markers for hppa*64*-*-hpux* targets within the binutils testsuite. This is intended to reduce test failures on these platforms, particularly when binutils is built with GNU ld. A reviewer noted that an earlier version of this patch caused widespread test failures on many targets and requested a fix.
