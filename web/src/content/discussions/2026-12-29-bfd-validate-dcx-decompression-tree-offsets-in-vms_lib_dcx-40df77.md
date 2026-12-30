---
project: binutils
subsystem: bfd
patch_id: null
tags:
- binutils
- bfd
- security
- vulnerability
- VMS
discussion_id: WlwtbwtNY6AE0zcJuCsKbz7V4n7BxS0rKF-vUWGBAFeXrDI3nd2bfMtucB9MzfhO0kCfvKi4QEHlFRYX1DO1Wm12rGkVBMO7QLMMGk1cd9w=@pm.me
source_type: public_inbox
title: '[PATCH v2] bfd: validate DCX decompression tree offsets in vms_lib_dcx'
headline: 'bfd: validate DCX decompression tree offsets in vms_lib_dcx'
tldr: A patch adds bounds checks to the DCX decompression tree traversal in binutils'
  BFD library to prevent heap buffer overflows.
proposer: Anthony Hurtado <amhurtado@pm.me>
consensus: Proposed
outcome: proposed
impact_score: 6
sentiment_score: null
technical_tradeoffs:
- Improves security by adding bounds checks, preventing potential heap buffer overflows.
  The added checks may introduce a very minor performance overhead.
exchanges: []
primer_expert: 'This patch addresses a heap buffer overflow vulnerability in `bfd/vms-lib.c`
  within the `vms_lib_dcx` function. This function is responsible for decompressing
  VMS library archives using the DCX algorithm. The vulnerability arises because the
  `offset` variable, used to index into the `dcxsbm_desc`''s `flags` and `nodes` arrays,
  is not adequately bounds-checked. Two operations can increase `offset`: `offset++`
  and `offset = 2 * sbm->nodes[offset]`. A malicious VMS archive can craft a DCX table
  such that `offset` grows beyond the valid range (determined by `sbm->max_char` and
  `sbm->min_char`), le…'
primer_glossary:
- term: BFd
  definition: Binary File Descriptor library. A part of binutils that provides a common
    interface to various object file formats.
- term: DCX compression
  definition: A compression algorithm used for VMS library archives, likely involving
    a tree-based decompression mechanism.
- term: VMS library archive
  definition: A collection of object files or libraries packaged in a format specific
    to the OpenVMS operating system.
- term: heap buffer overflow
  definition: A vulnerability where a program writes data beyond the allocated buffer
    on the heap, potentially corrupting adjacent memory and leading to crashes or
    arbitrary code execution.
- term: dcxsbm_desc
  definition: A data structure likely containing metadata and tables for DCX decompression
    within the BFD library.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/WlwtbwtNY6AE0zcJuCsKbz7V4n7BxS0rKF-vUWGBAFeXrDI3nd2bfMtucB9MzfhO0kCfvKi4QEHlFRYX1DO1Wm12rGkVBMO7QLMMGk1cd9w=@pm.me
bugzilla_url: null
date: '2026-12-29'
is_stub: false
stub_reason: ''
---

Anthony Hurtado proposes a v2 patch for binutils' BFD library to add bounds checks within the `vms_lib_dcx` function. This function traverses a DCX decompression tree, and a crafted VMS library archive could cause an offset variable to exceed array bounds, leading to heap buffer overflows. The patch introduces checks after offset increments and child-node traversals.
