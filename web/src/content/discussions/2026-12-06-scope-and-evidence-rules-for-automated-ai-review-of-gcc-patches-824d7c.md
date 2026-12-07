---
project: gcc
subsystem: gcc
patch_id: null
tags:
- gcc
- AI
- code review
- automation
- process
discussion_id: CAFULd4aC2R80utfETFSrh-N2TkF8HuL2PNK7gA5Gq43w2kJbww@mail.gmail.com
source_type: public_inbox
title: '[RFC] Scope and evidence rules for automated AI review of GCC patches'
headline: Scope and evidence rules for automated AI review of GCC patches
tldr: Proposal to define scope and evidence rules for AI review bots to ensure they
  focus on patch correctness, not open-ended audits.
proposer: Uros Bizjak <ubizjak@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 6
sentiment_score: null
technical_tradeoffs:
- Classifying AI findings limits the scope of review, potentially increasing contributor
  efficiency but risking the omission of broader code quality issues.
- Requiring concrete evidence for blocking AI findings ensures focus but might be
  difficult for AI to consistently provide for subtle issues.
exchanges:
- author: Uros Bizjak
  role: proposer
  position: Proposes clear rules for AI review bots, emphasizing that findings must
    be classified and blocking issues require concrete evidence, to prevent open-ended
    audits.
  quote: 'I would like to propose some simple rules.


    Principles:


    A patch is judged on whether it fixes its stated problem without introducing regressions.'
- author: Uros Bizjak
  role: proposer
  position: Classifies findings into A (patch defect), B (directly affected), C (pre-existing),
    and D (unsubstantiated), with only A and B eligible to block.
  quote: 'Classification of findings (tools should label them):


    A. Patch defect: the patch is wrong, incomplete for its stated goal, or regresses
    something. May block.'
- author: Uros Bizjak
  role: proposer
  position: Requests configuration changes for review tools, limiting blocking findings
    to A and B, requiring evidence for blocking issues, and stating reachability.
  quote: 'Requests for the review tool configuration:


    Only class A and B findings may be marked as blocking. Class C findings go into
    a separate non-blocking section, if reported at all.'
primer_expert: This RFC aims to establish guidelines for AI-driven code review within
  the GCC project, specifically addressing the 'scope' problem of tools like Sashiko.
  The core proposal is to categorize AI findings into 'patch defects' (blocking),
  'directly affected' (potentially blocking), 'pre-existing' (non-blocking follow-ups),
  and 'unsubstantiated' (ignorable). This aims to prevent AI from becoming an unbounded
  audit, ensuring that contributors are not burdened with investigating issues unrelated
  to their submitted changes.
primer_glossary: []
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/gcc/CAFULd4aC2R80utfETFSrh-N2TkF8HuL2PNK7gA5Gq43w2kJbww@mail.gmail.com
bugzilla_url: null
date: '2026-12-06'
is_stub: false
stub_reason: ''
---

This RFC proposes rules for AI review bots like Sashiko in GCC, arguing that they currently lack scope awareness and can flag unrelated issues, burdening contributors. The proposal suggests classifying findings into 'patch defect,' 'directly affected,' 'pre-existing,' and 'unsubstantiated,' with only the first two being potentially blocking and requiring concrete evidence.
