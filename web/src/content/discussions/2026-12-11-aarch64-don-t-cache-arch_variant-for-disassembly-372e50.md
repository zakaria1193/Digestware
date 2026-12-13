---
project: binutils
subsystem: aarch64
patch_id: null
tags:
- aarch64
- disassembler
- gdb
- caching
- cpu profiles
discussion_id: 4ad31e6a-bbc7-e50e-f2db-944020ef1843@e124511.cambridge.arm.com
source_type: public_inbox
title: '[committed] aarch64: Don''t cache arch_variant for disassembly'
headline: 'aarch64: Don''t cache arch_variant for disassembly'
tldr: Cache for aarch64 CPU variant features removed from disassembly.
proposer: Alice Carlotti <alice.carlotti@arm.com>
consensus: Committed
outcome: committed
impact_score: 4
sentiment_score: null
technical_tradeoffs:
- Removes a potentially incorrect cache, improving accuracy.
- Slightly increases CPU load due to recomputation, but the cost is negligible.
- Ensures correct disassembly when mixing A-profile and R-profile binaries within
  a single session.
exchanges:
- author: Alice Carlotti
  role: proposer
  position: Proposes removing the caching of the `arch_variant` feature mask for aarch64
    disassembly, stating it's cheap to recompute and caching can lead to errors when
    disassembling mixed profile binaries.
  quote: 'Recomputing the feature mask for the current profile is very cheap, so

    there''s no benefit to caching the result.  It is also possible for a

    single GDB process to disassemble both A-profile and R-profile binaries,

    so the cached value could be wrong.'
primer_expert: This patch modifies the aarch64 disassembler's `print_insn_aarch64`
  function to remove the `set_features` cache for `arch_variant`. Previously, the
  CPU variant features were computed once and cached. However, since a single GDB
  session might disassemble binaries from different aarch64 profiles (A-profile and
  R-profile), this cached value could become incorrect. Recomputing the variant features
  via `select_aarch64_variant(info->mach)` on each call is inexpensive and ensures
  that the correct feature mask is always used, preventing potential misinterpretations
  of instructions.
primer_glossary:
- term: aarch64
  definition: The 64-bit ARM architecture.
- term: disassembly
  definition: The process of converting machine code (binary instructions) back into
    human-readable assembly language.
- term: arch_variant
  definition: A data structure or variable within the disassembler that holds information
    about the specific CPU variant and its supported features.
- term: A-profile
  definition: Refers to the application profile of ARM processors.
- term: R-profile
  definition: Refers to the real-time profile of ARM processors.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/4ad31e6a-bbc7-e50e-f2db-944020ef1843@e124511.cambridge.arm.com
bugzilla_url: null
date: '2026-12-11'
is_stub: false
stub_reason: ''
---

This change removes the caching of the `arch_variant` feature mask in the aarch64 disassembler. The feature mask is inexpensive to recompute and caching it could lead to errors if a single GDB process disassembles both A-profile and R-profile binaries, as the cached value might become stale. By removing the cache, the disassembler always uses the correct, up-to-date feature mask.
