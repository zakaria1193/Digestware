---
project: gcc
subsystem: gcc/libgomp
patch_id: null
tags:
- gcc
- libgomp
- gpu offloading
- optimization
- bugfix
commit_hash: 5e1ec5a25c3462e626731e1176ce9e6c62f5498c
source_type: github
author: Thomas Schwinge
headline: Fix 'ompdevlow' pass removing clobber before basic block end
tldr: A bug in the 'ompdevlow' pass that incorrectly removed clobbers has been fixed,
  resolving segmentation faults in GPU offloading.
impact_score: 6
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `ompdevlow` pass in `gcc/omp-offload.cc`, responsible for lowering
  OpenMP constructs for device offloading, had a latent bug introduced by r246550
  (related to SIMD region privatization). This bug caused it to incorrectly remove
  a clobber instruction prematurely within a basic block, particularly when an addressable
  local variable was inlined into an SIMD loop. This commit corrects `execute_omp_device_lower`
  by ensuring the pass steps back appropriately before removing the clobber, thereby
  preserving necessary state and preventing segfaults seen in NVIDIA PTX compilation
  and in new test ca…
primer_glossary:
- term: ompdevlow
  definition: A GCC GIMPLE (intermediate representation) pass that lowers OpenMP constructs
    for execution on target devices, such as GPUs.
- term: GIMPLE
  definition: GCC's internal three-address intermediate representation, used between
    the parsing and optimization stages. It simplifies code for analysis and transformation.
- term: Clobber
  definition: In compiler optimization, a 'clobber' refers to a register or memory
    location whose value might be changed by an instruction. Compilers track clobbers
    to ensure that important values are not lost.
- term: Basic block
  definition: A sequence of instructions with a single entry point and a single exit
    point. Control flow only enters at the beginning and leaves at the end.
- term: NVIDIA GPU code offloading
  definition: The process of compiling and running parts of a program on NVIDIA GPUs,
    typically using frameworks like OpenMP or CUDA, to accelerate computation.
- term: Fortran DO CONCURRENT
  definition: A Fortran construct that specifies a loop whose iterations can be executed
    in any order or in parallel, suitable for offloading to accelerators.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/5e1ec5a25c3462e626731e1176ce9e6c62f5498c
date: '2026-12-14'
is_stub: false
stub_reason: ''
---

A segmentation fault occurring during the 'ompdevlow' GIMPLE pass, particularly with NVIDIA GPU code offloading and Fortran DO CONCURRENT constructs, has been resolved. The issue stemmed from the pass incorrectly removing a clobber (a value that may be overwritten) before the end of a basic block. This fix adjusts the pass to retain the clobber information correctly, preventing crashes and resolving test failures.
