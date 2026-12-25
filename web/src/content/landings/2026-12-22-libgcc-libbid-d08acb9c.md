---
project: gcc
subsystem: libgcc/libbid
patch_id: null
tags:
- libgcc
- libbid
- decimal floating-point
- parsing
- exponent handling
commit_hash: d08acb9ce9c34fdf720b788786526b8d31c96559
source_type: github
author: Ahmet Akkas
headline: 'libbid: Fix exponent handling in bid64_from_string'
tldr: Corrected exponent calculation in bid64_from_string for long decimal inputs
  in rounding modes.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `bid64_from_string` function parses a string representation into
  a BID64 decimal floating-point number. When the coefficient requires rounding and
  scaling such that it reaches the precision limit (10^16 for BID64), the logic for
  adjusting the exponent was flawed in certain rounding modes. This patch corrects
  the exponent update logic to accurately reflect the magnitude of the number after
  rounding, ensuring correct representation of large numbers with adjusted exponents.
primer_glossary:
- term: libbid
  definition: A GCC library that implements IEEE 754-2008 decimal floating-point arithmetic.
- term: BID64
  definition: A format for representing decimal floating-point numbers with 64 bits,
    as defined by the IEEE 754-2008 standard.
- term: Exponent
  definition: In floating-point representation, the exponent determines the magnitude
    of the number. It's typically a power of the base (e.g., 10^n for decimal numbers).
- term: Rounding modes
  definition: Different strategies for adjusting a number when its precise value cannot
    be represented, such as round-to-nearest-even, round-down, or round-up.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/d08acb9ce9c34fdf720b788786526b8d31c96559
date: '2026-12-22'
is_stub: false
stub_reason: ''
---

This commit fixes an issue in `bid64_from_string` where the exponent was handled incorrectly for inputs with more than 17 coefficient digits, particularly in rounding-down and rounding-up modes. For example, inputs like `+9.99999999999999900000000005` with rounding up would previously yield an incorrect exponent. The fix ensures the correct exponent is calculated when the rounded coefficient reaches 10^16.
