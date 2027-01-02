---
project: binutils
subsystem: bfd
patch_id: null
tags:
- bfd
- mmo
- stack overflow
- vulnerability
- maintainer rejection
discussion_id: alpine.BSF.2.20.16.2701012040240.55814@arjuna.pair.com
source_type: public_inbox
title: 'Re: [PATCH 2/3] bfd: Fix stack overflow in mmo_get_symbols via depth limit'
headline: 'bfd: Fix stack overflow in mmo_get_symbols via depth limit'
tldr: Rejects deeply recursive MMO symbol table parsing to prevent stack overflows,
  but the patch is rejected by a maintainer.
proposer: Hans-Peter Nilsson <hp@bitrange.com>
consensus: Needs Revision
outcome: nackd
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- The rejected patch added a depth limit to prevent stack overflows, increasing robustness
  against malformed input.
- The maintainer's decision prioritized minimal complexity for a rarely used feature
  over hardening against crafted inputs.
exchanges:
- author: Anthony Hurtado <amhurtado@pm.me>
  role: proposer
  position: Proposed a patch series to limit recursion depth in `mmo_get_symbols`
    to prevent stack overflows caused by crafted MMO files.
  quote: mmo_get_symbols() recursively traverses a ternary search trie encoded in
    the MMO symbol table. Each byte from the file can trigger up to three recursive
    calls (LEFT at bit 0x40, MIDDLE at bit 0x20, RIGHT at bit 0x10). A crafted MMO
    file containing a long sequence of bytes with bit 0x40 set causes unbounded stack
    recursion, exhausting the default 8MB stack and crashing with SIGSEGV (or detected
    by…
- author: Hans-Peter Nilsson <hp@bitrange.com>
  role: maintainer
  position: Rejected the patch, citing that crafted MMO files imply a controlled environment
    and the rarity of MMO support makes the fix unnecessary.
  quote: If an "mmo" file is crafted (for any purpose), then it is on purpose, by
    the same entity inspecting the result. Elsewhere, you're unlikely to have support
    for "mmo".
primer_expert: This patch series, rejected by maintainer Hans-Peter Nilsson, addressed
  a stack overflow in `bfd/mmo.c`'s `mmo_get_symbols`. The function recursively parses
  MMO symbol table data, and a specially crafted input could lead to excessive recursion
  depth. The proposed fix added a `MMO_MAX_TRIE_DEPTH` limit. Nilsson argued against
  the fix, stating that MMO files are rare and that crafting such a file implies a
  context where exploitability is limited, making the added complexity unnecessary.
primer_glossary:
- term: MMO
  definition: Likely refers to a specific object file format or symbol table structure,
    though not widely documented in standard binutils contexts. Assumed to be related
    to older or specialized systems.
- term: Stack overflow
  definition: An error condition that occurs when a program consumes more memory on
    the call stack than is available, often leading to a crash.
- term: Recursion depth
  definition: The number of nested function calls in a recursive process. Excessive
    depth can lead to stack overflow.
series_id: 'binutils:bfd: fix stack overflow in mmo_get_symbols via depth limit'
series_role: reply
series_parts:
- title: 'bfd: Fix stack overflow in mmo_get_symbols via depth limit'
  url: https://inbox.sourceware.org/binutils/19aQlFs9y52Ja3gzoEqCgmpQZ15tE84sdDZYIv92uSkULZlnOn25XIiD7x_fuB6w8pICbGN42KTUA6HiD69g6-OXZzyRupTK3T5SIel-mVc=@pm.me
  n: 2
  total: 3
url: https://inbox.sourceware.org/binutils/alpine.BSF.2.20.16.2701012040240.55814@arjuna.pair.com
bugzilla_url: null
date: '2027-01-02'
is_stub: false
stub_reason: ''
---

This patch series aimed to fix a stack overflow vulnerability in `bfd`'s MMO symbol table parser (`mmo_get_symbols`). Crafted MMO files could trigger unbounded stack recursion, exhausting the stack and causing a crash. The proposed solution introduced a depth limit to the recursive function. However, a maintainer rejected the patch, arguing that intentionally crafting an 'mmo' file implies a controlled environment where such issues are unlikely to be exploitable, and that support for 'mmo' files is scarce outside of specific use cases.
