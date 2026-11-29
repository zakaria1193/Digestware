---
project: gcc
subsystem: gcc/except
patch_id: null
tags:
- optimization
- exception handling
- compiler bug
commit_hash: bf735b5dc2f4ae90a5a6451bd823063d61affe59
source_type: github
author: Matt Turner
headline: Copy exception region notes to all calls, regardless of throw capability.
tldr: Ensures exception region notes are copied to all calls, fixing basic block errors
  and segfaults.
impact_score: 5
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The except subsystem manages exception handling information via REG_EH_REGION
  notes on RTL insns. Previously, copy_reg_eh_region_note_forward/backward incorrectly
  skipped calls without exception-throwing capability (i.e., without a non-INT_MIN
  note). This led to dropped notes, breaking basic block validation (rtl_verify_bb_insns)
  when non-local labels were present, as calls without notes were treated as potential
  non-local goto targets. This commit modifies the copy functions to always copy the
  note to new calls, ensuring consistency with GIMPLE-expanded calls and libcalls
  that already receiv…
primer_glossary:
- term: REG_EH_REGION
  definition: An RTL (Register Transfer Language) note attached to an instruction
    that specifies the range of instructions covered by an exception handler. This
    is crucial for correctly unwinding the stack during exception propagation.
- term: RTL insn
  definition: An instruction in the Register Transfer Language, an intermediate representation
    used by GCC after parsing and before generating machine code. RTL describes operations
    on registers and memory.
- term: Basic Block
  definition: A sequence of instructions with a single entry point and a single exit
    point. Compilers analyze code in terms of basic blocks for optimization and control
    flow analysis.
- term: Nonlocal Goto
  definition: A control flow transfer that jumps to a label in a different scope or
    function. In GCC's internal representation, these can complicate basic block analysis
    if not properly annotated.
- term: Peephole Optimization
  definition: A compiler optimization technique that examines a short sequence (a
    'peephole') of target machine instructions and replaces it with a shorter or faster
    equivalent sequence.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/bf735b5dc2f4ae90a5a6451bd823063d61affe59
date: '2026-11-14'
is_stub: false
stub_reason: ''
---

This commit fixes a bug where REG_EH_REGION notes, which indicate exception handling regions, were not copied to all new calls if the function could not throw exceptions. This omission led to compiler errors like 'flow control insn inside a basic block' and segfaults in specific scenarios, particularly with optimized code and non-local labels. The change ensures these notes are copied to every new call, regardless of its throw capability, maintaining correct basic block integrity and preventing runtime issues.
