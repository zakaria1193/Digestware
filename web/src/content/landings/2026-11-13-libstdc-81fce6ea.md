---
project: gcc
subsystem: libstdc++
patch_id: null
tags:
- libstdc++
- pstl
- code style
commit_hash: 81fce6ea7f9b76cb45e29de2429df8288bee4cc4
source_type: github
author: Jonathan Wakely
headline: 'libstdc++: Adjust .editorconfig for PSTL sources'
tldr: Updates .editorconfig to accommodate PSTL's distinct formatting conventions
  for imported headers.
impact_score: 1
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `.editorconfig` settings for `include/pstl` headers are adjusted
  to match upstream PSTL formatting conventions. This is necessary because PSTL is
  integrated as an external component, and its source files may not adhere to libstdc++'s
  internal coding style.
primer_glossary:
- term: PSTL
  definition: The Parallel Standard Template Library, an effort to bring parallel
    algorithms to C++ similar to the standard library's algorithms.
- term: .editorconfig
  definition: A file format for defining editor settings (like indentation, character
    set, etc.) across different editors and IDEs. It helps maintain consistent code
    style.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/81fce6ea7f9b76cb45e29de2429df8288bee4cc4
date: '2026-11-13'
is_stub: true
stub_reason: low_score
---

This commit modifies the `.editorconfig` file to better suit the formatting conventions of PSTL (Parallel Standard Template Library) headers. These headers are imported from an upstream source and may have different style guidelines than the main libstdc++ codebase. Adjusting the editor configuration ensures consistent formatting within these imported files.
