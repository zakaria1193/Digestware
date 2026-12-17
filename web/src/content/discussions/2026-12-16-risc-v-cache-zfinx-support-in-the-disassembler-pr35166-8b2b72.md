---
project: binutils
subsystem: risc-v
patch_id: null
tags:
- risc-v
- disassembler
- performance
- objdump
discussion_id: 20261216091147.16417-1-luke.zhuang@linux.alibaba.com
source_type: public_inbox
title: '[PATCH] RISC-V: Cache Zfinx support in the disassembler [PR35166]'
headline: 'RISC-V: Cache Zfinx support in the disassembler [PR35166]'
tldr: Caches Zfinx support lookup in RISC-V objdump to speed up disassembly, improving
  performance by ~19%.
proposer: Luke Zhuang
consensus: Committed
outcome: committed
impact_score: 6
sentiment_score: 10
technical_tradeoffs:
- Introduces caching to improve performance, adding a small amount of memory overhead
  for the cached data.
- The patch primarily benefits disassembly of code that heavily utilizes Zfinx or
  requires frequent ISA checks, with less impact on code without these features.
exchanges:
- author: Luke Zhuang
  role: proposer
  position: Submits a patch to cache Zfinx support in RISC-V objdump for performance
    improvement.
  quote: 'riscv-objdump looks up Zfinx in the ISA subset list to decide register

    names for floating-point operands.  This lookup happens almost

    unconditionally so even integer instructions suffer from this time cost.


    We improve it by caching the query result in riscv_private_data and

    only update it when we need to parse the ISA string, for example,

    when we encounter a mapping symbol that selects a differe…'
- author: Kito Cheng
  role: maintainer
  position: Approves and merges the patch, acknowledging the need for broader cleanup
    of RISC-V objdump performance.
  quote: 'Thanks for the patch, and for the analysis on Bugzilla. The RISC-V

    objdump is really not fast right now, and I would like to find some

    time to clean it up and rework it properly...


    Anyway, LGTM, pushed to trunk :)'
primer_expert: This patch targets the RISC-V disassembler within binutils, specifically
  optimizing how it handles the Zfinx extension. The performance bottleneck identified
  is the repeated lookup of Zfinx support when processing instructions, even those
  not directly involving floating-point registers. The fix caches this information
  to avoid repeated computations, improving disassembly speed for RISC-V binaries.
primer_glossary:
- term: Zfinx
  definition: A RISC-V ISA (Instruction Set Architecture) extension that adds single-precision
    floating-point instructions that use integer registers.
- term: disassembler
  definition: A program that translates machine code (binary instructions) into human-readable
    assembly language.
- term: objdump
  definition: A standard Unix utility that displays information from object files,
    including disassembled code.
- term: ISA subset
  definition: A collection of specific extensions and base instructions within the
    RISC-V architecture. 'Zfinx' is an example of such a subset.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/20261216091147.16417-1-luke.zhuang@linux.alibaba.com
bugzilla_url: null
date: '2026-12-16'
is_stub: false
stub_reason: ''
---

This patch optimizes the RISC-V disassembler (objdump) by caching the lookup for Zfinx support. Previously, this lookup occurred frequently, even for integer instructions, causing a performance overhead. By caching the result, the disassembler avoids redundant lookups, leading to a significant speedup in disassembly, as demonstrated by a 19% reduction in time when disassembling a large C compiler binary.
