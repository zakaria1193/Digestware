---
project: binutils
subsystem: loongarch
patch_id: null
tags:
- binutils
- gas
- loongarch
- assembler
- alignment
discussion_id: 20261226065420.1521207-1-i.swmail@xen0n.name
source_type: public_inbox
title: '[PATCH] LoongArch: gas: fix crash on large alignment requests'
headline: 'LoongArch: gas: Fix crash on large alignment requests'
tldr: Fixes a crash in LoongArch's assembler when handling large alignment requests.
proposer: WANG Xuerui <i.swmail@xen0n.name>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- The fix correctly interprets the `fx_size` field's purpose, preventing crashes with
  large alignment requests. Setting `fx_size` to 0 aligns with the behavior of other
  backends like mn10300 and riscv, avoiding potential complications from using a nominal
  small size.
exchanges:
- author: WANG Xuerui <i.swmail@xen0n.name>
  role: proposer
  position: Proposes a fix for a crash in LoongArch GAS related to large alignment
    requests, by correcting the interpretation of the fx_size field in fixups.
  quote: 'Since commit cc3d02502e1d ("LoongArch: Deprecate -mignore-start-align"),
    nop bytes for alignment directives are unconditionally reserved, with loongarch_convert_frag_align
    now always passing the worst-case padding bytes required to fix_new_exp as the
    size argument. Since the fx_size field of a fixup is defined as a 8-bit bit field,
    any size >= 256 would trip the assertion in fix_new_internal, mea…'
primer_expert: The LoongArch assembler `gas` incorrectly passes the maximum possible
  padding bytes to `fix_new_exp` for alignment directives. The `fx_size` field, an
  8-bit bitfield in `fixup` structs, is being overloaded to store this padding count,
  leading to an assertion failure (`fx_size >= 256`) when the actual padding exceeds
  255 bytes. This change corrects `loongarch_convert_frag_align` to pass `0` for `fx_size`,
  aligning with other backends and the documented semantic of `fx_size` as the bytes
  to be overwritten by the fixup itself, not the total padding.
primer_glossary:
- term: LoongArch
  definition: A RISC-based CPU architecture originally developed in China.
- term: gas
  definition: The GNU Assembler, responsible for converting assembly language code
    into machine code.
- term: fixup
  definition: A data structure used by assemblers to record information needed to
    resolve relocations or other symbolic references after the initial assembly pass.
- term: fx_size
  definition: A field within a 'fixup' structure, used here to indicate the number
    of bytes involved in a fixup operation. In this context, it was being misused
    to store alignment padding.
- term: relaxable section
  definition: A section of code or data in an object file that the assembler can adjust
    during a relaxation process to optimize for size or performance, often involving
    padding or NOP insertions.
- term: NOP
  definition: No Operation instruction, a CPU instruction that does nothing and consumes
    one or more clock cycles.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/20261226065420.1521207-1-i.swmail@xen0n.name
bugzilla_url: null
date: '2026-12-26'
is_stub: false
stub_reason: ''
---

This patch addresses a crash in the LoongArch assembler (gas) that occurs when requesting alignments larger than 256 bytes within a relaxable section. The crash is caused by an incorrect interpretation of the fx_size field in fixups, which has an 8-bit limit. The fix clarifies the meaning of fx_size and sets it to 0 for alignment directives, resolving the issue and preventing future crashes.
