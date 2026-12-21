---
project: gcc
subsystem: tree-ssa-alias
patch_id: null
tags:
- tree-ssa-alias
- alias analysis
- optimization
- bugfix
commit_hash: 0f448c9d6c73a92c395a954a4e17e361d7e20b9d
source_type: github
author: Dominic P
headline: 'tree-ssa-alias: Improve alias checking for stores with unresolved targets'
tldr: Enhances `same_addr_size_stores_p` to correctly handle aliases with unresolved
  or uncertain targets, preventing incorrect DSE.
impact_score: 5
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The patch modifies `tree-ssa-alias.cc`, specifically the `same_addr_size_stores_p`
  function, to improve its robustness when dealing with complex aliasing scenarios.
  It introduces a new check (`distinct_alias_p`) that causes the function to conservatively
  give up (return false) if the object's alias target is unresolved (e.g., a `__attribute__((weak))`
  symbol in another compilation unit) or if `symtab_node::equal_address_to` cannot
  confirm address equality. Additionally, it compares the store size with the size
  of the alias target. This addresses bugs where DSE incorrectly removed stores due
  t…
primer_glossary:
- term: tree-ssa-alias
  definition: The compiler pass responsible for alias analysis within the Static Single
    Assignment (SSA) form of the intermediate representation. It determines which
    memory accesses might refer to the same location.
- term: DSE
  definition: Dead Store Elimination. A compiler optimization that removes stores
    to memory locations that are never subsequently read, or whose values are overwritten
    before being read.
- term: weak alias
  definition: An alias created using `__attribute__((weak, alias("target")))`. The
    target symbol might not be defined in the same compilation unit, and its resolution
    happens at link time.
- term: interposed symbol
  definition: A symbol that is defined in a different compilation unit and potentially
    overrides a symbol with the same name defined locally. This is common in dynamic
    linking and shared libraries.
- term: aggregate copy
  definition: The copying of an entire structure or array (aggregate type) from one
    memory location to another.
- term: symboltab_node::equal_address_to
  definition: A function within the symbol table management that checks if the memory
    addresses associated with two symbol table entries are provably equal.
- term: BLKmode
  definition: A GCC internal mode representing a block of memory, often used for operations
    on structures or arrays larger than a machine word.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/0f448c9d6c73a92c395a954a4e17e361d7e20b9d
date: '2026-12-08'
is_stub: false
stub_reason: ''
---

This commit improves alias analysis for stores, particularly in scenarios involving weak aliases, interposed symbols, or aggregate copies. The `same_addr_size_stores_p` function now correctly handles cases where the alias target is unresolved (e.g., a weakref to a symbol in another unit) or its address cannot be definitively proven equal to the target's. It also considers the store size against the alias target's size, preventing incorrect optimizations like Dead Store Elimination (DSE) that might remove essential writes.
