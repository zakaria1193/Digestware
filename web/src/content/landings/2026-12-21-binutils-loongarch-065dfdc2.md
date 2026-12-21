---
project: binutils
subsystem: binutils/loongarch
patch_id: null
tags:
- binutils
- loongarch
- relocation
- elf
- bugfix
commit_hash: 065dfdc26ebd20077a5318f295acd821ccf8745c
source_type: public_inbox
author: liu zhensong <liuzhensong@sourceware.org>
headline: 'LoongArch: Fix relocation cleanup on error'
tldr: Ensures proper cleanup of relocation data in LoongArch ELF object files when
  errors occur.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: In `bfd/elfnn-loongarch.c`, the `loongarch_elf_relocate_section` function
  initializes `pcrel_relocs` but would return directly from `_bfd_unrecognized_reloc`
  upon encountering an unknown relocation type. This bypasses the cleanup code, leaking
  the hash table and any recorded low relocations. This patch modifies the error path
  for unrecognized relocations to set a `fatal` flag and `break` the loop, routing
  all exits through a common cleanup sequence. It also ensures that `loongarch_resolve_pcrel_lo_relocs`
  is not called after a failure has occurred, preventing further processing and ensuring
  a…
primer_glossary:
- term: LoongArch
  definition: A family of RISC-based instruction set architectures developed in China.
- term: ELF
  definition: Executable and Linkable Format. A common standard file format for object
    files, executables, and shared libraries on Unix-like systems.
- term: relocation
  definition: Information in an object file that tells the linker how to modify certain
    instructions or data when the code is loaded into memory at a specific address.
    This includes adjusting addresses, offsets, or patching values.
- term: pcrel relocation
  definition: A type of relocation that is relative to the program counter (PC), often
    used for position-independent code.
- term: BFD
  definition: Binary File Descriptor library. A GNU library that provides a generic
    interface for reading and writing various executable file formats, including ELF
    and COFF.
- term: resource leak
  definition: A situation where a program fails to release resources (like memory,
    file handles, or network connections) that it no longer needs, leading to gradual
    depletion of available resources.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://inbox.sourceware.org/binutils-cvs/20261221072138.4CE644BA2E3B@sourceware.org
date: '2026-12-21'
is_stub: false
stub_reason: ''
---

This commit fixes a resource leak in the LoongArch ELF relocation handling within the GNU Binutils. When an unrecognized relocation type was encountered, the `loongarch_elf_relocate_section` function would exit prematurely without freeing allocated memory for the relocation hash table and recorded low relocations. The fix ensures that all exits from the function now pass through a common cleanup path by using a `fatal` flag. It also prevents the processing of subsequent low relocations after an error, ensuring memory is freed and the relocation process terminates cleanly.
