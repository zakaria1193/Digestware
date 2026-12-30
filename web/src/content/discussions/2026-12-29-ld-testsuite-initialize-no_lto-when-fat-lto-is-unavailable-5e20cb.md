---
project: binutils
subsystem: ld/testsuite
patch_id: null
tags:
- ld
- testsuite
- lto
discussion_id: e63a2102-a2b8-4200-b0e2-a56beb21a850@aol.com
source_type: public_inbox
title: 'Re: [PATCH] ld/testsuite: Initialize no_lto when fat LTO is unavailable'
headline: 'ld/testsuite: Initialize no_lto when fat LTO is unavailable'
tldr: Initializes the 'no_lto' variable in ld/testsuite/ld-plugin/lto.exp to prevent
  issues when fat LTO is unavailable.
proposer: Jan Beulich <jbeulich@aol.com>
consensus: Proposed
outcome: proposed
impact_score: 3
sentiment_score: null
technical_tradeoffs: []
exchanges:
- author: xuhang
  role: proposer
  position: Proposes initializing the 'no_lto' variable in ld/testsuite/ld-plugin/lto.exp
    to resolve a potential issue during test list construction when fat LTO is unavailable.
  quote: 'The pr15146c.so test refers to no_lto while building the list of

    ELF tests, even if check_lto_fat_available returned false. Initialize

    it alongside lto_fat and lto_no_fat so list construction does not

    read an unset variable in that case.'
- author: Jan Beulich <jbeulich@aol.com>
  role: reviewer
  position: Requests a Signed-off-by line for the patch, citing concerns about AI-generated
    content and the need for a copyright assignment with the FSF.
  quote: 'In which case, no matter how minor the change, I think we will need your

    Signed-off-by. Especially if you also don''t have a copyright assignment

    in place with the FSF. (Generally we prefer not to take AI generated

    patches [1].)'
primer_expert: This patch addresses an initialization issue in the `ld/testsuite/ld-plugin/lto.exp`
  script. When fat LTO support is not available, the `no_lto` variable, used in constructing
  the list of ELF tests, may remain unset. The fix ensures it's initialized to prevent
  potential errors during test setup.
primer_glossary:
- term: LTO
  definition: Link Time Optimization. A compiler optimization technique that allows
    the compiler to optimize code across different source files during the linking
    stage.
- term: fat LTO
  definition: A type of Link Time Optimization where object files contain intermediate
    representations from multiple compilation units, enabling more aggressive cross-module
    optimization.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/e63a2102-a2b8-4200-b0e2-a56beb21a850@aol.com
bugzilla_url: null
date: '2026-12-29'
is_stub: false
stub_reason: ''
---

This patch addresses an issue in the `ld/testsuite/ld-plugin/lto.exp` script where the `no_lto` variable might be unset when fat LTO is unavailable. This could lead to problems during test list construction. The proposed change initializes `no_lto` alongside other LTO-related variables to ensure consistent behavior.
