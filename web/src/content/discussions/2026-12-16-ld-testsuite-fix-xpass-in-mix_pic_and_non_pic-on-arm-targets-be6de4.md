---
project: binutils
subsystem: ld/testsuite
patch_id: null
tags:
- binutils
- linker
- testsuite
- arm
- regression
discussion_id: ayK3J-ZD4nkZpuAD@mx3210.local
source_type: public_inbox
title: '[COMMITTED] ld/testsuite: Fix XPASS in mix_pic_and_non_pic on arm targets'
headline: 'ld/testsuite: Fix XPASS in mix_pic_and_non_pic on arm targets'
tldr: A testsuite fix for Binutils' ld where a previous change caused incorrect 'XPASS'
  results on ARM targets for the mix_pic_and_non_pic test.
proposer: John David Anglin <dave.anglin@bell.net>
consensus: Proposed
outcome: committed
impact_score: 4
sentiment_score: null
technical_tradeoffs:
- Maintaining independent expected failure lists for different subtests increases
  test configuration complexity but improves accuracy.
- Correctly identifying and fixing spurious test failures prevents potential regressions
  from being overlooked.
exchanges:
- author: John David Anglin
  role: proposer
  position: Commits a fix to the ld testsuite to correct incorrect XPASS results on
    ARM targets for the `mix_pic_and_non_pic` test by splitting the xfails parameter.
  quote: 'Committed to trunk as obvious.  Tested on hppa64-hp-hpux11.11.


    Dave

    ---


    ld/testsuite: Fix XPASS in mix_pic_and_non_pic on arm targets


    Commit 94583b8f368 applied the xfails list in mix_pic_and_non_pic to

    both the undefined and defined function subtests, causing

    "Run pr19719 fun undefined" to XPASS on arm*-*-*.


    Split the xfails parameter into xfails_undef and xfails_def so targets

    can specify e…'
primer_expert: This commit rectifies a testsuite failure in the GNU linker (`ld`)
  for ARM targets. A prior change (commit 94583b8f368) incorrectly applied a list
  of expected failures (`xfails`) to both the 'undefined' and 'defined' function subtests
  within the `mix_pic_and_non_pic` test case. This resulted in ARM targets incorrectly
  showing an 'XPASS' status. The fix segregates the expected failures into `xfails_undef`
  and `xfails_def`, allowing distinct configuration for each subtest and resolving
  the spurious XPASS.
primer_glossary:
- term: ld
  definition: The GNU linker, part of the Binutils package, responsible for combining
    object files into executables or libraries.
- term: testsuite
  definition: A collection of tests designed to verify the correct operation of a
    software project.
- term: XPASS
  definition: A test result status indicating that a test was expected to fail but
    actually passed. This usually signifies an error in the test setup or an unexpected
    change in behavior.
- term: ARM targets
  definition: Refers to the ARM architecture, a common family of processors for which
    the software is being built or tested.
- term: PIC
  definition: Position-Independent Code, code that can be loaded and executed at any
    memory address without modification. Often used in shared libraries.
- term: non-PIC
  definition: Code that is not position-independent and is typically linked to a specific
    base address.
- term: shared libraries
  definition: Libraries whose code and data are loaded into memory once and shared
    by multiple applications.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/ayK3J-ZD4nkZpuAD@mx3210.local
bugzilla_url: null
date: '2026-12-16'
is_stub: false
stub_reason: ''
---

This commit addresses an issue in the Binutils testsuite where a previous change incorrectly marked the `mix_pic_and_non_pic` test as 'XPASS' (expected to fail, but passed) on ARM targets. The problem stemmed from applying a unified 'xfails' list to both undefined and defined function subtests. The fix splits the 'xfails' parameter into `xfails_undef` and `xfails_def` to allow targets to specify expected failures independently for each subtest, resolving the incorrect XPASS.
