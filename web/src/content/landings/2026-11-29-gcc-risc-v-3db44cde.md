---
project: gcc
subsystem: gcc/risc-v
patch_id: null
tags:
- risc-v
- optimization
- performance
commit_hash: 3db44cde59ea85c5f9bb9fb3ad7f775dc75ff578
source_type: github
author: Jeff Law
headline: 'RISC-V: Improves selection between -1 and constants for conditional zeroing'
tldr: New RISC-V instruction split improves conditional zeroing performance.
impact_score: 6
performance_win: true
breaking_change: false
outcome: committed
primer_expert: This patch adds a `define_split` to `config/riscv/zicond.md` to optimize
  the selection between -1 and a constant operand, specifically targeting conditional
  zeroing. It replaces a multi-instruction sequence with a more compact one, improving
  code density and potentially performance. The commit notes that this is an improvement
  over a previous approach and that further work on related PRs (like pr126914) is
  pending. Tested on riscv32/64-elf.
primer_glossary:
- term: RISC-V
  definition: A free and open instruction set architecture (ISA) that is gaining traction
    in embedded systems and high-performance computing.
- term: define_split
  definition: A GCC internal mechanism allowing complex RTL (Register Transfer Language)
    instructions to be broken down into simpler ones during optimization.
- term: RTX
  definition: Register Transfer Language, an intermediate representation used in GCC
    that describes operations on registers and memory.
- term: conditional zeroing
  definition: An operation that sets a register to zero based on a condition, often
    implemented using specific instructions like `czero` on RISC-V.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/3db44cde59ea85c5f9bb9fb3ad7f775dc75ff578
date: '2026-11-29'
is_stub: false
stub_reason: ''
---

This commit introduces a new `define_split` for the RISC-V architecture to optimize the selection between -1 and a constant value, particularly for conditional zeroing operations. The change refactors existing patterns to use a more efficient instruction sequence, reducing instruction count. Benchmarks on x264 show significant instruction savings, although further improvements might be possible.
