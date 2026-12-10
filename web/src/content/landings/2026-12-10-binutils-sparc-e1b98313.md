---
project: binutils
subsystem: binutils/sparc
patch_id: null
tags:
- binutils
- sparc
- assembler
- disassembler
- leon5
commit_hash: e1b98313a2e9bee2e51754f0e0bb071162be29ea
source_type: public_inbox
author: '"Jose E. Marchesi" <jemarch@sourceware.org>'
headline: Add support for LEON5 STBAR barrier arguments
tldr: Binutils now supports the STBAR instruction with barrier arguments for the LEON5
  SPARC processor.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The SPARC assembler and disassembler have been updated to recognize
  the STBAR instruction on LEON5. This instruction, previously a NOP on older LEON
  variants, now includes functionality analogous to MEMBAR instructions in SPARC V9,
  with specific bits controlling barrier behavior and a write-combining hint. The
  opcode definitions and test cases in gas and opcodes have been modified accordingly.
primer_glossary:
- term: STBAR
  definition: A SPARC instruction related to memory barriers, specifically extended
    for the LEON5 processor to provide barrier semantics and write-combining hints.
- term: LEON5
  definition: A LEON processor variant with specific extensions, including enhancements
    to the STBAR instruction.
- term: MEMBAR
  definition: A SPARC V9 instruction that enforces memory ordering between instructions.
- term: write-combining
  definition: A memory access optimization where writes to the same memory location
    are combined into a single, larger write, improving performance.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://inbox.sourceware.org/binutils-cvs/20261210114459.467C25130307@sourceware.org
date: '2026-12-10'
is_stub: false
stub_reason: ''
---

Binutils has added support for the STBAR instruction on the LEON5 SPARC processor. This instruction uses unused bits to provide barrier functionality similar to SPARC V9's MEMBAR and offers a write-combining hint for subsequent stores. Error messages have been updated to generically refer to 'barrier' instead of 'membar' to encompass both STBAR and MEMBAR.
