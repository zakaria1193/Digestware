---
project: gcc
subsystem: match.pd
patch_id: null
tags:
- optimization
- compiler-internals
commit_hash: fbc5bba244ffe4ab32f6488c6e7abdd986df12e3
source_type: github
author: Kyrylo Tkachov
headline: 'match.pd: Fold comparisons involving constants derived from comparisons.'
tldr: Improves constant folding for comparisons where one side is the result of another
  comparison.
impact_score: 6
performance_win: true
breaking_change: false
outcome: committed
primer_expert: The `match.pd` file, specifically the `x ==/!= (typeof x)(x CMP CST)`
  pattern in `fold-const.cc`, has been expanded to handle all six comparison operators.
  The previous implementation only handled `==` and `!=`. This change introduces `comparison_result_p`
  to determine the outcome (0 or 1) of the inner comparison `(x CMP CST)` with constants
  0 and 1. The outer comparison is then simplified based on these outcomes, effectively
  folding expressions like `a != (a > 1)` into `a != 0` for certain types.
primer_glossary:
- term: match.pd
  definition: A file within GCC that defines patterns for expression simplification
    and optimization, particularly in the tree-SSA optimization passes.
- term: constant folding
  definition: A compiler optimization technique where expressions involving only constants
    are evaluated at compile time rather than runtime.
- term: tree-ssa
  definition: GCC's internal representation for code after initial parsing and before
    code generation. SSA (Static Single Assignment) form is a key intermediate representation
    used for many optimizations.
- term: comparison operator
  definition: Operators used to compare two values, such as equal to (`==`), not equal
    to (`!=`), greater than (`>`), less than (`<`), etc.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/fbc5bba244ffe4ab32f6488c6e7abdd986df12e3
date: '2026-10-15'
is_stub: false
stub_reason: ''
---

This commit enhances the GCC pattern matcher's ability to perform constant folding for complex comparisons. It extends the logic for folding expressions like `x == (typeof x)(x CMP CST)` to cover all six comparison operators (`==`, `!=`, `<`, `<=`, `>`, `>=`). This allows the compiler to simplify expressions where a variable is compared against a value that is itself derived from a comparison with constants.
