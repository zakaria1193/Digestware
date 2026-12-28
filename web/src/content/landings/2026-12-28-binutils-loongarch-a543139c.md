---
project: binutils
subsystem: binutils/loongarch
patch_id: null
tags:
- binutils
- loongarch
- relocation
- objdump
- test
commit_hash: a543139cff14dc097f7d68e9d168b712effa4f63
source_type: public_inbox
author: liu zhensong <liuzhensong@sourceware.org>
headline: 'LoongArch: Fix ADD6 and SUB6 relocations and test suite organization'
tldr: Binutils fixes bugs in ADD6/SUB6 relocation handling for objdump and reorganizes
  LoongArch tests.
impact_score: 5
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `loongarch_elf_add_sub_reloc` function in `bfd/elfxx-loongarch.c`
  was incorrectly preserving bits outside the `howto->dst_mask`, leading to corruption
  of the high two bits of the relocated byte for ADD6 and SUB6 relocations. This fix
  ensures that only the bits covered by the mask are modified. Furthermore, Binutils'
  test suite for LoongArch has been restructured. Tests previously in `loongarch64/`
  have been moved to a common `loongarch/` directory, enabling them to run on both
  32-bit and 64-bit LoongArch targets, and new regression tests for ADD6 and SUB6
  have been added.
primer_glossary:
- term: Relocation
  definition: A process performed by the linker to resolve symbolic addresses and
    modify machine code or data in an object file to correctly reference symbols defined
    in other object files or shared libraries.
- term: ADD6 and SUB6
  definition: Specific relocation types in the LoongArch architecture used for adding
    or subtracting a 6-bit immediate value, typically within an instruction.
- term: Objdump
  definition: A utility that displays information from object files, including disassembled
    machine code and relocation entries.
- term: LoongArch
  definition: A 64-bit RISC instruction set architecture developed in China.
- term: Test Suite
  definition: A collection of test cases designed to verify the correct functionality
    of a software component or system.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://inbox.sourceware.org/binutils-cvs/20261228062157.F0E904370D3F@sourceware.org
date: '2026-12-28'
is_stub: false
stub_reason: ''
---

This commit corrects an issue in Binutils' objdump for LoongArch where the ADD6 and SUB6 relocations were mishandled, causing the top two bits of the relocated byte to be overwritten. Additionally, the test suite has been reorganized: LoongArch tests are now in a common directory, allowing ADD6 and SUB6 tests to run on both LoongArch32 and LoongArch64. A PEI test is restricted to LoongArch64, and the regression test is added to the common directory.
