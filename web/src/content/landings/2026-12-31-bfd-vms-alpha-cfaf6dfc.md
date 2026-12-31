---
project: binutils
subsystem: bfd/vms-alpha
patch_id: null
tags:
- binutils
- bfd
- security
- vulnerability
- VMS
commit_hash: cfaf6dfc0f9f0e5d172b1c158eefe2b1f273a260
source_type: public_inbox
author: Alan Modra <amodra@sourceware.org>
headline: 'bfd/vms-alpha: Fix DST label name length calculation'
tldr: Corrects a bounds check in VMS DST label processing to prevent buffer overflows.
impact_score: 7
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `evax_bfd_print_dst` function in `bfd/vms-alpha.c` was calculating
  the maximum permissible length for DST labels by using `len - 1`. However, the `vms_dst_lab`
  structure contains fields preceding the `name` member. Consequently, `len - 1` allowed
  reading up to `sizeof(*lab) - 1` bytes past the record boundary. This commit corrects
  the calculation to `len - sizeof(*lab)`, ensuring the bounds check properly accounts
  for the entire structure header, preventing out-of-bounds reads confirmed by ASan
  on crafted VMS objects.
primer_glossary:
- term: BFD
  definition: Binary File Descriptor library, a component of GNU Binutils that provides
    a common interface for reading and writing various object file formats.
- term: VMS
  definition: Virtual Memory System, an operating system developed by Digital Equipment
    Corporation (DEC) and later by Compaq and HP.
- term: DST
  definition: Dynamic Section Table, a structure used in some object file formats
    to manage dynamically linked information.
- term: heap-buffer-overflow
  definition: A type of security vulnerability that occurs when a program writes data
    beyond the allocated buffer boundary on the heap, potentially corrupting adjacent
    memory and allowing attackers to inject malicious code.
- term: ASan
  definition: AddressSanitizer, a memory error detector for C/C++ that finds buffer
    overflows, use-free, and other memory errors.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://inbox.sourceware.org/binutils-cvs/20261231010522.213A24404141@sourceware.org
date: '2026-12-31'
is_stub: false
stub_reason: ''
---

This commit fixes a bug in the `evax_bfd_print_dst` function within BFD's VMS Alpha support. The function incorrectly calculated the maximum allowed length for a DST label name by subtracting only 1 from the total buffer length, instead of subtracting the size of the `vms_dst_lab` structure's header. This miscalculation could lead to reading past the allocated buffer boundary, causing a heap-buffer-overflow. The fix ensures the length calculation correctly accounts for the structure's header size.
