---
project: gcc
subsystem: libgcc/libbid
patch_id: null
tags:
- libgcc
- libbid
- decimal floating-point
- overflow
- scalb
commit_hash: 5dcc8b994aca9063581c388c706bb60915234d18
source_type: github
author: Ahmet Akkas
headline: 'libbid: Fix bid128_scalb for large values near overflow'
tldr: Corrected bid128_scalb to return finite values instead of infinity when scaling
  is just above the overflow boundary.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `bid128_scalb` function adjusts the exponent of a BID128 decimal
  floating-point number. The previous implementation had a flaw where if the adjusted
  exponent reached `MAX_EXP + 1` and the coefficient was less than `10^33` (the maximum
  coefficient for a normalized BID128 number), it would erroneously report infinity.
  This patch corrects the logic to return the finite result when the exponent is `MAX_EXP
  + 1` but the scaled coefficient still fits within the representable range, thus
  handling boundary conditions more accurately.
primer_glossary:
- term: libbid
  definition: A GCC library that implements IEEE 754-2008 decimal floating-point arithmetic.
- term: BID128
  definition: A format for representing decimal floating-point numbers with 128 bits,
    as defined by the IEEE 754-2008 standard.
- term: scalb
  definition: A function that scales a floating-point number by a power of 2 (or in
    this case, the base of the decimal representation).
- term: Infinity
  definition: A special floating-point value representing values larger than the maximum
    representable finite number.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/5dcc8b994aca9063581c388c706bb60915234d18
date: '2026-12-22'
is_stub: false
stub_reason: ''
---

This change rectifies an issue in the `bid128_scalb` function where it incorrectly signaled overflow and returned infinity for certain large values. This occurred when the scaled exponent was precisely one above the maximum representable exponent, and the coefficient, although large, could still be scaled by 10 and remain finite. The function now correctly returns the finite scaled result in these edge cases, such as scaling `999... x 10^6111` by 10.
