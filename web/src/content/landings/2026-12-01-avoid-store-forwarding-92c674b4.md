---
project: gcc
subsystem: avoid-store-forwarding
patch_id: null
tags:
- optimization
- store-forwarding
- data corruption
- bug fix
commit_hash: 92c674b4ae95cfb3007c7f145d7c96de70d1142a
source_type: github
author: Dominic P
headline: 'avoid-store-forwarding: Prevents forwarding stores that load overwrites'
tldr: Fixes store-forwarding optimization to avoid forwarding a store if the subsequent
  load overwrites a register used in the store's address calculation.
impact_score: 6
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This commit addresses a bug in `avoid-store-forwarding.cc` within the
  `store_forwarding_analyzer::avoid_store_forwarding` function. The issue occurs when
  a load instruction uses a register in its address calculation, and an earlier store
  instruction also uses that same register. If the load instruction overwrites this
  register with its loaded value, the `store_forwarding` pass incorrectly assumes
  the store is safe to forward because the scan over the load's register writes marks
  the store's address register as modified. The fix adds a check to ensure that a
  store candidate marked for removal…
primer_glossary:
- term: store-forwarding
  definition: An optimization technique where the result of a store operation is made
    available to subsequent load operations immediately, without waiting for the store
    to complete to memory.
- term: load instruction
  definition: A machine instruction that reads data from memory into a processor register.
- term: store instruction
  definition: A machine instruction that writes data from a processor register to
    memory.
- term: address calculation
  definition: The process of determining the memory location to access, typically
    involving base registers, offsets, and indexing.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/92c674b4ae95cfb3007c7f145d7c96de70d1142a
date: '2026-12-01'
is_stub: false
stub_reason: ''
---

The store-forwarding optimization pass now correctly prevents forwarding a store operation if the subsequent load instruction overwrites a register used in the address calculation of that store. Previously, the pass would incorrectly forward such stores, leading to data corruption. For example, in a loop that updates a linked list, a store to `p->b[1]` could be incorrectly forwarded, causing `p->next` to be updated with the wrong value. This fix ensures that stores are only forwarded when there is no risk of overwriting critical address components.
