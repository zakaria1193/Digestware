---
project: gcc
subsystem: testsuite
patch_id: null
tags:
- testsuite
- powerpc64
commit_hash: bba1f15681cbe534142a0f534d51ce2e9287f921
source_type: github
author: Surya Kumari Jangala
headline: Enable bitint-17.c testcase for powerpc64
tldr: The bitint-17.c test case is now enabled for powerpc64, expanding test coverage.
impact_score: 2
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This commit expands the test coverage for the `bitint-17.c` test case
  by adding the `__powerpc64__` macro, enabling it to run on the powerpc64 architecture.
  Previously, this test was restricted to x86_64, limiting its effectiveness in detecting
  architecture-specific issues related to bit-integers.
primer_glossary:
- term: bitint-17.c
  definition: A GCC test case file likely exercising features related to arbitrary-precision
    integers or bit-level manipulations.
- term: powerpc64
  definition: A 64-bit variant of the PowerPC architecture, commonly used in servers
    and high-performance computing.
- term: x86_64
  definition: A 64-bit common instruction set architecture, prevalent in desktops,
    laptops, and servers.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/bba1f15681cbe534142a0f534d51ce2e9287f921
date: '2026-12-27'
is_stub: true
stub_reason: low_score
---

A specific part of the bitint-17.c test case, which previously only ran on x86_64, has been enabled for powerpc64. This change ensures broader testing of bit-integer functionalities across different architectures.
