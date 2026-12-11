---
project: binutils
subsystem: elf
patch_id: null
tags:
- elf
- linker
- relocation
- weak symbol
- risc-v
discussion_id: 20261210120451.106186-1-jiawei@iscas.ac.cn
source_type: public_inbox
title: '[PATCH] elf: Keep mixed references to an undefined weak symbol consistent'
headline: 'elf: Keep mixed references to an undefined weak symbol consistent'
tldr: Ensures consistent behavior for undefined weak symbols referenced directly and
  via GOT across RISC-V, s390x, and SH targets.
proposer: Jiawei <jiawei@iscas.ac.cn>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Introduces a new flag `static_undefweak_ref` in `struct elf_link_hash_entry` to
  track direct address references for undefined weak symbols.
exchanges:
- author: Jiawei
  role: proposer
  position: Proposes a change to record direct address relocations for undefined weak
    symbols to ensure consistent behavior across different access methods (direct
    vs. GOT) on RISC-V, s390x, and SH targets.
  quote: 'Record direct address relocations on these targets. If the symbol is

    still undefined weak in a position-dependent executable, leave its

    ordinary GOT entry zero. PLT entries remain available to calls, which

    matters for a RISC-V JAL that cannot reach address zero.'
primer_expert: This patch modifies ELF linker behavior for undefined weak symbols
  on RISC-V, s390x, and SH. Previously, direct access resolved to zero at link time,
  while GOT entries could be updated by the dynamic loader, leading to differing results.
  The fix involves recording direct address relocations and zeroing GOT entries for
  undefined weak symbols in non-PIE executables, preserving PLT access for CALL instructions.
primer_glossary:
- term: Undefined weak symbol
  definition: A symbol that is declared as weak (allowing it to be overridden by a
    definition) but has no definition provided. In some contexts, it resolves to zero.
- term: GOT
  definition: Global Offset Table. A table used by dynamically linked executables
    and shared libraries to locate functions and variables.
- term: PLT
  definition: Procedure Linkage Table. A table used in ELF executables to resolve
    function calls to shared libraries.
- term: RISC-V
  definition: An open-source instruction set architecture.
- term: s390x
  definition: The 64-bit version of IBM's System/390 architecture.
- term: SH
  definition: SuperH, a RISC-based microprocessor architecture.
- term: PIE
  definition: Position Independent Executable. An executable that can be loaded at
    any address without modification.
- term: JAL
  definition: Jump and Link. A control-flow instruction in RISC-V that jumps to a
    target address and saves the return address.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/20261210120451.106186-1-jiawei@iscas.ac.cn
bugzilla_url: null
date: '2026-12-10'
is_stub: false
stub_reason: ''
---

This patch addresses an inconsistency where undefined weak symbols could resolve to different addresses depending on whether they were accessed directly or through the GOT. It records direct address relocations on affected targets and ensures that GOT entries remain zero if the symbol is undefined in position-dependent executables, while maintaining PLT access for calls.
