---
project: gcc
subsystem: gcc/tree-optimization
patch_id: null
tags:
- gcc
- optimization
- performance
- switch statement
commit_hash: 369b3893ad7218dbdd62dc3b7a57e4c47036ff93
source_type: github
author: Sendao Yan
headline: Optimize switch lowering by deferring it for data-dependent switches.
tldr: Improves performance by deferring switch lowering for data-dependent switches,
  preventing unnecessary code bloat and cache misses.
impact_score: 6
performance_win: true
breaking_change: false
outcome: committed
primer_expert: To improve performance (specifically for benchmarks like 548.exchange2_r,
  where digits_2 grew 20% and performance suffered 4-6%), this patch introduces `pass_lower_switch_early`.
  This new pass runs before `cse_sincos` and only lowers `GIMPLE_SWITCH` statements
  whose controlling value is invariant in their innermost loop. Switches outside any
  natural loop or with data-dependent conditions are still subject to later lowering
  passes or handled by late threaders. This contrasts with the previous approach (post-r17-6332-gc9609467230d5d)
  where all switches were deferred to late threaders, potential…
primer_glossary:
- term: switch lowering
  definition: The process of transforming a `GIMPLE_SWITCH` statement, which represents
    a multi-way branch based on a value, into simpler control flow structures like
    conditional branches (if-else chains) or jump tables.
- term: GIMPLE_SWITCH
  definition: GCC's intermediate representation for a switch statement.
- term: threaders
  definition: Refers to optimization passes that analyze and transform control flow
    graphs, often used for tasks like loop optimizations or analyzing code paths.
    'Late threaders' implies passes that run later in the optimization pipeline.
- term: invariant
  definition: In the context of loops, a value or expression is invariant if it does
    not change its value during the execution of the loop.
- term: CSE
  definition: Common Subexpression Elimination. An optimization that identifies identical
    expressions computed multiple times and replaces subsequent computations with
    the result of the first computation.
- term: i-cache misses
  definition: Instruction cache misses. Occur when the CPU needs to fetch an instruction
    from main memory because it's not present in the faster instruction cache, leading
    to performance degradation.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/369b3893ad7218dbdd62dc3b7a57e4c47036ff93
date: '2026-11-28'
is_stub: false
stub_reason: ''
---

This commit refines GCC's switch lowering strategy to improve performance, particularly for complex state-machine-like switches. Previously, all switches were deferred to late threaders, which could lead to code duplication and performance degradation (e.g., 4-6% on specific benchmarks). A new early switch lowering pass is introduced that only lowers switches whose controlling value is invariant within their innermost loop. Data-dependent switches and those in straight-line code are still handled by late threaders or early lowering, respectively, balancing optimization benefits with code visibility for other passes.
