---
project: binutils
subsystem: sparc
patch_id: null
tags:
- ld
- sparc
- relocatable
- ELF
discussion_id: 9af875695408d3583a7e44712d5a4ff79528f580.camel@itx.no
source_type: public_inbox
title: 'Re: [PATCH] sparc: don''t size dynamic sections for a relocatable link [PR35099]'
headline: 'sparc: don''t size dynamic sections for a relocatable link [PR35099]'
tldr: Confirms a patch correctly fixes a sparc64 regression with relocatable links.
proposer: Stian Halseth <stian@itx.no>
consensus: Proposed
outcome: proposed
impact_score: 4
sentiment_score: null
technical_tradeoffs:
- Correctly handling dynamic sections during relocatable linking ensures the resulting
  object file is usable for subsequent linking stages.
- Fixing the issue prevents potential runtime errors or linker failures for specific
  SPARC configurations.
exchanges:
- author: Stian Halseth
  role: contributor
  position: Confirms that the patch fixes a reported regression on sparc64-linux for
    relocatable links.
  quote: 'Thanks for picking this up. I tested 0ee1c4f8df on sparc64-linux:�check-ld

    has no regressions, and the ld -r case from the PR links again.'
- author: Alan Modra
  role: maintainer
  position: Acknowledges the need for the change and indicates readiness to commit
    it after additional testsuite tweaks.
  quote: 'Yes, I think that would be a good idea.  I''ll commit the following

    which has testsuite tweaks for alpha, and fixes an ia64 regression

    with the ldelf_after_open_output change.'
primer_expert: This discussion pertains to a specific fix for the GNU linker (`ld`)
  on the SPARC architecture, particularly for relocatable link operations (`ld -r`).
  The patch resolves a regression (PR35099) where dynamic sections were incorrectly
  sized when performing a relocatable link. The confirmation email indicates that
  the fix has been tested on sparc64-linux and has passed existing test suites without
  introducing new issues, while also resolving the specific problem targeted by the
  patch.
primer_glossary:
- term: ld
  definition: The GNU linker, responsible for combining object files into executables
    or shared libraries.
- term: Relocatable link
  definition: A linking process that produces an intermediate object file that can
    be further linked with other object files. In this context, it specifically refers
    to `ld -r`.
- term: Dynamic sections
  definition: Sections within an ELF object file that contain information necessary
    for dynamic linking at runtime, such as symbol tables for shared libraries.
- term: SPARC
  definition: A RISC instruction set architecture.
- term: sparc64-linux
  definition: The 64-bit SPARC architecture running the Linux operating system.
- term: PR35099
  definition: A problem report or bug number associated with the issue being discussed.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/9af875695408d3583a7e44712d5a4ff79528f580.camel@itx.no
bugzilla_url: null
date: '2026-12-05'
is_stub: false
stub_reason: ''
---

This email confirms that a previously submitted patch (commit 0ee1c4f8df) has been successfully tested on sparc64-linux. The patch addresses a regression related to dynamic sections in relocatable links, as reported in PR35099. The testing shows no regressions in the `check-ld` suite and that the specific relocatable link case from the PR now functions correctly.
