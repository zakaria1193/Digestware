---
project: binutils
subsystem: bfd
patch_id: null
tags:
- binutils
- bfd
- vms
- security
- buffer-overflow
discussion_id: uKbN9zmYmyOAGW0aOCnD6mBaYlZozgFpg3Lke4KfNQoHKHJLOsMTil33_20d7XgwVCSNYtHxeink3b-q9IpVTA==@protonmail.internalid
source_type: public_inbox
title: '[PATCH] bfd: fix heap OOB read in evax_bfd_print_dst DST__K_LABEL'
headline: 'bfd: fix heap OOB read in evax_bfd_print_dst DST__K_LABEL'
tldr: Corrects a heap buffer overflow in `evax_bfd_print_dst` by adjusting the precision
  cap for label names to account for the structure offset, ensuring safe strin…
proposer: Anthony Hurtado <amhurtado@protonmail.com>
consensus: Proposed
outcome: proposed
impact_score: 7
sentiment_score: null
technical_tradeoffs:
- Prevents heap buffer overflows by correctly calculating the available space for
  label names.
- Ensures accurate display of label names in VMS executables.
exchanges:
- author: Anthony Hurtado <amhurtado@protonmail.com>
  role: proposer
  position: Corrects a heap buffer overflow in `evax_bfd_print_dst` by adjusting the
    precision cap for label names to account for the structure offset, ensuring safe
    string printing.
  quote: 'the DST__K_LABEL case caps the %.*s precision

    for the label name to len - 1.  However, lab->name + 1 starts at

    offset sizeof(*lab) (6 bytes) from the buffer, so the available bytes

    from that point are len - sizeof(*lab), not len - 1.


    When lab->name[0] is large, the precision cap allows reading up to

    sizeof(*lab) - 1 bytes past the heap allocation.


    AddressSanitizer (via strnlen in fprintf %.*s)…'
primer_expert: This patch fixes a heap buffer overflow in the `bfd` library's VMS
  alpha target support, specifically in the `evax_bfd_print_dst` function. The overflow
  occurs during the printing of label names (`DST__K_LABEL` records) when the calculated
  precision for `fprintf`'s `%.*s` specifier is too large. The current logic subtracts
  only 1 from the record length, but it should subtract the size of the label structure
  (`sizeof(*lab)`) to account for the offset of the actual name data within the buffer.
primer_glossary:
- term: bfd
  definition: Binary File Descriptor library, a GNU library that provides a common
    interface for handling various executable file formats.
- term: evax_bfd_print_dst
  definition: A function within the BFD library responsible for printing destination
    information for VMS alpha executables.
- term: DST__K_LABEL
  definition: A specific type of destination record within VMS executables, indicating
    a label.
- term: heap buffer overflow
  definition: A security vulnerability where data is written beyond the allocated
    bounds of a buffer in memory (the heap), potentially corrupting adjacent data
    or program control flow.
- term: VMS
  definition: Virtual Memory System, an operating system developed by Digital Equipment
    Corporation (DEC), later acquired by Hewlett-Packard.
- term: fprintf %.*s
  definition: A format specifier in C's `fprintf` function that allows printing a
    string with a variable precision (maximum number of characters to print), controlled
    by an integer argument preceding the string.
- term: sizeof(*lab)
  definition: An expression that returns the size in bytes of the `struct bfd_ax_dst_lab`
    type, representing the offset to the actual label name data within the structure.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/uKbN9zmYmyOAGW0aOCnD6mBaYlZozgFpg3Lke4KfNQoHKHJLOsMTil33_20d7XgwVCSNYtHxeink3b-q9IpVTA==@protonmail.internalid
bugzilla_url: null
date: '2026-12-22'
is_stub: false
stub_reason: ''
---

This patch addresses a heap buffer overflow vulnerability in the `bfd` library's `evax_bfd_print_dst` function, specifically when handling `DST__K_LABEL` records in VMS executables. The function caps the precision for printing label names using `%.*s` to `len - 1`. However, the label name actually starts after the `sizeof(*lab)` offset within the buffer. This means the precision cap allows reading up to `sizeof(*lab) - 1` bytes past the allocated buffer when the label name is long. The fix modifies the precision cap to `len - sizeof(*lab)`, ensuring that the printed string does not exceed the available buffer space.
