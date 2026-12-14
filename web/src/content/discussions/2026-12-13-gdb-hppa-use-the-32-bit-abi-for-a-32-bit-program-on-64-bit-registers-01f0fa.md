---
project: binutils
subsystem: gdb/hppa
patch_id: null
tags:
- GDB
- HPPA
- ABI
- 32-bit
- 64-bit
discussion_id: 20261213-hppa-tdesc-abi-v1-10-ad7ca7b22732@gmail.com
source_type: public_inbox
title: '[PATCH 10/10] gdb/hppa: use the 32-bit ABI for a 32-bit program on 64-bit
  registers'
headline: 'gdb/hppa: use the 32-bit ABI for a 32-bit program on 64-bit registers'
tldr: Ensures GDB uses the correct 32-bit ABI for HPPA programs running on 64-bit
  hardware.
proposer: Matt Turner <mattst88@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 7
sentiment_score: null
technical_tradeoffs:
- Introduces complexity with pseudo-registers to maintain correct ABI representation
  for 32-bit programs on 64-bit hardware.
exchanges:
- author: Matt Turner <mattst88@gmail.com>
  role: proposer
  position: Proposes to ensure GDB uses the 32-bit ABI for 32-bit HPPA programs on
    64-bit registers.
  quote: 'A PA 2.0 CPU has 64-bit registers, but a 32-bit Linux program uses

    only their low halves, and its ABI splits each floating-point register

    into two 32-bit halves.  When QEMU emulates such a CPU it describes

    the 64-bit registers, and GDB then used the 64-bit ABI for the

    program: backtraces stopped after the first frame, and function

    arguments, return values and inferior calls were wrong.


    Pick the…'
primer_expert: This patch corrects GDB's ABI handling for HPPA. When a 32-bit program
  runs on a 64-bit HPPA processor (like PA 2.0), its ABI dictates that only the low
  32 bits of registers are used, and floating-point registers are split. Previously,
  GDB would incorrectly apply the 64-bit ABI, leading to incorrect debugging information.
  This change ensures GDB correctly infers the ABI from the program's BFD architecture,
  introducing pseudo-registers to represent the 32-bit view of 64-bit hardware registers,
  mimicking MIPS behavior.
primer_glossary:
- term: ABI
  definition: Application Binary Interface. Defines how low-level aspects of a program,
    such as function calls, register usage, and data formats, interact with the operating
    system and hardware.
- term: PA 2.0
  definition: The second major revision of the Hewlett-Packard Precision Architecture
    (PA-RISC) processor family, which introduced 64-bit capabilities.
- term: BFD
  definition: Binary File Descriptor library, used by GNU binutils and GDB to handle
    various object file formats.
- term: pseudo registers
  definition: In GDB, registers that do not directly correspond to hardware registers
    but are synthesized to represent a specific view or interpretation of data, often
    for ABI compatibility.
series_id: 'binutils:gdb/hppa: use the 32-bit abi for a 32-bit program on 64-bit registers'
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/20261213-hppa-tdesc-abi-v1-10-ad7ca7b22732@gmail.com
bugzilla_url: null
date: '2026-12-13'
is_stub: false
stub_reason: ''
---

This patch addresses an issue where GDB incorrectly applied the 64-bit ABI to 32-bit HPPA programs running on 64-bit capable CPUs. It now correctly selects the 32-bit ABI based on the program's architecture, even when the underlying registers are 64 bits wide. This fixes incorrect backtraces, function arguments, and return values.
