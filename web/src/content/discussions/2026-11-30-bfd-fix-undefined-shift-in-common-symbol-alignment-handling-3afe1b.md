---
project: binutils
subsystem: bfd
patch_id: null
tags:
- binutils
- bfd
- bugfix
- elf
discussion_id: 20261130064311.243829-1-xuehaolin@uniontech.com
source_type: public_inbox
title: '[PATCH v2] bfd: Fix undefined shift in common symbol alignment handling [PR
  binutils/34996]'
headline: 'bfd: Fix undefined shift in common symbol alignment handling'
tldr: Prevents undefined behavior in bfd when handling common symbols with large alignments
  by capping shift counts.
proposer: Haolin Xue <xuehaolin@uniontech.com>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- The change ensures correctness and stability by preventing undefined behavior, at
  the cost of a minor adjustment to alignment calculation logic.
exchanges:
- author: Haolin Xue
  role: proposer
  position: Submitted a v2 patch to fix undefined behavior in common symbol alignment
    handling within the bfd library.
  quote: 'A common symbol (SHN_COMMON) with a very large or non-power-of-two

    st_value can cause bfd_log2 to return 64, which then triggers

    undefined behaviour when used as a shift count:'
primer_expert: This patch targets `bfd/elflink.c` and `bfd/linker.c` to resolve an
  issue related to common symbol alignment. When `st_value` exceeds $2^{63}$, `bfd_log2`
  returns 64. This value, when used as a shift count for alignment calculations (e.g.,
  `1 << alignment_power`), results in undefined behavior on 32-bit and 64-bit systems.
  The fix caps the alignment power at 63 and ensures shifts are performed using `bfd_vma`
  to prevent overflows and UB.
primer_glossary:
- term: common symbol
  definition: A symbol that represents a declaration of an uninitialized global variable.
    The linker resolves these symbols by allocating storage for them.
- term: st_value
  definition: The 'value' field in an ELF symbol table entry. For common symbols,
    it represents the alignment requirement.
- term: bfd_log2
  definition: A BFD library function that calculates the base-2 logarithm of a number,
    often used to determine the power of 2 for alignment.
- term: undefined behavior
  definition: Behavior that occurs when a C or C++ program attempts an operation that
    is not defined by the C/C++ standards, leading to unpredictable results or crashes.
- term: bfd_vma
  definition: BFD's generic virtual memory address type, typically unsigned long long
    on 64-bit systems, used to represent memory addresses.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/20261130064311.243829-1-xuehaolin@uniontech.com
bugzilla_url: null
date: '2026-11-30'
is_stub: false
stub_reason: ''
---

This patch addresses a bug in binutils' bfd library where common symbols with very large or non-power-of-two st_value could lead to undefined behavior due to an excessive shift count. The fix caps the alignment result from bfd_log2 at 63 and casts shift operands to bfd_vma to ensure safety across different architectures and to prevent potential crashes or incorrect symbol alignment.
