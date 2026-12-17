---
project: binutils
subsystem: testsuite
patch_id: null
tags:
- testsuite
- hppa
- hpux
- elf
discussion_id: ayGx-kF5yOHXStic@mx3210.local
source_type: public_inbox
title: '[PATCH] testsuite: Add hppa*64*-*-hpux* XFAILs and UNSUPPORTED markers'
headline: 'testsuite: Add hppa*64*-*-hpux* XFAILs and UNSUPPORTED markers'
tldr: Mark tests for hppa*64*-*-hpux* as XFAIL or UNSUPPORTED due to unsupported features.
proposer: John David Anglin
consensus: Under Review
outcome: under_review
impact_score: 3
sentiment_score: 5
technical_tradeoffs:
- Reduces noise in the test suite by marking known incompatibilities, but may hide
  genuine regressions if XFAILs are not reviewed.
- Improves test suite reliability on specific platforms by acknowledging limitations.
exchanges:
- author: John David Anglin
  role: proposer
  position: Submits a patch to mark unsupported tests on HP-UX as XFAIL or UNSUPPORTED.
  quote: 'Mark tests that depend on SysV/GNU runtime or object-format features not

    supported on HP-UX 11.11 (LMA != VMA, PIE executables, GNU symbol

    versioning, .*_array init/fini sections, PT_GNU_EH_FRAME, SHF_TLS, and

    @progbits assembly syntax) as XFAIL or UNSUPPORTED on hppa*64*-*-hpux*.'
- author: Alan Modra
  role: reviewer
  position: Identifies a build failure caused by reordering a test and suggests keeping
    the original order.
  quote: 'Causes FAIL: Build pr26590 (1) on lots of targets.


    OK with that fixed.  I suspect you shouldn''t reorder that test.'
- author: John David Anglin
  role: proposer
  position: Investigates the reported test failure and plans to address the reordering
    issue.
  quote: 'I''ll investigate.  I did reorder that test and checked on both hppa64-hp-hpux11.11

    and x86_64-linux-gnu.  Test passed on both.'
primer_expert: This patch addresses test suite failures on HP-UX for the HP PA-RISC
  64-bit architecture. It aims to reduce noise by marking tests as XFAIL or UNSUPPORTED
  when they rely on features not present or incompatible with HP-UX's ELF object format
  or runtime environment, such as specific section flags, symbol versioning, or linker
  scripts.
primer_glossary: []
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/ayGx-kF5yOHXStic@mx3210.local
bugzilla_url: null
date: '2026-12-15'
is_stub: false
stub_reason: ''
---

This patch marks several test cases in the binutils testsuite as XFAIL (expected to fail) or UNSUPPORTED for the hppa*64*-*-hpux* target. These tests involve features like SysV/GNU runtime, LMA != VMA, PIE executables, GNU symbol versioning, and specific assembly syntax that are not supported on this HP-UX platform. The goal is to reduce reported test failures and ensure the test suite accurately reflects platform capabilities.
