---
project: gcc
subsystem: genautomata
patch_id: null
tags:
- risc-v
- scheduler
- build
- assertion
commit_hash: 2dc0c6802c3fbd0642b565e8931eca53f41f28b1
source_type: github
author: Jin Ma
headline: Assert computed reservation codes are nonnegative
tldr: Ensures genautomata does not generate negative indices for instruction reservation
  codes.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `genautomata` tool, specifically in `output_dfa_insn_code_func`
  within `genautomata.cc`, computes reservation codes for instruction scheduling.
  The DFA cache uses -1 for uncomputed entries. This commit asserts that the computed
  reservation code assigned by `genattrtab` is non-negative before it's cached. This
  was exposed by RISC-V scheduler code where a bypass matching all producers could
  lead to an inferred negative index after inlining, triggering `-Werror` on subscript
  -1.
primer_glossary:
- term: genautomata
  definition: A GCC tool that generates finite automata for instruction scheduling
    and other pattern matching tasks based on machine description attributes.
- term: reservation code
  definition: A numerical identifier assigned to a specific instruction's resource
    requirements within a processor's pipeline, used by the scheduler to manage resource
    allocation.
- term: DFA cache
  definition: A cache used in the instruction scheduler to store pre-computed information
    about instruction states, often indexed by reservation codes. Uncomputed entries
    are typically marked with a sentinel value like -1.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/2dc0c6802c3fbd0642b565e8931eca53f41f28b1
date: '2026-12-06'
is_stub: false
stub_reason: ''
---

A regression in the scalar atomic fix for a RISC-V CPU caused `genautomata` to generate negative reservation codes, leading to a build failure. This commit adds an assertion to ensure that computed reservation codes are always non-negative before being cached. This addresses issues where inlining might cause the compiler to infer a negative index at fallback lookups, particularly in scheduler code.
