---
project: gcc
subsystem: fortran
patch_id: null
tags:
- fortran
- compiler bug
- memory management
commit_hash: 0bc2c6eeb6edf74fe182e4c7cfe47c62cbb66966
source_type: github
author: Paul Thomas
headline: 'Fortran: Fixes for derived type finalizers expose further issues'
tldr: Corrects multiple bugs in Fortran derived type finalizer handling, preventing
  ICEs and memory leaks.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This commit refactors `gfc_resolve_finalizers` and `gfc_free_symbol`
  in GCC's Fortran frontend. It corrects how finalizers are resolved for parameterized
  derived types (PDTs) by addressing symbol lookup when `proc_sym` is null and by
  ensuring the `f2k_derived` namespace is correctly shared. Additionally, it fixes
  a memory leak in `gfc_free_symbol` related to private PDT namespaces. These changes
  are relevant to toolchain developers working on Fortran name resolution and memory
  management within the compiler.
primer_glossary:
- term: ICE
  definition: Internal Compiler Error, a condition where the compiler crashes due
    to an unrecoverable internal state.
- term: PDT
  definition: Parameterized Derived Type, a Fortran construct that allows derived
    types to have parameters, similar to templates in C++.
- term: finalizer
  definition: A special procedure in Fortran that is automatically called when a derived
    type instance goes out of scope or is deallocated, similar to a destructor in
    C++.
- term: namespace
  definition: In this context, a scope or container for names of components within
    a derived type, used to organize and differentiate members.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/0bc2c6eeb6edf74fe182e4c7cfe47c62cbb66966
date: '2026-12-27'
is_stub: false
stub_reason: ''
---

This commit addresses several issues found in the handling of Fortran derived type finalizers. Previously, a fix for one problem inadvertently caused finalizers of non-imported PDT instances to be dropped. It also failed to share the correct namespace for extended types and leaked memory when finalizers were removed. These problems are now resolved by correctly accessing symbols from the symtree, sharing the template's namespace, and ensuring proper memory deallocation.
