---
project: gcc
subsystem: gcc
patch_id: null
tags:
- gcc
- c++
- transactions
- documentation
- standardization
discussion_id: 9b4c246c-4cf1-840c-ff4b-b39fa06fdccd@pfeifer.com
source_type: public_inbox
title: Reference for Specification of Transactional Language Constructs for C++?
headline: Reference for Specification of Transactional Language Constructs for C++?
tldr: Seeks an updated, valid reference for the C++ transactional language constructs
  specification used in GCC's libitm.
proposer: Gerald Pfeifer <gerald@pfeifer.com>
consensus: Proposed
outcome: proposed
impact_score: 2
sentiment_score: 7
technical_tradeoffs:
- Updating the reference ensures documentation accuracy and adherence to the correct
  specification.
- Choosing the wrong reference could lead to discrepancies between the documentation
  and the actual implementation.
exchanges:
- author: Gerald Pfeifer <gerald@pfeifer.com>
  role: proposer
  position: Asks for an updated reference for the C++ transactional language constructs
    specification because the current one is defunct.
  quote: "Which reference should we use for \"Specification of Transactional Language\
    \ \nConstructs for C++\"?\n\nhttps://www.open-std.org/jtc1/sc22/wg21/docs/papers/2013/n3725.pdf\
    \ ? Or\nsomething else?"
- author: Jonathan Wakely <jwakely.gcc@gmail.com>
  role: contributor
  position: Responds to the query about the reference for C++ transactional language
    constructs.
  quote: "GCC follows the @uref{https://sites.google.com/site/tmforcplusplus/, Draft\n\
    \  Specification of Transactional Language Constructs for C++ (v1.1)} in its\n\
    \  implementation of transactions.\n\nHowever that site no longer exists."
primer_expert: The GCC libitm library implements C++ transactions based on a specification
  that was once hosted on a Google Sites page. This page is now defunct, prompting
  a search for an official or stable reference, such as WG21 paper N3725, to update
  the documentation.
primer_glossary:
- term: libitm
  definition: GCC's implementation library for transactional memory (TM) in C++.
- term: Transactional Memory (TM)
  definition: A concurrency control mechanism that allows a block of code to execute
    atomically and in isolation, similar to a database transaction.
- term: WG21
  definition: The ISO/IEC JTC1/SC22/WG21 committee, responsible for the C++ programming
    language standard.
- term: N3725
  definition: A specific document (paper) from the C++ standardization committee (WG21)
    related to transactional memory constructs.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/gcc/9b4c246c-4cf1-840c-ff4b-b39fa06fdccd@pfeifer.com
bugzilla_url: null
date: '2026-11-28'
is_stub: false
stub_reason: ''
---

Gerald Pfeifer is seeking an updated and valid reference for the 'Draft Specification of Transactional Language Constructs for C++'. The current reference in GCC's libitm documentation, a Google Sites URL, is no longer active. He is asking for suggestions, possibly pointing to N3725.pdf or another appropriate standard document, to ensure the documentation accurately reflects the specification GCC follows.
