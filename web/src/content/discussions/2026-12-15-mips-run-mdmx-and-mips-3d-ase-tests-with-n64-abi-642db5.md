---
project: binutils
subsystem: mips
patch_id: null
tags:
- mips
- testing
- ABI
- assembler
discussion_id: 20261215114044.26070-1-jovan.dmitrovic@htecgroup.com
source_type: public_inbox
title: '[PATCH] MIPS: Run MDMX and MIPS-3D ASE tests with N64 ABI'
headline: 'MIPS: Run MDMX and MIPS-3D ASE tests with N64 ABI'
tldr: MIPS assembly tests for MDMX and MIPS-3D ASE extensions are updated to use the
  N64 ABI to avoid warnings and test failures.
proposer: Jovan Dmitrovic <jovan.dmitrovic@htecgroup.com>
consensus: Proposed
outcome: proposed
impact_score: 4
sentiment_score: null
technical_tradeoffs: []
exchanges:
- author: Jovan Dmitrovic <jovan.dmitrovic@htecgroup.com>
  role: proposer
  position: Submits a patch to run MIPS MDMX and MIPS-3D ASE tests using the N64 ABI,
    resolving warnings and test failures.
  quote: 'As these require 64-bit FP registers, we can get a warning when

    combining O32 ABI with either MDMX or MIPS-3D options which breaks

    tests.'
primer_expert: The MIPS assembler tests for the MDMX and MIPS-3D ASEs were failing
  or warning when run with the O32 ABI. These extensions rely on 64-bit floating-point
  registers, which are not fully utilized or correctly handled by the O32 ABI in this
  context. This patch ensures these specific tests are executed using the N64 ABI,
  which is compatible with the 64-bit register requirements.
primer_glossary:
- term: MIPS
  definition: A family of Reduced Instruction Set Computing (RISC) architectures developed
    by MIPS Computer Systems (now MIPS Technologies).
- term: ASE
  definition: Advanced Synchronization Extensions. A set of instructions for MIPS
    processors that enhance support for multiprocessor systems and atomic operations.
- term: MDMX
  definition: A MIPS architecture extension that provides SIMD (Single Instruction,
    Multiple Data) capabilities for multimedia processing.
- term: MIPS-3D
  definition: A MIPS architecture extension that provides SIMD instructions for 3D
    graphics and multimedia processing.
- term: N64 ABI
  definition: The Application Binary Interface used by the Nintendo 64 console, which
    is based on the 64-bit MIPS architecture (MIPS64).
- term: O32 ABI
  definition: The original 32-bit Application Binary Interface for MIPS processors.
    It uses 32-bit registers and calling conventions.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/20261215114044.26070-1-jovan.dmitrovic@htecgroup.com
bugzilla_url: null
date: '2026-12-15'
is_stub: false
stub_reason: ''
---

This patch modifies MIPS assembly tests for the MDMX and MIPS-3D ASE extensions to use the N64 ABI. Previously, these tests were run with the O32 ABI, which caused warnings and test failures due to the requirement for 64-bit FP registers by these extensions. By explicitly setting the N64 ABI, the tests now pass correctly.
