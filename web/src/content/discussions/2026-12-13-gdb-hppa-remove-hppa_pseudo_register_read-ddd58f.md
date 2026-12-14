---
project: binutils
subsystem: gdb/hppa
patch_id: null
tags:
- GDB
- HPPA
- code cleanup
- pseudo-registers
- maintenance
discussion_id: 20261213-hppa-tdesc-abi-v1-2-ad7ca7b22732@gmail.com
source_type: public_inbox
title: '[PATCH 02/10] gdb/hppa: remove hppa_pseudo_register_read'
headline: 'gdb/hppa: remove hppa_pseudo_register_read'
tldr: Removes unused `hppa_pseudo_register_read` function from GDB's HPPA support.
proposer: Matt Turner <mattst88@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 2
sentiment_score: null
technical_tradeoffs:
- Removes dead code, simplifying the codebase and eliminating a potential bug without
  functional impact.
exchanges:
- author: Matt Turner <mattst88@gmail.com>
  role: proposer
  position: Removes the unused `hppa_pseudo_register_read` function.
  quote: 'hppa has no pseudo registers, so GDB never calls

    hppa_pseudo_register_read.  It would also have stored 8 bytes into a

    4-byte buffer on a 32-bit target.  Remove it.'
primer_expert: This patch removes the `hppa_pseudo_register_read` function from GDB's
  HPPA target-specific code. This function was intended to handle reading of 'pseudo-registers'—virtual
  registers that don't directly map to hardware. However, the HPPA architecture in
  GDB does not define or use any such pseudo-registers, making this function unreachable.
  Its removal simplifies the code and prevents a potential bug where it might attempt
  to write 8 bytes into a 4-byte buffer on 32-bit systems if it were ever invoked.
primer_glossary:
- term: pseudo registers
  definition: In GDB, registers that do not directly correspond to hardware registers
    but are synthesized to represent a specific view or interpretation of data, often
    for ABI compatibility.
- term: HPPA
  definition: Hewlett-Packard Precision Architecture, a RISC instruction set architecture.
- term: ABI
  definition: Application Binary Interface. Defines how low-level aspects of a program,
    such as function calls, register usage, and data formats, interact with the operating
    system and hardware.
series_id: 'binutils:gdb/hppa: remove hppa_pseudo_register_read'
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/20261213-hppa-tdesc-abi-v1-2-ad7ca7b22732@gmail.com
bugzilla_url: null
date: '2026-12-13'
is_stub: false
stub_reason: ''
---

The function `hppa_pseudo_register_read` is removed from GDB's HPPA support as it is never called. The HPPA architecture does not utilize pseudo-registers in a way that would invoke this function, and its presence could lead to incorrect behavior (e.g., buffer overflows) if it were ever mistakenly called.
