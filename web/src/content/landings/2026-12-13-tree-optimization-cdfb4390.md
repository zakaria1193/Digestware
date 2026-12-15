---
project: gcc
subsystem: tree-optimization
patch_id: null
tags:
- optimization
- aarch64
- sve
commit_hash: cdfb439066e30099f69a431a1089e9ae21c86725
source_type: github
author: Dominic P
headline: Switch conversion rejects variable-sized types
tldr: Switch conversion optimization now correctly rejects variable-sized types, preventing
  compiler internal errors.
impact_score: 5
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `switch_conversion` pass, which optimizes switch statements by
  replacing them with a jump table or a series of conditional branches, fails when
  attempting to process PHI nodes with variable-sized types (e.g., SVE vectors). These
  variable-sized types cannot be used as static case values. This commit adds a check
  in `switch_conversion::check_final_bb` to detect and reject such PHI nodes, preventing
  an ICE in `assemble_variable`.
primer_glossary:
- term: switch conversion
  definition: A GCC optimization pass that transforms switch statements into more
    efficient constructs, such as jump tables or optimized conditional branches.
- term: SVE
  definition: Scalable Vector Extension. An ARM instruction set extension that provides
    vector processing with a configurable vector length.
- term: PHI node
  definition: In SSA (Static Single Assignment) form, a PHI node is an instruction
    that merges values from different control flow paths. It represents a value that
    could have come from multiple preceding basic blocks.
- term: ICE
  definition: Internal Compiler Error. An unexpected condition within the compiler
    that prevents it from completing the compilation process.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/cdfb439066e30099f69a431a1089e9ae21c86725
date: '2026-12-13'
is_stub: false
stub_reason: ''
---

The switch conversion optimization pass in GCC previously encountered internal compiler errors (ICEs) when encountering variable-sized types, such as SVE (Scalable Vector Extension) vectors or predicates. This was because the optimization relies on storing case values in a static array, which is not feasible for variable-sized types. This change modifies the `check_final_bb` function to detect and reject such PHI nodes with variable-sized types, thus preventing the ICE.
