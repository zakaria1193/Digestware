---
project: gcc
subsystem: cfgbuild
patch_id: null
tags:
- cfgbuild
- compiler bug
- control flow
commit_hash: db42ca0a17b6fb39c2ceb6f1f9d86a839c100978
source_type: github
author: Dominic P
headline: 'cfgbuild: Purge dead tablejump edges of unsplit blocks'
tldr: Fixes a compiler crash by removing unnecessary jump table edges from blocks
  that are not split.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: Since the introduction of `do_compare_rtx_and_jump`, jump table range
  checks that fold to a constant now emit no jump, leaving the edge to the default
  label. Previously, `find_bb_boundaries` would only purge dead edges of a tablejump
  if the block was split. This commit extends the purging logic to also remove dead
  tablejump edges from unsplit blocks. This prevents an ICE, such as 'jump table of
  bb 18 does not match its successors', observed in the Z80 emulator with `-O2` on
  x86_64 when handling complex `compgoto` dispatch structures.
primer_glossary:
- term: Control Flow Graph (CFG)
  definition: A representation of a program, showing all possible paths of execution.
    It consists of basic blocks (sequences of instructions) and edges representing
    control flow transfers.
- term: basic block
  definition: A sequence of instructions with a single entry point and a single exit
    point. Control flow only enters at the beginning and leaves at the end.
- term: tablejump
  definition: A control flow construct, often generated from a `switch` statement,
    that uses a jump table to efficiently transfer control to different locations
    based on an index.
- term: ICE
  definition: Internal Compiler Error. An unrecoverable error within the compiler
    itself, typically caused by a bug in the compiler's logic or an unexpected input.
- term: compgoto
  definition: Computed goto. A programming construct that allows a program to jump
    to an arbitrary address computed at runtime, often used for implementing dispatch
    tables or state machines.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/db42ca0a17b6fb39c2ceb6f1f9d86a839c100978
date: '2026-12-31'
is_stub: false
stub_reason: ''
---

This commit resolves a crash in the control flow graph builder (`cfgbuild`) when processing jump tables in certain scenarios. The issue occurred because dead edges to default labels of tablejumps were not being purged if the block containing the tablejump was not split. This commit modifies `find_bb_boundaries` to purge these dead edges regardless of whether the block has been split, preventing an ICE related to inconsistent jump table successor information.
