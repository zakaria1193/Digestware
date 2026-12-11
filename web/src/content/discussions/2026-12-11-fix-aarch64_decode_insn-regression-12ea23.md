---
project: binutils
subsystem: binutils
patch_id: null
tags:
- aarch64
- gdb
- regression
- decoder
discussion_id: 20261211084439.2312183-1-tdevries@suse.de
source_type: public_inbox
title: '[PATCH] [opcodes] Fix aarch64_decode_insn regression'
headline: Fix aarch64_decode_insn regression
tldr: Fixes a GDB selftest regression by ensuring the AArch64 instruction decoder
  correctly handles CPU feature variants.
proposer: Tom de Vries <tdevries@suse.de>
consensus: Proposed
outcome: needs_revision
impact_score: 6
sentiment_score: 8
technical_tradeoffs:
- Increases complexity in `print_insn_aarch64` by adding state saving/restoring logic.
exchanges:
- author: Tom de Vries <tdevries@suse.de>
  role: proposer
  position: Proposes a fix for a regression in AArch64 instruction decoding that causes
    GDB selftests to fail. The issue is related to the `arch_variant` variable being
    uninitialized.
  quote: 'The arch_variant variable used in the check is implicitly set to

    AARCH64_NO_FEATURES:

    ...

    static aarch64_feature_set arch_variant;

    ...'
- author: Alice Carlotti <alice.carlotti@arm.com>
  role: reviewer
  position: Acknowledges the issue and suggests a simpler patch that avoids modifying
    `print_insn_aarch64`'s state management, which Tom's patch includes.
  quote: 'This part shouldn''t be necessary, partly for the reasons I mentioned on

    bugzilla.  I also have a simpler patch to fix this:https://sourceware.org/pipermail/binutils/2026-December/153284.html'
primer_expert: This patch addresses a regression in the AArch64 opcode decoding logic,
  specifically within `gdb/aarch64-tdep.c` and `opcodes/aarch64-dis.c`. A recent change
  (`bfb2744b41c`) introduced a check for CPU feature variants (`AARCH64_CPU_HAS_ALL_FEATURES`)
  within `aarch64_opcode_decode`. However, the `arch_variant` variable, which controls
  this check, was not properly initialized or managed when `aarch64_decode_insn` was
  called directly by GDB's selftests, leading to failures. The proposed fix involves
  initializing `arch_variant` and ensuring its state is preserved across calls to
  `print_insn_aarch…
primer_glossary:
- term: AArch64
  definition: The 64-bit execution state of the ARMv8-A architecture and later. It
    defines the instruction set and architectural features.
- term: regression
  definition: A software bug that appears in a new version of the software but was
    not present in previous versions. Typically caused by a new change or fix.
- term: selftest
  definition: A set of automated tests designed to verify the correct functionality
    of a software component or system.
- term: opcode
  definition: A machine language instruction code. It specifies the operation to be
    performed by the CPU.
- term: CPU feature variants
  definition: Different configurations or extensions of a CPU architecture that enable
    specific features or instruction sets. For AArch64, this includes profiles like
    A-profile and R-profile.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/20261211084439.2312183-1-tdevries@suse.de
bugzilla_url: null
date: '2026-12-11'
is_stub: false
stub_reason: ''
---

A regression introduced in commit bfb2744b41c causes GDB selftests to fail when decoding AArch64 instructions. The issue stems from the `aarch64_opcode_decode` function incorrectly checking CPU features due to an uninitialized `arch_variant` variable. This patch initializes `arch_variant` and ensures it is properly managed across decoding calls, resolving the selftest failures.
