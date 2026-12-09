---
project: gcc
subsystem: fortran
patch_id: null
tags:
- fortran
- build
commit_hash: 4dece52c21e1e8bd9791dbcbdf896c0597c08a7a
source_type: github
author: Sendao Yan
headline: 'fortran/128590: Regenerate lang.opt.urls for new options.'
tldr: Fortran compiler's option URL list regenerated to include new options.
impact_score: 1
performance_win: false
breaking_change: false
outcome: committed
primer_expert: GCC's Fortran front-end uses `lang.opt.urls` to map command-line options
  to their documentation URLs. This commit regenerates that file after new options
  (`-fdo-concurrent-to-openmp`, `-Wdo-concurrent-to-openmp`) were introduced for PR128590.
  Failure to regenerate this file would cause the `gcc-autoregen` build step to fail.
primer_glossary:
- term: lang.opt.urls
  definition: A file within GCC's front-ends that maps compiler command-line options
    to their corresponding documentation URLs.
- term: PR128590
  definition: Problem Report 128590, referencing a specific issue or feature request
    within the GCC bug tracking system.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/4dece52c21e1e8bd9791dbcbdf896c0597c08a7a
date: '2026-12-08'
is_stub: true
stub_reason: low_score
---

The `lang.opt.urls` file for the Fortran front-end has been regenerated to include new options related to `-fdo-concurrent-to-openmp` and `-Wdo-concurrent-to-openmp`. These options were added in a previous commit (PR128590), and this regeneration step ensures the compiler's documentation and internal option handling remain consistent.
