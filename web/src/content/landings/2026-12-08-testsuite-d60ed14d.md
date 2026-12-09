---
project: gcc
subsystem: testsuite
patch_id: null
tags:
- testsuite
- vectorization
- x86
- aarch64
- arm
commit_hash: d60ed14de1f154099e10cdb66c35fd8384a0e1e7
source_type: github
author: Torbjörn SVENSSON
headline: 'testsuite: Restrict vect-cmp-cmp-1.c to x86 and AArch64'
tldr: A vectorization test is restricted to x86 and AArch64 architectures due to compilation
  issues on other platforms.
impact_score: 3
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `gcc.dg/tree-ssa/vect-cmp-cmp-1.c` test, which likely targets vectorization
  capabilities, has been found to fail compilation on `arm-none-eabi`. This commit
  restricts its execution to `x86_64`, `i?86`, and `aarch64` platforms where it has
  been verified. This resolves PR128123 by preventing spurious test failures on unsupported
  target configurations.
primer_glossary:
- term: testsuite
  definition: A collection of tests used to verify the correctness and functionality
    of a software system, in this case, the GCC compiler.
- term: vect
  definition: Abbreviation for 'vectorization,' a compiler optimization technique
    that transforms loops to operate on multiple data elements simultaneously using
    specialized CPU instructions.
- term: x86
  definition: A family of instruction set architectures (ISAs) for computer processors,
    widely used in desktop and server computers.
- term: AArch64
  definition: The 64-bit ARM architecture, commonly used in mobile devices and increasingly
    in servers and workstations.
- term: arm-none-eabi
  definition: A target architecture and ABI for bare-metal embedded systems based
    on ARM processors, typically lacking an operating system.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/d60ed14de1f154099e10cdb66c35fd8384a0e1e7
date: '2026-12-08'
is_stub: true
stub_reason: low_score
---

The `vect-cmp-cmp-1.c` test case in the GCC testsuite has been restricted to run only on x86 and AArch64 architectures. This change addresses a compilation failure observed on `arm-none-eabi`, where the test could not produce an executable. By limiting the test's execution, the test suite's stability is maintained, and issues related to cross-architecture compilation are avoided.
