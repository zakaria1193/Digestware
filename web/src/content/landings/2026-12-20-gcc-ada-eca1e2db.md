---
project: gcc
subsystem: gcc/ada
patch_id: null
tags:
- ada
- semantics
- compiler bug
commit_hash: eca1e2dbf0f1e6597cf27f2f816a0d6af8d12dc6
source_type: github
author: Eric Botcazou
headline: 'Ada: Minor correction to latest change'
tldr: Corrects two Ada semantic analysis functions to use `Has_Enabled_Aspect` instead
  of `Has_Aspect`.
impact_score: 3
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This commit corrects a minor issue in the Ada front-end related to
  PR ada/129685. In `exp_ch3.adb`, the function `Expand_N_Full_Type_Declaration.Build_Master`
  and in `sem_ch3.adb`, `Access_Definition`, the predicate `Has_Aspect` was being
  used. This has been replaced with `Has_Enabled_Aspect` to correctly handle aspects
  that are enabled, preventing potential misinterpretations during semantic analysis.
primer_glossary:
- term: Ada
  definition: A high-level, statically typed, imperative, and object-oriented high-performance
    programming language, standardized by ISO/IEC.
- term: semantic analysis
  definition: The phase of a compiler that checks the meaning and logical consistency
    of a program according to the language's rules, after the syntax has been parsed.
    This includes type checking and ensuring operations are valid.
- term: aspect
  definition: In Ada, aspects are attributes or properties that can be associated
    with types, objects, or other program entities to specify their behavior or characteristics.
- term: Has_Aspect
  definition: A predicate function in GCC's Ada front-end that checks for the presence
    of any aspect on a given entity.
- term: Has_Enabled_Aspect
  definition: A predicate function in GCC's Ada front-end that checks for the presence
    of an aspect that is currently enabled or active.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/eca1e2dbf0f1e6597cf27f2f816a0d6af8d12dc6
date: '2026-12-20'
is_stub: true
stub_reason: low_score
---

This commit makes a small correction to the Ada front-end of GCC, addressing a bug in semantic analysis related to aspect handling. Specifically, in the `Expand_N_Full_Type_Declaration.Build_Master` and `Access_Definition` functions, the incorrect predicate `Has_Aspect` was being called. This has been replaced with `Has_Enabled_Aspect` to ensure that only aspects that are actually enabled are considered, aligning with the intended logic and fixing PR ada/129685.
