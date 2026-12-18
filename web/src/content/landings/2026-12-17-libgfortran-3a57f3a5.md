---
project: gcc
subsystem: libgfortran
patch_id: null
tags:
- hpux
- libgfortran
- symbol versioning
commit_hash: 3a57f3a5a5a516f9c8e84e3d543121e46dd169e3
source_type: github
author: John David Anglin
headline: 'libgfortran: Disable symbol versioning on HP-UX and export strnlen'
tldr: Libgfortran now correctly handles symbol versioning on HP-UX and exports strnlen
  for compatibility.
impact_score: 5
performance_win: false
breaking_change: false
outcome: committed
primer_expert: HP-UX's dynamic linker lacks support for GNU symbol versioning. This
  commit disables `gfortran_use_symver` by default for `hpux*` targets, aligning with
  `libstdc++-v3`'s behavior. Additionally, it exports `strnlen` under `GFORTRAN_17`
  in `gfortran.map` for targets where symbol versioning is enabled but `strnlen` is
  not present in libc, preventing symbol lookup failures.
primer_glossary:
- term: GNU symbol versioning
  definition: A mechanism used by GNU toolchains to manage multiple versions of the
    same symbol within a library. This allows for backward compatibility and gradual
    library updates without breaking existing applications.
- term: libgfortran
  definition: The runtime library for the GNU Fortran compiler (gfortran). It provides
    essential functions and support needed for Fortran programs to execute.
- term: gfortran.map
  definition: A file used by libgfortran to define symbol visibility and versioning.
    It maps symbols to specific versions, controlling how they are exported and linked.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/3a57f3a5a5a516f9c8e84e3d543121e46dd169e3
date: '2026-12-17'
is_stub: false
stub_reason: ''
---

GNU symbol versioning is not supported by HP-UX's dynamic linker, causing issues with hidden fallback functions in libgfortran. This change disables symbol versioning by default on HP-UX systems and explicitly exports the `strnlen` function in `gfortran.map`. This ensures that `strnlen` is available on symbol-versioned targets lacking it in libc, resolving build and runtime errors.
