---
project: gcc
subsystem: gcc/codeview
patch_id: null
tags:
- codeview
- debugging
- gcc
commit_hash: 20fced83e85aa64212c05b57142add3f6cb25a1a
source_type: github
author: Oleg Tolmatcev
headline: 'codeview: Prevent infinite recursion for unnamed class member functions'
tldr: Fixes infinite recursion when generating debug info for unnamed class member
  functions.
impact_score: 5
performance_win: false
breaking_change: false
outcome: committed
primer_expert: When generating CodeView debug info for a member function of an unnamed
  class, the `LF_MFUNCTION` record references the class type. If the class itself
  is still under construction (i.e., `get_type_num_struct` is called recursively),
  this can lead to infinite recursion. This patch modifies `get_type_num_struct` to
  return a forward reference (e.g., for `<unnamed-tag>`) when called recursively for
  a structure being built. This breaks the recursion, allowing the debugger to resolve
  the type correctly once the full definition is emitted.
primer_glossary:
- term: CodeView
  definition: A proprietary debug information file format developed by Microsoft,
    commonly used with Visual C++ and supported by GCC for Windows targets.
- term: LF_MFUNCTION
  definition: A CodeView debug information type record representing a member function
    of a class or structure.
- term: unnamed class
  definition: A class declared without a specific tag name, often defined inline within
    a variable declaration.
- term: forward reference
  definition: In debug information, a placeholder for a type or symbol that has not
    yet been fully defined. It allows other parts of the code to refer to the type
    before its complete definition is available.
- term: structs_in_progress
  definition: A data structure within GCC's CodeView emitter that tracks the set of
    structures currently being defined during type generation.
discussion_id_link: null
bugzilla_pr: null
series_id: 'gcc:codeview: fix infinite recursion for unnamed class member functions'
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/20fced83e85aa64212c05b57142add3f6cb25a1a
date: '2026-12-07'
is_stub: false
stub_reason: ''
---

This commit resolves an issue in GCC's CodeView emitter that caused infinite recursion when generating debug information for member functions of unnamed classes. The problem occurred because a member function's type information referred to its class before the class's structure was fully defined. The fix ensures that a forward reference is returned for structures under construction, preventing the recursion and allowing correct debug information to be generated.
