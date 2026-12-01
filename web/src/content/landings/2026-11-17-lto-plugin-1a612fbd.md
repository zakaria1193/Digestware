---
project: gcc
subsystem: lto-plugin
patch_id: null
tags:
- mingw
- lto-plugin
- warnings
- windows
commit_hash: 1a612fbd16730628e5e71311a05636a2bad4f153
source_type: github
author: Oleg Tolmatcev
headline: Use "ll" format specifier for mingw C99 stdio
tldr: LTO plugin now uses "ll" for 64-bit integers on MinGW to satisfy -Wformat warnings.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The LTO plugin's format specifiers for 64-bit integers on MinGW were
  updated from "I64" to "ll". This change is necessitated by the `gnu_printf`/`gnu_scanf`
  attributes on MinGW's stdio functions, which reject "I64". By defining `__USE_MINGW_ANSI_STDIO`,
  the plugin aligns with the expected C99 behavior, resolving `-Wformat` warnings
  and ensuring correct I/O.
primer_glossary:
- term: LTO
  definition: Link Time Optimization. A compiler optimization technique where the
    compiler analyzes and optimizes code across multiple source files during the linking
    stage, rather than on a per-file basis.
- term: mingw
  definition: Minimalist GNU for Windows. A development environment that provides
    a Windows port of the GNU Compiler Collection (GCC) and a set of Windows-specific
    API headers and import libraries.
- term: -Wformat
  definition: A GCC warning option that checks calls to `printf`, `scanf`, `strftime`
    or `strfmon` functions for possible formatting errors, such as incorrect format
    specifiers or incompatible arguments.
- term: C99
  definition: The 1999 version of the C programming language standard.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/1a612fbd16730628e5e71311a05636a2bad4f153
date: '2026-11-17'
is_stub: false
stub_reason: ''
---

The LTO plugin on MinGW platforms previously used "I64" for 64-bit integer formatting, which conflicts with the `printf`/`scanf` format specifiers declared with `gnu_printf` and `gnu_scanf`. This commit defines `__USE_MINGW_ANSI_STDIO` to enable the standard "ll" specifier, resolving `-Wformat` warnings and ensuring consistent behavior across Windows runtimes.
