---
project: binutils
subsystem: aarch64
patch_id: null
tags:
- aarch64
- gdb
- disassembler
- debugging
- cpu profiles
discussion_id: 4fd7da26-4a8e-c3f2-91c6-3c060d3936d2@e124511.cambridge.arm.com
source_type: public_inbox
title: 'Re: [PATCH] aarch64: Fix instruction decode for GDB [PR 35144]'
headline: 'aarch64: Fix instruction decode for GDB [PR 35144]'
tldr: Fixes GDB instruction decoding for aarch64 by handling uninitialized arch_variant.
proposer: Alice Carlotti <alice.carlotti@arm.com>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Fixes a GDB-specific issue with aarch64 disassembly.
- Avoids impacting general disassembly or other tools.
- Relies on `noaliases_p` flag to identify the GDB context.
exchanges:
- author: Alice Carlotti
  role: proposer
  position: Explains that GDB leaves arch_variant uninitialized, causing instruction
    decode checks to fail. Proposes disabling the check when `noaliases_p` is true.
  quote: 'GDB leaves arch_variant unitialized when calling aarch64_decode_insn,

    which causes the A-profile/R-profile check in aarch64_opcode_decode to

    fail for every opcode.


    Disable this check when noaliases_p is true, so that the check doesn''t

    run when aarch64_decode_insn is called directly from GDB.'
- author: Alice Carlotti
  role: maintainer
  position: Confirms the patch was committed after running the GDB testsuite and a
    follow-up patch.
  quote: Committed after running the GDB testsuite together with a follow-up patch.
primer_expert: This patch addresses a bug in the aarch64 disassembler's interaction
  with GDB. When GDB calls `aarch64_decode_insn` directly (e.g., for disassembly),
  the `arch_variant` is not properly initialized. This leads to a failure in `aarch64_opcode_decode`'s
  profile check (A-profile vs. R-profile) because `AARCH64_CPU_HAS_ALL_FEATURES` is
  evaluated with an uninitialized `arch_variant`. The solution conditionally bypasses
  this check when `noaliases_p` is true, a flag set in this GDB-specific context.
  This prevents incorrect disassembly without affecting other scenarios or the validity
  of instructions.
primer_glossary:
- term: aarch64
  definition: The 64-bit ARM architecture.
- term: arch_variant
  definition: A data structure or variable within the disassembler that holds information
    about the specific CPU variant and its supported features.
- term: A-profile
  definition: Refers to the application profile of ARM processors.
- term: R-profile
  definition: Refers to the real-time profile of ARM processors.
- term: opcode
  definition: The part of a machine language instruction that specifies which operation
    to perform.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/4fd7da26-4a8e-c3f2-91c6-3c060d3936d2@e124511.cambridge.arm.com
bugzilla_url: null
date: '2026-12-11'
is_stub: false
stub_reason: ''
---

This patch corrects an issue where GDB's instruction decoder for aarch64 would fail due to an uninitialized `arch_variant`. This caused the profile check (A-profile vs. R-profile) to fail for all opcodes when GDB called `aarch64_decode_insn` directly. The fix disables this check when `noaliases_p` is true, which is the case when GDB calls the function, ensuring correct disassembly without impacting other uses. The affected tests now pass.
