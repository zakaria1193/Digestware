---
project: binutils
subsystem: risc-v
patch_id: null
tags:
- RISC-V
- assembler
- embedded
discussion_id: 20261220163057.2707110-1-andylinpersonal@gmail.com
source_type: public_inbox
title: '[PATCH v3] RISC-V: Add support for XW extension on some WCH cores'
headline: 'RISC-V: Add support for XW extension on some WCH cores'
tldr: Adds support for the XW (Xwchc) extension to binutils, implementing vendor-specific
  opcodes for QingKe cores.
proposer: Andy Lin <andylinpersonal@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: 5
technical_tradeoffs:
- Aligns with LLVM's implementation for consistency, but diverges from the vendor's
  original toolchain behavior for implicit opcode availability, which might require
  user intervention via `.option arch, +xwchc`.
- Decouples support for the XW extension from the core 'C' extension's reverse implication
  to manage complexity and dependencies.
exchanges:
- author: Andy Lin <andylinpersonal@gmail.com>
  role: proposer
  position: Proposes adding support for the XW (Xwchc) extension to binutils, including
    specific opcode prefixes and implications with other extensions like Zca.
  quote: 'This patch implements the Xwchc extension, called "XW" by the vendor, found
    on some QingKe cores from Qinheng (WCH).


    Following LLVM, this patch makes Xwchc imply Zca (see LLVM commit d898761ca24a):

    https://github.com/llvm/llvm-project/pull/130817


    However, it does not implement the reverse implication of C (misa.C) when Zca
    and the required subsets are present (see GCC PR119122 and LLVM commit f…'
- author: Andy Lin <andylinpersonal@gmail.com>
  role: proposer
  position: Provides an update on the discussion thread, noting the change in email
    addresses for reviewers.
  quote: null
primer_expert: This patch adds support for a vendor-specific RISC-V extension (Xwchc,
  termed 'XW') used by WCH on their QingKe processors. It modifies `bfd/elfxx-riscv.c`
  to recognize the extension and its implied subset (Zca), mirroring LLVM's implementation.
  The change affects how the assembler and linker handle these custom instructions,
  particularly concerning implicit availability after `rvc` option processing.
primer_glossary:
- term: XW extension
  definition: A vendor-specific extension for RISC-V, referred to as Xwchc by the
    vendor and XW in this context, implemented on certain QingKe cores.
- term: QingKe cores
  definition: A family of RISC-V processor cores developed by Qinheng (WCH).
- term: Zca
  definition: A standard RISC-V extension subset that includes atomic operations and
    other common instructions. The patch makes the vendor's XW extension imply Zca.
- term: misa.C
  definition: The 'C' extension in RISC-V, which enables the Compressed instruction
    set. The patch notes that it does not implement the reverse implication of 'C'
    when Zca is present.
- term: rvc
  definition: RISC-V Compressed instruction set extension.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/20261220163057.2707110-1-andylinpersonal@gmail.com
bugzilla_url: null
date: '2026-12-20'
is_stub: false
stub_reason: ''
---

This patch introduces support for the XW (Xwchc) extension, found on some Qinheng (WCH) QingKe cores, to binutils. It aligns with LLVM's approach by making Xwchc imply Zca, while leaving the reverse implication of C as a separate change. The implementation diverges slightly from the vendor's toolchain regarding implicit opcode availability, ensuring consistency with other Zc* extensions and LLVM's behavior.
