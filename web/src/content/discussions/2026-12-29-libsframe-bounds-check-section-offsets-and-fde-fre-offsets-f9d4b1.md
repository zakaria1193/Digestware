---
project: binutils
subsystem: libsframe
patch_id: null
tags:
- security
- libsframe
- sframe
- debug
- fde
discussion_id: 6b33f9ba.79708ec9.1a3710.e1d0@mx.google.com
source_type: public_inbox
title: '[PATCH v3 20/20] libsframe: bounds-check section offsets and FDE FRE offsets'
headline: 'libsframe: bounds-check section offsets and FDE FRE offsets'
tldr: Fixes heap buffer overflows and out-of-bounds reads/writes in libsframe by validating
  section offsets and FDE/FRE pointers.
proposer: Ilias Aberkane <iliasaberkane2908@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 7
sentiment_score: null
technical_tradeoffs:
- Introducing a new validation function (`sframe_header_section_check_p`) to centralize
  checks.
- Adding per-FDE offset checks to prevent memory corruption during endian flipping.
exchanges:
- author: Ilias Aberkane <iliasaberkane2908@gmail.com>
  role: proposer
  position: Submits the final patch in a series that adds comprehensive bounds checking
    to libsframe's handling of SFrame sections, preventing various memory corruption
    vulnerabilities.
  quote: 'A crafted SFrame section whose header declares FDE/FRE offsets or

    lengths that run past the end of the section made the decoder read out

    of bounds in several places: sframe_decode copies sfh_fre_len bytes

    from frame_buf + sfh_freoff without validating either against the

    input size (heap buffer over-read), and sframe_fde_tbl_init reads FDE

    records and, for V3, the function descriptor attributes at…'
primer_expert: This patch addresses security vulnerabilities in `libsframe`'s SFrame
  parsing and manipulation code. It focuses on validating offsets and lengths declared
  within SFrame headers and FDE records. Specifically, it prevents heap buffer overflows
  (e.g., in `sframe_decode`) and out-of-bounds reads/writes during foreign-endian
  flipping (in `flip_sframe`) by ensuring that all accessed data pointers and lengths
  are within the bounds of the provided buffer. A new `sframe_header_section_check_p`
  function centralizes these checks.
primer_glossary:
- term: SFrame
  definition: A section format used for storing debugging information, particularly
    related to function frames.
- term: FDE
  definition: Frame Description Entry. Contains information about a function's stack
    frame, used by debuggers to unwind the stack.
- term: FRE
  definition: Frame Record Entry. Likely a component within SFrame that stores frame-related
    data.
- term: heap buffer over-read
  definition: A memory error where a program reads data beyond the allocated buffer
    on the heap, potentially accessing unrelated or sensitive data.
- term: foreign-endian flipping
  definition: The process of converting data from one byte order (endianness) to another,
    often necessary when dealing with files or data from systems with different endianness.
series_id: 'binutils:libsframe: bounds-check section offsets and fde fre offsets'
series_role: reply
series_parts:
- title: 'libsframe: bounds-check section offsets and FDE FRE offsets'
  url: https://inbox.sourceware.org/binutils/CA+DP1eoL+BcxAY2SfJ2KMdWRTwtkoX5kzvQjbD9XK1wdgiq4DA@mail.gmail.com
  n: 20
  total: 20
url: https://inbox.sourceware.org/binutils/6b33f9ba.79708ec9.1a3710.e1d0@mx.google.com
bugzilla_url: null
date: '2026-12-29'
is_stub: false
stub_reason: ''
---

This patch series addresses multiple vulnerabilities in `libsframe` related to the SFrame section format. It prevents heap buffer overflows and out-of-bounds reads/writes by implementing robust bounds checking for section offsets, FDE, and FRE pointers. A new function `sframe_header_section_check_p` is introduced to validate the overall section layout, and individual FDE FRE offsets are checked against the FRE data size.
