---
project: gcc
subsystem: m68k
patch_id: null
tags:
- gcc
- m68k
- performance
- builtin
- assembly
discussion_id: 20261213072819.2694518-1-shingekinocore@gmail.com
source_type: public_inbox
title: 'Re: [PATCH] m68k: bitops: Use the builtin __fls() on 68020+'
headline: 'm68k: bitops: Use the builtin __fls() on 68020+'
tldr: Discussion on performance impact of using __fls() builtin vs. assembly for m68k
  bit operations, with conflicting results from AI and manual testing.
proposer: Yury Norov <ynorov@nvidia.com>
consensus: Needs Revision
outcome: needs_revision
impact_score: 4
sentiment_score: 4
technical_tradeoffs:
- Using a compiler builtin for potential code size and portability benefits versus
  using hand-optimized assembly for maximum performance. The discussion highlights
  a conflict where performance claims using the builtin are contradicted by compiler
  output analysis.
exchanges:
- author: Yury Norov <ynorov@nvidia.com>
  role: proposer
  position: Inquires about raw performance numbers and AI calculations for the `__fls()`
    builtin versus assembly, questioning a reported 2% overhead.
  quote: 'So, 2% sounds like a noise for this test, in my past experience...

    Can you please share raw numbers here, or ask your AI to calculate

    t-statistics?'
- author: Daniel Palmer
  role: contributor
  position: Provides AI-generated performance measurements from an Amiga 4000, showing
    a 2.16% slowdown with the `__fls()` builtin and requesting confirmation on compiler
    version.
  quote: 'Sorry for the delay. I wired up my AI (claude fable 5.2) up to the

    Amiga 4000 and asked it to measure before and after 10 times with

    reboots in-between and do the calculations,

    it was really verbose so I have tried to cut this down to just the

    parts that seem relevant:


    after vs before: +2.16%, Welch t = 28.5 (df 17.4), n = 10 boots each;

    every "after" boolt is slower than every "before" boot.'
- author: Tzu-Ching Yang <shingekinocore@gmail.com>
  role: reviewer
  position: States that GCC versions 8 through 16 generate identical assembly code
    for both the `__fls()` builtin and the provided assembly, suggesting the issue
    might not be compiler-generated code.
  quote: "The builtin works with the xor too, and covers both cases in one line:\n\
    \n\treturn __builtin_clzl(x) ^ 31;\n\nGCC 8 to 16 give the same find_bit.o as\
    \ with your asm."
primer_expert: This patch proposes using the `__fls()` builtin for `find_last_bit`
  on m68k, but the discussion has devolved into a debate about performance regressions.
  Yury Norov suspects the reported slowdowns are noise, while Daniel Palmer presents
  AI-measured data showing a slowdown. Tzu-Ching Yang counters that recent GCC versions
  (8-16) emit identical assembly for both the builtin and the assembly equivalent,
  questioning the validity of the performance claims or the compiler version used
  for testing.
primer_glossary:
- term: __fls()
  definition: A GCC builtin function that returns the number of leading zeros in an
    integer, often used to find the position of the most significant bit.
- term: m68k
  definition: A family of 16/32-bit microprocessors developed by Motorola. In this
    context, it refers to the target architecture for which compiler optimizations
    are being discussed.
- term: builtin
  definition: A function provided directly by the compiler, often optimized for specific
    architectures and available without explicit inclusion of a header file.
- term: assembly
  definition: Low-level programming language that is very close to machine code. It
    is often hand-written for performance-critical sections of code.
series_id: 20261213072819.2694518-1-shingekinocore@gmail.com
series_role: cover
series_parts: []
url: https://inbox.sourceware.org/gcc/ayLAE2gDYMPNG-i3@yury
bugzilla_url: null
date: '2026-12-16'
is_stub: false
stub_reason: ''
---

This thread discusses the performance implications of using the builtin `__fls()` function versus a hand-written assembly instruction for bit operations on m68k processors. One participant shared AI-generated results suggesting a performance degradation with the builtin, while another participant (Tzu-Ching) notes that GCC 8 to 16 produce identical assembly for both approaches, implying the issue might lie elsewhere or be compiler version-specific.
