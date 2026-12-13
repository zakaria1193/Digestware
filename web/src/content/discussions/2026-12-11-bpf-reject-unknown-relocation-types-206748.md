---
project: binutils
subsystem: bpf
patch_id: null
tags:
- bpf
- elf
- linker
- relocations
- segfault
discussion_id: 20261211-bpf-reloc-index-check-v1-1-8eec0a41ba83@gmail.com
source_type: public_inbox
title: '[PATCH] bpf: reject unknown relocation types in bpf_elf_relocate_section'
headline: 'bpf: reject unknown relocation types'
tldr: Fix segfault in bpf linker by rejecting unknown relocation types.
proposer: Matt Turner <mattst88@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 6
sentiment_score: 8
technical_tradeoffs:
- Prevents linker crashes caused by unknown BPF relocation types.
- Improves robustness of BPF ELF support.
- Addresses issues on specific architectures like Alpha.
exchanges:
- author: Matt Turner
  role: proposer
  position: Proposes a fix for a segfault in the BPF linker caused by unchecked unknown
    relocation types. Explains the impact on alpha architecture and proposes rejecting
    unknown types.
  quote: 'bpf_index_for_rtype returns -1 for a relocation type it does not know.

    bpf_info_to_howto checks for that, but bpf_elf_relocate_section indexes

    bpf_elf_howto_table with it unchecked, so ld segfaults on an object with

    an unknown relocation type.


    On alpha this also breaks linking a libbfd built with -fPIC or -fPIE.

    GCC folds the error path into the constant address

    &bpf_elf_howto_table[0xffffffff]…'
- author: Jose E. Marchesi
  role: reviewer
  position: Approves the patch for the master branch.
  quote: 'Hi Matt, thanks for the patch.

    OK for master.'
primer_expert: This patch addresses a bug in binutils' BPF ELF support where unknown
  relocation types in an object file cause `ld` to segfault. The function `bpf_index_for_rtype`
  returns -1 for unknown types, but `bpf_elf_relocate_section` uses this value directly
  as an index into `bpf_elf_howto_table` without checking. This leads to an out-of-bounds
  access. The fix makes `r_type` unsigned and explicitly checks for unknown types,
  returning an error instead of crashing. It also removes a `BFD_ASSERT(0)` that was
  considered unreachable but problematic. The issue also surfaces on Alpha due to
  its GP-relative a…
primer_glossary:
- term: BPF
  definition: Berkeley Packet Filter, a technology used for network packet filtering
    and now extended for general-purpose in-kernel computation.
- term: relocation
  definition: A notation in an object file that specifies how to modify certain memory
    addresses after the code or data has been loaded into memory.
- term: ELF
  definition: Executable and Linkable Format, a common standard file format for object
    files, executables, and shared libraries on Unix-like systems.
- term: segfault
  definition: Segmentation fault, a runtime error caused by accessing memory that
    the program is not allowed to access.
- term: bpf_elf_howto_table
  definition: A table within binutils' BPF ELF support that maps relocation types
    to their corresponding handling information.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/20261211-bpf-reloc-index-check-v1-1-8eec0a41ba83@gmail.com
bugzilla_url: null
date: '2026-12-11'
is_stub: false
stub_reason: ''
---

This patch prevents a segfault in the BPF linker (`ld`) that occurs when processing an object file containing unknown relocation types. Previously, `bpf_elf_relocate_section` would use an invalid index derived from an unknown relocation type to access the `bpf_elf_howto_table`, leading to a crash. This fix ensures that unknown relocation types are rejected, similar to how `bpf_info_to_howto` handles them, and removes an unnecessary assertion.
