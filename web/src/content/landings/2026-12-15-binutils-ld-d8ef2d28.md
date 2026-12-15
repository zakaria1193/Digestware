---
project: binutils
subsystem: binutils/ld
patch_id: null
tags:
- hppa64
- linker
- ELF
- relocation
commit_hash: d8ef2d283b2b605b39f1a7a10bddf1d5fcc0d416
source_type: public_inbox
author: John David Anglin <danglin@sourceware.org>
headline: 'hppa64: Support multiple stub sections and long branch stubs'
tldr: hppa64 ELF linker now supports multiple stub sections and long branch stubs
  to resolve relocation truncation errors in large executables.
impact_score: 7
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This commit revises the `elf64_hppa` linker backend. It removes the
  legacy `elf64_hppa_create_dynamic_sections` logic for a single `.stub` section and
  fixed PLT stub pre-allocation. The new implementation adopts the section-grouping
  and iterative stub-sizing approach from `elf32-hppa.c` and `hppaelf.em`, including
  support for `--stub-group-size`. It differentiates between 12-byte GP-relative PLT
  stubs for dynamic calls and 16-byte PC-relative long branch stubs for targets outside
  the standard branch range, aligning with the hppa64 ABI which uses `%dp` uniformly
  and passes arguments in registe…
primer_glossary:
- term: stub section
  definition: A section in an ELF object file that contains code or data used to resolve
    dynamic linking or indirect calls, often acting as a trampoline.
- term: long branch stub
  definition: A specific type of stub used when a direct branch instruction cannot
    reach the target due to distance limitations, requiring an intermediate indirect
    jump.
- term: relocation truncation error
  definition: An error occurring during linking when a relocation value (e.g., a branch
    offset) exceeds the maximum representable range for the target instruction's addressing
    mode.
- term: PC-relative branch
  definition: A branch instruction whose target address is calculated relative to
    the current program counter.
- term: PLT
  definition: The Procedure Linkage Table is a data structure used in ELF executables
    and shared libraries to handle indirect function calls, especially to dynamically
    linked libraries.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://inbox.sourceware.org/binutils-cvs/20261215204724.7B3424B9FA0C@sourceware.org
date: '2026-12-15'
is_stub: false
stub_reason: ''
---

The 64-bit PA-RISC ELF linker now supports multiple stub sections and long branch stubs, addressing relocation truncation errors in large executables and shared libraries. Previously, a single global `.stub` section and fixed-size PLT stubs caused issues with PC-relative branches exceeding their 22-bit displacement limit. This update replaces the old mechanism with a section-grouping and iterative stub-sizing framework, similar to the 32-bit implementation, introducing two new stub types: 12-byte GP-relative PLT import stubs and 16-byte PC-relative long branch stubs for targets beyond branch reach.
