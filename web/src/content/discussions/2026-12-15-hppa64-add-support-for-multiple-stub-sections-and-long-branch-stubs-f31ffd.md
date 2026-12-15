---
project: binutils
subsystem: hppa64
patch_id: null
tags:
- hppa64
- linker
- relocations
- ABI
discussion_id: ayGo6e1GD9J5zveJ@mx3210.local
source_type: public_inbox
title: '[COMMITTED] hppa64: Add support for multiple stub sections and long branch
  stubs'
headline: 'hppa64: Add support for multiple stub sections and long branch stubs'
tldr: Binutils linker for hppa64 now supports multiple stub sections and long branch
  stubs, enabling GCC 17 to bootstrap.
proposer: John David Anglin <dave.anglin@bell.net>
consensus: Proposed
outcome: committed
impact_score: 6
sentiment_score: null
technical_tradeoffs:
- Introduces more complex stub section management compared to the previous single-section
  approach.
exchanges:
- author: John David Anglin <dave.anglin@bell.net>
  role: proposer
  position: Commits a change to the hppa64 ELF linker to support multiple stub sections
    and long branch stubs, resolving relocation truncation errors and enabling GCC
    17 to bootstrap.
  quote: Previously, the 64-bit PA-RISC ELF linker created a single global .stub section
    in elf64_hppa_create_dynamic_sections and pre-allocated a 12-byte PLT stub per
    dynamic symbol. Because PC-relative branches on PA-RISC have a maximum signed
    22-bit displacement (+/-8 MB), large executables and shared libraries such as
    GCC's cc1 and cc1plus failed to link with R_PARISC_PCREL22F relocation truncation
    er…
primer_expert: The hppa64 ELF linker previously allocated a fixed-size stub section,
  leading to R_PARISC_PCREL22F relocation errors for large codebases due to branch
  displacement limits. This patch adopts the section-grouping and iterative stub-sizing
  framework from 32-bit PA-RISC, providing support for multiple stub sections and
  long branch stubs to accommodate larger executables.
primer_glossary:
- term: stub section
  definition: A section in an executable file that contains code stubs, which are
    small pieces of code used as intermediaries for function calls or other dynamic
    linking operations.
- term: long branch stub
  definition: A stub used for branches that exceed the normal range of a short, PC-relative
    branch instruction. These stubs help redirect control flow to targets that are
    farther away.
- term: relocation
  definition: A process performed by the linker to resolve addresses and symbols in
    an object file or executable. Relocation entries specify how to modify addresses
    to correctly link code and data.
- term: PC-relative branch
  definition: A branch instruction where the target address is calculated relative
    to the current program counter (PC). This is common for position-independent code.
- term: GCC bootstrapping
  definition: The process of compiling a compiler using an earlier version of itself.
    Successfully bootstrapping a compiler indicates that it can compile its own source
    code, a key sign of stability and correctness.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/ayGo6e1GD9J5zveJ@mx3210.local
bugzilla_url: null
date: '2026-12-15'
is_stub: false
stub_reason: ''
---

This commit enhances the hppa64 ELF linker to support multiple stub sections and long branch stubs, addressing relocation truncation errors in large executables. Previously, a single global stub section caused issues with PC-relative branches. The new implementation uses section-grouping and iterative stub-sizing, allowing GCC 17 to successfully bootstrap on hppa64-hp-hpux11.11.
