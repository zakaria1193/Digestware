---
project: gcc
subsystem: match.pd
patch_id: null
tags:
- optimization
- signed overflow
- trapv
- sanitizer
- bug fix
commit_hash: d3fa21bcdf9de6577c6ed529df3fea86e614540d
source_type: github
author: Dominic P
headline: 'match.pd: Preserves signed overflow checks in critical folds'
tldr: Four specific pattern-matching folds in match.pd now correctly retain signed
  integer overflow checks, fixing bugs related to trapv and sanitize flags.
impact_score: 5
performance_win: false
breaking_change: false
outcome: committed
primer_expert: 'This change targets `match.pd`, specifically four folding rules that
  incorrectly dropped signed overflow checks. These rules are: 1) `(T) -(S) A -> -(T)
  A`, 2) `x != CST1 ? x + CST2 : CST3`, 3) `(a & -a) < 0 -> a == INT_MIN`, and 4)
  `((X + C1) | (C2 - X)) < 0`. The issues stemmed from assumptions about type wrapping
  or incorrect application of overflow flags (`TYPE_OVERFLOW_TRAPS`, `TYPE_OVERFLOW_SANITIZED`).
  The fix involves adding checks for these flags and ensuring negations and additions
  are performed with the correct type semantics, particularly when dealing with unsigned
  types in signed…'
primer_glossary:
- term: match.pd
  definition: A file within GCC that defines pattern-matching rules used during optimization
    passes to identify and transform specific code sequences.
- term: fold
  definition: In compiler optimization, an operation that simplifies or replaces a
    code pattern with a more efficient equivalent, often during pattern matching.
- term: -ftrapv
  definition: A GCC flag that instructs the compiler to generate code that traps (aborts)
    on signed integer overflow.
- term: -fsanitize=signed-integer-overflow
  definition: A GCC flag that enables runtime detection of signed integer overflows,
    reporting them at runtime.
- term: INT_MIN
  definition: The smallest representable value for a signed integer type.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/d3fa21bcdf9de6577c6ed529df3fea86e614540d
date: '2026-11-29'
is_stub: false
stub_reason: ''
---

This commit restores crucial signed integer overflow checks in four pattern-matching folds within `match.pd`. These folds previously dropped checks required by `-ftrapv` or `-fsanitize=signed-integer-overflow`, leading to incorrect behavior when overflows occurred. The fixes address issues with negation operations, conditional additions, and range tests that mishandled signed overflows. By ensuring these checks are preserved, the compiler now correctly traps or reports signed integer overflows as intended.
