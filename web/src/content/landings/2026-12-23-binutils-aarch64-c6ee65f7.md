---
project: binutils
subsystem: binutils/aarch64
patch_id: null
tags:
- aarch64
- optimization
- linker
commit_hash: c6ee65f73d9e239260c059b8f1566581939e1221
source_type: public_inbox
author: Sivan Shani <sivsha@sourceware.org>
headline: Optimize AArch64 ADRP relocations for undefined weak symbols
tldr: AArch64 linker optimizes ADRP relocations against undefined weak symbols to
  MOVZ when the page displacement is zero.
impact_score: 6
performance_win: true
breaking_change: false
outcome: committed
primer_expert: This commit optimizes `R_AARCH64_ADR_PREL_PG_HI21` relocations targeting
  undefined weak symbols on AArch64. It leverages the ELF specification allowing a
  zero immediate `MOV` when the page displacement is zero. The implementation in `elfnn-aarch64.c`
  rewrites `ADRP` as `MOVZ` if the page displacement is zero, respecting `--no-relax`
  and ensuring it only applies to undefined weak symbols. This avoids potential instruction
  sequence changes and aligns with erratum 843419. New test cases are added for LP64,
  ILP32, and various relaxation scenarios.
primer_glossary:
- term: AArch64
  definition: The 64-bit ARM architecture.
- term: ADRP
  definition: AArch64 instruction that generates an immediate PC-relative address
    at page granularity.
- term: R_AARCH64_ADR_PREL_PG_HI21
  definition: An AArch64 ELF relocation type used for addressing, specifically for
    the high 21 bits of a PC-relative address to a page.
- term: Undefined weak symbol
  definition: A symbol that is declared as weak (meaning it can be overridden by a
    non-weak definition elsewhere) but has no definition provided in the object file
    or linked libraries. The linker handles these symbols, often by resolving them
    to zero or a specific default value.
- term: MOVZ
  definition: An AArch64 instruction that moves a zero-extended immediate value to
    a register.
- term: Page displacement
  definition: The offset within a memory page. In this context, it refers to the difference
    between a target address and the page's base address.
- term: Relaxation
  definition: A linking process where the linker adjusts instruction addresses or
    other fixups to optimize code, often by using shorter or more efficient instructions
    when possible. The `--no-relax` option disables this process.
- term: LP64
  definition: A data model for 64-bit systems where pointers and `long` integers are
    64 bits, and `int` is 32 bits.
- term: ILP32
  definition: A data model where pointers are 32 bits, but `int` and `long` integers
    are also 32 bits. It's a 32-bit compatible ABI for 64-bit architectures.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://inbox.sourceware.org/binutils-cvs/20261223115754.B1B7C4BA2E1A@sourceware.org
date: '2026-12-23'
is_stub: false
stub_reason: ''
---

The AArch64 linker now optimizes `R_AARCH64_ADR_PREL_PG_HI21` relocations against undefined weak symbols. When the calculated page displacement is zero, the `ADRP` instruction is rewritten as a `MOVZ` instruction, preserving the destination register. This optimization is applied only when the calculated page displacement is zero, honors the `--no-relax` flag, and is restricted to genuine undefined weak symbols. The change includes new and updated tests for LP64 and ILP32 architectures, covering various scenarios including nonzero addends and the Cortex-A53 erratum 843419.
