---
project: binutils
subsystem: risc-v
patch_id: null
tags:
- binutils
- risc-v
- linker
- elf
- relaxation
discussion_id: 20261208091630.79852-3-luke.zhuang@linux.alibaba.com
source_type: public_inbox
title: '[PATCH v3 2/4] RISC-V: Fix PC-relative relaxation range checks'
headline: 'RISC-V: Fix PC-relative relaxation range checks'
tldr: Corrects range checks for PC-relative relaxation in the RISC-V ELF loader to
  handle undefined weak references, zero global pointers, and GP displacement margin…
proposer: Luke Zhuang <luke.zhuang@linux.alibaba.com>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Improves correctness and robustness of PC-relative relaxation for RISC-V.
- Adds test cases to ensure fixes are maintained.
exchanges:
- author: Luke Zhuang <luke.zhuang@linux.alibaba.com>
  role: proposer
  position: Proposes to fix range checks in `riscv_relax_pc_in_range` by correctly
    handling undefined weak references, zero global pointers, and GP displacement
    margins before alignment.
  quote: "Fix the following range checks in riscv_relax_pc_in_range:\n\n1. Do not\
    \ accept an undefined weak reference unconditionally, since it\n   may have a\
    \ non-zero addend.\n2. When gp is zero, check only the x0 range.  This avoids\
    \ incorrect GP\n   range checks under --no-relax-gp, and also handles a zero global\n\
    \   pointer value.\n3. Check that the actual GP displacement is in range before\
    \ applying\n   the alig…"
primer_expert: This patch corrects PC-relative relaxation logic in the RISC-V ELF
  loader (specifically in `bfd/elfnn-riscv.c`). It refines how the linker handles
  the `riscv_relax_pc_in_range` function, which is crucial for code generation involving
  Position-Independent Code (PIC) and the Global Pointer (GP) register. The changes
  ensure correctness with undefined weak symbols, zero GP values, and proper application
  of displacement margins, particularly relevant for code size optimization and correctness
  in relaxed linking scenarios.
primer_glossary:
- term: PC-relative relaxation
  definition: A linker optimization that adjusts the addresses of instructions and
    data to be relative to the Program Counter (PC), often to enable smaller, more
    efficient code generation, especially for Position-Independent Code (PIC).
- term: ELF
  definition: Executable and Linkable Format, a common standard file format for executables,
    object code, shared libraries, and core dumps on Unix-like systems.
- term: RISC-V
  definition: An open-standard instruction set architecture (ISA) based on Reduced
    Instruction Set Computer (RISC) principles.
- term: Global Pointer (GP)
  definition: A register used in some architectures (like RISC-V with the -mno-relax-gp
    option) to hold a base address for accessing global variables and static data,
    often for performance or code density.
- term: Weak reference
  definition: A type of symbol reference in object files that allows for alternative
    definitions. If a weak reference's symbol is not found, it does not cause a linking
    error, and can be resolved to a default or zero value.
- term: Addend
  definition: An explicit constant value added to a symbol's address during relocation
    processing by the linker.
series_id: 'binutils:risc-v: fix pc-relative relaxation range checks'
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/20261208091630.79852-3-luke.zhuang@linux.alibaba.com
bugzilla_url: null
date: '2026-12-08'
is_stub: false
stub_reason: ''
---

This patch series updates the RISC-V ELF loader to fix several issues with PC-relative relaxation range checks. It specifically addresses how undefined weak references with addends are handled, improves checks when the global pointer (gp) is zero, and ensures the actual GP displacement is validated before applying alignment margins. New test cases have been added to verify these corrections.
