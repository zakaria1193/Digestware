---
project: binutils
subsystem: ia64
patch_id: null
tags:
- linker
- TLS
- ia64
- relocation
discussion_id: 20261212-ia64-local-undefweak-v2-4-86cfca8c86b2@gmail.com
source_type: public_inbox
title: '[PATCH v2 4/4] ia64: Resolve undefined weak TLS symbols to 0'
headline: 'ia64: Resolve undefined weak TLS symbols to 0'
tldr: Fixes ia64 linker to correctly handle undefined weak TLS symbols by resolving
  them to 0.
proposer: Matt Turner <mattst88@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 4
sentiment_score: null
technical_tradeoffs:
- Aligns ia64 TLS handling with other architectures, improving consistency.
- Introduces new test cases to ensure correctness for specific linker scenarios.
exchanges:
- author: Matt Turner <mattst88@gmail.com>
  role: proposer
  position: Submits the ia64 counterpart to a previous fix for Alpha, resolving linker
    failures caused by incorrect handling of undefined weak TLS symbols.
  quote: "This is the ia64 counterpart of commit ffea43122dc (\"alpha: Properly\n\
    handle local weak undefined symbols\").\n\nAn undefined weak TLS symbol has no\
    \ TLS storage, so its value is 0, but\nelfNN_ia64_relocate_section still subtracted\
    \ the TLS segment base from\nit.  With no TLS segment the link fails with\n\n\
    \  missing TLS section for relocation LTOFF_TPREL22 against `x'\n\nwhich is what\
    \ happens to ld-elf/pr341…"
primer_expert: This change in binutils/bfd/elfnn-ia64.c and ld/ affects how the linker
  handles Thread Local Storage (TLS) relocations for weak symbols that are not defined.
  Previously, the linker incorrectly subtracted the TLS segment base, causing failures
  or invalid offsets when the TLS segment was absent or when certain relocation types
  overflowed. The fix aligns ia64 behavior with alpha, resolving PR ld/34165.
primer_glossary: []
series_id: 'binutils:ia64: resolve undefined weak tls symbols to 0'
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/20261212-ia64-local-undefweak-v2-4-86cfca8c86b2@gmail.com
bugzilla_url: null
date: '2026-12-13'
is_stub: false
stub_reason: ''
---

This patch addresses an issue in the ia64 linker where undefined weak TLS symbols were not being handled correctly, leading to linker failures or incorrect GOT entries. It ensures these symbols are resolved to 0, aligning with behavior on other architectures like Alpha. The change includes updates to BFD and adds new test cases to the linker's test suite.
