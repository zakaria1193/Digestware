---
project: binutils
subsystem: libsframe
patch_id: null
tags:
- binutils
- libsframe
- security
- out-of-bounds write
- ld
discussion_id: CAOKYgkhTXby3j9+Z8OT15XWnbdr49P7YEO0zhKBgHJmtU1LiTg@mail.gmail.com
source_type: public_inbox
title: 'libsframe: out-of-bounds write in the endian-flip path, hit by ld'
headline: 'libsframe: out-of-bounds write in the endian-flip path, hit by ld'
tldr: A previously identified out-of-bounds write in libsframe's endian-flip path
  is demonstrated to crash `ld`.
proposer: Borja Tarraso Hueso <borja.tarraso.hueso@googlemail.com>
consensus: Proposed
outcome: proposed
impact_score: 8
sentiment_score: null
technical_tradeoffs:
- Addresses a critical security vulnerability that can lead to crashes and potential
  exploitation.
- The fix involves adding necessary bounds checks, which might have a negligible performance
  impact.
exchanges:
- author: Borja Tarraso Hueso <borja.tarraso.hueso@googlemail.com>
  role: proposer
  position: Demonstrates how an out-of-bounds write in libsframe's foreign-endian
    path, previously identified but not yet merged, can cause `ld` to crash or exhibit
    heap corruption.
  quote: In flip_sframe_fdes_with_fres_v2 (sframe.c:768-771), fp = fres + fre_offset
    is made from two u32 values taken straight from the section, and flip_fre() is
    called with buf_end - fp as the size. If fp is past buf_end, that subtraction
    wraps, so the "fp_size" checks inside flip_fre() all pass and the byte swaps run
    outside the malloc'd tempbuf.
primer_expert: This post highlights a security vulnerability in libsframe's handling
  of foreign-endian SFrame data. The core issue is an unchecked pointer arithmetic
  (`fp = fres + fre_offset`) that can result in `fp` pointing beyond the allocated
  buffer (`buf_end`). When `flip_fre()` is called with a size calculated from this
  invalid pointer, it can lead to heap-buffer-overflows during byte swapping operations.
  This vulnerability is shown to be triggered by `ld` when processing a malicious
  `.sframe` section, causing crashes or memory corruption.
primer_glossary:
- term: libsframe
  definition: A library that handles the parsing and decoding of the .sframe section,
    which contains frame pointer information used for stack unwinding and debugging.
- term: sframe_decode
  definition: The primary function within libsframe responsible for parsing and interpreting
    the contents of an .sframe section.
- term: endian
  definition: The order in which bytes are arranged in computer memory. Big-endian
    systems store the most significant byte first, while little-endian systems store
    the least significant byte first.
- term: ASan
  definition: AddressSanitizer, a fast memory error detector for C/C++. It finds use-after-free,
    heap-buffer-overflow, and use-after-return errors.
- term: ld
  definition: The GNU linker, responsible for combining object files and creating
    an executable or library.
- term: .sframe section
  definition: A section in an object file or executable that contains SFrame metadata,
    used for stack unwinding information.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/CAOKYgkhTXby3j9+Z8OT15XWnbdr49P7YEO0zhKBgHJmtU1LiTg@mail.gmail.com
bugzilla_url: null
date: '2026-12-24'
is_stub: false
stub_reason: ''
---

This discussion highlights a critical out-of-bounds write vulnerability in the `sframe_decode` function's foreign-endian path within libsframe. The vulnerability, stemming from a missing bounds check on `fp` relative to `buf_end`, can lead to heap corruption and crashes when processing specially crafted `.sframe` sections. The author demonstrates this bug affecting binutils 2.47 (via `ld`) and older versions, showing crashes with ASan or `malloc` corruption messages.
