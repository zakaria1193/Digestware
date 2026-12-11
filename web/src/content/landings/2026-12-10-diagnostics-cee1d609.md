---
project: gcc
subsystem: diagnostics
patch_id: null
tags:
- gcc
- diagnostics
- SARIF
- refactoring
commit_hash: cee1d6092132bef4a8565b3b4ad7fd409dce3ca9
source_type: github
author: David Malcolm
headline: 'diagnostics: Use std:: containers in SARIF sink for improved type safety'
tldr: 'GCC''s SARIF diagnostics sink replaces hash maps with std:: containers, enhancing
  type safety and resolving a specific issue with CWE 1 representation.'
impact_score: 3
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `diagnostics/sarif-sink.cc` component of GCC, responsible for emitting
  diagnostics in the SARIF format, has been refactored to use `std::map` and `std::set`
  instead of their `hash_*` counterparts. This migration addresses a specific issue
  where the deprecated CWE 1 identifier was being incorrectly overwritten or used
  as a sentinel value in `sarif_builder::m_cwe_id_set`. By switching to `std::set`,
  the sink can now correctly store and represent this specific CWE identifier alongside
  others.
primer_glossary:
- term: SARIF
  definition: Static Analysis Results Interchange Format, a standard JSON-based format
    for the output of static analysis tools.
- term: CWE
  definition: Common Weakness Enumeration, a community-developed list of common software
    and hardware weakness types.
- term: diagnostics sink
  definition: A component within a compiler or toolchain that receives diagnostic
    messages (errors, warnings, etc.) and formats or outputs them to a specific destination.
- term: hash_map
  definition: A data structure that implements an associative array using a hash table,
    providing average O(1) time complexity for insertions, deletions, and lookups.
- term: std::map
  definition: A standard C++ associative container that stores key-value pairs, typically
    implemented as a balanced binary search tree, providing O(log n) complexity for
    operations.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/cee1d6092132bef4a8565b3b4ad7fd409dce3ca9
date: '2026-12-10'
is_stub: true
stub_reason: low_score
---

GCC's SARIF diagnostics sink now uses standard C++ containers like `std::map` and `std::set`, replacing `hash_map` and `hash_set`. This change improves type safety within the diagnostics reporting infrastructure. Notably, it allows the deprecated CWE 1 to be represented correctly, which was previously used as a sentinel value in the hash-based containers.
