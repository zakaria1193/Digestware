---
project: gcc
subsystem: c++/reflection
patch_id: null
tags:
- c++
- reflection
- compiler bug
commit_hash: f445dbff6bd8be2b64cb7daa206896e54ad5e9b0
source_type: github
author: Marek Polacek
headline: 'C++ reflection: Fix constant array and string reflection'
tldr: C++ reflection now correctly identifies constant arrays and strings as objects,
  not variables.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This commit fixes a bug in GCC's C++ reflection implementation related
  to `reflect_constant_array` and `reflect_constant_string`. The `get_reflection_raw`
  function, when invoked to create a `_ZTAX VAR_DECL` for these reflected constants,
  was not passing `REFLECT_OBJECT` as the correct `reflection_kind`. This caused the
  resulting declaration to be misinterpreted as a variable (`VAR_DECL`) rather than
  an object (`OBJECT_DECL`) by subsequent parts of the reflection system, impacting
  functions like `has_identifier` and checks for `is_object` or `is_variable`. The
  fix ensures the correct `reflecti…
primer_glossary:
- term: C++ Reflection
  definition: A C++ feature (partially supported in GCC via extensions) that allows
    a program to inspect and modify its own structure and behavior at runtime or compile
    time. This includes querying type information, members, and properties.
- term: Compile-time reflection
  definition: Reflection that occurs during the compilation process, allowing for
    metaprogramming and code generation based on type information available at compile
    time.
- term: VAR_DECL
  definition: A compiler internal representation for a variable declaration.
- term: OBJECT_DECL
  definition: A compiler internal representation for an object declaration, which
    can encompass variables, functions, and other entities.
- term: Constant expression
  definition: An expression whose value can be determined at compile time.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/f445dbff6bd8be2b64cb7daa206896e54ad5e9b0
date: '2026-11-16'
is_stub: false
stub_reason: ''
---

The C++ reflection mechanism in GCC incorrectly classified reflected constant arrays and strings as variables, deviating from the C++ standard's definition. This led to incorrect behavior in functions like `has_identifier`. This commit corrects the reflection process to properly tag these constructs as `REFLECT_OBJECT`, ensuring that introspection tools and standard-compliant checks behave as expected.
