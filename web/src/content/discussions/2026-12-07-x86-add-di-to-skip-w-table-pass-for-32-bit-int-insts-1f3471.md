---
project: binutils
subsystem: x86
patch_id: null
tags:
- binutils
- x86
- disassembler
- optimization
- instruction decoding
discussion_id: 20261207071934.3765567-1-haochen.jiang@intel.com
source_type: public_inbox
title: '[PATCH] x86: Add %DI to skip W table pass for 32-bit int insts'
headline: 'x86: Add %DI to skip W table pass for 32-bit int insts'
tldr: Patch to optimize x86 instruction decoding by skipping the W table pass for
  32-bit integer instructions using the new %DI specifier.
proposer: Haochen Jiang <haochen.jiang@intel.com>
consensus: Proposed
outcome: proposed
impact_score: 4
sentiment_score: null
technical_tradeoffs:
- Adding %DI optimizes decoding for 32-bit integer instructions by skipping a table
  pass, improving performance, but requires careful management of the decoder's internal
  logic.
- The value of this optimization for a wide range of instructions needs to be assessed;
  only a subset of 32-bit instructions will benefit.
exchanges:
- author: Haochen Jiang
  role: proposer
  position: Proposes adding '%DI' to skip the W table pass for 32-bit integer instructions
    in the x86 disassembler.
  quote: 'This is the patch adding %DI to skip W table pass for

    32-bit int insts. Let''s see if it is valuable to do that.'
- author: Haochen Jiang
  role: proposer
  position: Explains that %DI is needed because WIG redirects to W0/W1, unlike %DQ
    which applies to modern instructions.
  quote: 'However, for those promoted instructions, the opcode keeps

    the same, but WIG redirected to W0/W1, which leads we need

    to set Bad_Opcode for the counter part. So %DQ is not usable

    and a W table pass is needed.'
primer_expert: This patch modifies the x86 instruction decoder in Binutils, specifically
  concerning the handling of WIG (W-field Indirectly Grouped) operands. Historically,
  many instructions distinguished 32-bit and 64-bit integer variants using opcode
  variations. More recently, encoding space is saved by using WIG, which can be directed
  to W0 (32-bit) or W1 (64-bit). The %DQ specifier was introduced to skip the W table
  pass for certain 64-bit instructions. This patch introduces %DI to do the same for
  32-bit integer instructions, particularly for promoted instructions where the opcode
  is shared but the W-fi…
primer_glossary:
- term: '%DI'
  definition: A new specifier introduced in the x86 instruction decoder to indicate
    that the W table pass should be skipped for 32-bit integer instructions.
- term: W table pass
  definition: A stage in the instruction decoding process where information related
    to the 'W' field (often indicating operand size or type) is looked up and processed.
- term: 32-bit int insts
  definition: Instructions that operate on 32-bit integer operands.
- term: WIG
  definition: W-field Indirectly Grouped. A mechanism in instruction encoding where
    the W-field's meaning is determined by a lookup table.
- term: W0
  definition: Typically indicates a 32-bit operand size in the context of WIG.
- term: W1
  definition: Typically indicates a 64-bit operand size in the context of WIG.
- term: '%DQ'
  definition: An existing specifier used in the x86 instruction decoder to skip the
    W table pass for certain 64-bit instructions.
- term: vmovd
  definition: A specific x86 instruction (likely a vectorized move instruction) that
    operates on double quadwords (128-bit) and cannot use the %DI specifier due to
    its W1 part.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/20261207071934.3765567-1-haochen.jiang@intel.com
bugzilla_url: null
date: '2026-12-07'
is_stub: false
stub_reason: ''
---

This patch introduces a new specifier, `%DI`, to the x86 instruction decoder in Binutils. This specifier allows the decoder to skip the 'W table pass' for 32-bit integer instructions. This optimization is valuable because many older or promoted instructions use WIG (W-field Indirectly Grouped) which is redirected to W0/W1, necessitating the W table pass. The new specifier aims to streamline decoding for these 32-bit cases, similar to how %DQ is used for some 64-bit instructions.
