---
project: binutils
subsystem: binutils/loongarch
patch_id: null
tags:
- binutils
- loongarch
- linker
- relocation
- optimization
commit_hash: 87cda5d408f9837dbf712625c09fbf86bc15509d
source_type: public_inbox
author: liu zhensong <liuzhensong@sourceware.org>
headline: 'LoongArch: Fix ULEB128 relocation handling with section garbage collection'
tldr: Binutils linker corrects ULEB128 relocation processing, especially after section
  garbage collection, and handles shift overflows.
impact_score: 5
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `elfnn-loongarch.c` and `elfxx-loongarch.c` files are updated to
  correctly handle ULEB128 relocations, especially when `.eh_frame` optimization reduces
  `sec->size` while the buffer retains the original `rawsize`. The patch now uses
  `bfd_get_section_limit_octets` or the `raw input section size` for ULEB128 reads.
  It also corrects mask calculation by using `bfd_vma` shifts instead of `int` shifts
  to avoid undefined behavior for encodings longer than five bytes, and skips zero-length
  fields in `loongarch_write_unsigned_leb128` and `loongarch_elf_add_sub_reloc_uleb128`
  to prevent underflow.
primer_glossary:
- term: ULEB128
  definition: Unsigned Little Endian Base 128. A variable-length encoding used for
    representing unsigned integers, often found in DWARF debugging information and
    some ELF relocation types.
- term: Relocation
  definition: A process performed by the linker to resolve symbolic addresses and
    modify machine code or data in an object file to correctly reference symbols defined
    in other object files or shared libraries.
- term: --gc-sections
  definition: A linker flag that discards unused sections from the object file, reducing
    the final executable size.
- term: .eh_frame
  definition: An ELF section containing Call Frame Information (CFI) used for stack
    unwinding, crucial for exception handling and debugging.
- term: bfd_vma
  definition: The virtual memory address type used by the BFD library, typically an
    unsigned integer type sized to the target architecture's address width.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://inbox.sourceware.org/binutils-cvs/20261228062203.1F7AF4370D3F@sourceware.org
date: '2026-12-28'
is_stub: false
stub_reason: ''
---

This commit improves Binutils' handling of ULEB128 relocations on LoongArch, particularly in scenarios involving section garbage collection (`--gc-sections`). It addresses issues where optimized section sizes might not reflect the full original content, causing incorrect ULEB128 field reads. The changes ensure the correct section size is used and fix undefined behavior from shift overflows in mask calculations by using `bfd_vma` shifts. It also refines the handling of zero-length fields in ULEB128 encodings.
