---
project: gcc
subsystem: loongarch
patch_id: null
tags:
- loongarch
- optimization
- shift
- peephole
commit_hash: 3b5a66ce4354e3386e8a7d3f25b1a6219522f591
source_type: github
author: Jiahao Xu
headline: 'LoongArch: Optimize left-shifting qi/hi/si followed by zero-extend to di'
tldr: Optimizes sequences of left shifts and zero-extensions into a single, more efficient
  instruction on LoongArch.
impact_score: 5
performance_win: true
breaking_change: false
outcome: committed
primer_expert: This patch optimizes patterns like `(unsigned long)((unsigned int)a
  << N)` or `a * (1 << N)` where `a` is a `qi`, `hi`, or `si` type and the result
  is zero-extended to `di`. Previously, this would be generated as a standard shift
  followed by a zero-extension load. The new optimization introduces a dedicated instruction,
  `alsl.wu` (Arithmetic Left Shift Word Unsigned), which performs the shift and zero-extension
  to `di` in a single operation. This is achieved by defining a new `insn` for `*ashlsi3_zero_extend`
  and using `define_split` to break down AND-shift operations into these zero-extended…
primer_glossary:
- term: LoongArch
  definition: A 64-bit RISC ISA developed in China.
- term: qi
  definition: Quadword Integer. In GCC, typically refers to an 8-bit integer type.
- term: hi
  definition: Halfword Integer. In GCC, typically refers to a 16-bit integer type.
- term: si
  definition: Single Integer. In GCC, typically refers to a 32-bit integer type.
- term: di
  definition: Double Integer. In GCC, typically refers to a 64-bit integer type.
- term: zero-extend
  definition: An operation that expands a smaller integer type to a larger one by
    prepending zero bits. For example, zero-extending an 8-bit value to 32 bits will
    place the 8-bit value in the least significant byte and set the other three bytes
    to zero.
- term: peephole optimization
  definition: A compiler optimization technique that examines a short sequence (a
    'peephole') of generated instructions and replaces it with a more efficient equivalent
    sequence.
- term: insn
  definition: Instruction. In GCC's internal representation, this refers to a machine
    instruction.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/3b5a66ce4354e3386e8a7d3f25b1a6219522f591
date: '2026-12-04'
is_stub: false
stub_reason: ''
---

This commit introduces an optimization on the LoongArch architecture that combines left-shifting smaller integer types (`qi`, `hi`, `si`) followed by a zero-extension to a `di` (64-bit) type into a single instruction. For example, a left shift by 2 and a zero-extend to 64-bit is now handled by the `alsl.wu` instruction, which is more efficient than the previous sequence of separate operations. This optimization applies to common patterns like multiplication by powers of two.
