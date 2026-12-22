---
project: binutils
subsystem: objdump
patch_id: null
tags:
- binutils
- objdump
- performance
- symbol lookup
- optimization
discussion_id: db96fafe924178013e0e6a7ab8de2dd2a81f5cba.1797852244.git.luolongjuna@gmail.com
source_type: public_inbox
title: '[PATCH 4/4] objdump: Reuse the current symbol range when searching backwards'
headline: 'objdump: Reuse the current symbol range when searching backwards'
tldr: Optimize objdump's backward symbol search by leveraging known symbol ranges.
proposer: Longjun Luo <luolongjuna@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 6
sentiment_score: null
technical_tradeoffs:
- Improves performance of `objdump` by reducing redundant symbol checks during backward
  scans.
- Adds a new field (`next_sym_pos`) to `objdump_disasm_info` to store symbol range
  information.
- Requires careful handling of section boundaries and symbol ordering.
exchanges: []
primer_expert: 'This patch refines the backward symbol search in `objdump`''s `find_symbol_for_address`.
  It introduces `next_sym_pos` to `struct objdump_disasm_info` and initializes it
  in `disassemble_section`. In `find_symbol_for_address`, if the search is within
  the same section and the target address `i` is between the current symbol''s position
  (`pos`) and `next_sym_pos`, the search is optimized to start directly at `pos`.
  This PR targets binutils bug #28698.'
primer_glossary:
- term: objdump
  definition: A utility that displays information from object files, including disassembled
    code.
- term: find_symbol_for_address
  definition: A function in objdump.c that searches for a symbol corresponding to
    a given virtual memory address.
- term: symbol range
  definition: The memory addresses covered by a particular symbol, typically from
    its own address up to the address of the next symbol.
- term: disassemble_section
  definition: A function in objdump.c that iterates through a section, disassembling
    its code.
- term: PR binutils/28698
  definition: A problem report filed against the binutils project, tracking performance
    issues related to symbol lookup.
series_id: 'binutils:objdump: reuse the current symbol range when searching backwards'
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/db96fafe924178013e0e6a7ab8de2dd2a81f5cba.1797852244.git.luolongjuna@gmail.com
bugzilla_url: null
date: '2026-12-21'
is_stub: false
stub_reason: ''
---

This patch optimizes `objdump`'s `find_symbol_for_address` function by making better use of information about symbol ranges. When performing a backward search within a section, if the target address falls within the range of the current symbol to the next symbol, the search can start directly from the current symbol's position, significantly reducing unnecessary symbol checks.
