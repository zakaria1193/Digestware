---
project: gcc
subsystem: ipa
patch_id: null
tags:
- optimization
- recursion
- performance
- ipa
- gcc
discussion_id: be8378f6-c24c-45ff-8f0e-3de52fb83d51@hygon.cn
source_type: public_inbox
title: '[RFC] ipa: Reducing the cost of non-tail recursion in tree walks [PR129594]'
headline: 'ipa: Reducing the cost of non-tail recursion in tree walks [PR129594]'
tldr: RFC proposes strategies (recursive inlining, argument sharing, loop conversion)
  to optimize non-tail recursive calls in GCC's tree walks, particularly in 544.n…
proposer: liushengbo <liushengbo@hygon.cn>
consensus: Proposed
outcome: proposed
impact_score: 6
sentiment_score: 7
technical_tradeoffs:
- Recursive inlining vs. code bloat and stack depth.
- Argument passing overhead vs. TLS access overhead.
- Loop conversion with explicit stack vs. simpler recursive calls.
exchanges:
- author: liushengbo
  role: proposer
  position: Proposes an RFC exploring strategies to reduce the cost of non-tail recursive
    calls in GCC's tree walks, using 544.nab_r as an example and investigating recursive
    inlining, argument sharing, and loop conversion.
  quote: 'How should GCC choose between recursive inlining, sharing invariant arguments
    across calls, and turning recursion into a loop with an explicit stack?  I tried
    all three on the same tree walk.


    In searchkdtree in 544.nab_r, GCC already turns the low-child (lo) traversal into
    a loop.  The high-child (hi) call is not in tail position: we still have to process
    the parent before visiting lo.  Only the…'
- author: Richard Biener
  role: reviewer
  position: Acknowledges the proposal and quotes the introductory paragraph, indicating
    review.
  quote: "Hi,\n\nHow should GCC choose between recursive inlining, sharing invariant\n\
    arguments across calls, and turning recursion into a loop with an\nexplicit stack?\
    \  I tried all three on the same tree walk.\n\nIn searchkdtree in 544.nab_r, GCC\
    \ already turns the low-child (lo)\ntraversal into a loop.  The high-child (hi)\
    \ call is not in tail\nposition: we still have to process the parent before visiting\
    \ lo. \nOnl…"
primer_expert: 'This RFC addresses optimization of non-tail recursive calls within
  GCC''s internal tree-walking algorithms, specifically in the context of the 544.nab_r
  SPEC CPU benchmark. The proposal analyzes the function `searchkdtree` where a recursive
  call (`hi`) is not in tail position, leading to argument setup overhead on each
  activation. It explores three distinct optimization avenues: aggressive recursive
  inlining, transforming the recursion into an iterative loop with an explicit stack,
  or optimizing argument passing by sharing invariant state, potentially via thread-local
  storage (TLS). The discus…'
primer_glossary:
- term: IPA
  definition: Interprocedural Analysis, a compiler optimization technique that analyzes
    information across multiple functions or procedures.
- term: non-tail recursion
  definition: A recursive function call where operations must be performed after the
    recursive call returns, preventing the call from being optimized into a simple
    loop.
- term: tree walk
  definition: A common algorithm for traversing tree-like data structures used internally
    by compilers, such as Abstract Syntax Trees (ASTs) or intermediate representations.
- term: 544.nab_r
  definition: A SPEC CPU benchmark focusing on a computational fluid dynamics application,
    often used to test compiler optimization for recursive algorithms.
- term: recursive inlining
  definition: A compiler optimization where a function call is replaced by the body
    of the called function, potentially applied recursively to further calls.
- term: thread-local storage (TLS)
  definition: A mechanism that allows each thread in a multithreaded program to have
    its own private copy of a variable.
- term: -fPIC
  definition: Compiler flag to generate Position-Independent Code, typically used
    for shared libraries, allowing code to be loaded at any memory address.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/gcc/be8378f6-c24c-45ff-8f0e-3de52fb83d51@hygon.cn
bugzilla_url: null
date: '2026-12-16'
is_stub: false
stub_reason: ''
---

Liushengbo proposes an RFC to address the cost of non-tail recursive calls within GCC's tree walk operations, referencing PR129594 and the 544.nab_r benchmark. The proposal explores three optimization strategies: recursive inlining, sharing invariant arguments across calls, and converting recursion into a loop with an explicit stack. Initial analysis on 544.nab_r shows that GCC already optimizes some recursive calls into loops, but non-tail calls still incur overhead. The RFC details experiments with these methods, discussing trade-offs like argument passing versus TLS access.
