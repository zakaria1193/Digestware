---
project: binutils
subsystem: objdump
patch_id: null
tags:
- binutils
- objdump
- performance
- optimization
- symbol lookup
discussion_id: cover.1797852244.git.luolongjuna@gmail.com
source_type: public_inbox
title: '[PATCH 0/4] objdump: Reduce backward scans during symbol lookup'
headline: 'objdump: Reduce backward scans during symbol lookup'
tldr: Series optimizes objdump's symbol lookup performance by reducing backward scans.
proposer: Longjun Luo <luolongjuna@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 6
sentiment_score: null
technical_tradeoffs:
- Improves disassembly performance, especially for large files with many sections.
- Reduces the number of expensive symbol checks.
- Addresses correctness issues related to section naming and symbol association.
- Increases code complexity slightly in the symbol lookup functions.
exchanges: []
primer_expert: This is the cover letter for a series of patches addressing performance
  bottlenecks in `objdump`'s symbol lookup, specifically targeting the backward search
  logic in `find_symbol_for_address` (related to PR binutils/28698). The author observed
  slow disassembly times, traced to `qsort` and `find_symbol_for_address`. This series
  focuses on the latter, aiming to reduce redundant symbol checks. It includes fixes
  for symbol association with identical section names and optimizes the backward scan's
  efficiency. Performance improvements are demonstrated with benchmark data showing
  significant speedup…
primer_glossary:
- term: objdump
  definition: A utility that displays information from object files, including disassembled
    code.
- term: symbol lookup
  definition: The process of finding the memory address or other information associated
    with a symbol (e.g., function name, variable name) in an object file.
- term: backward scan
  definition: A search that proceeds from a given point towards the beginning of a
    data structure.
- term: disassembly
  definition: The process of converting machine code (binary instructions) back into
    human-readable assembly language.
- term: PR binutils/28698
  definition: A problem report filed against the binutils project, tracking performance
    issues related to symbol lookup.
- term: qsort
  definition: A standard library function for sorting an array.
series_id: 'binutils:objdump: reduce backward scans during symbol lookup'
series_role: cover
series_parts: []
url: https://inbox.sourceware.org/binutils/cover.1797852244.git.luolongjuna@gmail.com
bugzilla_url: null
date: '2026-12-21'
is_stub: false
stub_reason: ''
---

This series of patches aims to improve the performance of `objdump`, particularly when disassembling files with many sections. It focuses on optimizing the `find_symbol_for_address` function by reducing the number of backward symbol scans. The patches address issues such as incorrect symbol association due to identical section names and inefficient search strategies, leading to significant speedups in disassembly.
