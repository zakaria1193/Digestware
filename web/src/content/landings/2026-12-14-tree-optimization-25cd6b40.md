---
project: gcc
subsystem: tree-optimization
patch_id: null
tags:
- tree-optimization
- address space
- complex types
commit_hash: 25cd6b40be32c29efed588cc20fb02690bdc4da5
source_type: github
author: Richard Biener
headline: Fix complex type lowering to preserve address-space qualification.
tldr: Complex type lowering now correctly retains address-space qualifiers on component
  accesses.
impact_score: 5
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `extract_component` and `expand_complex_move` functions in GCC's
  tree-optimization passes were not correctly preserving the address-space qualification
  when accessing components of complex types. This commit introduces `inner_type_for_access`
  to determine the correct type of a component, ensuring that the address-space attribute
  is maintained. This fix is crucial for programs that utilize different memory address
  spaces, preventing incorrect code generation when accessing struct or union members
  that reside in specific address spaces.
primer_glossary:
- term: complex type
  definition: In C, a type that represents complex numbers (e.g., `_Complex float`).
    GCC also uses this term for internal representation of aggregate types like structs
    and unions.
- term: lowering
  definition: The process of transforming an intermediate representation (IR) into
    a lower-level one, typically closer to machine code. In GCC, this involves converting
    GENERIC/GIMPLE to RTL.
- term: address space
  definition: A distinct memory region accessible by the processor. Architectures
    can have multiple address spaces (e.g., generic, __far, __near), and variables
    can be placed in specific spaces.
- term: component access
  definition: Accessing a member of an aggregate data type, such as a field in a struct
    or a union.
- term: tree-optimization
  definition: A phase in GCC's compilation pipeline that manipulates the intermediate
    representation (GENERIC/GIMPLE trees) to improve code performance or enable vectorization.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/25cd6b40be32c29efed588cc20fb02690bdc4da5
date: '2026-12-14'
is_stub: false
stub_reason: ''
---

This commit addresses an issue in GCC's complex type lowering where address-space qualifications on component accesses were being lost. By introducing a new helper function `inner_type_for_access` and using it in `extract_component` and `expand_complex_move`, the compiler now preserves the correct address-space information, ensuring that accesses to components of complex types are properly qualified.
