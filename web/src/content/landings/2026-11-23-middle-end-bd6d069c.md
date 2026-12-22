---
project: gcc
subsystem: middle-end
patch_id: null
tags:
- optimization
- control flow
- aarch64
commit_hash: bd6d069ca623fa30d5ad0431c0a1918920763481
source_type: github
author: Kyrylo Tkachov
headline: 'mergediam: New pass merges same-condition diamonds.'
tldr: New GCC pass `mergediam` merges diamond control flow structures with identical
  conditions to improve code generation.
impact_score: 5
performance_win: true
breaking_change: false
outcome: committed
primer_expert: The `mergediam` pass operates on the RTL or GIMPLE CFG before the first
  full threader. It identifies diamonds where the condition of a later diamond is
  identical to a dominating diamond. If the later diamond's arms are empty and its
  PHI arguments are available at the earlier condition's join, the pass moves these
  PHIs to the earlier join. This prevents redundant block duplication and enables
  RTL if-conversion to generate CSEL instructions more effectively. The pass manages
  the loop tree and cleans up the CFG afterward. It's named after merging 'diamonds'
  with identical conditions.
primer_glossary:
- term: diamond control flow
  definition: A control flow graph structure where a single basic block has two distinct
    paths that eventually merge back into a single block. This often arises from conditional
    statements.
- term: jump threading
  definition: An optimization technique that analyzes jump (branch) instructions and,
    if possible, rewrites them to jump directly to the target of the jump's target,
    effectively removing an intermediate jump.
- term: PHI node
  definition: In SSA (Static Single Assignment) form, a PHI node is used at the join
    of control flow paths to indicate which value should be used based on which path
    was taken to reach the join.
- term: RTL
  definition: Register Transfer Language. An intermediate representation used by GCC
    after the initial tree-based optimizations.
- term: if-conversion
  definition: An optimization that transforms conditional branches into conditional
    move or conditional select instructions, reducing control flow complexity.
- term: CFG
  definition: Control Flow Graph. A representation of the control flow of a program,
    where nodes are basic blocks and edges represent possible transfers of control.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/bd6d069ca623fa30d5ad0431c0a1918920763481
date: '2026-11-23'
is_stub: false
stub_reason: ''
---

A new GCC pass, `mergediam`, is introduced to merge diamond control flow structures that share the same condition. This optimization addresses cases where jump threading duplicates blocks, leading to inefficient code. By moving PHI nodes from the later diamond to the earlier one and cleaning up the CFG, the pass enables better code generation, especially for architectures like aarch64 that benefit from conditional select instructions.
