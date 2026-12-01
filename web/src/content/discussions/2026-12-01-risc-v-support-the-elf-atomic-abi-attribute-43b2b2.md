---
project: binutils
subsystem: risc-v
patch_id: null
tags:
- risc-v
- abi
- elf
- linker
discussion_id: 20261201135132.9120-1-jinma@linux.alibaba.com
source_type: public_inbox
title: '[PATCH] RISC-V: Support the ELF atomic ABI attribute'
headline: 'RISC-V: Support the ELF atomic ABI attribute'
tldr: Adds support for the RISC-V ELF atomic ABI attribute to binutils to ensure correct
  merging of objects with different atomic ABIs.
proposer: Jin Ma <jinma@linux.alibaba.com>
consensus: Proposed
outcome: proposed
impact_score: 7
sentiment_score: 7
technical_tradeoffs:
- Adds complexity to attribute merging logic in binutils.
- Requires understanding and adherence to the RISC-V ELF psABI for atomic extensions.
exchanges:
- author: Jan Beulich
  role: reviewer
  position: Acknowledges the proposal and indicates that further review of the patch
    details is needed.
  quote: 'On 01.12.2026 14:51, Jin Ma wrote:

    > Linking objects that declare different atomic ABIs can silently discard

    > Tag_RISCV_atomic_abi. Merge it according to the RISC-V ELF psABI so that

    > A6C and A7 inputs cannot be linked together and compatible inputs retain

    > the correct ABI. Accept the symbolic tag in GAS and decode it in readelf.

    >'
primer_expert: This patch adds support for `Tag_RISCV_atomic_abi`, an ELF attribute
  for the RISC-V architecture. This attribute communicates the specific atomic instruction
  set extension (e.g., A6C, A7) used by an object file. The binutils linker (ld) normally
  merges attributes during linking. Without proper handling of `Tag_RISCV_atomic_abi`,
  incompatible extensions could be silently linked, leading to runtime errors. This
  patch ensures that the linker merges this tag according to the RISC-V psABI, enforcing
  ABI compatibility and preventing mislinking. It modifies BFD, GAS, and readelf to
  recognize and pro…
primer_glossary:
- term: RISC-V
  definition: An open-standard instruction set architecture (ISA) based on RISC principles.
- term: ELF
  definition: Executable and Linkable Format, a standard file format for executable,
    object code, shared libraries, and core dumps on Unix-like systems.
- term: atomic ABI
  definition: Refers to the Application Binary Interface related to atomic memory
    operations, which are crucial for multi-threaded programming.
- term: psABI
  definition: Processor-Specific Application Binary Interface. Defines conventions
    for how software components interact at the binary level for a specific processor
    architecture.
- term: GAS
  definition: GNU Assembler, part of the GNU Binutils, responsible for translating
    assembly language code into machine code.
- term: readelf
  definition: A utility from GNU Binutils that displays information about ELF files.
- term: Tag_RISCV_atomic_abi
  definition: An ELF attribute tag specific to RISC-V that indicates the version of
    the atomic instruction set used.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/20261201135132.9120-1-jinma@linux.alibaba.com
bugzilla_url: null
date: '2026-12-01'
is_stub: false
stub_reason: ''
---

This patch introduces support for the RISC-V ELF atomic ABI attribute (`Tag_RISCV_atomic_abi`) within binutils. The goal is to prevent silent discarding of this attribute when linking objects with differing atomic ABIs (e.g., A6C and A7). By merging the attribute according to the RISC-V ELF psABI, the linker will now correctly reject incompatible combinations and preserve the ABI for compatible ones. The changes include recognizing the symbolic tag in GAS (GNU Assembler) and decoding it in readelf.
