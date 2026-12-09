---
project: gcc
subsystem: libsanitizer
patch_id: null
tags:
- libsanitizer
- merge
- maintenance
commit_hash: f1f20fe5de19c72d91ff53c0192229918be033c6
source_type: github
author: Jakub Jelinek
headline: 'libsanitizer: Merge from upstream (7d25e4f9cd72686727beaf0b661ce3e910ee1349)'
tldr: Integrates changes from the upstream libsanitizer master branch.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This is a routine merge commit, bringing the libsanitizer component
  of GCC in sync with its upstream development head, identified by commit hash `7d25e4f9cd72686727beaf0b661ce3e910ee1349`.
  The substantial volume of changes indicates significant updates in various sanitizers
  (ASan, TSan, UBSan, etc.) or their common infrastructure.
primer_glossary:
- term: libsanitizer
  definition: A collection of sanitizers (runtime error detectors) for C/C++ that
    are integrated into GCC and Clang. Key sanitizers include AddressSanitizer (ASan),
    ThreadSanitizer (TSan), and UndefinedBehaviorSanitizer (UBSan).
- term: upstream
  definition: In software development, 'upstream' refers to the original source or
    main development branch of a project from which a derivative project (like GCC's
    libsanitizer) takes its code.
- term: master branch
  definition: Typically the main development branch in a Git repository, representing
    the latest mainline code. Merging from master brings in the most recent features
    and fixes.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/f1f20fe5de19c72d91ff53c0192229918be033c6
date: '2026-12-08'
is_stub: false
stub_reason: ''
---

This commit merges the latest changes from the upstream libsanitizer master branch into the GCC repository. It involves a very large number of changes, adding almost 9,000 lines and removing nearly 3,000 across over 11,000 changes. This extensive merge ensures that GCC's libsanitizer component stays up-to-date with its upstream development.
