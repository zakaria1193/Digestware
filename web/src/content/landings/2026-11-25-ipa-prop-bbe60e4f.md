---
project: gcc
subsystem: ipa-prop
patch_id: null
tags:
- optimization
- ipa
- bugfix
commit_hash: bbe60e4f1178e172f1fe4d8f3e49ff0c3de72be1
source_type: github
author: Dominic P
headline: Fix assert in ipa_analyze_virtual_call_uses to use comparison.
tldr: Corrected an assertion in IPA property analysis to use comparison instead of
  assignment.
impact_score: 3
performance_win: false
breaking_change: false
outcome: committed
primer_expert: In `ipa-prop.cc`, the `ipa_analyze_virtual_call_uses` function contained
  an assertion `assert(pii->otr_type = OBJ_TYPE_REF);`. This commit changes it to
  `assert(pii->otr_type == OBJ_TYPE_REF);`, fixing a logical error where an assignment
  was being incorrectly used as a condition.
primer_glossary:
- term: IPA property analysis
  definition: A part of GCC's Interprocedural Analysis that determines and propagates
    properties of program elements, such as types and values, across function calls.
- term: assert
  definition: An assertion is a statement that must be true at a certain point in
    a program. If the condition is false, the program typically terminates with an
    error, helping to catch bugs during development.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/bbe60e4f1178e172f1fe4d8f3e49ff0c3de72be1
date: '2026-11-25'
is_stub: true
stub_reason: low_score
---

An assertion in the `ipa_analyze_virtual_call_uses` function within the IPA property analysis pass was incorrectly written to assign a value rather than compare it. This commit corrects the assertion to use the equality operator (`==`), aligning it with a similar check for `otr_token` and ensuring the analysis logic accurately reflects the intended condition.
