---
project: gcc
subsystem: range-op
patch_id: null
tags:
- gcc
- cleanup
- optimization
commit_hash: fbf1a9af1e8c817bf5738493192920c71bc62da7
source_type: github
author: Kael Andrew Franco
headline: Remove unused function from range optimization pass
tldr: Removes an unused C++ function `has_pointer_operand_p` from the range optimization
  pass.
impact_score: 1
performance_win: false
breaking_change: false
outcome: committed
primer_expert: In `gcc/range-op.cc`, the `has_pointer_operand_p` function was declared
  but not used, likely because the related code paths involving `summary_cast_reg`
  and `relation_to_code` were removed in a previous change (possibly related to PR115428).
  This commit removes the unused function to silence compiler warnings and maintain
  a cleaner codebase within the middle-end's range optimization pass.
primer_glossary:
- term: Range optimization
  definition: A compiler optimization pass that analyzes and potentially transforms
    code involving ranges, which can represent intervals of values or array indices.
- term: Middle-end
  definition: The intermediate stage of a compiler, typically operating on an intermediate
    representation (IR) of the code after parsing (front-end) and before code generation
    (back-end). Optimizations are often performed here.
- term: PR (Problem Report)
  definition: A unique identifier for a bug report or feature request submitted to
    a software project, such as GCC.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/fbf1a9af1e8c817bf5738493192920c71bc62da7
date: '2026-12-19'
is_stub: true
stub_reason: low_score
---

The function `has_pointer_operand_p` in the range optimization pass of GCC was flagged by Clang's `-Wunused-function` warning. Since its related functionality (`summary_cast_reg`/`relation_to_code`) has been removed, this function is now obsolete. Its removal cleans up the codebase and resolves the compiler warning.
