---
project: binutils
subsystem: objdump
patch_id: null
tags:
- binutils
- objdump
- performance
- symbol lookup
- optimization
discussion_id: 9824277e2811708b93281ab16016006784bf84a5.1797852244.git.luolongjuna@gmail.com
source_type: public_inbox
title: '[PATCH 1/4] objdump: Skip lower-valued symbols after finding a match'
headline: 'objdump: Skip lower-valued symbols after finding a match'
tldr: Optimize objdump's backward symbol search by stopping early once a match is
  found.
proposer: Longjun Luo <luolongjuna@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 6
sentiment_score: null
technical_tradeoffs:
- Improves performance by reducing the number of symbol checks in `find_symbol_for_address`.
- Changes the search logic to first find a match and then refine it to the lowest
  address.
- Requires careful handling of symbol ordering and multiple symbols at the same address.
exchanges: []
primer_expert: This patch optimizes the backward search in `objdump`'s `find_symbol_for_address`
  for PR binutils/28698. It refactors the loop that searches for a symbol at a given
  address. Instead of continuing to scan backwards through symbols of the same value
  after finding an initial match, it now first finds the earliest symbol that matches
  the value and then performs a second, limited backward scan to ensure it selects
  the lowest-valued symbol if multiple symbols exist at the same address. This reduces
  the number of `sym_ok` calls significantly.
primer_glossary:
- term: objdump
  definition: A utility that displays information from object files, including disassembled
    code.
- term: find_symbol_for_address
  definition: A function in objdump.c that searches for a symbol corresponding to
    a given virtual memory address.
- term: backward search
  definition: A search algorithm that starts from a given point and proceeds towards
    the beginning of a data structure.
- term: symbol value
  definition: The memory address associated with a symbol.
- term: PR binutils/28698
  definition: A problem report filed against the binutils project, tracking performance
    issues related to symbol lookup.
series_id: 'binutils:objdump: skip lower-valued symbols after finding a match'
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/9824277e2811708b93281ab16016006784bf84a5.1797852244.git.luolongjuna@gmail.com
bugzilla_url: null
date: '2026-12-21'
is_stub: false
stub_reason: ''
---

This patch optimizes `objdump`'s backward symbol search in `find_symbol_for_address`. Previously, after finding a symbol that matched the target address, the search would continue to scan all preceding symbols with the same value. This change splits the search into two loops: one to find the first matching symbol, and a second to identify the lowest-valued symbol among those that match. This avoids redundant checks and improves performance.
