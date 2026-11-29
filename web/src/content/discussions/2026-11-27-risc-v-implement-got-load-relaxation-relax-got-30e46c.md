---
project: binutils
subsystem: risc-v
patch_id: null
tags:
- binutils
- risc-v
- linker
- optimization
- patch
discussion_id: ef6b28bb-fe78-42bb-afef-74f615d27bc8.luke.zhuang@linux.alibaba.com
source_type: public_inbox
title: 'Re: [PATCH] RISC-V: Implement GOT load relaxation (--relax-got)'
headline: 'RISC-V: Implement GOT load relaxation (--relax-got)'
tldr: Informs about a preceding patch for fixing partial PC-relative relaxation issues
  related to the --relax-got feature in binutils.
proposer: Luke Zhuang <luke.zhuang@linux.alibaba.com>
consensus: Proposed
outcome: proposed
impact_score: 6
sentiment_score: null
technical_tradeoffs:
- The `--relax-got` feature provides performance benefits by optimizing GOT loads.
- Ensuring correctness requires careful handling of relaxation issues, as highlighted
  by the related patch.
- The optimization is optional, guarded by a flag, to avoid impacting code that might
  rely on specific GOT load behaviors.
exchanges:
- author: Luke Zhuang <luke.zhuang@linux.alibaba.com>
  role: contributor
  position: Provides an update on a related patch fixing PC-relative relaxation issues,
    which is relevant to the --relax-got feature.
  quote: 'A preceding patch for fixing partial pcrel relaxation issue is just submitted:
    https://sourceware.org/pipermail/binutils/2026-November/152964.html'
- author: Jiawei <jiawei@iscas.ac.cn>
  role: proposer
  position: Originally proposed the patch for RISC-V GOT load relaxation.
  quote: 'Implement GOT load relaxation as described in the RISC-V psABI:

    https://riscv-non-isa.github.io/riscv-elf-psabi-doc/#_got_load_relaxation


    When --relax-got is enabled, the linker converts GOT indirect loads

    (auipc+lw/ld via GOT) into more efficient sequences:'
primer_expert: This message provides context for the ongoing development of the `--relax-got`
  feature in binutils for RISC-V. Luke Zhuang points to a recently submitted patch
  that addresses partial PC-relative relaxation issues, which is a dependency or related
  fix for the main GOT load relaxation implementation. The `--relax-got` feature itself
  aims to optimize GOT indirect loads by converting them to more efficient PC-relative
  or absolute sequences, as detailed in the RISC-V psABI.
primer_glossary:
- term: RISC-V
  definition: An open-source instruction set architecture (ISA) based on Reduced Instruction
    Set Computing principles.
- term: GOT
  definition: Global Offset Table. A table used by position-independent code (PIC)
    to store addresses of external symbols, allowing efficient linking.
- term: relaxation
  definition: A linker optimization process where symbolic or placeholder addresses
    are replaced with actual, final addresses, potentially leading to more efficient
    instructions.
- term: PC-relative
  definition: An addressing mode where an instruction's operand is specified as an
    offset relative to the program counter (PC).
- term: --relax-got
  definition: A binutils linker flag that enables specific optimizations for GOT load
    instructions on RISC-V.
- term: psABI
  definition: Processor-Specific Application Binary Interface. Defines conventions
    for how software components interact at the binary level for a particular processor
    architecture.
- term: -fPIC
  definition: A compiler flag that generates Position-Independent Code, necessary
    for shared libraries and some executable types.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/ef6b28bb-fe78-42bb-afef-74f615d27bc8.luke.zhuang@linux.alibaba.com
bugzilla_url: null
date: '2026-11-27'
is_stub: false
stub_reason: ''
---

Luke Zhuang is following up on the patch for implementing RISC-V GOT load relaxation (`--relax-got`). He informs the list that a related patch, addressing issues with partial PC-relative relaxation, has recently been submitted. This context is important for understanding the ongoing development and potential dependencies for the `--relax-got` feature, which aims to optimize Global Offset Table (GOT) load sequences in RISC-V executables compiled with `-fPIC`.
