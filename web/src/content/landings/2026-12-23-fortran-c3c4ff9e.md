---
project: gcc
subsystem: fortran
patch_id: null
tags:
- fortran
- fno-automatic
- pure procedures
- recursive procedures
commit_hash: c3c4ff9e319ae1c9a962c4f57a382278e7e10eb0
source_type: github
author: Jerry DeLisle
headline: 'Fortran: -fno-automatic now correctly handles PURE and RECURSIVE procedures'
tldr: Fortran compiler now correctly applies -fno-automatic to PURE and RECURSIVE
  procedures, adhering to standards and fixing stack usage.
impact_score: 5
performance_win: false
breaking_change: false
outcome: committed
primer_expert: Fortran standards (F2023 C1598) mandate that local variables in `PURE`
  procedures must not have the `SAVE` attribute. Previously, the `-fno-automatic`
  flag in GCC incorrectly applied `SAVE` to these locals. This commit introduces `gfc_locals_stay_automatic`
  to correctly manage variable storage duration. It ensures that for `PURE`, `ELEMENTAL`
  (non-IMPURE), and `RECURSIVE` procedures, local variables are allocated on the stack
  (automatic) rather than in static memory. This also resolves issues with `EQUIVALENCE`
  storage and `DO CONCURRENT` BLOCK variables that were incorrectly treated as stati…
primer_glossary: []
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/c3c4ff9e319ae1c9a962c4f57a382278e7e10eb0
date: '2026-12-23'
is_stub: false
stub_reason: ''
---

The `-fno-automatic` flag previously incorrectly applied the `SAVE` attribute to local variables in PURE procedures, violating F2023 standards. This change ensures local variables in PURE and ELEMENTAL (non-IMPURE) procedures remain automatic, similar to RECURSIVE procedures. It also corrects issues where recursive procedures and ENTRY statements lacked the RECURSIVE attribute, and fixes problems with EQUIVALENCE storage and `DO CONCURRENT` variables in these contexts, preventing shared static memory and ensuring proper lowering to OpenMP.
