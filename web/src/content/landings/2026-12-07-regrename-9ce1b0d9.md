---
project: gcc
subsystem: regrename
patch_id: null
tags:
- regrename
- amdgcn
- optimization
- bugfix
commit_hash: 9ce1b0d93b4f3dd1910340fcbf9c11f5f62776d9
source_type: github
author: Andrew Stubbs
headline: 'regrename: Scan operands of unrecognized PLUS addresses'
tldr: regrename now scans unrecognized PLUS addresses to prevent incorrect register
  renaming.
impact_score: 6
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `regrename` pass's `scan_rtx_address` function previously only
  recognized specific forms of PLUS addresses (REG + offset, or specific index/offset
  combinations). This commit extends it to fall back to a generic operand walk for
  any unrecognized PLUS address form. This is motivated by the amdgcn target's ability
  to construct addresses using nested PLUS operations with vector bases and immediate
  offsets, which did not fit the prior patterns. By scanning these unrecognized forms,
  the pass correctly identifies and tracks registers used in address computations,
  preventing incorrect renaming th…
primer_glossary:
- term: regrename
  definition: A compiler optimization pass that renames registers to enable better
    instruction scheduling and code generation. It tracks register definitions and
    uses to ensure correctness after renaming.
- term: RTX
  definition: Representation of Intermediate Language Tree expressions in GCC. RTX
    is a Lisp-like data structure used internally by GCC to represent code during
    various stages of compilation.
- term: PLUS address
  definition: In GCC's internal representation, a 'PLUS' address typically refers
    to an RTX expression representing memory addressing using addition, such as `base_address
    + offset`.
- term: amdgcn
  definition: AMD Graphics Core Next architecture. This refers to the instruction
    set architecture for AMD's GPUs, and GCC supports compiling for it.
- term: SIMT
  definition: Single Instruction, Multiple Threads. A parallel execution model used
    in GPUs where a single instruction operates on multiple data elements concurrently,
    each potentially on a different thread.
- term: register renaming
  definition: A technique used in compilers and processor hardware to eliminate false
    dependencies between instructions that use the same architectural register. It
    involves assigning a unique physical register to each logical register use, enabling
    more parallel execution.
- term: memory fault
  definition: An error condition that occurs when a program attempts to access memory
    in a way that is not permitted by the operating system or hardware, such as accessing
    an invalid address or violating memory protection rules.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/9ce1b0d93b4f3dd1910340fcbf9c11f5f62776d9
date: '2026-12-07'
is_stub: false
stub_reason: ''
---

The register renaming pass (`regrename`) in GCC now scans operands of PLUS addresses that do not match its predefined patterns. This is crucial for targets like amdgcn, where complex address forms involving vector offsets can be created. Previously, such unrecognized addresses would not be scanned, leading to registers used within them being incorrectly renamed, potentially causing memory faults. This fix ensures that all registers involved in address calculations are correctly tracked, even for complex or unusual address structures.
