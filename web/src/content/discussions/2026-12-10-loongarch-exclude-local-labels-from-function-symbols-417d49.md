---
project: binutils
subsystem: loongarch
patch_id: null
tags:
- loongarch
- assembler
- symbols
- gcc
- dwarf
discussion_id: 20261210073231.727281-1-mengqinggang@loongson.cn
source_type: public_inbox
title: '[PATCH] LoongArch: Exclude local labels from function symbols'
headline: 'LoongArch: Exclude local labels from function symbols'
tldr: Prevents assembler-generated local labels from being incorrectly identified
  as function names in LoongArch.
proposer: mengqinggang <mengqinggang@loongson.cn>
consensus: Proposed
outcome: proposed
impact_score: 4
sentiment_score: null
technical_tradeoffs:
- Introduces new logic in `loongarch_maybe_function_sym` to filter out local labels.
- Adds a new test case to specifically target the generation and handling of local
  labels as function symbols.
exchanges:
- author: mengqinggang
  role: proposer
  position: Proposes excluding assembler-generated local labels from function symbol
    selection in LoongArch to fix a test failure.
  quote: 'Exclude

    assembler-generated local labels from function symbol selection. Add

    a linker test that generates these labels directly from assembly.'
primer_expert: This patch modifies the LoongArch BFD backend to prevent assembler-generated
  local labels (e.g., `L0^A`) from being chosen as function symbols. This behavior
  arises with GCC's default medium code model, which splits fragments around linker-relaxable
  `CALL36` sequences. By excluding these labels, the patch resolves a failure in the
  `Handle no DWARF information` test on LoongArch64 and introduces a new test case
  to verify this behavior.
primer_glossary:
- term: Local labels
  definition: Labels defined within a specific scope, often used internally by assemblers
    and compilers. They are typically not visible outside their scope.
- term: Function symbols
  definition: Symbols in an object file that represent the start of a function, used
    by linkers and debuggers.
- term: LoongArch
  definition: A RISC-based instruction set architecture developed in China.
- term: Medium code model
  definition: A compiler option that affects how code is organized and addressed,
    influencing the size and placement of functions and data.
- term: CALL36
  definition: A specific type of call instruction, likely related to function calls
    with a 36-bit addressing range, used in the LoongArch architecture.
- term: DWARF
  definition: Debugging With Attributed Record. A standard file format that stores
    debugging information for compiled programs.
- term: BFD
  definition: Binary File Descriptor library. A GNU library used by binutils for reading
    and writing various object file formats.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/20261210073231.727281-1-mengqinggang@loongson.cn
bugzilla_url: null
date: '2026-12-10'
is_stub: false
stub_reason: ''
---

This patch addresses an issue where assembler-generated local labels, created by GCC's medium code model for CALL36 sequences, were sometimes selected as function names on LoongArch64. This caused a test failure related to DWARF information. The change excludes these local labels from function symbol selection and adds a new linker test.
