---
project: gcc
subsystem: libstdc++
patch_id: null
tags:
- libstdc++
- debugging
- inplace_vector
- c++
commit_hash: d8ba5f0d461328cf5e0da2c788c5d06dcee7dee0
source_type: github
author: François Dumont
headline: 'libstdc++: Remove std::inplace_vector alias under _GLIBCXX_DEBUG'
tldr: The `std::inplace_vector` alias is removed from the debug build of libstdc++
  as it couldn't fully comply with the standard.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This commit removes the `std::inplace_vector` alias in the `_GLIBCXX_DEBUG`
  build of libstdc++. The debug implementation (`__gnu_debug::inplace_vector`) adds
  internal state to track iterators, which prevents its constructors from being trivial
  as required by the C++ standard for `std::inplace_vector`. To comply, the alias
  is removed, and users must explicitly include `<debug/inplace_vector>` to use the
  debug version. Tests have been updated accordingly, and a new test case for erasure
  is added.
primer_glossary:
- term: libstdc++
  definition: The C++ standard library implementation used by GCC. It provides common
    C++ functionalities like containers, algorithms, I/O streams, and language support
    features.
- term: _GLIBCXX_DEBUG
  definition: A preprocessor macro that enables debugging checks within the libstdc++.
    When defined, it provides runtime checks for container and algorithm usage, helping
    to catch common programming errors.
- term: trivial constructor
  definition: A constructor that performs no operations and has no side effects. For
    certain C++ features, like trivial types, constructors must be trivial to satisfy
    specific standard requirements.
- term: inplace_vector
  definition: A container similar to std::vector but with a fixed capacity, storing
    elements directly within its own storage rather than using dynamic allocation
    for the elements themselves. It offers performance benefits when capacity is known
    and small.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/d8ba5f0d461328cf5e0da2c788c5d06dcee7dee0
date: '2026-10-12'
is_stub: false
stub_reason: ''
---

The C++ standard library's debug mode (`_GLIBCXX_DEBUG`) no longer provides `std::inplace_vector` as an alias to its debug implementation. This is because the debug version, with its extra iterator-tracking state, cannot meet the standard's requirement for trivial constructors in certain cases. Users can still access the debug version via `__gnu_debug::inplace_vector` by including `<debug/inplace_vector>`.
