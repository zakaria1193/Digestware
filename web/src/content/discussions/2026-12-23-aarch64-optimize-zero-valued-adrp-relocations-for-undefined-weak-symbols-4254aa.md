---
project: binutils
subsystem: aarch64
patch_id: null
tags:
- binutils
- aarch64
- optimization
- ADRP
- weak symbols
discussion_id: b968800b-02d6-430a-9faf-709110cef8fa@arm.com
source_type: public_inbox
title: 'Re: [PATCH v2] AArch64: Optimize zero-valued ADRP relocations for undefined
  weak symbols'
headline: 'AArch64: Optimize zero-valued ADRP relocations for undefined weak symbols'
tldr: Patch optimizes zero-valued ADRP relocations for undefined weak symbols on AArch64
  by replacing them with MOVZ.
proposer: Sivan Shani <sivan.shani@arm.com>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Improves code efficiency by replacing ADRP with MOVZ for specific cases.
- Addresses a hardware erratum, enhancing reliability.
- Adds complexity to the relocation handling code.
exchanges:
- author: Sivan Shani <sivan.shani@arm.com>
  role: proposer
  position: Confirms that requested changes have been made to optimize zero-valued
    ADRP relocations on AArch64 and pushes the patch.
  quote: 'I''ve made the requested changes and pushed the patch to master.

    Commit: c6ee65f73d9e239260c059b8f1566581939e1221'
- author: Alice Carlotti
  role: reviewer
  position: Reviewed the patch, noting that the changes to `clear_erratum_843419`
    address an existing bug and proposing a simplification that was subsequently applied.
  quote: The changes to clear_erratum_843419 actual address an existing bug as well,
    but I think the way the existing code handles this is inefficient and unnecessarily
    complicated. I've posted a patch to simplify this (and intend to push this soon).
primer_expert: This patch targets the AArch64 backend of binutils, specifically optimizing
  `ADRP` relocations for undefined weak symbols. According to the 'ELF for the Arm
  64-bit Architecture' specification, such relocations can emit a `MOV` with a zero
  immediate when the page value is zero. This patch implements that optimization by
  rewriting `ADRP` as `MOVZ`. It also handles a Cortex-A53 erratum (843419) by clearing
  pending entries when the instruction changes, and adds comprehensive test cases
  for different ABIs and scenarios.
primer_glossary:
- term: AArch64
  definition: The 64-bit execution state of the ARMv8-A architecture.
- term: ADRP
  definition: An ARM64 instruction that sets the PC-relative address of a page, often
    used in conjunction with an ADD instruction to form a full 64-bit address.
- term: relocations
  definition: Information in an object file that specifies how to modify code or data
    references when the file is linked or loaded into memory.
- term: undefined weak symbols
  definition: In ELF, weak symbols are like normal symbols but have a lower priority.
    If a normal symbol with the same name exists, the weak symbol is ignored. If multiple
    weak symbols exist, the linker chooses one. 'Undefined' means the symbol is declared
    but not defined.
- term: MOVZ
  definition: An ARM64 instruction that moves a zero-extended immediate value into
    a register.
- term: LP64
  definition: A data model where pointers and long integers are 64 bits wide, and
    regular integers are 32 bits wide. It's used by 64-bit Unix-like operating systems.
- term: ILP32
  definition: A data model where pointers and long integers are 32 bits wide, and
    regular integers are also 32 bits wide. It's a 32-bit ABI that can run on 64-bit
    hardware.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/b968800b-02d6-430a-9faf-709110cef8fa@arm.com
bugzilla_url: null
date: '2026-12-23'
is_stub: false
stub_reason: ''
---

This patch optimizes the handling of AArch64 `ADRP` relocations against undefined weak symbols. When the calculated page value for such relocations is zero, the `ADRP` instruction is rewritten as a `MOVZ` instruction, preserving the destination register. This optimization adheres to the ARMv8-A specification and also addresses a Cortex-A53 erratum by clearing pending erratum entries when the instruction is transformed. The change includes adding new test cases for LP64 and ILP32 ABIs.
