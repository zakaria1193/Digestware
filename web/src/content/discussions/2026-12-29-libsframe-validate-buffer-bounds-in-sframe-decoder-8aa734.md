---
project: binutils
subsystem: libsframe
patch_id: null
tags:
- binutils
- security
- vulnerability
- SFrame
- libsframe
discussion_id: TVTFXZ538v_4WUDnxr3p9f_1nKzb4qf-9mhOegQfkV7HfgX8KgUUDM-T7RbpIa2ZHLDGJcqs07ZycSj-XwErYOPqQjnQxeJxJ99r7J_Cj8w=@pm.me
source_type: public_inbox
title: '[PATCH v2] libsframe: validate buffer bounds in SFrame decoder'
headline: 'libsframe: validate buffer bounds in SFrame decoder'
tldr: A patch for binutils' libsframe library adds buffer bounds validation to the
  SFrame decoder to prevent heap buffer overflows.
proposer: Anthony Hurtado <amhurtado@pm.me>
consensus: Proposed
outcome: proposed
impact_score: 6
sentiment_score: null
technical_tradeoffs:
- Enhances security by adding critical bounds checks, preventing heap buffer overflows.
  This comes at the cost of a slight increase in code complexity and potentially minimal
  performance overhead due to the added checks.
exchanges: []
primer_expert: 'This patch series targets vulnerabilities in the SFrame decoder within
  `libsframe`. The core issue is the lack of bounds checking on offsets and lengths
  read from SFrame headers and passed to various decoding functions. Specifically:
  1) `sframe_decode` uses `sfh_fdeoff`, `sfh_freoff`, and `sfh_fre_len` without validating
  them against `sf_size`. 2) `sframe_fde_tbl_init` iterates `num_fdes` without checking
  against the FDE buffer size and uses `sfdi_func_start_fre_off` without validating
  against the FRE region. 3) `sframe_decode_fre` reads FRE data without checking remaining
  bytes. 4) `sframe_f…'
primer_glossary:
- term: SFrame
  definition: A data structure or format used for storing information, likely related
    to stack traces or function descriptors, within executable files.
- term: libsframe
  definition: A library within binutils that provides functionality for decoding or
    manipulating SFrame data.
- term: heap buffer overflow
  definition: A vulnerability where a program writes data beyond the allocated buffer
    on the heap, potentially corrupting adjacent memory and leading to crashes or
    arbitrary code execution.
- term: FDE
  definition: Frame Description Entry. Part of DWARF debugging information, describing
    the stack frame setup and cleanup for a function.
- term: FRE
  definition: Function Runtime Information. Likely related to SFrame, providing runtime
    details about functions.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/TVTFXZ538v_4WUDnxr3p9f_1nKzb4qf-9mhOegQfkV7HfgX8KgUUDM-T7RbpIa2ZHLDGJcqs07ZycSj-XwErYOPqQjnQxeJxJ99r7J_Cj8w=@pm.me
bugzilla_url: null
date: '2026-12-29'
is_stub: false
stub_reason: ''
---

Anthony Hurtado proposes a v2 patch for binutils' libsframe to address multiple instances where the SFrame decoder reads from input buffers without checking header-specified offsets and counts against the buffer size. This could lead to heap buffer overflows. The patch adds validation in `sframe_decode`, `sframe_fde_tbl_init`, `sframe_decode_fre`, and `sframe_find_fre`/`sframe_decoder_get_fre`.
