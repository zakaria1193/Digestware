---
project: binutils
subsystem: loongarch
patch_id: null
tags:
- loongarch
- linker
- relocation
- elf
- got
discussion_id: 20261210084146.29447-1-zhaozhou@loongson.cn
source_type: public_inbox
title: '[PATCH v2] LoongArch: Reject GOT/PLT relocations in non-allocatable sections'
headline: 'LoongArch: Reject GOT/PLT relocations in non-allocatable sections'
tldr: Prevents linker errors by rejecting GOT/PLT relocations in non-allocatable sections
  for LoongArch.
proposer: zhaozhou <zhaozhou@loongson.cn>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Introduces checks to reject GOT/PLT relocations in non-allocatable sections, ensuring
  linker stability.
- Continues to allow relocations in debugging sections even if they are non-allocatable.
exchanges:
- author: zhaozhou
  role: proposer
  position: Proposes rejecting GOT, TLS GOT, and branch relocations in non-allocatable
    sections for LoongArch targets to prevent linker errors.
  quote: 'Reject the affected GOT, TLS GOT and branch relocations during final

    linking, while continuing to allow debugging sections.'
primer_expert: This patch modifies the LoongArch ELF backend to reject GOT/PLT relocations
  in sections marked as non-allocatable. Such sections are typically skipped during
  relocation scanning, meaning GOT/PLT entries are not allocated. Attempting to process
  relocations for these entries later can lead to access violations or assertion failures.
  The fix ensures that only relocations in allocatable or debugging sections are processed.
primer_glossary:
- term: GOT
  definition: Global Offset Table. A table used by dynamically linked executables
    and shared libraries to locate functions and variables.
- term: PLT
  definition: Procedure Linkage Table. A table used in ELF executables to resolve
    function calls to shared libraries.
- term: Relocation
  definition: Information in an object file that describes how to modify memory or
    a symbol's location after linking, typically to resolve references to external
    symbols or addresses.
- term: Non-allocatable sections
  definition: Sections in an ELF file that are not intended to be loaded into memory
    at runtime. These are often used for metadata or linker-specific information.
- term: LoongArch
  definition: A RISC-based instruction set architecture developed in China.
- term: TLS GOT
  definition: Thread-Local Storage Global Offset Table. A specialized GOT for accessing
    thread-local variables.
series_id: null
series_role: cover
series_parts: []
url: https://inbox.sourceware.org/binutils/20261210084146.29447-1-zhaozhou@loongson.cn
bugzilla_url: null
date: '2026-12-10'
is_stub: false
stub_reason: ''
---

This patch addresses an issue where relocation scanning skips non-allocatable sections, potentially leading to errors when processing GOT/PLT relocations within them. The change rejects these relocations during final linking, while allowing them in debugging sections, thus preventing assertions and invalid memory accesses.
