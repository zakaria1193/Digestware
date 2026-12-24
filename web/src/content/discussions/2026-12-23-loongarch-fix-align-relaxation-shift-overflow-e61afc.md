---
project: binutils
subsystem: loongarch
patch_id: null
tags:
- LoongArch
- linker
- ELF
- relaxation
- overflow
discussion_id: 20261223081636.1910087-5-mengqinggang@loongson.cn
source_type: public_inbox
title: '[PATCH v4 4/5] LoongArch: Fix ALIGN relaxation shift overflow'
headline: 'LoongArch: Fix ALIGN relaxation shift overflow'
tldr: Corrects ALIGN relaxation handling in LoongArch to prevent shift overflows by
  using unsigned types and shared alignment macros.
proposer: mengqinggang <mengqinggang@loongson.cn>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Correctly handles large alignment values on LoongArch64, preventing undefined behavior.
- Improves the robustness of the linker's relaxation process for ALIGN directives.
exchanges:
- author: mengqinggang <mengqinggang@loongson.cn>
  role: proposer
  position: Submits a patch to fix shift overflows in LoongArch's ALIGN relaxation
    handling by using unsigned types and shared alignment macros.
  quote: 'LoongArch ALIGN handling calculated alignments and related addends

    using signed int shifts.  A shift by 31 bits overflows signed int, and

    larger shifts are outside the width of int.  Use shared alignment

    macros that cast shifted operands to unsigned target-sized types so

    LoongArch64 can handle the full alignment range without undefined

    behavior.'
primer_expert: The LoongArch ELF relaxation logic in `elfnn-loongarch.c` calculates
  alignment requirements based on `R_LARCH_ALIGN` relocations. Previously, it used
  signed integer shifts (`1 << (rel->r_addend & 0xff)`) to determine alignment, which
  would overflow for shifts greater than 30 bits on a 32-bit signed `int`. This patch
  refactors the alignment calculation using new macros (`LARCH_ALIGNMENT`, `LARCH_ALIGNMENT_ADDEND`)
  defined in `elfxx-loongarch.h`. These macros ensure that the shifted operands are
  cast to `bfd_vma` (an unsigned type) before shifting, and the maximum shift value
  is masked and cast…
primer_glossary:
- term: LoongArch
  definition: A RISC instruction set architecture developed in China, with variants
    for 32-bit and 64-bit systems.
- term: ALIGN relaxation
  definition: A linker optimization process where alignment directives in the code
    are adjusted at link time to potentially reduce padding and improve code density
    or performance.
- term: shift overflow
  definition: An arithmetic error that occurs when a bitwise shift operation results
    in a value that exceeds the representable range of the data type.
- term: bfd_vma
  definition: The Binary File Descriptor library's virtual memory address type, typically
    an unsigned integer type suitable for representing memory addresses.
- term: ELF (Executable and Linkable Format)
  definition: A standard file format for executables, object code, shared libraries,
    and core dumps used on many Unix-like systems.
- term: relocation
  definition: Information within an object file that describes how to modify memory
    addresses or symbols when the code is linked or loaded into memory.
series_id: 'binutils:loongarch: fix align relaxation shift overflow'
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/20261223081636.1910087-5-mengqinggang@loongson.cn
bugzilla_url: null
date: '2026-12-23'
is_stub: false
stub_reason: ''
---

This patch addresses an issue in LoongArch's ALIGN relaxation handling where signed integer shifts for calculating alignments and addends could overflow. This overflow occurred with shifts by 31 bits or larger, leading to undefined behavior. The fix introduces shared alignment macros that cast shifted operands to unsigned, target-sized types, ensuring correct handling of the full alignment range on LoongArch64.
