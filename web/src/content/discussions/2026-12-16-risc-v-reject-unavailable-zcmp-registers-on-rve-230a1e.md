---
project: binutils
subsystem: risc-v
patch_id: null
tags:
- risc-v
- disassembler
- rve
- zcmp
discussion_id: 20261216032558.2734950-1-zeyi2@nekoarch.cc
source_type: public_inbox
title: '[PATCH] RISC-V: Reject unavailable Zcmp registers on RVE'
headline: 'RISC-V: Reject unavailable Zcmp registers on RVE'
tldr: Ensures RISC-V disassembler rejects invalid Zcmp register usage on RVE targets.
proposer: Zeyi Xu
consensus: Committed
outcome: committed
impact_score: 4
sentiment_score: 10
technical_tradeoffs:
- Increases the strictness of the disassembler by rejecting certain instruction encodings,
  which improves correctness but might flag previously accepted (though technically
  invalid) code.
- Ensures compliance with the RISC-V specification for RVE targets.
exchanges:
- author: Zeyi Xu
  role: proposer
  position: Submits a patch to reject invalid Zcmp register usage on RVE targets in
    the RISC-V disassembler.
  quote: 'Of the saved registers s0-s7, only s0 and s1 are available on RVE.

    The Zcmp specification reserves encodings of cm.mvsa01 [1] and

    cm.mva01s [2] on RV32E if either saved-register field exceeds 1.

    Reject these encodings when disassembling for RVE.'
- author: Kito Cheng
  role: maintainer
  position: Approves and merges the patch, indicating it's ready for inclusion.
  quote: LGTM, pushed to trunk.
primer_expert: This patch addresses the RISC-V disassembler's handling of the Zcmp
  extension on RVE (RV32E) configurations. It enforces constraints on the `cm.mvsa01`
  and `cm.mva01s` instructions, which utilize saved registers. The RVE profile restricts
  usage of `s0-s1` for these specific encodings, and this patch adds checks to reject
  invalid register fields as per the Zcmp specification.
primer_glossary:
- term: Zcmp
  definition: A RISC-V ISA extension related to compare instructions and potentially
    register manipulation.
- term: RVE
  definition: RISC-V Embedded profile, a subset of the RISC-V ISA designed for embedded
    systems, often characterized by a smaller register set (e.g., RV32E).
- term: disassembler
  definition: A program that translates machine code (binary instructions) into human-readable
    assembly language.
- term: ISA
  definition: Instruction Set Architecture. Defines the set of commands a processor
    can execute.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/20261216032558.2734950-1-zeyi2@nekoarch.cc
bugzilla_url: null
date: '2026-12-16'
is_stub: false
stub_reason: ''
---

This patch modifies the RISC-V disassembler to reject specific Zcmp instructions (cm.mvsa01, cm.mva01s) when disassembling for the RVE (Reduced Vector Extension) profile. RVE has a limited set of available saved registers (s0-s7), and these instructions, when using registers beyond s0/s1, are invalid on RVE. The change adds checks to identify and reject these invalid encodings, improving the accuracy of the disassembler.
