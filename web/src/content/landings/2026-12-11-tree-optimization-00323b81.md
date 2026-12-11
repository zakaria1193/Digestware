---
project: gcc
subsystem: tree-optimization
patch_id: null
tags:
- optimization
- pattern matching
- bitwise operations
commit_hash: 00323b81ad8eec125ed437821c290b4d2154cc1d
source_type: github
author: Kael Andrew Franco
headline: match.pd fixes parity calculation for rotated signed values
tldr: A bug in match.pd affecting parity calculation for rotated signed values has
  been fixed, preventing incorrect results due to sign extension.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `match.pd` component's logic for computing the parity of `rotate(X
  Y)` was flawed when the rotated type was signed and subsequently converted to a
  wider type. The sign extension performed during this widening depended on the MSB
  of the rotated value. This commit rectifies the pattern matching logic to correctly
  account for this sign extension, resolving incorrect parity computations that occurred
  when an odd number of extension bits were added. A specific testcase `pr129412.c`
  has been added to cover this scenario.
primer_glossary:
- term: match.pd
  definition: GCC's pattern matching engine, used to identify and transform specific
    code structures within the compiler's intermediate representation.
- term: Parity
  definition: In computer science, parity refers to whether a number is even or odd.
    In the context of bit manipulation, parity can refer to the number of set bits
    (1s) in a binary representation.
- term: Rotate
  definition: A bitwise operation that shifts the bits of a value to the left or right,
    with bits shifted out one end re-entering at the other end.
- term: Sign Extension
  definition: The process of duplicating the most significant bit of a binary number
    when converting it to a larger data type, preserving the number's sign.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/00323b81ad8eec125ed437821c290b4d2154cc1d
date: '2026-12-11'
is_stub: false
stub_reason: ''
---

This commit corrects a bug in GCC's `match.pd` pattern matching that affected the `parity` calculation for rotated signed values. The issue arose when a rotated signed type was converted to a wider type, causing the sign extension to depend on the post-rotate most significant bit. This could alter the parity calculation incorrectly. A new testcase verifies the fix, ensuring accurate parity computations for such operations.
