---
project: gcc
subsystem: fortran
patch_id: null
tags:
- fortran
- diagnostics
- constants
commit_hash: c28a6dbe682ddedfb866c8c66b4905fc73124c65
source_type: github
author: Harald Anlauf
headline: Fortran sets locus for C_NULL_PTR, C_NULL_FUNPTR constants
tldr: GFortran now sets source location information for intrinsic constants C_NULL_PTR
  and C_NULL_FUNPTR.
impact_score: 3
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This commit modifies `symbol.cc` in the Fortran frontend to use `gfc_current_locus`
  when generating symbols for `C_NULL_PTR` and `C_NULL_FUNPTR`. This ensures that
  these synthesized intrinsic constants, originating from the `ISO_C_BINDING` module,
  have associated source location information, which is a prerequisite for the recently
  introduced range-based diagnostics in gfortran.
primer_glossary:
- term: locus
  definition: In compiler terminology, the source code location (file, line number,
    column number) of a particular token, expression, or statement. It is essential
    for reporting accurate error and warning messages.
- term: range-based diagnostics
  definition: A feature in compilers that allows error and warning messages to precisely
    indicate a range of source code, not just a single line or column. This provides
    more context to the developer.
- term: named constant
  definition: A symbolic name given to a constant value. In Fortran, intrinsic modules
    like `ISO_C_BINDING` provide predefined named constants.
- term: ISO_C_BINDING
  definition: A standard Fortran intrinsic module that provides interoperability with
    C procedures and data types. It defines constants like `C_NULL_PTR` and `C_NULL_FUNPTR`.
- term: GFortran
  definition: The Fortran compiler within the GCC suite.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/c28a6dbe682ddedfb866c8c66b4905fc73124c65
date: '2026-12-07'
is_stub: true
stub_reason: low_score
---

To support range-based diagnostics in GFortran, source location information (locus) must be consistently set for all entities, including synthesized named constants. This commit ensures that `C_NULL_PTR` and `C_NULL_FUNPTR` from the `ISO_C_BINDING` module have their locus properly defined using `gfc_current_locus`. A new test case verifies this change.
