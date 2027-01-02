---
project: gcc
subsystem: gcc/sparc
patch_id: null
tags:
- sparc
- vectorization
- optimization
commit_hash: e7cde7af60ac6cca5c3f88d741f3b3cafa0a99f0
source_type: github
author: Stian Halseth
headline: Sparc VIS4 min/max patterns use standard names.
tldr: Renames VIS4 min/max patterns to standard names, enabling vectorizer to find
  them.
impact_score: 4
performance_win: true
breaking_change: false
outcome: committed
primer_expert: This change renames several vector instruction patterns in the SPARC
  backend's machine description (`sparc.md`) and associated builtin initialization
  (`sparc.cc`). Previously, the VIS4 min/max intrinsics were exposed via non-standard
  pattern names. This commit aligns them with the expected `smin`, `smax`, `umin`,
  `umax` names, enabling the vectorizer pass to recognize and potentially optimize
  code using these intrinsics. The change was verified with specific test cases on
  a SPARC M7.
primer_glossary:
- term: VIS4
  definition: VIS (Visualization) is a set of SIMD (Single Instruction, Multiple Data)
    instructions for SPARC processors. VIS4 refers to the fourth iteration of this
    instruction set.
- term: vectorizer
  definition: A compiler pass that transforms code to use SIMD instructions, performing
    the same operation on multiple data points simultaneously for performance gains.
- term: SPARC
  definition: A RISC (Reduced Instruction Set Computer) instruction set architecture
    developed by Sun Microsystems.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/e7cde7af60ac6cca5c3f88d741f3b3cafa0a99f0
date: '2027-01-01'
is_stub: false
stub_reason: ''
---

The VIS4 min/max patterns in GCC's SPARC backend previously used non-standard names (min, max, minu, maxu). This commit renames them to the standard smin, smax, umin, and umax. This change allows the vectorizer to correctly identify and utilize these patterns, improving performance in vectorization tests.
