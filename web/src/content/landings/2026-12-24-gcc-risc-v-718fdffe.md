---
project: gcc
subsystem: gcc/risc-v
patch_id: null
tags:
- risc-v
- optimization
- test
commit_hash: 718fdffea40b45fbc3469c3d907972191bf0d79e
source_type: github
author: Eldar Osmanovic
headline: RISC-V test `vsetvl-23.c` disables crossjumping
tldr: RISC-V test `vsetvl-23.c` now disables crossjumping to ensure test correctness.
impact_score: 2
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This commit adds `-fno-crossjumping` to the compilation flags for `gcc.target/riscv/rvv/vsetvl/vsetvl-23.c`.
  At optimization level `-O2`, crossjumping (a CFG cleanup pass) merges identical
  code blocks, specifically the jump targets from switch cases 1 and 3. This results
  in fewer `vsetvli` instructions than the test expects, as it aims to verify the
  `vsetvl` pass's output before other optimizations. Disabling crossjumping ensures
  the test focuses solely on the `vsetvl` pass's behavior, similar to how scheduling
  is already disabled.
primer_glossary:
- term: RISC-V
  definition: An open-source instruction set architecture (ISA) that is gaining traction
    in various computing domains.
- term: vsetvl
  definition: A RISC-V Vector extension instruction that sets the vector length and
    configuration.
- term: Crossjumping
  definition: A compiler optimization that merges basic blocks in the control flow
    graph that have identical successor blocks and code bodies.
- term: CFG
  definition: Control Flow Graph, a representation of all execution paths in a program,
    where nodes are basic blocks and edges represent control flow transfers.
- term: -O2
  definition: A GCC optimization level that enables a comprehensive set of optimizations,
    including those that affect control flow and instruction scheduling.
discussion_id_link: null
bugzilla_pr: null
series_id: 'gcc:risc-v: add -fno-crossjumping to vsetvl-23.c'
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/718fdffea40b45fbc3469c3d907972191bf0d79e
date: '2026-12-24'
is_stub: true
stub_reason: low_score
---

The RISC-V test `vsetvl-23.c` now explicitly disables the crossjumping optimization with `-fno-crossjumping`. This is because at `-O2`, crossjumping merges identical code tails in switch cases, leading to fewer `vsetvli` instructions than the test expects. The test is designed to verify the `vsetvl` pass emits one `vsetvli` per switch case, not to check the behavior of later CFG cleanup passes like crossjumping.
