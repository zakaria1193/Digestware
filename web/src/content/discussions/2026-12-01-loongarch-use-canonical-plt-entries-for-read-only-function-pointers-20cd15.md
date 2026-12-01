---
project: binutils
subsystem: loongarch
patch_id: null
tags:
- loongarch
- linker
- relocation
- pie
discussion_id: 20261201115120.4801-1-zhaozhou@loongson.cn
source_type: public_inbox
title: '[PATCH v2] LoongArch: Use canonical PLT entries for read-only function pointers'
headline: 'LoongArch: Use canonical PLT entries for read-only function pointers'
tldr: Ensures correct linking of read-only function pointers to shared library functions
  in non-PIE LoongArch executables.
proposer: zhaozhou <zhaozhou@loongson.cn>
consensus: Proposed
outcome: proposed
impact_score: 7
sentiment_score: null
technical_tradeoffs:
- Ensures linker compliance with `-z text` for LoongArch.
- Maintains compatibility for writable function pointers.
exchanges: []
primer_expert: This patch tackles a subtle ABI compliance issue for LoongArch when
  linking non-PIE executables. When a function pointer residing in `.rodata` points
  to a shared library function, the linker, upon seeing the `R_LARCH_64` relocation,
  increments the PLT (Procedure Linkage Table) entry's reference count but fails to
  set the `needs_plt` flag. This results in the relocation remaining in `.rodata`
  and causing a linker error with `-z text` (which prohibits writeable sections).
  The fix ensures that such read-only pointers are resolved via canonical PLT entries,
  satisfying the `-z text` constraint wit…
primer_glossary:
- term: LoongArch
  definition: A 64-bit instruction set architecture developed in China.
- term: PLT
  definition: Procedure Linkage Table, a data structure used in ELF executables to
    handle dynamic linking of function calls.
- term: read-only data
  definition: A section in an executable file (.rodata) that contains data which should
    not be modified at runtime.
- term: non-PIE executable
  definition: An executable file that is not Position Independent, meaning it is loaded
    at a fixed address in memory.
- term: -z text
  definition: A linker option that enforces that all code and data marked as read-only
    remain so, disallowing modifications to the text segment.
- term: Relocation
  definition: A process performed by the linker to resolve addresses and references
    in object code, especially for shared libraries and position-independent code.
- term: R_LARCH_64
  definition: A specific type of relocation for the LoongArch architecture, indicating
    a 64-bit absolute address relocation.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/20261201115120.4801-1-zhaozhou@loongson.cn
bugzilla_url: null
date: '2026-12-01'
is_stub: false
stub_reason: ''
---

This patch addresses an issue in LoongArch where non-PIE executables storing shared library function pointers in read-only data could fail to link correctly with the `-z text` option. The problem occurs because the linker increments the PLT reference count but doesn't set `needs_plt`, leaving a dynamic relocation in `.rodata`. This fix resolves read-only pointers to shared library functions through canonical PLT entries, allowing `-z text` links to succeed while maintaining eligibility for dynamic relocation of writable pointers.
