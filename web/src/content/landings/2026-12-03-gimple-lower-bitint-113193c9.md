---
project: gcc
subsystem: gimple-lower-bitint
patch_id: null
tags:
- optimization
- bugfix
commit_hash: 113193c951e6b0c9065cf41a4cc3cbd73d3b5c04
source_type: github
author: Jakub Jelinek
headline: 'bitintlower: Fix ICE on lowered IFN_BITEXPAND'
tldr: Resolves an Internal Compiler Error (ICE) in bitintlower by ensuring proper
  SSA updates after lowering IFN_BITEXPAND.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `gimple-lower-bitint` pass lowers `IFN_BITEXPAND` operations. When
  these operations are lowered using temporary arrays, the corresponding `vdefs`/`vuses`
  need to be updated in the SSA graph. However, the `IFN` itself is `const`, and previously,
  the SSA update was deferred. This commit adds a call to `update_ssa(TODO_update_ssa_only_virtuals)`
  at the end of the pass if any `IFN_BITEXPAND` calls were lowered, ensuring that
  `walk_aliased_vdefs` later in the pass encounters valid SSA names instead of `VAR_DECL`s,
  thus fixing an ICE.
primer_glossary:
- term: IFN_BITEXPAND
  definition: An intermediate representation (IR) instruction in GCC that likely represents
    bit expansion operations, possibly for bit-integers.
- term: SSA
  definition: Static Single Assignment form. A representation where every variable
    is assigned exactly once, simplifying many compiler analyses and optimizations.
- term: vdefs/vuses
  definition: Virtual definitions and uses. In SSA, these represent values that might
    not have a concrete SSA name yet, often related to memory aliasing or complex
    control flow.
- term: Internal Compiler Error (ICE)
  definition: A severe error within the compiler itself, indicating a bug in the compiler's
    logic rather than in the user's code. Often results in the compilation process
    aborting.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/113193c951e6b0c9065cf41a4cc3cbd73d3b5c04
date: '2026-12-03'
is_stub: false
stub_reason: ''
---

Lowering IFN_BITEXPAND instructions, which use temporary arrays, can lead to an Internal Compiler Error (ICE) because the instruction itself is const and thus lacks vops. This commit ensures that after lowering these calls, `update_ssa` is invoked with `TODO_update_ssa_only_virtuals` if any such lowering occurred. This correctly handles the virtual definitions and uses introduced by the temporary arrays, preventing the ICE.
