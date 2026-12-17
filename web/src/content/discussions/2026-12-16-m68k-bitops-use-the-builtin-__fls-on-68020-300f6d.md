---
project: gcc
subsystem: m68k
patch_id: null
tags:
- performance
- m68k
- compiler
- optimization
discussion_id: ayLAE2gDYMPNG-i3@yury
source_type: public_inbox
title: 'Re: [PATCH] m68k: bitops: Use the builtin __fls() on 68020+'
headline: 'm68k: bitops: Use the builtin __fls() on 68020+'
tldr: A discussion about performance regressions observed after a patch to use the
  __fls() builtin on m68k targets, with testing on GCC16.
proposer: Yury Norov <ynorov@nvidia.com>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Potential performance improvement from using a builtin vs. observed regression.
- Impact of compiler version on generated code quality.
exchanges:
- author: Yury Norov
  role: proposer
  position: Questions the performance impact of a patch using `__fls()` on m68k, requesting
    raw numbers and mentioning potential code generation issues with GCC14.
  quote: 'So, 2% sounds like a noise for this test, in my past experience...

    Can you please share raw numbers here, or ask your AI to calculate

    t-statistics?'
- author: Daniel Palmer
  role: contributor
  position: Provides detailed benchmark results from an Amiga 4000 using GCC16, showing
    a slight performance degradation after the patch, and confirms the compiler version
    used.
  quote: "Sorry for the delay. I wired up my AI (claude fable 5.2) up to the\nAmiga\
    \ 4000 and asked it to measure before and after 10 times with\nreboots in-between\
    \ and do the calculations,\nit was really verbose so I have tried to cut this\
    \ down to just the\nparts that seem relevant:\n\n<clanker>\n  find_last_bit, random-filled\
    \ bitmap, A4000 (68060), mean ns/call per boot\n\n  +------------l----------------+--------…"
primer_expert: This discussion revolves around a patch for the m68k backend that replaces
  bitwise operations with the `__fls()` builtin, likely for performance. The core
  of the exchange is a disagreement over the observed performance impact. Daniel Palmer's
  measurements on an Amiga 4000 with GCC16 show a regression, prompting Yury Norov
  to question the methodology and compiler version, alluding to known GCC14 code generation
  issues.
primer_glossary:
- term: m68k
  definition: A family of 32-bit microprocessors developed by Motorola.
- term: bitops
  definition: Bitwise operations, which manipulate individual bits of data.
- term: __fls()
  definition: A C standard library function that returns the index of the most significant
    bit set in an integer. Often implemented with hardware intrinsics for performance.
- term: builtin
  definition: A function or macro provided by the compiler that is not part of the
    standard C library but offers optimized or specific functionality.
- term: regression
  definition: A decline in performance or functionality after a code change.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/gcc/ayLAE2gDYMPNG-i3@yury
bugzilla_url: null
date: '2026-12-16'
is_stub: false
stub_reason: ''
---

Yury Norov questions performance results from Daniel Palmer regarding a patch that uses the `__fls()` builtin for m68k targets. Palmer provides detailed benchmark data from an Amiga 4000 using GCC16, showing a slight performance degradation after the patch. Norov asks for raw numbers or t-statistics, and also inquires about compiler versions, mentioning potential code generation issues with GCC14.
