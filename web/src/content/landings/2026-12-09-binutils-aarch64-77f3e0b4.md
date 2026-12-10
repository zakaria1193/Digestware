---
project: binutils
subsystem: binutils/aarch64
patch_id: null
tags:
- binutils
- aarch64
- disassembler
- optimization
commit_hash: 77f3e0b49996bcd4e6714871016c5d66f68fc408
source_type: public_inbox
author: Alice Carlotti <acarlotti@sourceware.org>
headline: Narrow opcode masks for AArch64 SYS/SYSP/SYSL aliases
tldr: Improves AArch64 opcode decoding by narrowing masks for SYS, SYSP, and SYSL
  instruction aliases.
impact_score: 3
performance_win: true
breaking_change: false
outcome: committed
primer_expert: The opcode lookup logic for AArch64's SYS, SYSP, and SYSL instructions
  in `opcodes/aarch64-dis-2.c` and related tables has been optimized. By narrowing
  the bitmasks used to identify these instruction aliases, the instruction decode
  tree can prune more entries directly. This is particularly relevant for instructions
  like DC, which have an irregular encoding space requiring a chain of 11 opcodes
  in the decode tree.
primer_glossary:
- term: AArch64
  definition: The 64-bit version of the ARM architecture.
- term: SYS/SYSP/SYSL
  definition: AArch64 instructions used for system calls and accessing system registers.
    They have various aliases and encodings.
- term: opcode mask
  definition: A bitmask used to identify specific bits within an instruction's encoding
    to determine the instruction's type or operands.
- term: decode tree
  definition: A data structure used by disassemblers and decoders to efficiently map
    instruction encodings to their corresponding mnemonics and operands.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://inbox.sourceware.org/binutils-cvs/20261209203251.9A9434701A79@sourceware.org
date: '2026-12-09'
is_stub: true
stub_reason: low_score
---

This change refines the opcode masks used for decoding SYS, SYSP, and SYSL instruction aliases on AArch64. While not impacting assembly or disassembly due to operand checks, it allows the decode tree to more efficiently eliminate redundant opcode entries, potentially speeding up instruction decoding.
