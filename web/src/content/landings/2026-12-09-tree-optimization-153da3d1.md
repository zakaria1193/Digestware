---
project: gcc
subsystem: tree-optimization
patch_id: null
tags:
- optimization
- vectorization
- SLP
commit_hash: 153da3d1078db47d96156e85a92d94e8a7e8a265
source_type: github
author: Richard Biener
headline: Preserve costs for covered SLP vectorization instances
tldr: Vectorizer now correctly preserves costs associated with SLP instances even
  when parts are pruned.
impact_score: 5
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This patch addresses a cost accounting issue within the SLP (Straight-Line
  Pattern) vectorization pass in GCC. SLP vectorization identifies consecutive instructions
  that can be executed in parallel using vector registers. When basic block vectorization
  is applied to an SLP instance, some of its constituent instructions might be pruned
  if they are not part of a vectorizable pattern or due to other constraints. Previously,
  when the SLP graph roots were processed in a non-topological order, pruning these
  roots could lead to the incorrect discarding of associated costs. The fix involves
  refactori…
primer_glossary:
- term: SLP
  definition: Straight-Line Pattern, an optimization technique in GCC that identifies
    and vectorizes sequences of identical or similar instructions that operate on
    consecutive data elements.
- term: Vectorization
  definition: An optimization process that transforms scalar code (operating on single
    data elements) into vector code (operating on multiple data elements simultaneously
    using special CPU instructions).
- term: Basic Block (BB)
  definition: A sequence of instructions with a single entry point and a single exit
    point. Compilers often analyze and optimize code on a per-basic-block basis.
- term: Cost model
  definition: A component of a compiler optimization pass that estimates the performance
    impact (e.g., execution time, instruction count) of applying a particular transformation.
- term: Profitability analysis
  definition: The process by which an optimizer decides whether applying a specific
    transformation will likely improve performance. This is typically based on a cost
    model.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/153da3d1078db47d96156e85a92d94e8a7e8a265
date: '2026-12-09'
is_stub: false
stub_reason: ''
---

The vectorized SLP (Straight-Line Pattern) analysis previously lost cost information when parts of an SLP instance were pruned during basic block vectorization. This commit refactors the cost collection mechanism to store costs on individual SLP nodes and instances. This ensures that all relevant costs are accurately accumulated by traversing the vectorized SLP graph, improving the profitability analysis for vectorization.
