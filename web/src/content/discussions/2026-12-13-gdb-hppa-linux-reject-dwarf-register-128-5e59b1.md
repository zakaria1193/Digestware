---
project: binutils
subsystem: gdb/hppa-linux
patch_id: null
tags:
- GDB
- HPPA
- DWARF
- debugging
- registers
discussion_id: 20261213-hppa-tdesc-abi-v1-3-ad7ca7b22732@gmail.com
source_type: public_inbox
title: '[PATCH 03/10] gdb/hppa-linux: reject DWARF register 128'
headline: 'gdb/hppa-linux: reject DWARF register 128'
tldr: Prevents GDB from accepting an invalid DWARF register number (128) for HPPA.
proposer: Matt Turner <mattst88@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 4
sentiment_score: null
technical_tradeoffs:
- Improves robustness by rejecting invalid debug data, preventing potential crashes
  or incorrect behavior.
exchanges:
- author: Matt Turner <mattst88@gmail.com>
  role: proposer
  position: Modifies `hppa_dwarf_reg_to_regnum` to reject DWARF register 128.
  quote: 'The DWARF numbers 72 to 127 are fr4 to fr31R, but

    hppa_dwarf_reg_to_regnum also accepted 128 and mapped it to GDB

    register 128, one past the last register of the 32-bit layout.  GCC

    does not emit it, but a corrupt or foreign debug entry could, and GDB

    would then fail the assertion in register_type.  Stop at 127.'
primer_expert: This patch addresses an edge case in GDB's HPPA Linux target support
  related to DWARF debug information. The function `hppa_dwarf_reg_to_regnum` translates
  DWARF register numbers to GDB's internal register numbers. It previously accepted
  DWARF register 128, which is out of bounds for the 32-bit HPPA register set (fr4-fr31R
  map to DWARF 72-127). This could lead to GDB trying to access an invalid register,
  causing assertions to fail. The change limits the valid range to 127, preventing
  such issues.
primer_glossary:
- term: DWARF
  definition: A debugging data format used by compilers to store information about
    variables, functions, and types, enabling debuggers like GDB to understand program
    structure.
- term: register mapping
  definition: The process of associating register numbers from one system (e.g., DWARF
    debug info) with register numbers in another (e.g., GDB's internal representation).
- term: HPPA
  definition: Hewlett-Packard Precision Architecture, a RISC instruction set architecture.
series_id: 'binutils:gdb/hppa-linux: reject dwarf register 128'
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/20261213-hppa-tdesc-abi-v1-3-ad7ca7b22732@gmail.com
bugzilla_url: null
date: '2026-12-13'
is_stub: false
stub_reason: ''
---

This patch modifies GDB's HPPA Linux support to reject DWARF register number 128. This number corresponds to an invalid register slot beyond the defined range for HPPA's 32-bit layout. By rejecting it, GDB avoids potential crashes or incorrect behavior when encountering malformed debug information.
