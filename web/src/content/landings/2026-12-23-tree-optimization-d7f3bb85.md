---
project: gcc
subsystem: tree-optimization
patch_id: null
tags:
- optimization
- vectorization
- signed integer
commit_hash: d7f3bb85e82ed7a067322ed774bc9ebc34abb3db
source_type: github
author: Jakub Jelinek
headline: 'vect-patterns, math-opts: Don''t optimize non-mode precision saturated
  ops'
tldr: GCC stops trying to optimize saturated arithmetic operations that don't match
  the type's precision.
impact_score: 6
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This patch addresses an issue in `tree-vect-patterns.cc` and `tree-ssa-math-opts.cc`
  where saturated arithmetic recognition (`vect_recog_sat_add_pattern`, `build_saturation_binary_arith_call_and_replace`)
  was applied to types that do not have explicit mode precision (`!type_has_mode_precision_p`).
  These saturated operations are intended for types that precisely map to a machine
  mode. Applying them to types that truncate or extend values without specific mode
  backing can lead to incorrect results. The fix guards the pattern recognition with
  `type_has_mode_precision_p` or punts if the condition…
primer_glossary:
- term: saturated arithmetic
  definition: Arithmetic operations where the result is clamped to a maximum or minimum
    value if it exceeds the representable range of the data type, rather than wrapping
    around.
- term: mode precision
  definition: Refers to whether a C++ type (like `_BitInt(N)`) precisely corresponds
    to a machine mode (like `SImode` or `DImode`). Types with mode precision can be
    directly represented by hardware registers and operations.
- term: vectorization
  definition: An optimization technique that allows the compiler to perform the same
    operation on multiple data elements simultaneously, typically using SIMD (Single
    Instruction, Multiple Data) instructions.
- term: tree-ssa
  definition: Static Single Assignment form. An intermediate representation used in
    compilers that makes data-flow analysis easier by ensuring each variable is assigned
    exactly once.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/d7f3bb85e82ed7a067322ed774bc9ebc34abb3db
date: '2026-12-23'
is_stub: false
stub_reason: ''
---

This commit prevents GCC's vectorization and math optimization passes from attempting to optimize saturated arithmetic operations (like `IFN_SAT_ADD`) when the operation's precision does not match the type's precision. Recognizing these operations for types without mode precision can lead to incorrect code. The fix involves adding checks in `tree-vect-patterns.cc` and `tree-ssa-math-opts.cc` to ensure compatibility or punt on the optimization.
