---
project: binutils
subsystem: aarch64
patch_id: null
tags:
- aarch64
- relocations
- tls
- linker
- bfd
discussion_id: dfd8499d-127c-0784-3c48-9597c987ec38@e124511.cambridge.arm.com
source_type: public_inbox
title: 'Re: [RFC PATCH 10/17] aarch64: give the field size of relocations wider than
  their howto'
headline: 'aarch64: give the field size of relocations wider than their howto'
tldr: Addresses discrepancies in relocation field sizes for AArch64, particularly
  for TLS, to ensure correct linker behavior.
proposer: Alice Carlotti <alice.carlotti@arm.com>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Correctness of relocation size interpretation versus potential for introducing new
  bugs in size handling logic.
exchanges:
- author: Harshit Kumar
  role: proposer
  position: Proposes to update the relocation offset check with the real size of AArch64
    relocations, as some access more octets than their howto suggests. Includes changes
    to BFD and ld testsuite.
  quote: "Some AArch64 relocations access more octets at r_offset than their\nhowto\
    \ says, so the relocation offset check needs the real size:\n\n- R_AARCH64_TLS_DTPREL64\
    \ (P32_TLS_DTPREL for ILP32) is an 8-octet\n  field, for ILP32 too, since gas\
    \ accepts %dtprel only in .xword or\n  .dword data.  It is stored with bfd_put_64,\
    \ but its howto size is 4.\n\n- R_AARCH64_TLSDESC_CALL, and for LP64 R_AARCH64_TLSDESC_LDR…"
- author: Alice Carlotti
  role: reviewer
  position: Identifies potential existing mistakes in the howto sizes for ILP32 and
    suggests that a bfd_put_64 should be a bfd_put_NN for ILP32 with %dtprel. Notes
    that she doesn't have time to investigate TLSDESC relocations.
  quote: 'Hmm, this looks like a couple of existing mistakes.  I''d expect the howto
    size

    to be 4 for ILP32 and 8 otherwise.  I think we also forgot to consider ILP32

    when adding support for %dtprel (unless I''ve overlooked something) - if I''m
    not

    mistaken, that bfd_put_64 should be bfd_put_NN, and %dtprel should use .word on

    ILP32.


    I wouldn''t be surprised if this also indicates mistakes in the existing dat…'
primer_expert: This patch series addresses inconsistencies in the BFD library's representation
  of AArch64 relocations, specifically for TLS descriptors and TLS dynamic-thread-pointer
  relative addressing. It corrects how the linker interprets the size of these relocations,
  ensuring that the `r_offset` check is accurate, especially for ILP32 variants. The
  changes update `elfnn-aarch64.c` and add test cases to `ld/testsuite`.
primer_glossary: []
series_id: 'binutils:aarch64: give the field size of relocations wider than their
  howto'
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/dfd8499d-127c-0784-3c48-9597c987ec38@e124511.cambridge.arm.com
bugzilla_url: null
date: '2026-12-17'
is_stub: false
stub_reason: ''
---

This patch series aims to correct issues where AArch64 relocation field sizes are incorrectly reported, leading to potential problems during linking. Specifically, it addresses R_AARCH64_TLS_DTPREL64 and TLSDESC relocations, ensuring their reported sizes align with their actual usage, especially considering ILP32 variants. The changes involve updating the BFD library and adding test cases to verify the fixes.
