---
project: gcc
subsystem: libgcc/libbid
patch_id: null
tags:
- libgcc
- decimal floating-point
- rounding modes
commit_hash: 7c682eb0562d2a1ac21dc78f4256614826908679
source_type: github
author: Ahmet Akkas
headline: 'libbid: Build with -frounding-math for floating-point operations'
tldr: libbid now builds with -frounding-math to ensure floating-point code respects
  runtime rounding modes.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The libbid library, which provides IEEE 754-2008 decimal floating-point
  arithmetic, relies on specific floating-point rounding modes for its division operations.
  Compilers might optimize code assuming default rounding modes, potentially leading
  to incorrect results if the runtime rounding mode is altered. Building libbid with
  -frounding-math ensures that the compiler respects the runtime rounding mode, aligning
  its optimizations with the library's operational requirements.
primer_glossary:
- term: libbid
  definition: A GCC library that implements IEEE 754-2008 decimal floating-point arithmetic.
- term: -frounding-math
  definition: A compiler flag that instructs the compiler to assume that floating-point
    operations may not always use the default rounding mode, and to respect runtime
    rounding mode settings.
- term: round-to-nearest-even
  definition: A floating-point rounding mode where numbers are rounded to the nearest
    representable value. Ties are broken by rounding to the even digit.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/7c682eb0562d2a1ac21dc78f4256614826908679
date: '2026-12-22'
is_stub: false
stub_reason: ''
---

The libbid library's division code relies on binary floating-point computations that can be sensitive to the rounding mode. To prevent potential issues where the compiler might fold or reorder operations assuming a default rounding mode, the library's sources are now built with the -frounding-math flag. This change ensures that floating-point code correctly honors the rounding mode set at runtime, acting as a precaution against potential errors.
