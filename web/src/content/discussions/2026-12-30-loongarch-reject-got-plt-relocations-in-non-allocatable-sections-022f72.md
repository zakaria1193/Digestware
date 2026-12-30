---
project: binutils
subsystem: loongarch
patch_id: null
tags:
- binutils
- LoongArch
- linker
- relocation
- GOT
discussion_id: 20261230015101.42075-1-zhaozhou@loongson.cn
source_type: public_inbox
title: '[PATCH v3] LoongArch: Reject GOT/PLT relocations in non-allocatable sections'
headline: 'LoongArch: Reject GOT/PLT relocations in non-allocatable sections'
tldr: A patch for binutils' LoongArch support rejects GOT/PLT relocations in non-allocatable
  sections to prevent link-time errors.
proposer: zhaozhou <zhaozhou@loongson.cn>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Prevents crashes or assertion failures by rejecting invalid relocations, potentially
  breaking workflows that rely on such relocations in non-allocatable sections, though
  this is unlikely for GOT/PLT.
exchanges: []
primer_expert: This patch addresses an issue in binutils' LoongArch ELF linker. Relocations
  that refer to Global Offset Table (GOT) or Procedure Linkage Table (PLT) entries
  are being processed even when they originate from sections marked as non-allocatable
  (e.g., `.debug_info`, `.comment`). Since these sections do not have corresponding
  GOT/PLT entries allocated, attempting to resolve these relocations can lead to errors.
  The patch adds checks to reject these relocations during the final linking phase,
  specifically excluding sections marked with `SEC_ALLOC` and `SEC_DEBUGGING`.
primer_glossary:
- term: GOT
  definition: Global Offset Table. A data structure used by position-independent code
    to store addresses of external functions and global variables, allowing them to
    be resolved at load time or runtime.
- term: PLT
  definition: Procedure Linkage Table. A table used to dynamically resolve function
    calls in position-independent code.
- term: relocation
  definition: Information in an object file that describes how to modify memory addresses
    when the code or data is loaded into memory at a specific address. This includes
    GOT and PLT entries.
- term: non-allocatable section
  definition: A section in an executable or object file that is not loaded into memory
    when the program runs. Examples include sections for debugging information or
    comments.
- term: LoongArch
  definition: A RISC instruction set architecture developed in China.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/20261230015101.42075-1-zhaozhou@loongson.cn
bugzilla_url: null
date: '2026-12-30'
is_stub: false
stub_reason: ''
---

Zhaozhou proposes a v3 patch for binutils' LoongArch backend to reject GOT/PLT relocations that occur in non-allocatable sections. Such relocations can lead to assertion failures or invalid memory accesses because these sections do not reserve entries in the GOT or PLT. The patch allows these relocations in debugging sections.
