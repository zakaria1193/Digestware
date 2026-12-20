---
project: gcc
subsystem: fold-mem-offsets
patch_id: null
tags:
- optimization
- rtl
- bugfix
- aarch64
- arm
commit_hash: dea88f9d13179bd2367143113a1e2e08a8e7cccf
source_type: github
author: Dominic P
headline: 'fold-mem-offsets: Drop fold insns from failed analysis'
tldr: Fixes incorrect memory offset calculations by properly discarding intermediate
  instructions after a failed analysis.
impact_score: 5
performance_win: true
breaking_change: false
outcome: committed
primer_expert: The `fold_offsets` pass in GCC's RTL (Register Transfer Language) optimization
  pipeline now correctly handles failures in `fold_offsets_1`. Previously, if `fold_offsets_1`
  returned false after recursing and pushing fold insns onto `INFO->fold_insns`, these
  insns were not removed. The caller would then treat the offset as zero, but the
  incorrectly accumulated insns would lead to subsequent folding errors, especially
  when combined with the single-use walk's `update_insns`. This patch truncates `INFO->fold_insns`
  and `INFO->fold_agnostic_insns` back to their original lengths upon failure, preven…
primer_glossary:
- term: RTL (Register Transfer Language)
  definition: An intermediate representation used by GCC. It describes the structure
    of the code in terms of basic operations, registers, and memory accesses, forming
    the basis for many optimizations.
- term: fold insns
  definition: Intermediate instructions generated during the process of folding or
    simplifying expressions, particularly memory offsets. These are typically temporary
    and intended to be further processed or eliminated.
- term: single-use walk
  definition: An optimization pass that analyzes and potentially transforms code where
    a particular RTL construct (like a variable or expression) is used only once.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/dea88f9d13179bd2367143113a1e2e08a8e7cccf
date: '2026-12-16'
is_stub: false
stub_reason: ''
---

This commit corrects an issue in the `fold-mem-offsets` pass where failed offset analysis could leave incorrect intermediate instructions in the fold list. When `fold_offsets_1` recursed and then failed, it might leave behind insns that were then incorrectly processed by subsequent passes, leading to missed or wrong offset calculations. The fix ensures that failed analyses cleanly truncate the list of fold insns, preventing incorrect folding and ensuring accurate memory access optimization. This resolves issues on ARM and other architectures where specific memory access patterns trigger this bug.
