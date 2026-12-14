---
project: binutils
subsystem: bfd
patch_id: null
tags:
- binutils
- bfd
- gdb
- hppa
- architecture
discussion_id: 20261213-hppa-tdesc-abi-v1-1-ad7ca7b22732@gmail.com
source_type: public_inbox
title: '[PATCH 01/10] bfd: put the default hppa machine first'
headline: 'bfd: put the default hppa machine first'
tldr: Move hppa1.0 to be the first architecture entry in bfd/cpu-hppa.c.
proposer: Matt Turner <mattst88@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 4
sentiment_score: null
technical_tradeoffs:
- Changes the default architecture selected by GDB from hppa1.1 to hppa1.0 when no
  specific architecture is set.
- Ensures correct traversal of architecture variants within BFD.
exchanges:
- author: Matt Turner
  role: proposer
  position: Moves hppa1.0 to be the first entry in bfd/cpu-hppa.c, fixing GDB's architecture
    selection and allowing its selftests to pass for multiple HPPA variants.
  quote: 'bfd_arch_info_type says that the default machine of an architecture

    should be its first entry, so that all its entries can be reached

    through next.  cpu-hppa.c listed hppa1.1, hppa2.0w, hppa2.0 and then

    the default, hppa1.0.  GDB lists the machines it can select by

    starting from the default, so "set architecture" offered only hppa1.0.


    List hppa1.0 first.  GDB''s per-architecture selftests and

    gdb…'
primer_expert: This patch modifies bfd/cpu-hppa.c to reorder the `bfd_arch_info_type`
  array for HPPA processors. The BFD library uses the `next` pointer to chain architecture
  variants, and the first entry is treated as the default. Previously, hppa1.0 was
  last, causing issues with GDB's default architecture selection and its ability to
  list all available variants. This change aligns the array order with the expected
  default-first convention.
primer_glossary: []
series_id: 'binutils:bfd: put the default hppa machine first'
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/20261213-hppa-tdesc-abi-v1-1-ad7ca7b22732@gmail.com
bugzilla_url: null
date: '2026-12-13'
is_stub: false
stub_reason: ''
---

This patch addresses an issue where the default HPPA architecture (hppa1.0) was not listed first in bfd/cpu-hppa.c. The BFD library expects the default machine of an architecture to be its first entry for proper traversal. This misordering caused GDB's "set architecture" command to only offer hppa1.0, and GDB itself defaulted to hppa1.0. By listing hppa1.0 first, this change ensures correct architecture selection in GDB and enables GDB's selftests to cover more HPPA variants.
