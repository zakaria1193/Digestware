---
project: binutils
subsystem: x86
patch_id: null
tags:
- x86
- decoder
- instruction encoding
- patch
discussion_id: c4e11da2-61df-4514-91d4-35335a96a44f@suse.com
source_type: public_inbox
title: 'Re: [PATCH] x86: Add %DI to skip W table pass for 32-bit int insts'
headline: 'x86: Add %DI to skip W table pass for 32-bit int insts'
tldr: Reviewer approves patch adding %DI directive to skip W table pass for 32-bit
  integer instructions, suggesting a minor wording adjustment.
proposer: Jan Beulich <jbeulich@suse.com>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Improves decoding accuracy for specific x86 instructions.
- Adds a new directive (%DI) to the opcode table.
- Potentially simplifies decoder logic by skipping unnecessary table lookups.
exchanges:
- author: Haochen Jiang
  role: proposer
  position: Proposes to add the %DI directive to skip the W table pass for 32-bit
    integer instructions, improving decoding for instructions that differentiate 32-bit
    and 64-bit variants via WIG.
  quote: For many old instructions, we distinguish 32-bit and 64-bit int instructions
    by opcode, with both of them WIG. As more and more instructions coming, to save
    encoding space, we do not use WIG anymore, but W0 for 32-bit int and W1 for 64-bit
    int in most occasions. Currently, we have %DQ to skip W table pass to showcase
    that in "modern" instrctions.
- author: Jan Beulich
  role: reviewer
  position: Approves the patch with a minor suggestion to rephrase the explanation
    for the %DI directive in the code.
  quote: 'Okay with (perhaps) one small adjustment: I think it would be nic'
primer_expert: This patch modifies the x86 instruction decoder in binutils, specifically
  the W table logic. The 'W table pass' is part of the process to determine instruction
  encoding based on the VEX.W bit. Previously, `%DQ` was used to skip this pass for
  64-bit integer instructions. This patch introduces `%DI` to handle 32-bit integer
  instructions where VEX.W=0 indicates a 32-bit operation and VEX.W=1 is invalid.
  This is crucial for correctly decoding instructions that evolved from a single opcode
  with WIG to distinct 32/64-bit encodings (W0/W1), ensuring the correct 'table pass'
  is applied or skipped.
primer_glossary:
- term: W table pass
  definition: A stage in the x86 instruction decoding process within binutils that
    consults a 'W table' to determine instruction behavior, particularly related to
    the VEX.W bit, which often distinguishes between 32-bit and 64-bit operands.
- term: VEX.W bit
  definition: A bit within the VEX (Vector Extensions) prefix of x86 instructions
    that can modify the operand size or other instruction behavior, often differentiating
    between 32-bit and 64-bit operations.
- term: WIG
  definition: Possibly refers to a 'W-table Indirect Get' or a similar mechanism where
    the instruction's behavior is determined by a lookup in a table, potentially related
    to the VEX.W bit.
- term: '%DQ'
  definition: A directive or flag used in the binutils instruction decoder, specifically
    for handling 64-bit integer instructions and skipping certain decoding passes.
- term: '%DI'
  definition: A new directive proposed in this patch for the binutils instruction
    decoder, intended to handle 32-bit integer instructions and skip the W table pass.
- term: 32-bit int insts
  definition: Instructions that operate on 32-bit integer operands.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/c4e11da2-61df-4514-91d4-35335a96a44f@suse.com
bugzilla_url: null
date: '2026-12-11'
is_stub: false
stub_reason: ''
---

This patch introduces a new directive, `%DI`, to the x86 instruction decoder in binutils. This directive allows the decoder to skip the 'W table pass' for 32-bit integer instructions that use specific encoding schemes. This is necessary because some older instructions retain the same opcode for both 32-bit and 64-bit variants but use different WIG (W-table Indirect Get) encodings, which `%DQ` (used for 64-bit only) cannot handle. The change improves the accuracy and efficiency of decoding for these instructions.
