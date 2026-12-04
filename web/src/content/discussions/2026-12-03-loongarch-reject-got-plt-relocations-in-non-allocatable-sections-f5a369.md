---
project: binutils
subsystem: loongarch
patch_id: null
tags:
- linker
- loongarch
- relocation
- binutils
- security
discussion_id: 9c9221ea-b5be-ac53-baac-82b2458ee6ed@loongson.cn
source_type: public_inbox
title: 'Re: [PATCH] LoongArch: Reject GOT/PLT relocations in non-allocatable sections'
headline: 'LoongArch: Reject GOT/PLT relocations in non-allocatable sections'
tldr: Ensures LoongArch linker rejects GOT/PLT relocations in non-allocatable sections,
  preventing crashes and assertions.
proposer: zhaozhou <zhaozhou@loongson.cn>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Prevents potential crashes and undefined behavior by rejecting invalid relocations.
- May require adjustments in build systems or code that intentionally places GOT/PLT
  relocations in non-allocatable sections (though this is generally not standard practice).
exchanges:
- author: zhaozhou
  role: proposer
  position: Reminds reviewers of a patch that adds checks to reject GOT/PLT relocations
    in non-allocatable sections on LoongArch.
  quote: Ping
- author: zhaozhou
  role: proposer
  position: 'Describes the problem: relocation scanning skips non-allocatable sections,
    leading to issues when processing GOT/PLT relocations in them.'
  quote: Relocation scanning skips non-allocatable sections, so their references do
    not allocate GOT or PLT entries. Processing these relocations can access miss
    entries and trigger assertions or invalid memory accesses.
primer_expert: This patch addresses an issue in the LoongArch ELF backend where relocations
  targeting GOT (Global Offset Table) or PLT (Procedure Linkage Table) entries are
  processed even when they reside in non-allocatable sections. Since these sections
  are not loaded into memory, references to GOT/PLT entries within them become invalid,
  leading to crashes or assertion failures during the linking phase. The patch explicitly
  rejects such relocations, ensuring correct behavior.
primer_glossary:
- term: LoongArch
  definition: A RISC instruction set architecture developed by Loongson Technology.
- term: GOT
  definition: Global Offset Table. A data structure used in position-independent code
    to store addresses of global variables and functions, enabling indirect access.
- term: PLT
  definition: Procedure Linkage Table. A table used in ELF executables to achieve
    dynamic linking and lazy resolution of function calls.
- term: relocations
  definition: Information in an object file that describes how to modify memory addresses
    and other values when the code is linked or loaded into memory.
- term: non-allocatable sections
  definition: Sections within an object file that are not intended to be loaded into
    memory at runtime. Examples include debugging information sections.
- term: allocatable sections
  definition: Sections within an object file that are loaded into memory at runtime,
    such as code (.text) or initialized data (.data) sections.
- term: TLS
  definition: Thread-Local Storage. A mechanism that allows variables to have distinct
    values for each thread of execution.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/9c9221ea-b5be-ac53-baac-82b2458ee6ed@loongson.cn
bugzilla_url: null
date: '2026-12-03'
is_stub: false
stub_reason: ''
---

zhaozhou is pinging for a review of a patch that rejects GOT, TLS GOT, and branch relocations in non-allocatable sections on LoongArch. Such relocations can access missing GOT/PLT entries, leading to assertions or invalid memory accesses. The proposed change adds checks to prevent this, while still allowing relocations within debugging sections.
