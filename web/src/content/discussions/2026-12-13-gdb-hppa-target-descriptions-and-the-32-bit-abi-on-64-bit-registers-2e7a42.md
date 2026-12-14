---
project: binutils
subsystem: gdb/hppa
patch_id: null
tags:
- binutils
- gdb
- hppa
- abi
- target-description
discussion_id: 20261213-hppa-tdesc-abi-v1-0-ad7ca7b22732@gmail.com
source_type: public_inbox
title: '[PATCH 00/10] gdb/hppa: target descriptions and the 32-bit ABI on 64-bit registers'
headline: 'gdb/hppa: target descriptions and the 32-bit ABI on 64-bit registers'
tldr: Series to fix GDB's handling of 32-bit programs on HPPA when QEMU sends 64-bit
  registers, by using target descriptions.
proposer: Matt Turner <mattst88@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 6
sentiment_score: null
technical_tradeoffs:
- Introduces target descriptions for HPPA, which may require corresponding updates
  in target simulators like QEMU.
- Changes how GDB interprets registers for 32-bit programs on 64-bit HPPA systems,
  potentially affecting existing debugging workflows.
- Aligns GDB's register handling with the 32-bit ABI by introducing pseudo-registers,
  adding complexity to GDB's internal model.
exchanges:
- author: Matt Turner
  role: proposer
  position: Introduces target descriptions for HPPA registers in GDB to correctly
    handle 32-bit programs running on 64-bit hardware, fixing ABI issues and improving
    debugging.
  quote: 'QEMU''s hppa gdbstub sends 64-bit registers for a PA 2.0 CPU since

    QEMU 11.0 (commit b2c2d00f48, "target/hppa: add 64 bit support to

    gdbstub").  GDB then used the 64-bit ABI for a 32-bit Linux program,

    so backtraces stopped after the first frame and arguments, return

    values and inferior calls were wrong.  GDB also never used registers

    from a target description on hppa.


    Patches 1-4 are independent…'
primer_expert: This series updates GDB's HPPA support to leverage target descriptions
  for register definitions. Previously, GDB lacked target description support for
  HPPA and mishandled 64-bit register values sent by QEMU's gdbstub for 32-bit programs,
  leading to ABI violations. The patches introduce target descriptions to properly
  map registers, especially for the 32-bit ABI on 64-bit hardware, by defining pseudo-registers
  that conform to the 32-bit ABI. This includes reordering BFD architecture information
  (see related patch) for better GDB integration.
primer_glossary:
- term: target description
  definition: An XML file that describes the registers and memory layout of a target
    system, allowing GDB to correctly interpret and display debugging information.
- term: ABI
  definition: Application Binary Interface. Defines how low-level code, such as compiled
    programs and the operating system, interact with each other, including register
    usage and calling conventions.
- term: gdbstub
  definition: A small piece of code that runs on the target system and communicates
    with GDB, allowing GDB to control and inspect the target process remotely.
- term: pseudo register
  definition: A register that GDB presents to the user which may not directly correspond
    to a hardware register, often used to represent a logical value or adapt different
    ABIs.
series_id: 'binutils:gdb/hppa: target descriptions and the 32-bit abi on 64-bit registers'
series_role: cover
series_parts: []
url: https://inbox.sourceware.org/binutils/20261213-hppa-tdesc-abi-v1-0-ad7ca7b22732@gmail.com
bugzilla_url: null
date: '2026-12-13'
is_stub: false
stub_reason: ''
---

This patch series addresses an issue in GDB where QEMU's HPPA gdbstub started sending 64-bit registers for 32-bit programs. This caused GDB to incorrectly use the 64-bit ABI, leading to broken backtraces and incorrect argument/return value handling. The series introduces target descriptions for HPPA registers, corrects register naming and numbering, and provides a mechanism to present 32-bit register layouts as pseudo-registers for 32-bit programs running on 64-bit registers. It also includes fixes for BFD's architecture handling.
