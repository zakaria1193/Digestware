---
project: binutils
subsystem: elfedit
patch_id: null
tags:
- elfedit
- security
- elf
- validation
discussion_id: CAO9RCZWtse7HgorUssY6OjYb3jBJq7v8P+vZ_qYrPmBC0OB+-g@mail.gmail.com
source_type: public_inbox
title: '[PATCH v2] elfedit: validate PT_NOTE bounds and alignment'
headline: 'ELFEDIT: Validate PT_NOTE bounds and alignment'
tldr: Enhances elfedit's handling of PT_NOTE segments by adding bounds and alignment
  checks to prevent crashes.
proposer: mustafa <mustafa@medios.digiscrypt.com>
consensus: Proposed
outcome: proposed
impact_score: 7
sentiment_score: null
technical_tradeoffs:
- Adds validation overhead to `elfedit` operations.
- Prevents crashes and potential security exploits related to malformed ELF files.
exchanges: []
primer_expert: 'The `elfedit` utility modifies ELF files in-place. The `update_gnu_property`
  function within `elfedit.c` processes `PT_NOTE` segments. This patch addresses two
  main issues: 1) Lack of bounds checking for `PT_NOTE` segments: `p_offset` and `p_filesz`
  were used directly, allowing crafted note segments to point outside the file, causing
  SIGSEGV. The fix now checks if `p_offset + p_filesz` stays within the file bounds.
  2) Issues with `p_align`: a `p_align` of 0 caused division by zero and halted progress;
  non-power-of-two alignments were not handled correctly. The patch treats `p_align
  == 0` as 1…'
primer_glossary:
- term: elfedit
  definition: A GNU binutils tool for editing ELF (Executable and Linkable Format)
    files.
- term: PT_NOTE
  definition: A program header table entry type in ELF files that indicates a section
    containing arbitrary data, often used for system-specific information or metadata.
- term: p_offset
  definition: The offset of the segment in the ELF file, from the beginning of the
    file.
- term: p_filesz
  definition: The size of the segment in bytes, as it appears in the file.
- term: p_align
  definition: The alignment requirement of the segment. Values are powers of two.
- term: ELF_ALIGN_UP
  definition: A macro or function that calculates the next suitable address or size
    based on a given alignment requirement.
- term: SIGSEGV
  definition: Segmentation fault, a signal raised by the operating system when a program
    attempts to access memory it does not have permission to access.
- term: readelf
  definition: A GNU binutils utility that displays information about ELF files.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/CAO9RCZWtse7HgorUssY6OjYb3jBJq7v8P+vZ_qYrPmBC0OB+-g@mail.gmail.com
bugzilla_url: null
date: '2026-11-30'
is_stub: false
stub_reason: ''
---

This patch series for `elfedit` introduces vital validation for `PT_NOTE` segments, addressing vulnerabilities that could lead to segmentation faults. Previously, `elfedit` would map entire files and directly use `p_offset` and `p_filesz` for `PT_NOTE` segments without proper bounds checking, allowing crafted binaries to cause out-of-bounds reads/writes. The update includes checking `PT_NOTE` segment bounds against the file size, validating and normalizing `p_align` values (treating 0 as 1 and rejecting non-powers-of-two), and correctly bounding descriptor size checks. It also fixes a mapping leak.
