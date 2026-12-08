---
project: binutils
subsystem: risc-v
patch_id: null
tags:
- binutils
- risc-v
- linker
- relaxation
- relocation
discussion_id: 20261208022142.1511274-1-kito.cheng@sifive.com
source_type: public_inbox
title: '[PATCH v2] RISC-V: Account for deleted bytes in cross-section call relaxation
  [PR35029]'
headline: 'RISC-V: Fix call relaxation for cross-section targets'
tldr: Patch corrects RISC-V call relaxation to account for byte deletions in different
  output sections, preventing out-of-range jump errors.
proposer: Kito Cheng <kito.cheng@sifive.com>
consensus: Proposed
outcome: proposed
impact_score: 6
sentiment_score: null
technical_tradeoffs:
- The fix adds complexity to the relaxation logic to handle cross-section scenarios.
- Ensuring correct calculation of distances between potentially non-contiguous output
  sections is critical for correctness.
exchanges: []
primer_expert: The RISC-V relaxation logic in binutils (`_bfd_riscv_relax_call`, `_bfd_riscv_relax_jal`)
  incorrectly assumes that PC-relative call distances only shorten when bytes are
  deleted. This holds true if the call and its target are in the same output section.
  However, if the target is in a different output section that is not placed contiguously
  with the caller (e.g., due to different MEMORY regions or fixed addresses), deletions
  before the call can move it away from the target. This patch introduces logic to
  account for such cross-section effects by analyzing the distances between output
  sections…
primer_glossary:
- term: RISC-V
  definition: An open-standard instruction set architecture (ISA) based on reduced
    instruction set computing principles.
- term: Relaxation
  definition: A linker optimization process where branch or call instructions are
    adjusted to use shorter forms if the target is close enough, improving code density.
- term: PC-relative
  definition: Position-independent code where addresses are calculated relative to
    the program counter (PC).
- term: Output section
  definition: A section in the final executable or library, formed by combining one
    or more input sections from object files.
- term: R_RISCV_RVC_JUMP
  definition: A relocation type specific to RISC-V compressed instructions, used for
    jump targets.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/20261208022142.1511274-1-kito.cheng@sifive.com
bugzilla_url: null
date: '2026-12-08'
is_stub: false
stub_reason: ''
---

This patch addresses an issue in RISC-V call relaxation where byte deletions in different output sections could cause jump instructions to go out of range. The current logic assumes deletions only shorten distances within the same section. The fix modifies the relaxation process to consider how byte deletions in preceding or succeeding output sections affect the call's distance to its target, thereby preventing relocation errors like `R_RISCV_RVC_JUMP against symbol 'fun_b'`. It accounts for potential shifts in target addresses due to these cross-section deletions.
