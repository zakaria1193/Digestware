---
project: gcc
subsystem: gimple-ssa-sccopy
patch_id: null
tags:
- whitespace
- gimple
commit_hash: 3a30a507e2755d55148dda2e727e0b471b8e6c81
source_type: github
author: Filip Kastl
headline: Fix whitespace in gimple-ssa-sccopy.
tldr: Corrects whitespace inconsistencies in the gimple-ssa-sccopy pass.
impact_score: 1
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This commit cleans up whitespace in `gcc/gimple-ssa-sccopy.cc`. Specifically,
  it replaces eight space characters with a single tab and removes an unnecessary
  newline in the `scc_copy_prop::replace_scc_by_value` function, adhering to established
  coding style guidelines.
primer_glossary:
- term: gimple-ssa-sccopy
  definition: A compiler pass in GCC that performs copy propagation on Gimple SSA
    (Static Single Assignment) form, specifically targeting single-copy assignments.
- term: Gimple
  definition: GCC's internal representation (IR) used after the initial parsing and
    before optimizations that might alter the control flow graph. It's a three-address
    code format.
- term: SSA
  definition: Static Single Assignment form. A representation where every variable
    is assigned exactly once. This simplifies many optimization analyses.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/3a30a507e2755d55148dda2e727e0b471b8e6c81
date: '2026-12-08'
is_stub: true
stub_reason: low_score
---

This commit addresses minor whitespace issues within the gimple-ssa-sccopy pass. It replaces eight spaces with a tab and removes a superfluous newline character in the `scc_copy_prop::replace_scc_by_value` function.
