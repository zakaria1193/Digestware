---
project: gcc
subsystem: aarch64
patch_id: null
tags:
- aarch64
- neon
- intrinsics
- optimization
- porting
commit_hash: 6aefeeae79e0ca008ada813e357187eb32621b94
source_type: github
author: Dhruv Chawla
headline: 'aarch64: Port NEON saturating doubling multiply high intrinsics'
tldr: GCC ports NEON saturating doubling multiply high intrinsics to the pragma-based
  framework.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This commit ports a large set of NEON saturating doubling multiply
  high (`vqdmulh`) and reciprocal doubling multiply high (`vqrdmulh`) intrinsics to
  GCC's pragma-based intrinsic framework. It introduces `gimple_sat_mulh` and `gimple_sat_widen_mult`
  helper classes/functions in `aarch64-neon-builtins-base.cc` to handle the various
  forms (scalar, lane, high, signed/unsigned) of these operations at the GIMPLE level.
  Unused type qualifiers and builtins related to these operations are removed. The
  goal is to unify the implementation backend for these complex multiply-accumulate
  and multiply-high op…
primer_glossary:
- term: NEON
  definition: NEON is an advanced SIMD (Single Instruction, Multiple Data) architecture
    extension for ARM processors. It allows for parallel processing of data, significantly
    speeding up multimedia and signal processing tasks.
- term: intrinsics
  definition: Intrinsics are special functions that allow C/C++ code to directly access
    underlying hardware instructions, such as SIMD operations. They provide a way
    to achieve performance close to assembly language while maintaining a higher-level
    programming interface.
- term: pragma-based framework
  definition: A mechanism within the compiler that uses pragmas (compiler directives)
    to define and manage intrinsic functions. This approach helps in organizing and
    implementing intrinsics in a more structured and maintainable way, often abstracting
    target-specific details.
- term: GIMPLE
  definition: GIMPLE is an intermediate representation (IR) used in GCC. It's a simplified,
    three-address code form that facilitates various compiler optimizations.
- term: saturating doubling multiply high
  definition: A type of SIMD operation that multiplies two values, doubles the result,
    and saturates it (clamps it to the maximum or minimum representable value if it
    overflows). The 'high' variant typically refers to operations producing a wider
    result, often taking the higher bits of the full product.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/6aefeeae79e0ca008ada813e357187eb32621b94
date: '2026-11-20'
is_stub: false
stub_reason: ''
---

GCC has ported a significant number of NEON saturating doubling multiply high and reciprocal doubling multiply high intrinsics to the pragma-based framework. This update involves adding new GIMPLE-level implementations and aliases for these operations, consolidating their handling. The changes aim to improve the consistency and maintainability of NEON intrinsic support on aarch64 targets.
