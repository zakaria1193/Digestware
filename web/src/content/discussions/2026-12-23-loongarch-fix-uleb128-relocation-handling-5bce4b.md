---
project: binutils
subsystem: loongarch
patch_id: null
tags:
- binutils
- loongarch
- relocation
- linker
- gc-sections
discussion_id: 20261223081636.1910087-4-mengqinggang@loongson.cn
source_type: public_inbox
title: '[PATCH v4 3/5] LoongArch: Fix ULEB128 relocation handling'
headline: 'LoongArch: Fix ULEB128 relocation handling'
tldr: Fixes issues with ULEB128 relocation handling, particularly with --gc-sections
  and large shift counts.
proposer: mengqinggang <mengqinggang@loongson.cn>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Improves correctness and robustness of relocation handling for LoongArch.
- Introduces new test cases to ensure stability and prevent regressions.
exchanges:
- author: mengqinggang <mengqinggang@loongson.cn>
  role: proposer
  position: Proposes fixes for ULEB128 relocation handling in LoongArch, addressing
    issues with --gc-sections, undefined shift behavior, and zero-length fields.
  quote: 'With --gc-sections, .eh_frame optimization can discard FDEs for removed
    functions and duplicate CIEs.  This reduces sec->size while the contents buffer
    still covers the original input section, whose length is rawsize.  Use bfd_get_section_limit_octets
    when reading ULEB128 fields so the complete encoding is available.


    The ULEB128 relocation mask calculation used an int shift, which is undefined
    w…'
primer_expert: This patch series targets LoongArch's ELF relocation handling, specifically
  the `perform_relocation` and `loongarch_elf_relocate_section` functions in `bfd/elfnn-loongarch.c`
  and related functions in `bfd/elfxx-loongarch.c`. It addresses how the linker (ld)
  processes ULEB128 encoded values used in relocations, particularly when section
  sizes change due to garbage collection (`--gc-sections`) and when dealing with encodings
  that exceed the bit width of `int` or `bfd_vma` during mask calculations. The fixes
  ensure correct relocation processing even when FDEs are discarded or when large
  shift co…
primer_glossary:
- term: ULEB128
  definition: Unsigned Little-Endian Base 128. A variable-length encoding for unsigned
    integers, often used in DWARF debugging information and some relocation types.
- term: --gc-sections
  definition: A linker option that discards unused sections from the output binary.
    This can affect section sizes and potentially lead to issues if not handled correctly
    during relocation processing.
- term: FDE
  definition: Frame Description Entry. Data within the .eh_frame section that describes
    the stack frame for a function, used by debuggers and exception handling mechanisms.
- term: CIE
  definition: Common Information Entry. Data within the .eh_frame section that provides
    common information for a set of FDEs.
- term: bfd_vma
  definition: The abstract machine value type used by the BFD library, typically corresponding
    to the target architecture's word size (e.g., `Elf_Addr`). Used here to ensure
    calculations are performed with the correct target-specific width.
- term: relocation
  definition: A modification to an object code instruction or data made by the linker
    to a symbol reference. Relocations are needed to resolve addresses when code or
    data is placed at different memory locations (e.g., for position-independent code).
series_id: 'binutils:loongarch: fix uleb128 relocation handling'
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/20261223081636.1910087-4-mengqinggang@loongson.cn
bugzilla_url: null
date: '2026-12-23'
is_stub: false
stub_reason: ''
---

This patch series addresses problems in LoongArch's ULEB128 relocation handling. It ensures correct behavior with --gc-sections by using the raw input section size and fixes undefined behavior in mask calculations for large shift counts. Additionally, it prevents underflow in zero-length field handling during ULEB128 writing. New test cases are included to verify these fixes.
