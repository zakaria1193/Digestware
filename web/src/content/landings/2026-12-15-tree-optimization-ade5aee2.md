---
project: gcc
subsystem: tree-optimization
patch_id: null
tags:
- gcc
- optimization
- SSA
- compiler bug
commit_hash: ade5aee2224d5c6b4ff7b6ebfd073af5e2cad658
source_type: github
author: Richard Biener
headline: Fix PRE phi-translation to pass predecessor information correctly
tldr: Corrects a bug in the PRE optimization pass that could lead to miscompilation
  by passing incorrect predecessor information.
impact_score: 6
performance_win: false
breaking_change: false
outcome: committed
primer_expert: In `tree-ssa-pre.cc`, the `phi_translate_1` function's call to `get_representative_for`
  for REFERENCE processing was missing the `pred` argument. This prevented `get_representative_for`
  from correctly determining the representative value, potentially leading to an incorrect
  SSA form. This commit adds the `pred` argument to the call, resolving a miscompilation
  issue related to the PRE pass.
primer_glossary:
- term: PRE optimization pass
  definition: A compiler optimization pass that performs optimizations within specific
    regions of code. It aims to simplify control flow and improve code efficiency
    by restructuring code.
- term: phi-translation
  definition: The process of converting control flow graph (CFG) merge points (phi
    nodes) into SSA (Static Single Assignment) form, which simplifies analysis and
    optimization.
- term: SSA form
  definition: Static Single Assignment form, an intermediate representation where
    every variable is assigned exactly once. This form is beneficial for many compiler
    optimizations.
- term: get_representative_for
  definition: A function likely involved in determining the most appropriate value
    for a variable at a given point in the SSA graph, considering control flow.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/ade5aee2224d5c6b4ff7b6ebfd073af5e2cad658
date: '2026-12-15'
is_stub: false
stub_reason: ''
---

The Per-Region (PRE) optimization pass in GCC had a latent bug where the `phi_translate_1` function failed to pass the correct predecessor information to `get_representative_for` when processing references. This could lead to incorrect SSA form and potential miscompilations. This fix ensures that the predecessor is correctly passed, resolving a PR concerning incorrect SSA form.
