---
project: binutils
subsystem: risc-v
patch_id: null
tags:
- risc-v
- assembler
- instruction-set
- embedded
discussion_id: 20261223103214.259775-1-andylinpersonal@gmail.com
source_type: public_inbox
title: '[PATCH v4] RISC-V: Add support for XW extension on some WCH cores'
headline: 'RISC-V: Add support for XW extension on some WCH cores'
tldr: Adds support for the XW (Xwchc) instruction extension on specific RISC-V cores,
  aligning with LLVM and RISC-V community conventions.
proposer: Andy Lin <andylinpersonal@gmail.com>
consensus: Committed
outcome: committed
impact_score: 5
sentiment_score: 10
technical_tradeoffs:
- Ensures consistency with LLVM and RISC-V community conventions for custom extensions.
- Addresses differences in implicit extension handling between vendor toolchains,
  LLVM, and binutils.
exchanges:
- author: Andy Lin <andylinpersonal@gmail.com>
  role: proposer
  position: Implements support for the Xwchc RISC-V extension, including its implication
    with Zca, and details differences in behavior compared to the vendor's older toolchain
    and LLVM's implementation.
  quote: 'Following LLVM, this patch makes Xwchc imply Zca (see LLVM commit d898761ca24a):

    https://github.com/llvm/llvm-project/pull/130817


    However, it does not implement the reverse implication of C (misa.C) when Zca
    and the required subsets are present (see GCC PR119122 and LLVM commit fc69c804db3e):

    https://gcc.gnu.org/bugzilla/show_bug.cgi?id=119122

    https://github.com/llvm/llvm-project/pull/172860'
- author: Jiawei <jiawei@iscas.ac.cn>
  role: reviewer
  position: Approves the fourth version of the patch after review.
  quote: 'V4 is LGTM.

    Thanks for the update.'
- author: Kito Cheng <kito.cheng@gmail.com>
  role: maintainer
  position: Accepts the patch and pushes it to the trunk, noting that the ChangeLog
    part was removed as it's no longer needed for binutils.
  quote: 'LGTM, pushed to trunk. I dropped the ChangeLog part from the commit

    message, binutils does not need it any more.'
primer_expert: This patch adds assembler and disassembler support for the vendor-specific
  Xwchc extension (referred to as XW) for RISC-V processors, found on WCH QingKe cores.
  It modifies `elfxx-riscv.c` to handle the new extension and its implication with
  the Zca base extension, similar to an LLVM merge. The change also addresses subtle
  differences in how the `.option rvc` and `-march` directives interact with custom
  extensions compared to older toolchains and LLVM.
primer_glossary:
- term: XW extension
  definition: A vendor-specific instruction extension (Xwchc) for RISC-V, used on
    some WCH QingKe cores. It adds new instructions for specific functionalities.
- term: RISC-V
  definition: An open-standard instruction set architecture (ISA) based on reduced
    instruction set computer (RISC) principles, designed for extensibility and modularity.
- term: Zca
  definition: A standard RISC-V base extension providing common arithmetic instructions,
    often implied by other extensions to ensure basic functionality.
- term: misa.C
  definition: Refers to the 'C' extension field within the RISC-V Machine Independent
    System Architecture (MISA) register, indicating the presence of the standard C
    extension.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/20261223103214.259775-1-andylinpersonal@gmail.com
bugzilla_url: null
date: '2026-12-23'
is_stub: false
stub_reason: ''
---

This patch introduces support for the Xwchc extension, referred to as "XW" by the vendor, found on certain QingKe cores from WCH. It aligns with established RISC-V community naming conventions and follows LLVM's lead by making Xwchc imply Zca. The change ensures that Xwchc opcodes are not implicitly available after `.option rvc` unless explicitly requested via `.option arch, +xwchc`, a behavior consistent with other Zc* extensions.
