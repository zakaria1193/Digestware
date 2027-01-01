---
project: binutils
subsystem: bfd/vms-alpha
patch_id: null
tags:
- binutils
- bugfix
- VMS
- Alpha
discussion_id: azWqeGKBxUme-rkW@squeak.grove.modra.org
source_type: public_inbox
title: 'Re: [PATCH] bfd/vms-alpha: Fix DST label name length calculation in evax_bfd_print_dst'
headline: 'bfd/vms-alpha: Fix DST label name length calculation in evax_bfd_print_dst'
tldr: Corrects DST label name length calculation in BFD's VMS-Alpha support to accurately
  reflect the structure header size.
proposer: Alan Modra <amodra@gmail.com>
consensus: Committed
outcome: committed
impact_score: 3
sentiment_score: null
technical_tradeoffs: []
exchanges:
- author: Alan Modra <amodra@gmail.com>
  role: proposer
  position: Applies a patch that fixes the calculation of DST label name length in
    BFD's VMS-Alpha support, ensuring it correctly includes the structure header size.
  quote: Applied, thanks.
primer_expert: This commit modifies `vms-alpha.c` to rectify a bug in `evax_bfd_print_dst`
  where the length calculation for DST label names did not correctly account for the
  size of the associated structure header. This ensures that the printed or processed
  label lengths are accurate, which is crucial for correct symbol table handling and
  debugging information generation on VMS-Alpha targets.
primer_glossary:
- term: BFD
  definition: Binary File Descriptor library. A low-level library used by GNU Binutils
    to parse and manipulate object files from various architectures and formats.
- term: VMS-Alpha
  definition: A port of the VMS (Virtual Memory System) operating system to the Alpha
    architecture. Binutils supports object file formats specific to this environment.
- term: DST
  definition: Data Structure Table. Likely a table or structure used within the VMS
    operating system to describe data layouts or other system information.
- term: evax_bfd_print_dst
  definition: A function within the BFD library's VMS-Alpha module responsible for
    printing or processing DST entries.
- term: label name length calculation
  definition: The process of determining the number of characters in a symbol's name,
    which is important for correctly formatting and storing symbol information in
    object files.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/azWqeGKBxUme-rkW@squeak.grove.modra.org
bugzilla_url: null
date: '2026-12-31'
is_stub: false
stub_reason: ''
---

A patch for the BFD library's VMS-Alpha backend corrects an error in how the length of DST (Data Structure Table) label names is calculated within the `evax_bfd_print_dst` function. This ensures the calculation properly accounts for the full structure header size, preventing potential display or parsing issues.
