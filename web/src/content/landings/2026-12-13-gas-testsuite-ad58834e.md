---
project: binutils
subsystem: gas/testsuite
patch_id: null
tags:
- assembler
- x86
- test
commit_hash: ad58834e1a9383dd5abe75371f168eea2cbaab42
source_type: public_inbox
author: Alan Modra <amodra@gmail.com>
headline: Fix x86-64 ACE_OP_FP64 test case padding.
tldr: The x86-64 ACE_OP_FP64 test case now passes due to correct handling of instruction
  padding.
impact_score: 3
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This commit adjusts a test case in `gas/testsuite/gas/i386/x86-64-ace_op_fp64-bad.d`.
  The test now correctly accounts for section padding with NOPs to a 16-byte boundary,
  which is relevant for PE executables on x86-64 architectures. The fix involves adding
  a comment indicating a successful pass for cases where padding is present, ensuring
  the test accurately reflects the assembler's behavior.
primer_glossary:
- term: ACE_OP_FP16/32/64
  definition: Instructions related to Advanced Character Encoding (ACE) operations
    for floating-point data of various sizes (16, 32, 64 bits).
- term: x86-64
  definition: A 64-bit version of the x86 instruction set architecture, commonly used
    in modern desktop and server computers.
- term: PE
  definition: Portable Executable. The file format used for executables, object code,
    DLLs, and system files on 32-bit and 64-bit versions of Windows.
- term: NOP
  definition: No Operation. An instruction that does nothing and simply advances the
    instruction pointer. Often used for padding or alignment.
- term: gas
  definition: The GNU Assembler, part of the GNU Binutils package.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://inbox.sourceware.org/binutils-cvs/20261213100310.534234C3181B@sourceware.org
date: '2026-12-13'
is_stub: true
stub_reason: low_score
---

A fix has been applied to the x86-64 ACE_OP_FP64 test suite to ensure it passes on systems like pe-x86-64. The issue stemmed from how sections are padded with NOP instructions out to a 16-byte boundary. This commit corrects the test to account for this padding, resolving a failure in the disassembly checks.
