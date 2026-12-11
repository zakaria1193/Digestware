---
project: binutils
subsystem: arm
patch_id: null
tags:
- ARM
- relocations
- linker
- documentation
- bfd
discussion_id: 59549ed0-8e61-438e-b567-e2def499cc17@arm.com
source_type: public_inbox
title: 'Re: [RFC PATCH 11/17] arm: give the field size of relocations wider than their
  howto'
headline: 'arm: Give relocation field size wider than their howto'
tldr: Corrects ARM relocation sizes in binutils to match actual instruction sizes,
  addressing discrepancies in the documentation.
proposer: Richard Earnshaw (foss) <Richard.Earnshaw@arm.com>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Correcting relocation sizes ensures the linker accurately processes symbols and
  applies necessary modifications, preventing potential link-time errors or incorrect
  code generation.
- Aligning the 'howto' information with actual sizes improves the maintainability
  and correctness of the ARM backend in binutils.
- The change may require updating test cases to reflect the corrected sizes, ensuring
  ongoing accuracy.
- The reviewer's point about documentation errors suggests a potential need for broader
  review of ARM relocation 'howto' entries.
exchanges:
- author: Harshit Kumar <harshit7kr@gmail.com>
  role: proposer
  position: Submits a patch to correct the `r_offset` check for ARM relocations by
    using their real sizes, as some relocations access more bytes than their documented
    'howto' size.
  quote: Some ARM relocations access more octets at r_offset than their howto says,
    so the relocation offset check needs the real size
- author: Richard Earnshaw (foss) <Richard.Earnshaw@arm.com>
  role: reviewer
  position: Suggests that the discrepancies in relocation sizes are likely errors
    in the 'howto' documentation rather than fundamental issues with the relocation
    logic itself, citing the R_ARM_LDR_PC_G0 relocation as an example.
  quote: I think these are more likely to be mistakes in the howto encodings.  The
    R_ARM_LDR_PC_G0 relocation in particular was repurposed in the EABI (AAELF) from
    a completely different meaning previously
primer_expert: 'arm: Relocation size discrepancies. This patch series addresses inaccuracies
  in how binutils (specifically `bfd` and `ld`) report the size of certain ARM relocations.
  Several relocations, like `R_ARM_THM_BF16` and `R_ARM_LDR_PC_G0`, operate on more
  bytes than their corresponding `howto` entries in the relocation tables indicate.
  The proposed change updates the `elf32_arm_reloc_field_size` function to reflect
  the actual sizes, crucial for correct link-time relaxation and symbol processing.
  A reviewer posits these are documentation errors rather than logic flaws.'
primer_glossary:
- term: relocation
  definition: Information in an object file that describes how to modify memory addresses
    or other values when the code is linked or loaded into memory. Relocations typically
    specify an offset, a type, and a symbol.
- term: r_offset
  definition: The offset within the object file where the relocation needs to be applied.
- term: howto
  definition: In the context of binutils, 'howto' likely refers to the description
    or metadata associated with a relocation type, which specifies its behavior and
    properties.
- term: R_ARM_THM_BF16
  definition: An ARM relocation type for Thumb-2 instructions, specifically for handling
    BF16 (Bfloat16) data, which operates on 32-bit instructions.
- term: R_ARM_LDR_PC_G0
  definition: An ARM relocation type, historically used for PC-relative loads, with
    its size and meaning updated in the ARM EABI.
- term: TLS
  definition: Thread-Local Storage, a mechanism that allows variables to have distinct
    instances for each thread.
- term: relaxation
  definition: A link-time optimization where the linker adjusts instructions or data
    based on final address calculations, often to use shorter or more efficient encodings.
- term: EABI
  definition: Embedded Application Binary Interface, a set of standards for binary
    compatibility for embedded systems, including ARM.
series_id: 'binutils:arm: give the field size of relocations wider than their howto'
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/59549ed0-8e61-438e-b567-e2def499cc17@arm.com
bugzilla_url: null
date: '2026-12-10'
is_stub: false
stub_reason: ''
---

This discussion proposes correcting the documented sizes for several ARM relocations, as they currently underestimate the actual number of bytes accessed in the instruction. The patch aims to align the relocation size information with the real instruction size, which is important for accurate relocation processing and potential relaxation operations. A reviewer suggests these might be documentation errors rather than bugs in the relocation logic itself.
