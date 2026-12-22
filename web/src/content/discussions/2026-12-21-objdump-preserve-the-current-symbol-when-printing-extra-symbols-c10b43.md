---
project: binutils
subsystem: objdump
patch_id: null
tags:
- binutils
- objdump
- symbols
- debugging
- livepatch
discussion_id: 0b43cb736fce38a1cc8e0e3e790c2c9cf1153bb6.1797852244.git.luolongjuna@gmail.com
source_type: public_inbox
title: '[PATCH 3/4] objdump: Preserve the current symbol when printing extra symbols'
headline: 'objdump: Preserve the current symbol when printing extra symbols'
tldr: Prevent objdump from skipping the first function symbol when displaying all
  symbols.
proposer: Longjun Luo <luolongjuna@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Improves the correctness of symbol display with `--show-all-symbols`.
- Uses local variables to maintain symbol state, adding minor complexity.
- Addresses edge cases related to specific compiler flags and section structures.
exchanges: []
primer_expert: This patch addresses a bug in `objdump`'s `--show-all-symbols` handling
  within `disassemble_section`. When a `nop` instruction precedes the first function
  symbol (e.g., due to `-fpatchable-function-entry`), the existing code incorrectly
  updates the current symbol (`sym`) and its position (`place`) while looking for
  'extra' symbols. This could lead to skipping the actual first function symbol or
  incorrectly identifying the next symbol. The fix introduces local variables to preserve
  the original `sym` and `place` during this loop, ensuring correct symbol identification.
primer_glossary:
- term: objdump
  definition: A utility that displays information from object files, including disassembled
    code.
- term: --show-all-symbols
  definition: An option for objdump that causes it to display all symbols, not just
    those associated with code or data sections.
- term: disassemble_section
  definition: A function in objdump.c that iterates through a section, disassembling
    its code.
- term: -fpatchable-function-entry
  definition: A compiler flag that allows inserting instructions (like nops) before
    function entries, often used for profiling or live patching.
- term: symbol
  definition: A named identifier for a memory location, function, or variable within
    an object file.
series_id: 'binutils:objdump: preserve the current symbol when printing extra symbols'
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/0b43cb736fce38a1cc8e0e3e790c2c9cf1153bb6.1797852244.git.luolongjuna@gmail.com
bugzilla_url: null
date: '2026-12-21'
is_stub: false
stub_reason: ''
---

This patch corrects an issue in `objdump` where the first function symbol in a section could be skipped when the `--show-all-symbols` option is used, especially when compilation flags like `-fpatchable-function-entry` introduce a preceding `nop`. It uses local variables to maintain the state of the current symbol and its position, preventing it from being incorrectly updated by subsequent symbols that might belong to different sections or have higher values.
