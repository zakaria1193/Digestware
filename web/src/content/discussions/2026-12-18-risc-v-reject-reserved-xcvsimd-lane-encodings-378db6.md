---
project: binutils
subsystem: risc-v
patch_id: null
tags:
- risc-v
- binutils
- SIMD
- disassembly
- encoding
discussion_id: 20261218141536.1832687-1-zeyi2@nekoarch.cc
source_type: public_inbox
title: '[PATCH] RISC-V: Reject reserved XCVsimd lane encodings'
headline: 'RISC-V: Reject reserved XCVsimd lane encodings'
tldr: Ensures binutils rejects invalid encodings for RISC-V SIMD instructions, preventing
  misinterpretation.
proposer: Zeyi Xu <zeyi2@nekoarch.cc>
consensus: Proposed
outcome: proposed
impact_score: 4
sentiment_score: null
technical_tradeoffs:
- Improves the correctness of instruction decoding and encoding for RISC-V SIMD extensions.
- The change enforces stricter adherence to the ISA specification for lane encodings.
exchanges: []
primer_expert: This patch tightens the opcode masks in binutils for specific RISC-V
  CV32E40P SIMD instructions. Previously, a mask of `0xfc00707f` ignored bits 25:20
  for `Imm6`, allowing all 64 possible values even when the instruction only supported
  a few lanes. The update refines these masks (e.g., `MASK_CV_EXTRACT_H` to `0xfdf0707f`,
  `MASK_CV_EXTRACT_B` to `0xfde0707f`) to enforce the zeroed bits required by the
  ISA specification for valid lane encodings, ensuring that `objdump` correctly disassembles
  these instructions and GAS rejects invalid ones.
primer_glossary:
- term: RISC-V
  definition: An open-standard instruction set architecture based on Reduced Instruction
    Set Computing principles.
- term: SIMD
  definition: Single Instruction, Multiple Data. A class of parallel computers in
    Flynn's taxonomy, and a type of task performed by a single processor that can
    execute many different computational tasks simultaneously. In this context, it
    refers to instructions that perform the same operation on multiple data points.
- term: CV32E40P
  definition: A specific RISC-V core implementation that includes SIMD extensions.
- term: opcode mask
  definition: A bitmask used to isolate specific bits within an instruction's opcode.
    This is crucial for distinguishing between different instructions or instruction
    variants that share a common base opcode.
- term: GAS
  definition: The GNU Assembler, part of the GNU Binutils package.
- term: objdump
  definition: A command-line utility that displays information from object files,
    including disassembly of code sections.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/20261218141536.1832687-1-zeyi2@nekoarch.cc
bugzilla_url: null
date: '2026-12-18'
is_stub: false
stub_reason: ''
---

This patch corrects binutils' handling of specific RISC-V SIMD instructions (cv.extract.h, cv.extractu.h, cv.insert.h, cv.shuffle.sci.h) by refining their opcode masks. The current masks are too broad, allowing invalid immediate values for the instruction lanes to be assembled or disassembled. This change makes the masks more precise according to the CV32E40P User Manual, ensuring that only valid encodings are accepted, thus preventing potential misinterpretations or incorrect behavior.
