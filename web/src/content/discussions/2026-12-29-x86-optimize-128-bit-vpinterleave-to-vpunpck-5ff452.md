---
project: binutils
subsystem: x86
patch_id: null
tags:
- x86
- assembler
- optimization
- AVX-512
discussion_id: 20261229065038.3414246-1-haochen.jiang@intel.com
source_type: public_inbox
title: '[PATCH v2] x86: Optimize 128-bit vpinterleave to vpunpck'
headline: 'x86: Optimize 128-bit vpinterleave to vpunpck'
tldr: Optimizes 128-bit vpinterleave instructions to use the shorter VEX encoding
  of vpunpck for improved performance.
proposer: Haochen Jiang <haochen.jiang@intel.com>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Reduces instruction size by using VEX instead of EVEX encoding for equivalent operations.
- Adds complexity to the assembler's optimization logic.
exchanges: []
primer_expert: This change in the x86 assembler targets instruction encoding optimization.
  It identifies that `vpinterleave` (128-bit AVX-512) has identical functionality
  to `vpunpck` but is restricted to EVEX encoding, whereas `vpunpck` can use the shorter
  VEX encoding. The patch enables an optimization pass to replace `vpinterleave` with
  `vpunpck` when under `-O`, reducing instruction size when VEX encoding is applicable.
primer_glossary:
- term: vpinterleave
  definition: An AVX-512 instruction for interleaving elements of two vectors.
- term: vpunpck
  definition: An SSE/AVX instruction for unpacking (interleaving) elements of two
    vectors.
- term: EVEX
  definition: Encoding of VEX (Vector Extension) for AVX-512 instructions, supporting
    up to 512-bit vectors.
- term: VEX
  definition: Vector Extension, an instruction encoding scheme used by SSE and AVX
    extensions for vector operations.
- term: disp8 compress
  definition: A mechanism in instruction encoding that allows for a shorter representation
    of displacement values when they fit within 8 bits.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/20261229065038.3414246-1-haochen.jiang@intel.com
bugzilla_url: null
date: '2026-12-29'
is_stub: false
stub_reason: ''
---

This patch optimizes the 128-bit `vpinterleave` instruction to `vpunpck` when possible under optimization flags. `vpunpck` uses the VEX encoding, which is shorter than the EVEX encoding used by `vpinterleave`, leading to more efficient code generation. The changes include modifications to the `optimize_encoding` function and additions to the test suite.
