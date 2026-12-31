---
project: gcc
subsystem: gcc
patch_id: null
tags:
- c++
- conformance
- compiler
discussion_id: CAGWvnykXfJZp5h9s53DAHkNVRiU3hZ_a3tqKQcF4pNpMEtO9MA@mail.gmail.com
source_type: public_inbox
title: C++ Standard conformance analysis by Chad Brewbaker
headline: C++ Standard conformance analysis by Chad Brewbaker
tldr: Analysis compares G++ 16.2 and Clang++ 23.1.8 against a draft C++ standard using
  restricted grammars.
proposer: David Edelsohn <dje.gcc@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 3
sentiment_score: null
technical_tradeoffs:
- The analysis uses a restricted grammar, which may not capture all real-world C++
  code behavior or edge cases.
exchanges:
- author: David Edelsohn <dje.gcc@gmail.com>
  role: proposer
  position: Presents an analysis comparing G++ 16.2 and Clang++ 23.1.8 against a draft
    C++ standard, noting the findings are interesting despite potential inaccuracies
    in the encoded rules table.
  quote: 'The encoded rules table may not accurately represent the draft

    standard, but interesting nonetheless.'
primer_expert: This analysis compares two major C++ compilers (GCC and Clang) against
  a draft of the C++ standard. It focuses on conformance using a specific, limited
  subset of the C++ grammar. While not a full language test suite, it aims to identify
  specific areas of divergence or agreement between the compilers and the evolving
  standard.
primer_glossary:
- term: Clang++
  definition: The C++ compiler frontend for the LLVM project.
- term: C++ standard
  definition: The official specification for the C++ programming language, defining
    its syntax, semantics, and libraries. Draft standards represent pre-publication
    versions.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/gcc/CAGWvnykXfJZp5h9s53DAHkNVRiU3hZ_a3tqKQcF4pNpMEtO9MA@mail.gmail.com
bugzilla_url: null
date: '2026-12-30'
is_stub: false
stub_reason: ''
---

This discussion presents an analysis comparing the conformance of G++ 16.2 and Clang++ 23.1.8 to a draft C++ standard. The comparison utilizes programs composed of selected, restricted grammars. The findings, presented via a GitHub Gist, highlight potential discrepancies or interesting observations in how each compiler adheres to the draft standard.
