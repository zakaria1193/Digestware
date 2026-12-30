---
project: binutils
subsystem: bfd/vms-alpha
patch_id: null
tags:
- binutils
- bfd
- VMS
- Alpha
- security
discussion_id: NOOAXFTFSKYWylw1GeBXe7UOE3p-dXVPbrxG4nDWWgt3tQvamQ0BBGxcOEIqqBqSC3Ho9Od74FqLsjaBnedG2GYF2H2W2plaqKWqs_h8Hos=@protonmail.com
source_type: public_inbox
title: '[PATCH] bfd/vms-alpha: Fix DST label name length calculation in evax_bfd_print_dst'
headline: 'bfd/vms-alpha: Fix DST label name length calculation in evax_bfd_print_dst'
tldr: A patch corrects the label name length calculation in binutils' VMS Alpha support
  to prevent out-of-bounds reads.
proposer: Anthony Hurtado <amhurtado@protonmail.com>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Corrects a bounds checking error, preventing potential out-of-bounds reads and improving
  security. The change is a straightforward correction with no significant performance
  implications.
exchanges: []
primer_expert: This patch targets a subtle bounds checking error in the `evax_bfd_print_dst`
  function within `bfd/vms-alpha.c`. This function is responsible for printing Destination
  (DST) labels from VMS objects. It calculates the maximum permissible length for
  a label name based on the total record length (`len`) and the size of the `vms_dst_lab`
  structure. The current calculation `len - 1` is incorrect because `vms_dst_lab`
  contains fields (like `name[0]` and `lab->value`) before the actual `name` string.
  The correct calculation should account for the size of these preceding fields, hence
  `len - sizeof(*l…
primer_glossary:
- term: BFd
  definition: Binary File Descriptor library. A part of binutils that provides a common
    interface to various object file formats.
- term: VMS Alpha
  definition: Support for the OpenVMS operating system running on Alpha processors,
    specifically within the binutils library.
- term: DST label
  definition: A label referring to a Destination (DST) record within a VMS object
    file, likely used for program control or data referencing.
- term: evax_bfd_print_dst
  definition: A function within binutils that prints DST label information for VMS
    Alpha objects.
- term: out-of-bounds read
  definition: An error where a program attempts to read data from a memory location
    that is outside the bounds of the allocated buffer.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/NOOAXFTFSKYWylw1GeBXe7UOE3p-dXVPbrxG4nDWWgt3tQvamQ0BBGxcOEIqqBqSC3Ho9Od74FqLsjaBnedG2GYF2H2W2plaqKWqs_h8Hos=@protonmail.com
bugzilla_url: null
date: '2026-12-29'
is_stub: false
stub_reason: ''
---

Anthony Hurtado proposes a patch for binutils' `bfd/vms-alpha.c` to fix an incorrect label name length calculation in `evax_bfd_print_dst`. The function was calculating the maximum label name length as `len - 1`, but it should be `len - sizeof(*lab)` because the `vms_dst_lab` struct has fields before the `name`. This error allowed reading up to `sizeof(*lab)-1` bytes past the record boundary, potentially causing issues. The patch corrects the calculation to subtract the full structure header size.
