---
project: gcc
subsystem: tree-optimization
patch_id: null
tags:
- tree-optimization
- vectorization
- compiler bug
commit_hash: 2a648c2f7c2e3f79d3149bb249f0d432ca2a9085
source_type: github
author: Naveen
headline: 'tree-optimization: Check exit counts of if-converted loops [PR129202]'
tldr: Fixes vectorizer issues by rejecting if-converted loops with differing exit
  counts.
impact_score: 5
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `tree-if-conversion` pass in GCC transforms conditional branches
  within loops into predicated instructions. When this pass is applied, it's crucial
  that the control flow graph remains semantically equivalent, particularly concerning
  loop exit conditions. This patch adds a check in `pass_if_conversion::execute` to
  compare the number of loop exits before and after if-conversion. Mismatched exit
  counts indicate a potential control-flow alteration that could break subsequent
  passes like the vectorizer, which relies on predictable loop structures. Rejecting
  such problematic conversions ensures…
primer_glossary:
- term: tree-optimization
  definition: A phase in the GCC compiler where the code is represented in an intermediate,
    tree-like structure. Optimizations are applied to this representation before generating
    lower-level code.
- term: if-conversion
  definition: An optimization technique that transforms conditional branches within
    a loop into predicated instructions, allowing the loop to execute unconditionally
    but only performing operations based on a condition. This can help the vectorizer
    by creating more regular loop bodies.
- term: vectorizer
  definition: A compiler component that attempts to replace scalar operations with
    SIMD (Single Instruction, Multiple Data) instructions, processing multiple data
    elements in parallel for performance gains.
- term: control flow graph
  definition: A graphical representation of the execution flow of a program, where
    nodes represent basic blocks of code and edges represent possible transfers of
    control.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/2a648c2f7c2e3f79d3149bb249f0d432ca2a9085
date: '2026-12-17'
is_stub: false
stub_reason: ''
---

This commit enhances the if-conversion pass in GCC's tree optimizer by checking the number of loop exits. If an if-converted loop has a different number of exit points than the original loop, it is now rejected. This prevents invalid loop structures from being passed to the vectorizer, avoiding potential miscompilations and ensuring correct vectorization.
