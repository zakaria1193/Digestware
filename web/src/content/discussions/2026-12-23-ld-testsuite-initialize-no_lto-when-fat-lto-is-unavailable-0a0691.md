---
project: binutils
subsystem: ld/testsuite
patch_id: null
tags:
- binutils
- ld
- testsuite
- lto
discussion_id: 20261223063844.3765228-1-xuhang12120@gmail.com
source_type: public_inbox
title: '[PATCH] ld/testsuite: Initialize no_lto when fat LTO is unavailable'
headline: 'ld/testsuite: Initialize no_lto when fat LTO is unavailable'
tldr: Initializes the 'no_lto' variable in the ld test suite to prevent using an unset
  variable when fat LTO is unavailable, ensuring correct test list construction.
proposer: xuhang <xuhang12120@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 2
sentiment_score: null
technical_tradeoffs:
- Improves test suite robustness by preventing errors related to uninitialized variables.
- Ensures consistent test execution regardless of LTO availability.
exchanges:
- author: xuhang <xuhang12120@gmail.com>
  role: proposer
  position: Initializes the 'no_lto' variable in the ld test suite to prevent using
    an unset variable when fat LTO is unavailable, ensuring correct test list construction.
  quote: 'The pr15146c.so test refers to no_lto while building the list of

    ELF tests, even if check_lto_fat_available returned false. Initialize

    it alongside lto_fat and lto_no_fat so list construction does not

    read an unset variable in that case.'
primer_expert: This patch modifies the `ld-plugin/lto.exp` file within the binutils
  test suite. It ensures that the `no_lto` variable is properly initialized when fat
  LTO support is not detected, preventing test suite errors related to undefined variables
  when constructing the list of ELF tests.
primer_glossary:
- term: ld
  definition: The GNU linker, responsible for combining object files and libraries
    into an executable or shared library.
- term: testsuite
  definition: A collection of automated tests designed to verify the correctness of
    a software project.
- term: LTO
  definition: Link Time Optimization, a compilation technique where optimization is
    performed on the entire program at link time, rather than per object file.
- term: fat LTO
  definition: A specific mode of Link Time Optimization where intermediate object
    files contain code for multiple optimization levels, allowing the linker to make
    more informed optimization decisions.
- term: no_lto
  definition: A variable or flag used within the test suite to indicate scenarios
    where Link Time Optimization is explicitly disabled or unavailable.
- term: check_lto_fat_available
  definition: A function or routine within the test suite that checks if the build
    environment supports 'fat LTO' objects.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/20261223063844.3765228-1-xuhang12120@gmail.com
bugzilla_url: null
date: '2026-12-23'
is_stub: false
stub_reason: ''
---

This patch addresses an issue in the `ld` test suite where the `no_lto` variable was referenced without being initialized when fat LTO (Link Time Optimization) was unavailable. This could lead to unset variable errors during test list construction. The fix initializes `no_lto` alongside `lto_fat` and `lto_no_fat`, ensuring that the test list is always constructed correctly, and `-fno-lto` is applied only when fat LTO is actually available.
