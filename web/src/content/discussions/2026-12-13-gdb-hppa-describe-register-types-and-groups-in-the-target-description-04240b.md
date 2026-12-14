---
project: binutils
subsystem: gdb/hppa
patch_id: null
tags:
- GDB
- HPPA
- target description
- registers
- types
discussion_id: 20261213-hppa-tdesc-abi-v1-8-ad7ca7b22732@gmail.com
source_type: public_inbox
title: '[PATCH 08/10] gdb/hppa: describe register types and groups in the target description'
headline: 'gdb/hppa: describe register types and groups in the target description'
tldr: Enhances HPPA target descriptions by defining register types (flags, integers)
  and grouping registers for better GDB introspection.
proposer: Matt Turner <mattst88@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Improves GDB's introspection capabilities by adding type and group information,
  but requires careful definition to match hardware behavior accurately.
exchanges:
- author: Matt Turner <mattst88@gmail.com>
  role: proposer
  position: Proposes to add register types and groups to HPPA target descriptions.
  quote: "Give the registers in the hppa target descriptions more than a size:\n\n\
    - flags and ipsw get a flags type for the processor status word,\n  whose bits\
    \ are those of the kernel's asm/psw.h.  flags holds the\n  PSW, since r0 always\
    \ reads as zero: Linux keeps the PSW in pt_regs\n  gr[0], and QEMU sends it in\
    \ that slot.\n\n- fpsr gets a flags type for the floating-point status register,\n\
    \  with the exception…"
primer_expert: This patch enhances the HPPA target description XML files used by GDB.
  It assigns specific types (like `flags` for processor status words `flags` and `ipsw`,
  and for the floating-point status register `fpsr`) and organizes registers into
  logical groups (`system`, `float`). This provides a richer, more structured representation
  of HPPA registers within GDB, allowing for more precise introspection and debugging,
  particularly when dealing with different processor versions (PA 1.1 vs. PA 2.0)
  and ABIs.
primer_glossary:
- term: target description
  definition: An XML file format used by GDB to describe the architecture-specific
    features of a target system, including registers, their types, and sizes.
- term: flags type
  definition: A GDB data type used to represent bitfields within a register, suitable
    for processor status or control words.
- term: PA 1.1
  definition: An earlier version of Hewlett-Packard's Precision Architecture (PA-RISC)
    processor.
- term: PA 2.0
  definition: The second major revision of the Hewlett-Packard Precision Architecture
    (PA-RISC) processor family, which introduced 64-bit capabilities.
- term: ABI
  definition: Application Binary Interface. Defines how low-level aspects of a program,
    such as function calls, register usage, and data formats, interact with the operating
    system and hardware.
series_id: 'binutils:gdb/hppa: describe register types and groups in the target description'
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/20261213-hppa-tdesc-abi-v1-8-ad7ca7b22732@gmail.com
bugzilla_url: null
date: '2026-12-13'
is_stub: false
stub_reason: ''
---

This patch refines the HPPA target descriptions in GDB by assigning specific types (like 'flags' for status registers) and grouping registers into categories such as 'system' and 'float'. This allows GDB to provide more meaningful output when users query register information, improving the debugging experience.
