---
project: gcc
subsystem: testsuite
patch_id: null
tags:
- testsuite
- x86
- AVX
commit_hash: de1cc5eefa41024e01cf566de40a2f5b42314042
source_type: github
author: Iain Sandoe
headline: 'testsuite, x86: Add target requirements for run and assemble tests.'
tldr: x86 test suite updated to specify AVX, AVX2, and AVX512 requirements for relevant
  tests.
impact_score: 3
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This commit adds target requirements for AVX, AVX2, and AVX512 instruction
  sets to various x86 test cases in `gcc/testsuite`. These tests likely involve intrinsic
  functions or specific code generation patterns that depend on these advanced SIMD
  extensions, ensuring they are only run on appropriate microarchitectures.
primer_glossary:
- term: x86
  definition: A family of instruction set architectures originating from the Intel
    8086 microprocessor. Modern CPUs from Intel and AMD largely implement this architecture.
- term: AVX
  definition: Advanced Vector Extensions, a set of SIMD instructions for x86 processors
    that improve performance for floating-point-intensive applications. AVX2 and AVX512
    are subsequent, more advanced versions.
- term: testsuite
  definition: A collection of programs and scripts used to verify the correctness
    of the compiler by testing various language features, optimizations, and target-specific
    code generation.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/de1cc5eefa41024e01cf566de40a2f5b42314042
date: '2026-12-07'
is_stub: true
stub_reason: low_score
---

Several x86-specific test cases within the GCC test suite have been updated to declare their reliance on specific AVX instruction set extensions (AVX, AVX2, AVX512). This ensures that these tests, which utilize advanced vector instructions, are only executed on targets capable of supporting them, improving test accuracy and preventing failures.
