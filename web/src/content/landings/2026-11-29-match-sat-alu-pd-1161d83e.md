---
project: gcc
subsystem: match-sat-alu.pd
patch_id: null
tags:
- optimization
- pattern matching
- arithmetic
commit_hash: 1161d83ea43cce9607c1b2f8b1d94868411d5ace
source_type: github
author: Daniel Petrovic
headline: Match folded signed SAT_ADD immediates [PR128948]
tldr: Pattern matching for signed saturating add with immediate operands now handles
  folded overflow checks, improving optimization.
impact_score: 5
performance_win: true
breaking_change: false
outcome: committed
primer_expert: In `match-sat-alu.pd`, new predicates `signed_integer_add_nonnegative_imm`
  and `signed_integer_sat_add_nonnegative_imm_overflow` are introduced. Additionally,
  `signed_integer_sat_add` is augmented with new alternatives to handle the folded
  overflow checks resulting from the removal of the XOR sign test for nonnegative
  immediates, as caused by commit 610ffda1010f (PR115392). This fix ensures that patterns
  for signed saturating addition with immediate operands are correctly matched even
  after such folding optimizations.
primer_glossary:
- term: match-sat-alu.pd
  definition: A file containing pattern matching definitions for saturating arithmetic
    logic unit (ALU) operations, used by the GCC compiler for optimization.
- term: saturating arithmetic
  definition: Arithmetic operations that clamp the result to a maximum or minimum
    value if it exceeds the representable range, instead of overflowing or underflowing.
- term: immediate operand
  definition: A constant value directly embedded within an instruction, rather than
    being fetched from memory or a register.
- term: pattern matching
  definition: A compiler technique used to identify specific code structures or sequences
    that can be replaced by more efficient code or intrinsics.
- term: folding
  definition: An optimization technique where constant expressions or function calls
    with constant arguments are evaluated at compile time.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/1161d83ea43cce9607c1b2f8b1d94868411d5ace
date: '2026-11-29'
is_stub: false
stub_reason: ''
---

This commit enhances pattern matching in `match-sat-alu.pd` to correctly recognize folded signed saturating-add operations involving immediate values. A previous change (commit 610ffda1010f) inadvertently caused the signed saturating-add matcher to miss expressions where the XOR sign test for a nonnegative immediate was folded away. New predicates and alternatives have been added to accommodate these folded checks, ensuring that such operations can be optimized effectively.
