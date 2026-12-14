---
project: binutils
subsystem: gdb/hppa
patch_id: null
tags:
- GDB
- HPPA
- prologue analysis
- floating-point registers
- frame unwinding
discussion_id: 20261213-hppa-tdesc-abi-v1-4-ad7ca7b22732@gmail.com
source_type: public_inbox
title: '[PATCH 04/10] gdb/hppa: fix where the prologue analyzer records FP register
  saves'
headline: 'gdb/hppa: fix where the prologue analyzer records FP register saves'
tldr: Corrects HPPA prologue analysis to accurately record saved floating-point registers
  in GDB.
proposer: Matt Turner <mattst88@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 6
sentiment_score: null
technical_tradeoffs:
- Corrects a bug that could lead to incorrect stack frame analysis and potentially
  issues with backtraces, improving debugging accuracy.
exchanges:
- author: Matt Turner <mattst88@gmail.com>
  role: proposer
  position: Corrects the location and slotting for saved FP registers during HPPA
    prologue analysis.
  quote: 'When hppa_frame_cache finds a callee-saved floating-point register

    store in a prologue, it records the save in the wrong slot: fr<N>

    went to slot N + 76 for the first HP CC store and N + 68 for the

    others.  Only fr12, when it was the first HP CC store, landed on its

    own left half.  In the 32-bit layout fr<N> is slots 64 + 2N and

    65 + 2N; in the 64-bit layout it is slot 64 + N.  Record the whole

    6…'
primer_expert: This patch corrects how GDB's `hppa_frame_cache` function analyzes
  function prologues to locate saved callee-saved floating-point registers (fr<N>).
  The original logic incorrectly calculated the memory slot and offset for these saves.
  The fix ensures that both halves of 64-bit FP registers are correctly mapped in
  the 32-bit ABI view, and the single register in the 64-bit view. It also rectifies
  an offset calculation error, ensuring the frame pointer relative addressing is handled
  correctly.
primer_glossary:
- term: prologue
  definition: The initial part of a function's code that sets up the stack frame,
    saves registers, and prepares for function execution.
- term: callee-saved registers
  definition: Registers that a called function (callee) must preserve across its execution.
    If the callee uses them, it must restore their original values before returning.
- term: floating-point registers
  definition: Specialized registers used to perform floating-point arithmetic operations.
- term: ABI
  definition: Application Binary Interface. Defines how low-level aspects of a program,
    such as function calls, register usage, and data formats, interact with the operating
    system and hardware.
series_id: 'binutils:gdb/hppa: fix where the prologue analyzer records fp register
  saves'
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/20261213-hppa-tdesc-abi-v1-4-ad7ca7b22732@gmail.com
bugzilla_url: null
date: '2026-12-13'
is_stub: false
stub_reason: ''
---

This patch fixes an issue in GDB's HPPA prologue analysis where callee-saved floating-point registers were recorded in incorrect slots. It ensures that both halves of 64-bit floating-point registers are correctly accounted for in the 32-bit layout, and single registers in the 64-bit layout. Additionally, it corrects the calculation of the save area location by adding the frame size, consistent with general register saves.
