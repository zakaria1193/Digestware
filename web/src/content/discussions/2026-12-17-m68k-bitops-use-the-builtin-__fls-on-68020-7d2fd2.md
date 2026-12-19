---
project: gcc
subsystem: m68k
patch_id: null
tags:
- m68k
- gcc
- bitops
- optimization
discussion_id: 20261217103218.2626381-1-shingekinocore@gmail.com
source_type: public_inbox
title: 'Re: [PATCH] m68k: bitops: Use the builtin __fls() on 68020+'
headline: 'm68k: bitops: Use the builtin __fls() on 68020+'
tldr: Use the __builtin_clzl function for bit operations on m68k to improve performance
  and code size.
proposer: Tzu-Ching Yang <shingekinocore@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 3
sentiment_score: null
technical_tradeoffs:
- Replaces specific assembly with a compiler intrinsic, potentially reducing maintainability
  burden for assembly code but relying on the compiler to generate optimal code.
- The built-in function may have different performance characteristics than the hand-tuned
  assembly, though the proposer indicates equivalent output from GCC 8-16.
exchanges:
- author: Tzu-Ching Yang <shingekinocore@gmail.com>
  role: proposer
  position: Proposes using the __builtin_clzl function, which he found to be equivalent
    to the asm version and cover both compile-time and runtime cases in a single line.
    He asks for agreement to send a v2.
  quote: "The builtin works with the xor too, and covers both cases in one line:\n\
    \n\treturn __builtin_clzl(x) ^ 31;\n\nGCC 8 to 16 give the same find_bit.o as\
    \ with your asm."
- author: Yury Norov
  role: contributor
  position: Suggested switching compile-time users to the builtin and runtime to a
    more efficient __asm__ implementation. His suggestion is now being refined by
    the proposer.
  quote: "Tzu-Ching, meanwhile, we can switch compile-time users to the builtin\n\
    version, and switch runtime to the more efficient\n\n\t__asm__(\"bfffo %1{#0,#0},%0\"\
    \n\t\t: \"=d\" (cnt)\n\t\t: \"dm\" (x));\n\treturn cnt ^ 31;"
primer_expert: This patch refactors bit operation functions within the m68k target
  for GCC. It replaces custom __asm__ implementations with the compiler's built-in
  `__builtin_clzl` (count leading zeros), which is available on 68020+ processors.
  The goal is to simplify the code and potentially improve its efficiency by leveraging
  the compiler's knowledge of intrinsics.
primer_glossary: []
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/gcc/20261217103218.2626381-1-shingekinocore@gmail.com
bugzilla_url: null
date: '2026-12-17'
is_stub: false
stub_reason: ''
---

This patch proposes using the built-in __fls() function, which is equivalent to __builtin_clzl, for bit operations on m68k processors with 68020 or later. This aims to improve code size and potentially performance by leveraging compiler intrinsics instead of custom assembly or slower alternatives.
