---
project: gcc
subsystem: libgcc/libbid
patch_id: null
tags:
- libgcc
- libbid
- integer conversion
- undefined behavior
commit_hash: a95d81bbd94c1f873bd3923f63c6fe86e0c4686e
source_type: github
author: Ahmet Akkas
headline: 'libbid: Avoid signed overflow in integer to decimal conversions'
tldr: Integer to decimal conversion in libbid now uses unsigned arithmetic to avoid
  undefined behavior with minimum integer values.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The functions `bid64_from_int32` and `bid128_from_int64` in libbid
  handle conversions from fixed-width integers to BID decimal floating-point formats.
  For the most negative representable values (e.g., INT32_MIN), calculating the two's
  complement negation (`~x + 1`) using signed arithmetic can result in signed integer
  overflow, which is undefined behavior in C. By performing this negation in unsigned
  arithmetic, the code maintains the correct bit representation while guaranteeing
  well-defined behavior.
primer_glossary:
- term: libbid
  definition: A GCC library that implements IEEE 754-2008 decimal floating-point arithmetic.
- term: BID
  definition: Binary Integer Decimal, a standard for decimal floating-point representation.
- term: Two's complement
  definition: A mathematical operation and a binary representation method that allows
    signed integers to be represented in computers. Negation is typically performed
    by inverting all the bits and adding one.
- term: Undefined behavior
  definition: Behavior that results from an implementation choosing any value for
    a function or operation, or taking any action, when the C or C++ standard does
    not specify the behavior. Compilers often optimize based on the assumption that
    undefined behavior will not occur.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/a95d81bbd94c1f873bd3923f63c6fe86e0c4686e
date: '2026-12-22'
is_stub: false
stub_reason: ''
---

This commit addresses undefined behavior in libbid's `bid64_from_int32` and `bid128_from_int64` functions. Specifically, when converting the minimum representable signed integers (INT32_MIN and INT64_MIN) to their two's complement negation, the operation was performed using signed arithmetic. This commit changes the negation to be done in unsigned arithmetic, which produces the same bit pattern but avoids undefined behavior, thus ensuring correctness.
