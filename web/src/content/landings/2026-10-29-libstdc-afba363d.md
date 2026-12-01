---
project: gcc
subsystem: libstdc++
patch_id: null
tags:
- libstdc++
- c++20
- ranges
commit_hash: afba363d25013f197c77e5fb79a7baa117493aca
source_type: github
author: Tomasz Kamiński
headline: Define `__unpack_tuple_like_v` for `ranges::subrange`
tldr: Libstdc++ now supports `ranges::subrange` with `std::apply` and `make_from_tuple`,
  handling noexcept specifications correctly.
impact_score: 5
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This patch introduces support for `ranges::subrange` within the `__unpack_tuple_like_v`
  and `__noexcept_unpack_tuple_like_v` traits. This is necessary because `ranges::subrange`'s
  `get<0>` is conditionally defined based on iterator copyability and can throw, unlike
  previous tuple-like types. The implementation constrains partial specializations
  to copyable iterators and uses `__noexcept_unpack_tuple_like_v` to accurately reflect
  the potential throwing nature of `get<0>`, ensuring correct noexcept specifications
  for `std::apply` and `std::make_from_tuple` since C++20.
primer_glossary:
- term: ranges::subrange
  definition: A C++ standard library type that represents a view over a range of elements,
    often used in conjunction with C++20 ranges functionality. It can act as a tuple-like
    type.
- term: std::apply
  definition: A C++ standard library function that invokes a callable object with
    the elements of a tuple as arguments. It's used for applying functions to packed
    arguments.
- term: std::make_from_tuple
  definition: A C++ standard library utility that constructs an object from a tuple
    of arguments.
- term: noexcept specification
  definition: A C++ specifier that indicates whether a function is guaranteed not
    to throw exceptions. This is important for optimization and for use in contexts
    like `std::move` or exception-safe code.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/afba363d25013f197c77e5fb79a7baa117493aca
date: '2026-10-29'
is_stub: false
stub_reason: ''
---

This commit adds support for `ranges::subrange` to the `__unpack_tuple_like_v` mechanism in libstdc++. This enables `std::apply` and `std::make_from_tuple` to correctly handle `ranges::subrange` as a tuple-like type, including its nuanced noexcept behavior. The changes address potential throwing behavior in `get<0>` for `ranges::subrange` and ensure correct noexcept specifications for related functions.
