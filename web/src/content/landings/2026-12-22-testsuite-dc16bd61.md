---
project: gcc
subsystem: testsuite
patch_id: null
tags:
- testsuite
- ia64
- compiler-flags
commit_hash: dc16bd6157f4ec42599e0fefaa3deca58bf342f5
source_type: github
author: Frank Scheiner
headline: Extend ia64 attr-retain workaround for small data to match Alpha
tldr: A workaround for the `attr-retain` test suite on ia64 is extended to handle
  small data object placement similar to Alpha.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `attr-retain` test cases in GCC's `c-c++-common` and `gcc.c-torture`
  suites check the correct emission of the `retain` attribute, which influences section
  placement. On architectures like Alpha and ia64, small global objects are by default
  placed in `.sdata` or `.sbss` sections. These sections carry an 's' flag that the
  `retain` attribute's section scanning logic does not account for, causing test failures.
  The `-G0` compiler flag, when passed to ia64 (which defaults to `-G8`), effectively
  disables this automatic small data section placement, thereby aligning the test
  environment with the…
primer_glossary:
- term: attr-retain
  definition: A GCC function attribute that can be used to control the section placement
    of functions or variables. It typically ensures that the object is placed in a
    section with read/write permissions and is retained even if not directly used.
- term: ia64
  definition: The 64-bit Itanium architecture, developed by Intel. It is a VLIW (Very
    Long Instruction Word) architecture.
- term: Alpha
  definition: A 64-bit RISC instruction set architecture developed by Digital Equipment
    Corporation (DEC), known for its high performance.
- term: gp-relative
  definition: Refers to addressing modes where data is accessed relative to a global
    pointer (GP) register. This is common for accessing small global data efficiently.
- term: .sdata/.sbss
  definition: Sections in ELF object files used to store small initialized (.sdata)
    and uninitialized (.sbss) global data. Accessing these sections is often optimized
    for speed using a global pointer.
- term: -G0
  definition: A GCC compiler flag that influences the size of global data objects
    placed in small data sections. `-G0` typically disables automatic placement into
    small data sections, forcing all global data into larger sections.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/dc16bd6157f4ec42599e0fefaa3deca58bf342f5
date: '2026-12-22'
is_stub: false
stub_reason: ''
---

This commit extends a workaround in the GCC test suite to properly handle the `attr-retain` attribute on the ia64 architecture. Similar to Alpha, ia64 places small objects in gp-relative sections (`.sdata`/`.sbss`) which have an extra 's' flag that prevents the retainer scans from matching. By passing `-G0` to the compiler for ia64, which disables automatic small data section placement, this issue is resolved, allowing previously failing `attr-retain` tests to pass.
