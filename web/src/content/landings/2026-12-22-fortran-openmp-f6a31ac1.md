---
project: gcc
subsystem: fortran/openmp
patch_id: null
tags:
- Fortran
- OpenMP
- parallelism
- mapper
commit_hash: f6a31ac1e28adde79c93953ad4539439a25bc350
source_type: github
author: Julian Brown
headline: 'Fortran/OpenMP: Support explicit mapper expansion with ''declare mapper'''
tldr: Enables explicit mapper clauses in Fortran OpenMP using 'declare mapper'.
impact_score: 5
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This commit adds frontend machinery in `openmp.cc` to handle the tree
  generation for explicit map clauses derived from `declare mapper` constructs. It
  focuses on map clauses with the `mapper` modifier, deferring implicit and other
  map clause types to subsequent commits. The transformation operates within the Fortran
  frontend's representation, not touching middle-end trees. A side effect is the improved
  tracking of issues related to `present` map types and `release`/`delete` clauses,
  as well as other unhandled `declare mapper` cases.
primer_glossary:
- term: '''declare mapper'''
  definition: A Fortran OpenMP directive that allows users to define custom mapping
    behaviors for data, enabling more control over how data is shared or transferred
    in parallel regions.
- term: map clause
  definition: 'An OpenMP clause used with directives like `target` or `teams` to specify
    how data associated with variables should be mapped to the target device (e.g.,
    `map(to: x)`, `map(from: y)`).'
- term: tree generation
  definition: The process by which source code constructs are converted into an intermediate
    representation (IR) within the compiler, often in the form of a parse tree or
    abstract syntax tree, which is then processed by subsequent compiler passes.
discussion_id_link: github:gcc-mirror/gcc#129547
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/f6a31ac1e28adde79c93953ad4539439a25bc350
date: '2026-12-22'
is_stub: false
stub_reason: ''
---

This change introduces the capability to generate tree representations for explicit map clauses specified with 'declare mapper' in Fortran OpenMP. The processing is confined to the front-end's internal representation, avoiding middle-end tree manipulation. The commit also notes a related issue with 'present' map types and `release`/`delete`, which is tracked separately. New test cases and diagnostics highlight ongoing work and known issues.
