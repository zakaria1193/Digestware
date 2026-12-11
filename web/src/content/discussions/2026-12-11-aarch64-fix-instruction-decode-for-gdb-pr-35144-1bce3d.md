---
project: binutils
subsystem: aarch64
patch_id: null
tags:
- aarch64
- gdb
- decoder
- bugfix
discussion_id: f8349c0b-527d-d355-671e-68d7cc2638fd@e124511.cambridge.arm.com
source_type: public_inbox
title: '[PATCH] aarch64: Fix instruction decode for GDB [PR 35144]'
headline: 'aarch64: Fix instruction decode for GDB [PR 35144]'
tldr: Fixes AArch64 instruction decoding in GDB by disabling a problematic CPU feature
  check when GDB calls the decoder directly.
proposer: Alice Carlotti <alice.carlotti@arm.com>
consensus: Proposed
outcome: proposed
impact_score: 6
sentiment_score: null
technical_tradeoffs:
- Disables a potentially useful CPU feature check in specific GDB-related contexts.
exchanges:
- author: Alice Carlotti <alice.carlotti@arm.com>
  role: proposer
  position: Proposes a fix for AArch64 instruction decoding issues in GDB by disabling
    a CPU feature check that fails due to an uninitialized `arch_variant` variable
    when GDB calls the decoder directly.
  quote: GDB leaves arch_variant unitialized when calling aarch64_decode_insn, which
    causes the A-profile/R-profile check in aarch64_opcode_decode to fail for every
    opcode.
primer_expert: This patch targets `opcodes/aarch64-dis.c` and resolves a specific
  issue encountered when GDB's selftests or direct calls to `aarch64_decode_insn`
  occur. The AArch64 instruction decoder includes a check (`!AARCH64_CPU_HAS_ALL_FEATURES`)
  to ensure opcodes match the CPU's feature profile (e.g., A-profile vs. R-profile).
  However, when `aarch64_decode_insn` is called in isolation by GDB, the global `arch_variant`
  variable, which dictates the active features, is not properly set, causing this
  check to fail universally. The fix conditionally disables this check if `noaliases_p`
  is true, a flag set…
primer_glossary:
- term: AArch64
  definition: The 64-bit execution state of the ARMv8-A architecture and later. It
    defines the instruction set and architectural features.
- term: PR 35144
  definition: Problem Report number 35144, a unique identifier for a bug report in
    the Sourceware bug tracking system.
- term: arch_variant
  definition: A variable likely holding a bitmask representing the set of CPU features
    and architectural variants supported or enabled for AArch64.
- term: A-profile/R-profile
  definition: Different subsets or configurations of the ARM architecture, often pertaining
    to specific feature sets or intended use cases (e.g., application processors vs.
    real-time processors).
- term: noaliases_p
  definition: A flag or variable, likely indicating whether alias-related checks should
    be performed during instruction decoding. In this context, it's used to signal
    that GDB is calling the decoder directly.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/f8349c0b-527d-d355-671e-68d7cc2638fd@e124511.cambridge.arm.com
bugzilla_url: null
date: '2026-12-11'
is_stub: false
stub_reason: ''
---

This patch addresses a bug in the AArch64 instruction decoder that causes issues when GDB calls `aarch64_decode_insn` directly. The problem arises because the `arch_variant` variable, used to check CPU features, is uninitialized in this context. The fix disables the feature check when `noaliases_p` is true, which is the case when GDB invokes the decoder, thereby resolving the decoding failures without impacting other scenarios.
