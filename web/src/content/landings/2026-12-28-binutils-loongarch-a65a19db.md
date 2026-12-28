---
project: binutils
subsystem: binutils/loongarch
patch_id: null
tags:
- binutils
- loongarch
- linker
- relaxation
- bugfix
commit_hash: a65a19dbf70bc8fad361bf8d0216a5d240a3c86c
source_type: public_inbox
author: liu zhensong <liuzhensong@sourceware.org>
headline: 'LoongArch: Fix ALIGN relaxation shift overflow'
tldr: Binutils corrects shift overflow issues in LoongArch's ALIGN relaxation handling
  for 64-bit architectures.
impact_score: 5
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `loongarch_relax_align` and `loongarch_elf_relax_section` functions
  in Binutils' LoongArch backend previously used signed integer shifts for calculating
  alignment exponents and addends. This led to shift overflow issues, particularly
  for LoongArch64. This change introduces and uses `LARCH_ALIGNMENT_ADDEND` and `LARCH_ALIGNMENT`
  macros that cast shifted operands to unsigned `bfd_vma` types. This ensures that
  alignment calculations can handle the full range of exponents without undefined
  behavior, aligning with the requirements for LoongArch64.
primer_glossary:
- term: Relaxation
  definition: A linker optimization technique where instructions are modified to use
    a different encoding or address, often to fit within the available space or to
    resolve addresses relative to the current instruction.
- term: ALIGN relaxation
  definition: A specific form of relaxation in the LoongArch architecture that adjusts
    instructions or data to meet alignment requirements, often by inserting NOPs.
- term: Shift overflow
  definition: An error condition that occurs when a bitwise shift operation results
    in a value that cannot be represented within the destination integer type.
- term: bfd_vma
  definition: The virtual memory address type used by the BFD library, typically an
    unsigned integer type sized to the target architecture's address width (e.g.,
    unsigned int for 32-bit, unsigned long long for 64-bit).
- term: LoongArch64
  definition: The 64-bit variant of the LoongArch architecture.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://inbox.sourceware.org/binutils-cvs/20261228062208.35295439C4B5@sourceware.org
date: '2026-12-28'
is_stub: false
stub_reason: ''
---

This commit resolves a shift overflow problem in Binutils' ALIGN relaxation handling for LoongArch. Previously, calculations involving alignment exponents used signed integer shifts, which could overflow on 32-bit integers when dealing with large alignment values or on 64-bit architectures. The fix utilizes shared alignment macros that cast operands to unsigned target-sized types, preventing undefined behavior and allowing correct handling of the full alignment range on LoongArch64.
