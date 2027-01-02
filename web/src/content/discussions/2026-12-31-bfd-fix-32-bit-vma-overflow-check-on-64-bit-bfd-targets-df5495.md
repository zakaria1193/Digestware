---
project: binutils
subsystem: bfd
patch_id: null
tags:
- bfd
- ld
- VMA
- overflow
- 32-bit
discussion_id: azaKYQnPDaXTn-gX@mx3210.local
source_type: public_inbox
title: '[PATCH] bfd: Fix 32-bit VMA overflow check on 64-bit BFD targets'
headline: 'bfd: Fix 32-bit VMA overflow check on 64-bit BFD targets'
tldr: Corrects an issue where valid 32-bit link operations fail on 64-bit targets
  due to incorrect VMA overflow checks.
proposer: John David Anglin <dave.anglin@bell.net>
consensus: Proposed
outcome: proposed
impact_score: 6
sentiment_score: 9
technical_tradeoffs:
- The heuristic for accepting 64-bit VMAs with upper 32 bits of all ones or all zeros
  may still have edge cases, particularly with values in the range [0xffffffff00000000,
  0xffffffff7fffffff], though these are noted as intentionally unhandled by the patch.
- The removal of the `abfd` parameter simplifies the function but might affect future
  debugging or extensions that rely on it.
exchanges:
- author: John David Anglin <dave.anglin@bell.net>
  role: proposer
  position: Submitted a patch to fix a VMA overflow check issue on 64-bit BFD targets,
    tested on specific architectures, and noted no regressions.
  quote: Tested on hppa-unknown-linux-gnu and hppa64-hp-hpux11.11. Fixes regressions
    in ld testsuite on 32-bit hppa-unknown-linux-gnu target. No regressions were observed
    on hppa64-hp-hpux11.11.
- author: Alan Modra <amodra@gmail.com>
  role: reviewer
  position: Reviewed the patch and indicated it's okay.
  quote: OK, except..
- author: Hans-Peter Nilsson <hp@axis.com>
  role: contributor
  position: Acknowledged the fix and noted it also applies to the cris-linux target,
    extending thanks and wishing happy new year.
  quote: '...as well as for cris-linux. Thanks and HNY!'
primer_expert: This patch corrects the `elf_32bit_vma_overflow_p` function in BFD's
  ELF code. When BFD64 is enabled on a 32-bit architecture (e.g., `hppa-unknown-linux-gnu`),
  internal VMA calculations can lead to incorrect sign extension of addresses, causing
  this overflow check to fail legitimate 32-bit operations. The fix modifies the check
  to accept 64-bit VMAs where the upper 32 bits are either all zeros or all ones,
  irrespective of the `sign_extend_vma` flag, thus resolving 'file truncated' errors
  reported in the `ld` testsuite for such configurations. It was tested on `hppa-unknown-linux-gnu`
  and `hpp…
primer_glossary:
- term: BFD
  definition: Binary File Descriptor library, a generic interface for manipulating
    binary object files.
- term: VMA
  definition: Virtual Memory Address, the address of a location in a program's virtual
    address space.
- term: BFD64
  definition: A configuration option for BFD that enables support for 64-bit object
    file formats and addresses.
- term: Sign extension
  definition: A process of converting a smaller signed integer to a larger signed
    integer by replicating the sign bit.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/azaKYQnPDaXTn-gX@mx3210.local
bugzilla_url: null
date: '2026-12-31'
is_stub: false
stub_reason: ''
---

This patch fixes a problem in the BFD library where valid 32-bit link operations were failing on 64-bit targets when BFD64 is enabled. Internal calculations for Virtual Memory Addresses (VMAs) could incorrectly sign-extend 32-bit addresses into 64-bit ones, causing `elf_32bit_vma_overflow_p` to reject valid addresses. The fix modifies this function to correctly handle cases where the upper 32 bits of a 64-bit `bfd_vma` are either all zeros or all ones, thus allowing legitimate 32-bit links to proceed without the 'file truncated' error.
