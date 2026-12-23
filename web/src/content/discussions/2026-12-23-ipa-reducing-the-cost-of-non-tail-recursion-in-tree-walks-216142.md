---
project: gcc
subsystem: ipa
patch_id: null
tags:
- gcc
- ipa
- optimization
- recursion
- performance
discussion_id: 97d16e1f-3c07-4fb7-9092-200f7c17e9db@hygon.cn
source_type: public_inbox
title: 'Re: [RFC] ipa: Reducing the cost of non-tail recursion in tree walks [PR129594]'
headline: 'ipa: Reducing the cost of non-tail recursion in tree walks'
tldr: Proposes using inlining predicates and a depth estimate to improve IPA's cost
  estimation for recursive calls, showing significant estimated time savings in a
  s…
proposer: liushengbo <liushengbo@hygon.cn>
consensus: Proposed
outcome: proposed
impact_score: 6
sentiment_score: null
technical_tradeoffs:
- Improved accuracy of IPA cost estimation for recursive calls versus the complexity
  of implementing and verifying the new predicate and depth-based logic.
- Potential for more aggressive inlining due to better cost estimation, which could
  lead to increased code size or register pressure if not carefully managed.
exchanges:
- author: liushengbo <liushengbo@hygon.cn>
  role: proposer
  position: Proposes using inlining predicates and a depth estimate to improve IPA's
    cost estimation for recursive calls, demonstrating significant estimated time
    savings in a specific example.
  quote: This RFC introduces a change to IPA's cost estimation for recursive function
    calls, specifically addressing non-tail recursions in tree walks. The author refactored
    an initial RFC to use inlining predicates instead of an extra size allowance,
    which reduced tree walk costs and exposed an issue in costing recursive inlining
    for searchkdtree. The proposed change improves the estimation of growth and…
primer_expert: This RFC improves the cost model for interprocedural analysis (IPA)
  in GCC, specifically how it handles recursive function calls during tree walks.
  It refines the estimation of inlined code growth and potential time savings by leveraging
  inlining predicates and a depth estimation for recursive calls, aiming to provide
  more accurate costings for optimization decisions.
primer_glossary: []
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/gcc/97d16e1f-3c07-4fb7-9092-200f7c17e9db@hygon.cn
bugzilla_url: null
date: '2026-12-23'
is_stub: false
stub_reason: ''
---

This RFC introduces a change to IPA's cost estimation for recursive function calls, specifically addressing non-tail recursions in tree walks. The author refactored an initial RFC to use inlining predicates instead of an extra size allowance, which reduced tree walk costs and exposed an issue in costing recursive inlining for searchkdtree. The proposed change improves the estimation of growth and time savings by considering direct self-calls and recursive inlining, with experimental results showing substantial improvements in estimated performance for a specific benchmark.
