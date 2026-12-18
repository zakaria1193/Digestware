---
project: binutils
subsystem: risc-v
patch_id: null
tags:
- risc-v
- linker
- tls
- optimization
- performance
discussion_id: CA+yXCZDXmaGj5_JHX1z=ZnNpCdrn3MEdHA0Cy81LOSkemGJvGg@mail.gmail.com
source_type: public_inbox
title: 'Re: [PATCH] RISC-V: Don''t partially relax TLS LE address sequences [PR ld/34957]'
headline: 'RISC-V: Don''t partially relax TLS LE address sequences'
tldr: Patch optimizes RISC-V TLS LE address sequence relaxation but introduces performance
  concerns.
proposer: Kito Cheng <kito.cheng@gmail.com>
consensus: Under Review
outcome: proposed
impact_score: 6
sentiment_score: null
technical_tradeoffs:
- Ensures correctness of TLS LE sequences at the cost of potential link-time performance
  degradation.
- The proposed optimization aims to mitigate performance impact by selectively applying
  checks, but may add complexity.
exchanges:
- author: Shivam
  role: proposer
  position: Proposes a fix to prevent partial relaxation of RISC-V TLS LE address
    sequences.
  quote: 'Thanks for the patch! The fix looks right to me, and it is on the safe side:
    it only relaxes less, never more.'
- author: Kito Cheng
  role: reviewer
  position: Approves the patch's correctness but is concerned about link-time performance
    degradation due to repeated section scans. Suggests an optimization to scan the
    section once and skip the check when not strictly needed.
  quote: 'My main concern is link time. riscv_tls_le_has_unrelaxable_lo scans all
    relocs of the section for each TPREL_HI20/TPREL_ADD, and does it again in each
    relax pass, so it is O(N^2). With 40k TLS LE accesses in one .text, ld goes from
    10.8s to 20.5s in my test.


    RISC-V relaxation is already slow enough today, so I would like to avoid making
    it worse. Could you scan the section once first, and skip t…'
primer_expert: This patch modifies the linker's relaxation pass for RISC-V targets.
  It specifically targets Thread-Local Storage (TLS) Local Exec (LE) access sequences,
  which typically involve a pair of instructions (e.g., LUI + ADDIU) to load an offset
  relative to the thread pointer. The issue is that the linker's relaxation logic
  might not correctly handle certain combinations of these instructions, leading to
  incorrect code generation. The proposed fix aims to ensure these sequences are not
  partially relaxed, maintaining correctness.
primer_glossary:
- term: TLS
  definition: Thread-Local Storage. A mechanism allowing each thread in a multi-threaded
    program to have its own copy of a variable.
- term: LE
  definition: Local Exec. A specific TLS access model (Model 1) where the address
    of a TLS variable can be determined at link time relative to the thread pointer.
- term: Relaxation
  definition: A linker optimization where it adjusts the size or addresses of instructions
    to use shorter, more efficient forms, often after an initial pass.
- term: LUI
  definition: Load Upper Immediate. A RISC-V instruction that loads the upper 20 bits
    of an immediate value into a register.
- term: TPREL_HI20 / TPREL_ADD
  definition: Instructions related to calculating the address of a TLS variable using
    the thread pointer (TP).
- term: R_RISCV_RELAX
  definition: A relocation type specific to RISC-V used during the relaxation process.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/CA+yXCZDXmaGj5_JHX1z=ZnNpCdrn3MEdHA0Cy81LOSkemGJvGg@mail.gmail.com
bugzilla_url: null
date: '2026-12-17'
is_stub: false
stub_reason: ''
---

This patch addresses an issue with Relaxable TLS LE address sequences on RISC-V by preventing partial relaxation. A reviewer acknowledges the fix's correctness but raises concerns about potential performance degradation during linking due to repeated section scans. They suggest an optimization to only perform the check when necessary to minimize impact on non-TLS or fully relaxable sequences.
