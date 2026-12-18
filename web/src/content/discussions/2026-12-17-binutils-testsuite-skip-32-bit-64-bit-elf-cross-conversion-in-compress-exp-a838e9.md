---
project: binutils
subsystem: binutils/testsuite
patch_id: null
tags:
- binutils
- testsuite
- elf
- objcopy
- cross-conversion
discussion_id: ayRArAFVHbJuYgow@mx3210.local
source_type: public_inbox
title: '[PATCH] binutils/testsuite: Skip 32-bit/64-bit ELF cross-conversion in compress.exp'
headline: 'binutils/testsuite: Skip 32-bit/64-bit ELF cross-conversion in compress.exp'
tldr: Patch skips incompatible 32-bit/64-bit ELF cross-conversions in testsuite to
  prevent objcopy failures due to segment address mismatches.
proposer: John David Anglin <dave.anglin@bell.net>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Skipping potentially valuable cross-conversion tests to maintain test suite stability
  and avoid known failures, rather than fixing the underlying objcopy conversion bug.
exchanges:
- author: John David Anglin <dave.anglin@bell.net>
  role: proposer
  position: Submits a patch to skip incompatible 32-bit/64-bit ELF cross-conversions
    in the `compress.exp` test suite, which were causing `objcopy` failures.
  quote: 'When input_target is a 64-bit ELF executable (such as elf64-hppa),

    find_testable_targets matches generic 32-bit ELF targets (elf32-big)

    that share the same architecture and endianness.  Converting a linked

    64-bit executable with PT_PHDR/PT_LOAD segments to 32-bit ELF shrinks

    the ELF and program headers without adjusting section addresses,

    causing objcopy --decompress-debug-sections to fail with

    "…'
primer_expert: This patch modifies the `binutils/testsuite/binutils-all/compress.exp`
  file. The issue arises during cross-architecture testing when `find_testable_targets`
  matches a 32-bit ELF target (e.g., `elf32-big`) for a 64-bit input target (e.g.,
  `elf64-hppa`), or vice versa. The core problem is that `objcopy`'s conversion between
  32-bit and 64-bit ELF formats, specifically when dealing with `PT_PHDR` and `PT_LOAD`
  segments, does not correctly adjust section addresses. This leads to `objcopy --decompress-debug-sections`
  failing with the error "PHDR segment not covered by LOAD segment". The fix adds
  lo…
primer_glossary:
- term: ELF
  definition: Executable and Linkable Format, a common standard file format for object
    files, executables, shared libraries, and core dumps on Unix-like operating systems.
- term: objcopy
  definition: A utility in the GNU Binutils package used to copy and translate object
    files from one format to another. It can also be used to modify sections and symbols
    within an object file.
- term: compress.exp
  definition: A test case file within the Binutils test suite, likely used to test
    compression and decompression functionalities related to object file sections.
- term: PT_PHDR
  definition: A segment type in the ELF header that describes the program header table
    itself.
- term: PT_LOAD
  definition: A segment type in the ELF header that indicates a segment of the program
    that should be loaded into memory by the operating system.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/ayRArAFVHbJuYgow@mx3210.local
bugzilla_url: null
date: '2026-12-17'
is_stub: false
stub_reason: ''
---

This patch addresses an issue in the `compress.exp` test suite where cross-conversion between 32-bit and 64-bit ELF targets caused failures. When converting a 64-bit ELF executable to a 32-bit ELF, the ELF and program headers are shrunk without adjusting section addresses, leading `objcopy --decompress-debug-sections` to fail. The fix prevents these incompatible cross-conversions by explicitly skipping them in the test suite.
