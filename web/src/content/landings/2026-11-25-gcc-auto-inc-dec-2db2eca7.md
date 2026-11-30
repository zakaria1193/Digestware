---
project: gcc
subsystem: gcc/auto-inc-dec
patch_id: null
tags:
- auto-inc-dec
- target-options
- arm
- risc-v
commit_hash: 2db2eca7de881f176ec944339bf2c552600c3170
source_type: github
author: Dominic P
headline: 'auto-inc-dec: Recomputes decision table per function for accurate target
  option handling'
tldr: Auto-inc-dec pass now reinitializes its target-specific decision table for each
  function.
impact_score: 5
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `auto-inc-dec` pass relies on a `HAVE_{PRE,POST}_*` macro-driven
  decision table, initialized once per TU. However, these macros can be target-option
  dependent (e.g., `TARGET_32BIT` on ARM, `XTheadMemIdx` on RISC-V). When target switches
  occur within a TU (e.g., `target("thumb")`), the cached table becomes stale. This
  commit clears and refills the table via `init_decision_table` on every `execute`
  call, adding a few dozen stores per function but ensuring correctness across target
  variants.
primer_glossary:
- term: auto-increment/decrement addressing
  definition: A CPU addressing mode that automatically updates a register (e.g., an
    address pointer) after accessing memory, often used for efficient array traversal.
- term: translation unit (TU)
  definition: A single source file after preprocessing, which the compiler processes
    as one unit.
- term: target option
  definition: Compiler flags or settings that specify the target architecture, instruction
    set, or operating system, influencing code generation.
- term: RISC-V
  definition: A free and open instruction set architecture (ISA) that is gaining traction
    in embedded systems and high-performance computing.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/2db2eca7de881f176ec944339bf2c552600c3170
date: '2026-11-25'
is_stub: false
stub_reason: ''
---

The auto-increment/decrement addressing pass previously computed its decision table once per translation unit. This led to incorrect behavior on architectures like ARM and RISC-V where target options affecting addressing modes (e.g., `TARGET_32BIT`, `XTheadMemIdx`) can change between functions. The pass now recomputes this table at the start of each function, ensuring correct selection of pre/post-modify addressing based on the current function's target specifics.
