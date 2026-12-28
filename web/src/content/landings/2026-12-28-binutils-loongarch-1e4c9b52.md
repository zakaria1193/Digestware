---
project: binutils
subsystem: binutils/loongarch
patch_id: null
tags:
- binutils
- loongarch
- linker
- relocation
- abi
commit_hash: 1e4c9b52d3641e9e120018f995c222b4b3e83385
source_type: public_inbox
author: liu zhensong <liuzhensong@sourceware.org>
headline: 'LoongArch: Correct dynamic relocation sizes'
tldr: Binutils correctly defines sizes for LoongArch dynamic relocations, accommodating
  ABI differences.
impact_score: 5
performance_win: false
breaking_change: false
outcome: committed
primer_expert: In `bfd/elfxx-loongarch.c`, the `loongarch_howto_table` is updated
  to correctly handle dynamic relocations. For `R_LARCH_RELATIVE`, `R_LARCH_JUMP_SLOT`,
  and `R_LARCH_IRELATIVE`, the `size` and `bitsize` fields are set to `0`. This is
  because their actual field width depends on the ABI (4 bytes for LoongArch32, 8
  bytes for LoongArch64), requiring link-time processing to determine. The `R_LARCH_TLS_LE_ADD_R`
  relocation's size is correctly set to `4`, as its corresponding instruction is four
  bytes long, unlike other dynamic relocations that modify instructions directly.
primer_glossary:
- term: Relocation
  definition: A process performed by the linker to resolve symbolic addresses and
    modify machine code or data in an object file to correctly reference symbols defined
    in other object files or shared libraries.
- term: LoongArch
  definition: A 64-bit RISC instruction set architecture developed in China.
- term: ABI
  definition: Application Binary Interface. Defines how software components interact
    at the binary level, including calling conventions, data layouts, and system call
    interfaces.
- term: Dynamic Relocation
  definition: Relocations that are processed at runtime by the dynamic linker, typically
    used for shared libraries and position-independent code.
- term: howto
  definition: In BFD, a structure describing the properties of a relocation type,
    including its size, bitsize, and whether it's PC-relative.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://inbox.sourceware.org/binutils-cvs/20261228062152.D1F7F43FA289@sourceware.org
date: '2026-12-28'
is_stub: false
stub_reason: ''
---

This commit corrects the definition of 'howto' sizes for several dynamic relocations on the LoongArch architecture. Previously, fixed sizes were used that did not account for the ABI differences between LoongArch32 (4 bytes) and LoongArch64 (8 bytes). The change sets the size and bitsize to zero for R_LARCH_RELATIVE, R_LARCH_JUMP_SLOT, and R_LARCH_IRELATIVE relocations, allowing the linker to determine the correct width at link time. The size for R_LARCH_TLS_LE_ADD_R is correctly set to four bytes.
