---
project: gcc
subsystem: gcc/simplify-rtx
patch_id: null
tags:
- optimization
- volatile
- risc-v
commit_hash: 1efd3c41bf05d5580229a7a9cf7a36035342ded3
source_type: github
author: Dominic P
headline: 'simplify-rtx: Preserves volatile reads in smax (-A, A) to abs (A) folding'
tldr: GCC optimization pass prevents incorrect folding of volatile reads into abs()
  calls.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `simplify-rtx.cc` pass `simplify_binary_operation_1` for `SMAX`
  used to fold `smax (-A, A)` to `abs (A)`. This overlooked side effects on `A` if
  it was a volatile memory read. This commit adds a `!side_effects_p` check on the
  negated operand before performing the fold, preserving volatile accesses as seen
  in PR126726.
primer_glossary:
- term: smax
  definition: A GCC internal representation (RTX) for a select maximum operation,
    often optimized into conditional moves or other efficient instructions.
- term: volatile read
  definition: A memory access that must not be optimized away or reordered by the
    compiler, typically used for memory-mapped I/O or shared memory where external
    factors can change the value.
- term: RTX
  definition: Register Transfer Language, an intermediate representation used in GCC
    that describes operations on registers and memory.
- term: folding
  definition: The compiler's process of simplifying expressions or patterns in the
    intermediate representation into a more efficient form.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/1efd3c41bf05d5580229a7a9cf7a36035342ded3
date: '2026-11-28'
is_stub: false
stub_reason: ''
---

The smax (-A, A) to abs (A) optimization in simplify-rtx incorrectly dropped volatile reads. This change ensures that the negated operand's side effects are checked before folding, preventing volatile memory accesses from being lost and reordered. New tests verify the fix for cases involving volatile integer reads.
