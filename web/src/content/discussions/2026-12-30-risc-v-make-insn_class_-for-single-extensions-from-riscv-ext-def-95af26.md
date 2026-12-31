---
project: binutils
subsystem: risc-v
patch_id: null
tags:
- binutils
- risc-v
- maintainability
- code generation
- backend
discussion_id: 20261230150613.2907154-3-kito.cheng@sifive.com
source_type: public_inbox
title: '[PATCH 2/2] RISC-V: Make INSN_CLASS_* for single extensions from riscv-ext.def'
headline: 'RISC-V: Make INSN_CLASS_* for single extensions from riscv-ext.def'
tldr: This patch generates most RISC-V instruction class definitions automatically
  from `riscv-ext.def`, reducing manual effort and improving maintainability.
proposer: Kito Cheng <kito.cheng@sifive.com>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Automating instruction class generation significantly reduces manual effort and
  error, but relies on the `riscv-ext.def` file being accurate and comprehensive.
  Complex or multi-extension classes still require manual definition.
exchanges:
- author: Kito Cheng <kito.cheng@sifive.com>
  role: proposer
  position: Submits the second patch of a series, which automates the generation of
    RISC-V instruction class definitions from `riscv-ext.def` to enhance maintainability.
  quote: 'Most instruction classes need just one extension.  Make those from

    riscv-ext.def, so that a new extension no longer needs its own enum entry

    and cases in riscv_multi_subset_supports and

    riscv_multi_subset_supports_ext.  Only the classes that need more than

    one extension, or a special message, are still written by hand.


    No functional change.'
primer_expert: This patch is the second part of a series aimed at improving the maintainability
  of the RISC-V backend in binutils. Following the consolidation of extension definitions
  in `riscv-ext.def` (from the first patch), this patch utilizes that file to automatically
  generate the C `enum` values and corresponding string representations for instruction
  classes that map directly to a single RISC-V extension. This eliminates boilerplate
  code in `bfd/elfxx-riscv.c` and `include/opcode/riscv.h`, simplifying the process
  of adding new extensions and reducing the likelihood of errors. The overall goal
  is to m…
primer_glossary:
- term: INSN_CLASS_*
  definition: Enumeration constants representing categories or classes of RISC-V instructions,
    often grouping instructions by the extensions they belong to.
- term: riscv-ext.def
  definition: A definition file introduced to centralize the naming, versioning, and
    implied extensions for various RISC-V processor extensions.
- term: enum
  definition: An enumeration type in C/C++, providing a way to define a set of named
    integer constants.
- term: boilerplate code
  definition: Code that is repeated in many places with little or no variation, often
    serving structural or repetitive tasks.
series_id: 'binutils:risc-v: make insn_class_* for single extensions from riscv-ext.def'
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/20261230150613.2907154-3-kito.cheng@sifive.com
bugzilla_url: null
date: '2026-12-30'
is_stub: false
stub_reason: ''
---

As the second part of a series, this patch refactors the RISC-V instruction class definitions within binutils. It automatically generates definitions for instruction classes that correspond to single RISC-V extensions, deriving them from the `riscv-ext.def` file. This significantly reduces the need for manual `enum` entries and `switch` cases, making it much easier to add new extensions. Only classes requiring multiple extensions or special handling are still defined manually. This change is intended to be functionally equivalent to the previous implementation.
