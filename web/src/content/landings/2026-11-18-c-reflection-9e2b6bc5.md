---
project: gcc
subsystem: c++/reflection
patch_id: null
tags:
- c++
- reflection
- compiler bug
commit_hash: 9e2b6bc537048c322052cdd9472440172b762bf1
source_type: github
author: Marek Polacek
headline: 'c++/reflection: fix ICE with template_arguments_of'
tldr: Resolves an Internal Compiler Error (ICE) in reflection by correctly stripping
  BASELINKs when evaluating template arguments.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `eval_template_arguments_of` function in `gcc/cp/reflect.cc` was
  not stripping `BASELINK` nodes when processing template arguments. This omission
  caused an ICE, specifically in the context of C++26 reflection, when encountering
  certain template argument structures. The fix ensures that `BASELINK` nodes are
  removed, aligning the evaluation with expected compiler behavior and resolving PR128850.
primer_glossary:
- term: Internal Compiler Error (ICE)
  definition: A severe error that causes the compiler to terminate unexpectedly. It
    indicates a bug within the compiler itself.
- term: Reflection
  definition: A C++ language feature (proposed for C++26) that allows programs to
    inspect and manipulate their own structure, types, and metadata at runtime or
    compile time.
- term: BASELINK
  definition: A GIMPLE intermediate representation construct, potentially related
    to base class linkage or references in C++ templates, which was being improperly
    handled in reflection. Stripping it means removing or resolving its effect before
    further processing.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/9e2b6bc537048c322052cdd9472440172b762bf1
date: '2026-11-18'
is_stub: false
stub_reason: ''
---

An Internal Compiler Error (ICE) in GCC's reflection implementation has been fixed by addressing how template arguments are evaluated. The `eval_template_arguments_of` function previously failed to strip `BASELINK` nodes, leading to a crash. This change ensures these nodes are correctly handled, resolving the ICE and passing a new test case that exposes the issue.
