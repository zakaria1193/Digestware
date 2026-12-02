---
project: gcc
subsystem: fortran
patch_id: null
tags:
- fortran
- optimization
commit_hash: 46ccccd5576294fddf18c103844f8cc8d4d7f4a5
source_type: github
author: Harald Anlauf
headline: Correct character length for array-valued functions in Fortran
tldr: Fixes an issue where Fortran compilers incorrectly re-derived character lengths
  for array-valued functions of character type.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: In `gfc_conv_expr_descriptor` within `trans-array.cc`, this patch addresses
  an issue related to array-valued functions of character type. The scalarizer pass
  has already determined the correct string length, making subsequent attempts to
  re-derive it redundant and erroneous. The change removes this redundant derivation.
primer_glossary:
- term: scalarizer
  definition: A compiler optimization pass that transforms array operations into equivalent
    scalar operations, often improving performance by enabling more straightforward
    instruction-level parallelism.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/46ccccd5576294fddf18c103844f8cc8d4d7f4a5
date: '2026-11-23'
is_stub: false
stub_reason: ''
---

This commit resolves a problem in the Fortran compiler where the character length of an array-valued function of type character was being re-derived unnecessarily. The scalarizer pass already correctly resolves the string length, so this redundant calculation is removed, preventing potential issues and simplifying the code.
