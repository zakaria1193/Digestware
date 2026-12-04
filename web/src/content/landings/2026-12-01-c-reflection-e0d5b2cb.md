---
project: gcc
subsystem: c++/reflection
patch_id: null
tags:
- c++
- reflection
- templates
- bugfix
commit_hash: e0d5b2cba1358c58fc365066fbfc151cb28d93c6
source_type: github
author: Marek Polacek
headline: Fix reflection splices and partial ordering in C++ templates
tldr: Corrects template declaration merging and partial ordering for C++ reflection
  splices, fixing crashes and improving diagnostics.
impact_score: 5
performance_win: false
breaking_change: false
outcome: committed
primer_expert: 'This patch resolves issues in C++ reflection where `SPLICE_SCOPE`
  nodes were incorrectly handled during template declaration merging (`duplicate_decls`)
  and partial ordering. For merging, `make_splice_scope` incorrectly set `SPLICE_SCOPE`
  as its own canonical type, preventing structural comparison. This is fixed by using
  `SET_TYPE_STRUCTURAL_EQUALITY` and updating `structural_comptypes`. For partial
  ordering, `splice-specifier` is correctly identified as a non-deduced context in
  `pt.cc` and `unify`, preventing crashes when processing template parameters like
  `typename [: ^^T :] x`.'
primer_glossary:
- term: C++ reflection
  definition: A feature that allows a program to inspect and modify its own structure
    and behavior at runtime. In GCC, this refers to experimental support for compile-time
    reflection capabilities.
- term: splice
  definition: A mechanism within C++ reflection that allows a placeholder in a template
    declaration to be expanded or replaced with actual code or types.
- term: template declaration merging
  definition: The process by which the compiler combines multiple declarations of
    the same template that appear in different scopes or translation units.
- term: partial ordering
  definition: A process used by the C++ compiler to determine which of several template
    specializations or overloads is the most specific match for a given set of arguments.
- term: non-deduced context
  definition: A part of a template declaration (like a parameter type) where template
    argument deduction is not performed.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/e0d5b2cba1358c58fc365066fbfc151cb28d93c6
date: '2026-12-01'
is_stub: false
stub_reason: ''
---

This commit addresses two issues in GCC's C++ reflection support related to template parameter deduction and merging. Firstly, it fixes a bug where template declarations with reflection splices were not correctly merged in `duplicate_decls` because equivalent splices were compared as unequal. The fix involves using structural equality for splices and updating `structural_comptypes` to handle `SPLICE_SCOPE`. Secondly, it corrects a crash during partial ordering when a splice-specifier appears in a non-deduced context, aligning with the C++ standard's definition.
