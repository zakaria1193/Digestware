---
project: binutils
subsystem: bfd
patch_id: null
tags:
- bfd
- LoongArch
- relocations
- endianness
discussion_id: 20261215074859.2904812-1-mengqinggang@loongson.cn
source_type: public_inbox
title: '[PATCH] bfd: Add 24-bit support to bfd_get and bfd_put'
headline: 'bfd: Add 24-bit support to bfd_get and bfd_put'
tldr: Enhances `bfd_get` and `bfd_put` to handle 24-bit data, enabling uniform processing
  of LoongArch relocations like R_LARCH_ADD24 and R_LARCH_SUB24.
proposer: mengqinggang <mengqinggang@loongson.cn>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Adds complexity to the `bfd_get`/`bfd_put` logic to support an additional data size.
exchanges:
- author: mengqinggang <mengqinggang@loongson.cn>
  role: proposer
  position: Submits a patch to extend `bfd_get` and `bfd_put` to handle 24-bit data,
    improving support for LoongArch relocations.
  quote: 'Allow bfd_get and bfd_put to dispatch 24-bit accesses to bfd_get_24

    and bfd_put_24. Rewrite bfd_put_24 as a conditional expression so it

    can be used by the bfd_put macro. With this change, 24-bit data such as

    the fields processed by LoongArch R_LARCH_ADD24 and R_LARCH_SUB24

    relocations can be handled uniformly with bfd_get and bfd_put.'
primer_expert: The BFD library's `bfd_get` and `bfd_put` macros provide a unified
  interface for reading and writing data of various bit sizes. This patch extends
  this interface to include 24-bit data, which is relevant for specific LoongArch
  relocations like R_LARCH_ADD24/SUB24. The implementation involves refactoring `bfd_put_24`
  to be more macro-friendly and updating the `bfd_get` and `bfd_put` dispatch logic.
primer_glossary:
- term: BFD
  definition: Binary File Descriptor library. It provides a common interface for handling
    various executable file formats (like ELF, COFF, a.out) and debugging information.
- term: bfd_get
  definition: A macro or function within the BFD library used to read data of a specified
    bit size from a given memory address.
- term: bfd_put
  definition: A macro or function within the BFD library used to write data of a specified
    bit size to a given memory address.
- term: LoongArch
  definition: A RISC instruction set architecture developed by Loongson Technology,
    a Chinese microprocessor manufacturer.
- term: relocation
  definition: A process performed by the linker to resolve addresses and symbols in
    an object file or executable. Relocation entries specify how to modify addresses
    to correctly link code and data.
- term: R_LARCH_ADD24
  definition: A specific relocation type used in the LoongArch architecture, likely
    indicating an addition operation involving a 24-bit value.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/20261215074859.2904812-1-mengqinggang@loongson.cn
bugzilla_url: null
date: '2026-12-15'
is_stub: false
stub_reason: ''
---

This patch adds 24-bit data access support to the BFD library's `bfd_get` and `bfd_put` functions. This allows for uniform handling of 24-bit data, specifically for LoongArch relocations such as R_LARCH_ADD24 and R_LARCH_SUB24. The `bfd_put_24` function was refactored for better integration with the `bfd_put` macro.
