---
project: gcc
subsystem: libstdc++
patch_id: null
tags:
- libstdc++
- licensing
- c++11
commit_hash: ce8e8be83a4f0abecd6e1ceea45bc6f896336547
source_type: github
author: Ralf Moll
headline: 'libstdc++: Add missing copyright header to facet_inst_macros.h'
tldr: Adds missing GPL/runtime exception license header to a C++11 header file.
impact_score: 1
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The header `src/c++11/facet_inst_macros.h`, which was extracted from
  `src/c++11/locale-inst.cc` (licensed GPL w/ runtime exception), now includes its
  own copyright and license statement. This addresses compliance for newly separated
  source files.
primer_glossary:
- term: GPL with runtime exception
  definition: A license for software that allows it to be linked with other software
    (including proprietary software) without requiring the other software to adopt
    the same license. This is common for libraries.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/ce8e8be83a4f0abecd6e1ceea45bc6f896336547
date: '2026-12-02'
is_stub: true
stub_reason: low_score
---

This commit adds the necessary copyright and license information to `facet_inst_macros.h`. This header was recently extracted from another source file that is licensed under the GPL with a runtime exception. Including the header ensures that the new file complies with the licensing terms of its origin.
