---
project: binutils
subsystem: binutils/aarch64
patch_id: null
tags:
- binutils
- aarch64
- disassembler
- decoder
- arm
commit_hash: bfb2744b41c328aac0f011b2c9f6589f6c2c3891
source_type: public_inbox
author: Alice Carlotti <acarlotti@sourceware.org>
headline: AArch64 disassembler checks opcode profiles and removes gotos.
tldr: AArch64 disassembler checks CPU profiles for opcodes and simplifies control
  flow.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This change modifies `aarch64-dis.c` to enforce profile checks for
  non-alias opcodes, similar to existing checks for alias opcodes. It ensures that
  opcodes valid only for specific profiles (e.g., R-profile) are not decoded on incorrect
  CPU variants. Additionally, it replaces `goto` statements with `return false;` for
  better control flow in `aarch64_opcode_decode`.
primer_glossary:
- term: AArch64
  definition: The 64-bit execution state of the ARM architecture.
- term: disassembler
  definition: A tool that translates machine code into human-readable assembly language
    instructions.
- term: opcode
  definition: The part of a machine language instruction that specifies the operation
    to be performed.
- term: alias opcode
  definition: In AArch64, certain instructions are aliases that map to a common underlying
    instruction, often with different encodings or capabilities.
- term: R-profile
  definition: A specific architecture profile for ARM processors, typically associated
    with embedded systems.
- term: A-profile
  definition: A specific architecture profile for ARM processors, typically associated
    with applications processors.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://inbox.sourceware.org/binutils-cvs/20261209203038.7FBFF4DD0814@sourceware.org
date: '2026-12-09'
is_stub: false
stub_reason: ''
---

The AArch64 disassembler now correctly checks if opcodes are compatible with the target CPU's architecture profile (A-profile vs. R-profile), preventing incorrect instruction decoding. This change also refactors the opcode decoding logic by replacing goto statements with immediate returns, improving code clarity and maintainability.
