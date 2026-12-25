---
project: gcc
subsystem: m68k
patch_id: null
tags:
- m68k
- gcc
- optimization
- bitops
discussion_id: ay33r94LUFrwI6gE@yury
source_type: public_inbox
title: 'Re: [PATCH] m68k: bitops: Use the builtin __fls() on 68020+'
headline: 'm68k: bitops: Use the builtin __fls() on 68020+'
tldr: Switch m68k bit operations to use the efficient __fls() builtin for improved
  performance.
proposer: Yury Norov <ynorov@nvidia.com>
consensus: Proposed
outcome: proposed
impact_score: 4
sentiment_score: null
technical_tradeoffs:
- Replaces assembly with a builtin, potentially improving maintainability and portability.
- Leverages newer hardware instructions for performance gains on specific processor
  models.
exchanges:
- author: Yury Norov <ynorov@nvidia.com>
  role: proposer
  position: Agrees to the proposed change to use the builtin __fls() function, trusting
    the findings of another contributor. Requests the author to proceed with the optimized
    solution.
  quote: I didn't run the compiler myself, so I have to trust you. Please go ahead
    with the best solution you find.
- author: Tzu-Ching Yang
  role: contributor
  position: Confirms that the builtin __builtin_clzl() with an XOR operation achieves
    the desired result and produces identical output to the proposed assembly code
    in GCC versions 8 through 16. Offers to send a v2 patch.
  quote: "The builtin works with the xor too, and covers both cases in one line:\n\
    \n\treturn __builtin_clzl(x) ^ 31;\n\nGCC 8 to 16 give the same find_bit.o as\
    \ with your asm."
primer_expert: This patch targets the m68k port of GCC, specifically the bit manipulation
  functions. It aims to replace hand-written assembly for finding the most significant
  bit (similar to `fls` or `clz`) with a compiler builtin (`__fls` or `__builtin_clzl`).
  This relies on the `68020+` instruction set which offers more efficient ways to
  perform this operation compared to older or generic implementations, potentially
  improving runtime performance for code that relies on these bitops.
primer_glossary:
- term: bitops
  definition: Operations that manipulate individual bits within a data word, such
    as shifting, masking, or finding the position of the most significant bit.
- term: __fls()
  definition: A compiler intrinsic function that returns the number of the most significant
    bit set in an integer, often optimized to a single hardware instruction on supported
    architectures.
- term: builtin
  definition: A function or symbol provided directly by the compiler, often mapping
    to specialized hardware instructions, that is not part of the standard C library
    but is recognized and optimized by the compiler.
- term: m68k
  definition: A family of 32-bit microprocessors and microcontrollers developed by
    Motorola (now Freescale Semiconductor).
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/gcc/ay33r94LUFrwI6gE@yury
bugzilla_url: null
date: '2026-12-25'
is_stub: false
stub_reason: ''
---

This patch proposes switching bit operation implementations on the m68k architecture to use the builtin __fls() function. This optimization is applicable to 68020 processors and later, aiming to leverage more efficient hardware instructions. The discussion confirms that the builtin can be used effectively with XOR operations to achieve the desired result, with compiler output matching existing assembly.
