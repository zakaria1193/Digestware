---
project: binutils
subsystem: risc-v
patch_id: null
tags:
- linker
- risc-v
- relaxation
- binutils
- abi
discussion_id: 3f2d116a-a1fd-428a-91a2-e21054fe4a40.luke.zhuang@linux.alibaba.com
source_type: public_inbox
title: 'Re: [PATCH v2] RISC-V: Check all referring LOs before relaxing the PC-relative
  HI'
headline: 'RISC-V: Check all referring LOs before relaxing the PC-relative HI'
tldr: Binutils linker agrees to maintain GCC's behavior for RISC-V PC-relative HI
  relaxation, accepting a patch that addresses corner cases.
proposer: Luke Zhuang <luke.zhuang@linux.alibaba.com>
consensus: Proposed
outcome: proposed
impact_score: 6
sentiment_score: null
technical_tradeoffs:
- Maintains compatibility with existing GCC-generated code on RISC-V, preventing regressions
  in widely used software.
- Accepts a behavior that may not strictly adhere to the RISC-V psABI, potentially
  creating divergence in toolchain implementations if not managed carefully.
exchanges:
- author: Luke Zhuang
  role: proposer
  position: Accepts Jiawei's suggested changes to the RISC-V relaxation patch, prioritizing
    compatibility with existing GCC behavior over strict psABI adherence.
  quote: Personally speaking I think that's a kind of weird behaviour in GCC, which
    actually "violates" the psABI. I guess that's maybe because of some performance
    reason (or just another historical bug..), since otherwise we need additional
    instructions here... However, yes, I agree to not breaking it that easily for
    now, we can keep this behaviour, without breaking too many existing softwares
    :) I would…
- author: Jiawei
  role: contributor
  position: Provided an example and raised concerns about GCC's behavior potentially
    violating the RISC-V psABI regarding PC-relative HI relaxation.
  quote: And I think we also check each LO
primer_expert: This discussion concerns a patch for the RISC-V backend of binutils'
  linker, specifically addressing the relaxation of PC-relative HI (high part) relocations.
  The patch aims to maintain a specific behavior observed in GCC's code generation,
  even though it might deviate from the strict RISC-V psABI. This behavior involves
  how GCC handles certain PC-relative addressing scenarios, potentially for performance
  reasons. The binutils maintainer agrees to preserve this de facto standard to ensure
  compatibility with software compiled by GCC.
primer_glossary:
- term: RISC-V
  definition: An open-source instruction set architecture (ISA) based on RISC principles.
- term: PC-relative
  definition: A type of memory addressing where the address is calculated relative
    to the current value of the program counter (PC).
- term: HI
  definition: High part. In some addressing schemes, a value is split into a high
    and low part; 'HI' refers to the high portion.
- term: LO
  definition: Low part. Refers to the low portion of a split address value.
- term: relaxation
  definition: A linker optimization process that adjusts instructions and addresses
    after initial linking to use more efficient forms, often involving PC-relative
    addressing.
- term: psABI
  definition: Processor Specific Application Binary Interface. A set of conventions
    for how software should interact at the binary level for a specific processor
    architecture and operating system.
- term: de facto standard
  definition: A practice or convention that has become standard through widespread
    use, even without formal standardization.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/3f2d116a-a1fd-428a-91a2-e21054fe4a40.luke.zhuang@linux.alibaba.com
bugzilla_url: null
date: '2026-12-03'
is_stub: false
stub_reason: ''
---

Luke Zhuang accepts Jiawei's suggestion regarding a patch for RISC-V PC-relative HI relaxation in binutils. Zhuang notes that the GCC behavior, which this patch aims to preserve, might deviate from the psABI for performance reasons. However, he agrees to keep this de facto standard to avoid breaking existing software, particularly accepting the proposed changes that address subtle corner cases.
