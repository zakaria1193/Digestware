---
project: gcc
subsystem: bitintlower
patch_id: null
tags:
- bitintlower
- compiler bug
- GIMPLE
commit_hash: 471f3deea47f15ca4166bb09fd077714ac6e1d1a
source_type: github
author: Jakub Jelinek
headline: 'bitintlower: Unshare what is passed to force_gimple_operand_gsi [PR129540]'
tldr: Fixes miscompilation in bitintlower by unsharing subexpressions before GSI gimplification.
impact_score: 5
performance_win: false
breaking_change: false
outcome: committed
primer_expert: In GCC's middle-end, GIMPLE is an intermediate representation. The
  `bitintlower` pass handles the lowering of arbitrary-precision integers. This patch
  addresses a situation where expressions passed to `force_gimple_operand_gsi` might
  have subexpressions that are shared with other statements in the GIMPLE tree. If
  these shared subexpressions are modified during the gimplification process by `force_gimple_operand_gsi`
  or related functions, it can lead to incorrect behavior in other statements that
  reference the same subexpression. The fix involves explicitly calling `unshare_expr`
  on these pote…
primer_glossary:
- term: bitintlower
  definition: A GCC compiler pass responsible for lowering operations on arbitrary-precision
    integers (bitints) into standard GIMPLE operations.
- term: GIMPLE
  definition: GCC's internal intermediate representation, a three-address code format
    used for performing optimizations before generating machine code.
- term: gimplification
  definition: The process of converting GCC's GENERIC representation into the GIMPLE
    intermediate representation.
- term: subexpression
  definition: A part of a larger expression that can be evaluated independently. In
    compilers, subexpressions can sometimes be shared across different statements
    for efficiency.
- term: unshare_expr
  definition: A compiler function that ensures an expression or subexpression is no
    longer shared, creating a distinct copy if necessary. This prevents modifications
    to one instance from affecting others.
- term: force_gimple_operand_gsi
  definition: A function used in GCC to ensure that an expression is in a valid GIMPLE
    operand form, performing necessary transformations (gimplification) if it is not.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/471f3deea47f15ca4166bb09fd077714ac6e1d1a
date: '2026-12-17'
is_stub: false
stub_reason: ''
---

This commit resolves a miscompilation issue in GCC's bitintlower pass related to PR129540. The problem arises because subexpressions can be shared across statements, and the gimplification process can alter these shared subexpressions. By calling `unshare_expr` on potentially shared subexpressions before they are passed to `force_gimple_operand_gsi`, this patch ensures that modifications during gimplification do not affect other parts of the code, thus preventing incorrect code generation.
