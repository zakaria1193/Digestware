---
project: gcc
subsystem: loongarch
patch_id: null
tags:
- loongarch
- optimization
- division
commit_hash: ffe994c14f2b1c9fdd09456e1fb407657f07900f
source_type: github
author: Guo Jie
headline: 'LoongArch: Optimize signed division by a power of two'
tldr: Improves performance of signed division by powers of two on LoongArch by using
  a more efficient instruction sequence.
impact_score: 6
performance_win: true
breaking_change: false
outcome: committed
primer_expert: 'GCC typically expands signed division by 2^n using the formula `(x
  < 0) ? x + (2^n - 1) : x` followed by an arithmetic right shift. On LoongArch, this
  was previously expanded into a lengthy sequence involving `maskeqz`/`masknez`, an
  OR operation, and a materialized constant for `2^n - 1`. This was inefficient, especially
  when `2^n - 1` could not be encoded as a small immediate. This patch replaces that
  sequence with a more direct method: it calculates the adjustment using right shifts
  and then adds it to the original value before the final arithmetic right shift.
  This new sequence is shorter…'
primer_glossary:
- term: LoongArch
  definition: A RISC-based instruction set architecture developed in China.
- term: signed division
  definition: Division where the sign of the dividend is taken into account, resulting
    in a signed quotient.
- term: arithmetic right shift
  definition: A bitwise shift operation that moves bits to the right. For signed numbers,
    the sign bit is replicated to fill the vacated positions, preserving the sign
    of the number.
- term: immediate
  definition: A constant value embedded directly within an instruction, as opposed
    to being fetched from memory or a register.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/ffe994c14f2b1c9fdd09456e1fb407657f07900f
date: '2026-11-05'
is_stub: false
stub_reason: ''
---

This commit optimizes the generation of code for signed division by a power of two on the LoongArch architecture. Previously, GCC generated a complex sequence involving conditional moves, masks, and constants. The new implementation uses a simplified sequence of arithmetic right shifts and additions, which is more efficient and avoids issues with large constants. This optimization results in shorter and faster code for this common operation.
