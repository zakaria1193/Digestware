---
project: binutils
subsystem: bfd/som
patch_id: null
tags:
- binutils
- bfd
- security
- SOM
- vulnerability
discussion_id: EmO65Bf1Yqw1S0PkSNps3fH4NtTndsXQID7wnuEkYsc9Ud_uLUczvo0s_aI7rHx648n4sA3HHligt71imW3YbY9OvB3plTgAOpRgr0AV-dA=@protonmail.com
source_type: public_inbox
title: '[PATCH] bfd/som: Fix unbounded subop scan in som_set_reloc_info'
headline: 'bfd/som: Fix unbounded subop scan in som_set_reloc_info'
tldr: A patch for binutils' SOM support fixes an unbounded scan in `som_set_reloc_info`
  to prevent heap overflows.
proposer: Anthony Hurtado <amhurtado@protonmail.com>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Fixes a heap overflow vulnerability by adding a sentinel check to the subop scan,
  enhancing security. The change is minimal and does not impact performance.
exchanges: []
primer_expert: This patch addresses a heap buffer overflow vulnerability in the SOM
  (Symbolic Object Module) file parsing within `bfd/som.c`. The function `som_set_reloc_info`
  is responsible for processing relocation information. It iterates through a subop
  table using a `while` loop that checks `*subop <= c`. However, it lacks a check
  for the table's sentinel value (`-1`). If a crafted SOM object provides a large
  value for `c` (e.g., `0xff`), the loop can continue indefinitely or until it accesses
  memory beyond the allocated subop table, leading to a heap overflow. The fix adds
  `*subop != -1` to the loop c…
primer_glossary:
- term: BFd
  definition: Binary File Descriptor library. A part of binutils that provides a common
    interface to various object file formats.
- term: SOM
  definition: Symbolic Object Module. An object file format, likely used on older
    Unix systems or specific platforms.
- term: relocation
  definition: Information in an object file that describes how to modify memory addresses
    when the code or data is loaded into memory at a specific address.
- term: subop table
  definition: A table containing sub-operations or parameters used in processing relocations
    within the SOM format.
- term: sentinel value
  definition: A special value used to mark the end of a data structure or sequence,
    in this case, likely `-1` for the subop table.
- term: heap buffer overflow
  definition: A vulnerability where a program writes data beyond the allocated buffer
    on the heap, potentially corrupting adjacent memory and leading to crashes or
    arbitrary code execution.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/EmO65Bf1Yqw1S0PkSNps3fH4NtTndsXQID7wnuEkYsc9Ud_uLUczvo0s_aI7rHx648n4sA3HHligt71imW3YbY9OvB3plTgAOpRgr0AV-dA=@protonmail.com
bugzilla_url: null
date: '2026-12-29'
is_stub: false
stub_reason: ''
---

Anthony Hurtado proposes a patch for binutils' `bfd/som.c` to fix an unbounded scan in `som_set_reloc_info`. The function scans a subop table using `while (*subop <= c)` without checking for the sentinel value (-1). If `c` is large, this scan can go past the end of the table into adjacent memory, causing a heap overflow. The patch adds a check for the sentinel value before the comparison to bound the scan.
