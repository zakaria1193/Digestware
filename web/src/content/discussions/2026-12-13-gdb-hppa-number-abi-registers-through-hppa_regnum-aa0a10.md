---
project: binutils
subsystem: gdb/hppa
patch_id: null
tags:
- GDB
- HPPA
- ABI
- registers
- normalization
discussion_id: 20261213-hppa-tdesc-abi-v1-9-ad7ca7b22732@gmail.com
source_type: public_inbox
title: '[PATCH 09/10] gdb/hppa: number ABI registers through hppa_regnum'
headline: 'gdb/hppa: number ABI registers through hppa_regnum'
tldr: Standardizes register numbering for HPPA's 32-bit ABI by routing through `hppa_regnum`.
proposer: Matt Turner <mattst88@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Adds a layer of indirection (`hppa_regnum`) for register numbering, which has no
  immediate functional impact but is necessary for future ABI handling.
exchanges:
- author: Matt Turner <mattst88@gmail.com>
  role: proposer
  position: Introduces `hppa_regnum` to normalize register numbers for the 32-bit
    HPPA ABI.
  quote: 'A 32-bit program on a CPU with 64-bit registers sees only their low

    halves, and its ABI numbers registers in the 32-bit layout.  To show

    it those registers, GDB will need them as pseudo registers, numbered

    after the raw ones.


    Prepare for that: pass every register number in the 32-bit ABI code,

    the frame unwinders, the BSD DWARF unwinder''s register setup, and the

    Linux and NetBSD signal trampolin…'
primer_expert: This patch refactors HPPA register handling in GDB to prepare for mixed
  32/64-bit ABI scenarios. It introduces `hppa_regnum` as a central function to translate
  register numbers used by the 32-bit ABI into the internal representation GDB uses.
  Currently, `hppa_regnum` simply returns the input number, but this infrastructure
  change is necessary for subsequent patches that will introduce pseudo-registers
  and correctly map the 32-bit ABI views of 64-bit hardware registers. It ensures
  consistency across various unwinding mechanisms (DWARF, signal trampolines) for
  the 32-bit ABI.
primer_glossary:
- term: ABI
  definition: Application Binary Interface. Defines how low-level aspects of a program,
    such as function calls, register usage, and data formats, interact with the operating
    system and hardware.
- term: pseudo registers
  definition: In GDB, registers that do not directly correspond to hardware registers
    but are synthesized to represent a specific view or interpretation of data, often
    for ABI compatibility.
- term: DWARF
  definition: A debugging data format used by compilers to store information about
    variables, functions, and types, enabling debuggers like GDB to understand program
    structure.
series_id: 'binutils:gdb/hppa: number abi registers through hppa_regnum'
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/20261213-hppa-tdesc-abi-v1-9-ad7ca7b22732@gmail.com
bugzilla_url: null
date: '2026-12-13'
is_stub: false
stub_reason: ''
---

This patch prepares the GDB HPPA support for handling 32-bit programs on 64-bit architectures by ensuring all 32-bit ABI register accesses are routed through `hppa_regnum`. This function normalizes register numbers, which is essential for correctly interpreting registers in the context of the 32-bit ABI, distinguishing them from the raw 64-bit hardware registers.
