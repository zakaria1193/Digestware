---
project: gcc
subsystem: gimple-ssa-pta-constraints
patch_id: null
tags:
- gimple-ssa-pta-constraints
- alias analysis
- vectorization
- bugfix
commit_hash: 16032928a86b6658cb92b94753b6a9d04e056c48
source_type: github
author: Dominic P
headline: 'gimple-ssa-pta-constraints: Correctly set alias unique IDs for aliased
  variables'
tldr: Fixes a bug where DECL_UID was incorrectly overwritten for aliases, leading
  to incorrect vectorization and potential data races.
impact_score: 5
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The commit updates `gimple-ssa-pta-constraints.cc` to use `SET_DECL_PT_UID`
  instead of a direct assignment to `DECL_UID` within the `get_constraint_for_ssa_var`
  function. The original code `DECL_PT_UID (t) = DECL_UID (node->decl);` was problematic
  because `DECL_PT_UID` is a macro that expands to a conditional expression, and assigning
  to it directly while its `pt_uid` field was unset led to overwriting the `DECL_UID`
  of the alias `t`. This shared `DECL_UID` confused the vectorizer (specifically the
  SLP optimizer), which uses `DECL_UID` to distinguish data references, resulting
  in erroneous me…
primer_glossary:
- term: gimple-ssa-pta-constraints
  definition: A compiler pass that generates constraints for the Point-to-Alias (PTA)
    analysis based on the Gimple SSA (Static Single Assignment) intermediate representation.
    PTA determines which memory locations a pointer might point to.
- term: DECL_UID
  definition: A unique identifier assigned to a declaration (variable, function, etc.)
    within the compiler's internal representation. It's used for distinguishing entities.
- term: DECL_PT_UID
  definition: A unique identifier specifically used for alias analysis, often related
    to the type or aliasing properties of a declaration.
- term: vectorizer
  definition: A compiler optimization component that identifies opportunities to perform
    the same operation on multiple data elements simultaneously using SIMD (Single
    Instruction, Multiple Data) instructions.
- term: SLP
  definition: Superword Level Parallelism. A technique used by vectorizers to find
    sequences of identical operations that can be combined into a single vector instruction.
- term: data race
  definition: A concurrency issue where multiple threads access shared data, and at
    least one of the accesses is a write, without proper synchronization, leading
    to unpredictable program behavior.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/16032928a86b6658cb92b94753b6a9d04e056c48
date: '2026-12-07'
is_stub: false
stub_reason: ''
---

This commit corrects a bug in the `gimple-ssa-pta-constraints` pass where the unique identifier for alias analysis (`DECL_PT_UID`) was being improperly handled for aliased variables. Specifically, it was overwriting the `DECL_UID` of an alias with its target's `DECL_UID` before the alias's `pt_uid` was properly set. This led to issues in the vectorizer, which relies on distinct `DECL_UID`s to differentiate memory references, potentially causing incorrect merging of stores and data races in multithreaded scenarios.
