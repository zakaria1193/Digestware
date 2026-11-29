---
project: gcc
subsystem: gcc/testsuite
patch_id: null
tags:
- risc-v
- vectorization
- testing
commit_hash: d3a7f2b23da69b2876bfbfc4e0a5f4b8b3ee9898
source_type: github
author: Jeff Law
headline: Adjust RISC-V vector cost model tests
tldr: RISC-V vectorization tests now use a different cost model flag to pass.
impact_score: 3
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The RISC-V vector cost model was updated, leading to regressions in
  specific autovectorization tests. These tests now require `-fno-tree-vect-cost-model`
  to pass, indicating a change in how vectorization costs are evaluated or weighted
  for these particular scenarios.
primer_glossary: []
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/d3a7f2b23da69b2876bfbfc4e0a5f4b8b3ee9898
date: '2026-11-29'
is_stub: true
stub_reason: low_score
---

Recent changes to the RISC-V vector cost model caused two autovectorization tests to fail. The fix involves adding the `-fno-tree-vect-cost-model` flag to these tests, ensuring they pass by disabling the cost model's influence.
