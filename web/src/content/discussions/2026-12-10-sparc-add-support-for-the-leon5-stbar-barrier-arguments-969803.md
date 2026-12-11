---
project: binutils
subsystem: sparc
patch_id: null
tags:
- sparc
- leon5
- assembler
- instruction
- memory barrier
discussion_id: 20261209153307.665638-1-cederman@gaisler.com
source_type: public_inbox
title: '[PATCH v2] sparc: Add support for the LEON5 STBAR barrier arguments'
headline: 'sparc: Add support for the LEON5 STBAR barrier arguments'
tldr: Adds support for the LEON5 STBAR instruction's barrier and write-combining functionality.
proposer: Daniel Cederman <cederman@gaisler.com>
consensus: Proposed
outcome: committed
impact_score: 4
sentiment_score: 10
technical_tradeoffs:
- Updates error messages to be more general ('barrier' instead of 'membar') to cover
  both STBAR and MEMBAR instructions.
exchanges:
- author: Daniel Cederman
  role: proposer
  position: Submits version 2 of the patch, incorporating feedback and adding support
    for LEON5's STBAR instruction.
  quote: Thank you for your comments. I have tried to address them in version 2 of
    the patch.
- author: Jose E. Marchesi
  role: reviewer
  position: Approves version 2 of the patch for master and commits it.
  quote: 'Hello Daniel, thanks for the new version of the patch.

    OK for master.'
- author: Daniel Cederman
  role: proposer
  position: Requests the patch to be committed due to lack of write access.
  quote: Thanks! I do not have write access, could you commit it for me?
- author: Jose E. Marchesi
  role: maintainer
  position: Confirms that the patch has been installed.
  quote: 'I just installed the patch on your behalf.

    Thanks.'
primer_expert: This patch updates the SPARC GAS backend to recognize and correctly
  encode the STBAR instruction on the LEON5 processor. The LEON5 STBAR instruction
  leverages unused bits to provide memory barrier and write-combining functionality,
  similar to MEMBAR but with additional hints for stores. This change ensures correct
  assembly of code targeting LEON5.
primer_glossary:
- term: STBAR
  definition: Store Barrier instruction on LEON5, used for memory ordering and write-combining.
- term: MEMBAR
  definition: Memory Barrier instruction in SPARC V9, used to enforce ordering of
    memory operations.
- term: write-combining
  definition: A memory access optimization technique where multiple small writes to
    the same memory location are combined into a single larger write.
- term: LEON5
  definition: A family of synthesizable processors based on the SPARC V8 architecture,
    often used in space and high-reliability applications.
- term: GAS
  definition: GNU Assembler, the assembler used by the GNU toolchain.
series_id: null
series_role: cover
series_parts: []
url: https://inbox.sourceware.org/binutils/20261210085415.1114370-1-cederman@gaisler.com
bugzilla_url: null
date: '2026-12-10'
is_stub: false
stub_reason: ''
---

This patch introduces support for the LEON5 STBAR instruction, which extends the functionality of SPARC V9's MEMBAR by using unused bits for barrier operations and providing a write-combining hint for subsequent 64-bit stores. Error messages are updated to reflect 'barrier' for both MEMBAR and STBAR.
